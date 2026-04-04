import { useQuasar } from 'quasar';
import { useAuthStore } from 'stores/auth-store';
import { useSettingsStore } from 'stores/settings-store';

export function useTwoFactorAuth() {
  const $q = useQuasar();
  const authStore = useAuthStore();
  const settingsStore = useSettingsStore();

  function requirePasswordConfirmation(actionCallback: () => void | Promise<void>) {
    if (!settingsStore.twoFactorAuth) {
      void actionCallback();
      return;
    }

    $q.dialog({
      title: 'Подтверждение действия',
      message: 'Для выполнения административного действия введите ваш пароль',
      prompt: {
        model: '',
        type: 'password',
        label: 'Пароль',
      },
      cancel: true,
      persistent: true,
      color: 'primary'
    }).onOk((data: string) => {
      if (authStore.validatePassword(data)) {
        void actionCallback();
      } else {
        $q.notify({
          type: 'negative',
          message: 'Неверный пароль',
          position: 'top',
          icon: 'error'
        });
      }
    });
  }

  return { requirePasswordConfirmation };
}
