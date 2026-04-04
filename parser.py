import time
import re
import json
from collections import defaultdict
import sqlite3
from urllib.parse import unquote

def init_db():
    conn = sqlite3.connect('siem.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS alerts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            ip TEXT,
            attack_type TEXT,
            severity TEXT,
            details TEXT
        )
    ''')
    conn.commit()
    conn.close()

def save_alert(ip, attack_type, severity, details):
    conn = sqlite3.connect('siem.db')
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO alerts (ip, attack_type, severity, details)
        VALUES (?, ?, ?, ?)
    ''', (ip, attack_type, severity, details))
    conn.commit()
    conn.close()
    print(f"[{severity}] Записан алерт: {attack_type} от {ip}")

init_db()

failed_requests = defaultdict(list)
alerted_ips = {}

# ИСПРАВЛЕНО: Правильное регулярное выражение для Nginx (P - заглавная, \S - не пробел)
nginx_regex = re.compile(
    r'(?P<ip>\S+) - - \[(?P<time>.*?)\] '
    r'"(?P<method>\S+) (?P<url>.*?) HTTP/.*?" (?P<status>\d{3})'
)

def parse_log_line(line):
    match = nginx_regex.search(line)
    if match:
        raw_url = match.group("url")
        clean_url = unquote(raw_url)
        return {
            "ip": match.group("ip"),
            "time": match.group("time"),
            "method": match.group("method"),
            "url": clean_url,
            "status": int(match.group("status"))
        }
    return None

def tail_file(filepath):
    with open(filepath, 'r') as file:
        file.seek(0, 2)
        print(f"[*] Запущен мониторинг файла: {filepath}")
        while True:
            line = file.readline()
            if not line:
                time.sleep(0.1)
                continue
            yield line

def check_sqli(parsed_data):
    # Удалили дублирование и лишний %22 (так как unquote уже его перевел в кавычку)
    sql_signatures = ["union", "select", "insert", "drop", "'--", "'", '"']
    url = parsed_data.get("url", "").lower() # Переводим в нижний для поиска
    
    for sig in sql_signatures:
        if sig in url:
            details = f"Сработала сигнатура SQLi: {sig} в запросе: {parsed_data['url']}"
            save_alert(parsed_data['ip'], "SQL-Injection", "Средний", details)
            return True
    return False

def check_xss(parsed_data):
    url = parsed_data.get("url", "").lower() 
    xss_signatures = ["<script>", "javascript:", "onerror=", "onload=", "alert("]
    
    for sig in xss_signatures:
        if sig in url:
            details = f"Сработала сигнатура XSS: {sig} в запросе: {parsed_data['url']}"
            save_alert(parsed_data['ip'], "Cross-Site Scripting (XSS)", "Средний", details)
            return True
    return False

def check_path_traversal(parsed_data):
    url = parsed_data.get("url", "").lower()
    lfi_signatures = ["../", "/etc/passwd", "windows/system32"]
    
    for sig in lfi_signatures:
        if sig in url:
            details = f"Попытка Path Traversal: {sig} в запросе: {parsed_data['url']}"
            save_alert(parsed_data['ip'], "Path Traversal / LFI", "Высокий", details)
            return True
    return False

def check_command_injection(parsed_data):
    url = parsed_data.get("url", "").lower()
    rce_signatures = [";id", "|id", "&id", "whoami", "uname", "wget ", "curl "]
    
    for sig in rce_signatures:
        if sig in url:
            save_alert(parsed_data['ip'], "Command Injection", "Критический", f"Обнаружена сигнатура RCE: {sig}")
            return True
    return False 

def check_web_scanners(parsed_data):
    url = parsed_data.get("url", "").lower()
    scanner_sigs = ["nmap", "nikto", "sqlmap", "acunetix"]
    
    for sig in scanner_sigs:
        if sig in url:
            save_alert(parsed_data['ip'], "Web Scanner Detected", "Низкий", f"Обнаружен сканер: {sig}")
            return True
    return False

def check_bruteforce(parsed_data):
    ip = parsed_data["ip"]
    status = parsed_data["status"]
    current_time = time.time()
    
    if ip in alerted_ips and (current_time - alerted_ips[ip]) < 60:
        return False

    if status in [401, 403, 404]:
        failed_requests[ip].append(current_time)
        failed_requests[ip] = [t for t in failed_requests[ip] if current_time - t < 60]
        
        if len(failed_requests[ip]) >= 5:
            count = len(failed_requests[ip])
            details = f"Зафиксировано {count} ошибок за 60 секунд"
            save_alert(ip, "Brute-force", "Средний", details)
            alerted_ips[ip] = current_time
            failed_requests[ip] = []
            return True            
    return False

if __name__ == "__main__":
    log_file = "/var/log/nginx/access.log"
    
    try:
        for raw_line in tail_file(log_file):
            parsed_data = parse_log_line(raw_line)
            
            if parsed_data:
                # ПОРЯДОК ИЗМЕНЕН: Сначала проверяем самые специфичные атаки
                if check_command_injection(parsed_data):
                    continue 
                if check_path_traversal(parsed_data):
                    continue
                if check_xss(parsed_data): # XSS теперь ПЕРЕД SQLi
                    continue
                if check_sqli(parsed_data):
                    continue
                if check_web_scanners(parsed_data):
                    continue
                check_bruteforce(parsed_data) # Brute-force всегда в конце

    except PermissionError:
        print("[!] Ошибка доступа. Запустите через sudo.")
    except KeyboardInterrupt:
        print("\n[*] Мониторинг остановлен.")
