from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import sqlite3

app = FastAPI(title="SIEM API")

# Это настройка CORS! Без нее браузер с Vue.js заблокирует запрос к API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Разрешаем запросы с любых адресов
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db_connection():
    """Подключение к нашей базе SQLite"""
    conn = sqlite3.connect('siem.db')
    # Эта строчка делает магию: она просит SQLite возвращать данные не в виде 
    # безликого списка, а в виде словаря (названия колонок станут ключами JSON)
    conn.row_factory = sqlite3.Row 
    return conn

@app.get("/api/alerts")
def get_alerts():
    """Эндпоинт, который отдает список всех атак"""
    conn = get_db_connection()
    # Достаем все инциденты, сортируя так, чтобы новые были сверху (DESC)
    alerts = conn.execute('SELECT * FROM alerts ORDER BY id DESC').fetchall()
    conn.close()
    
    # Конвертируем ответ базы в готовый JSON-формат
    return [dict(row) for row in alerts]
