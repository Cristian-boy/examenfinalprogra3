# App SQLite + Notificaciones Locales

Proyecto en **React Native con Expo** que cumple con CRUD usando **SQLite** y notificaciones locales.

## Funcionalidad

La aplicación permite registrar tareas con título, descripción, fecha y estado.  
Los datos se guardan localmente en SQLite.  
Se pueden crear, leer, actualizar y eliminar registros.  
Al crear o actualizar una tarea se muestra una notificación local.  
La app está organizada por capas: base de datos, servicios, componentes y pantalla principal.

## Tecnologías usadas

- React Native
- Expo
- expo-sqlite
- expo-notifications

## Instalación

```bash
npm install
npx expo start
```

Luego escanea el código QR con **Expo Go** o abre la app en un emulador Android/iOS.

## Estructura del proyecto

```text
AppSQLiteNotificaciones/
├── App.js
├── app.json
├── package.json
├── README.md
└── src/
    ├── components/
    │   ├── TaskForm.js
    │   └── TaskItem.js
    ├── db/
    │   └── database.js
    ├── screens/
    │   └── HomeScreen.js
    └── services/
        └── notifications.js
```

## Explicación corta para entregar, máximo 5 líneas

La app permite administrar tareas mediante operaciones CRUD.  
Cada tarea se almacena localmente usando SQLite.  
El usuario puede crear, ver, editar y eliminar registros.  
Al guardar o actualizar una tarea se genera una notificación local.  
El proyecto está organizado en capas para separar base de datos, servicios, componentes y pantalla principal.

## Evidencia sugerida para video o capturas

1. Mostrar pantalla principal vacía.
2. Crear una tarea y enseñar la notificación.
3. Editar una tarea y enseñar la notificación.
4. Eliminar una tarea.
5. Cerrar y abrir la app para mostrar que SQLite conserva los datos.

## Subir a GitHub

```bash
git init
git add .
git commit -m "Proyecto CRUD SQLite con notificaciones locales"
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```
