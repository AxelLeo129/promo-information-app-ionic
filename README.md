Aquí tienes un README básico para tu aplicación con Ionic y Capacitor:

---

# Famosa

Este es el repositorio del proyecto: [Famosa](https://github.com/codesmartds/famosa).

## Requisitos previos

Para trabajar en este proyecto, asegúrate de tener instalados:

- **Node.js** (versión recomendada: 18.20.0)
- **npm** (normalmente viene con Node.js)
- **Ionic CLI** (para instalarlo, usa el siguiente comando):

```bash
npm install -g @ionic/cli
```

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/codesmartds/famosa.git
cd famosa
```

2. Instala las dependencias del proyecto:

```bash
npm install
```

## Desarrollo local

Para desarrollar la aplicación en tu entorno local, usa los siguientes comandos:

### Correr la aplicación en modo desarrollo:

```bash
npm run dev
```

Este comando inicia el servidor local para desarrollar y probar la aplicación en el navegador.

### Ejecutar la app en un dispositivo Android (o emulador) con Capacitor:

```bash
ionic capacitor run android
```

Este comando compila y lanza la app en un dispositivo Android o un emulador. Asegúrate de tener Android Studio configurado.

## Generar un APK para Android

1. **Sincronizar el proyecto con la plataforma Android**:

```bash
ionic capacitor sync android
```

Esto sincroniza tu código web y las configuraciones del plugin con Android. Es necesario cada vez que realices cambios en los plugins o en las configuraciones nativas.

2. **Compilar el APK**:

```bash
ionic capacitor build android
```

Este comando construye el APK usando Android Studio. Después de correrlo, puedes abrir Android Studio para firmar el APK y generar una versión de producción.

## Notas adicionales

- **Capacitor** es el runtime que estamos usando para acceder a las APIs nativas de Android. Asegúrate de tener Capacitor bien configurado con Android Studio.
- Si necesitas agregar o modificar permisos nativos o plugins de Capacitor, revisa el archivo `android/app/src/main/AndroidManifest.xml`.


- **Android icons** unzip "res.zip" into "/android/app/src/main/res" to make icon and splash screen for android working