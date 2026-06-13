import { Platform, Alert } from 'react-native';
import * as Notifications from 'expo-notifications';

// Permite mostrar notificaciones aunque la app esté abierta.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Configura permisos y canal de Android.
export async function configureNotifications() {
  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#2563eb',
      });
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      Alert.alert(
        'Permiso requerido',
        'Activa las notificaciones para ver los avisos al crear o actualizar tareas.'
      );
      return false;
    }

    return true;
  } catch (error) {
    console.log('Error configurando notificaciones:', error);
    return false;
  }
}

// Notificación local casi inmediata.
// Sirve para demostrar notificación local al guardar o actualizar.
export async function showTaskNotification(title, body) {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 1,
      },
    });
  } catch (error) {
    console.log('Error mostrando notificación:', error);
  }
}
