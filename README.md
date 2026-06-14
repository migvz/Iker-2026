# Invitación Digital - Iker 2026

Una invitación digital moderna y elegante con confirmación de asistencia, integración con Google Maps/Waze, y mesas de regalos.

## 🌟 Características

- ✨ Diseño moderno y responsivo inspirado en acuarela
- 🎨 Elementos SVG decorativos de Primera Comunión (cáliz, velas, biblia, cruces, eucalipto)
- 🌸 Animaciones suaves y flotantes en elementos decorativos
- 📱 Compatible con dispositivos móviles
- 🗺️ Integración con Google Maps y Waze
- 🏨 Sugerencias de hoteles con ubicaciones
- 🎁 Enlaces a mesas de regalos
- 📧 Sistema de confirmación de asistencia
- 📅 Agregar al calendario
- 🖼️ Galería de fotos
- ⚙️ Configuración mediante variables de entorno
- 🔥 Desplegable en Firebase Hosting

## 📋 Requisitos Previos

- Una cuenta de Firebase (gratuita)
- Node.js instalado en tu computadora
- Git (opcional)

## 🚀 Configuración

### 1. Configurar Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Activa **Firestore Database** en modo de prueba
4. Ve a **Project Settings** > **Your apps** > **Web app**
5. Registra tu aplicación y copia la configuración

### 2. Configurar el Proyecto

1. Abre el archivo `config.js`
2. Reemplaza los valores de Firebase con los tuyos:

```javascript
firebase: {
    apiKey: "TU_API_KEY",
    authDomain: "TU_PROJECT_ID.firebaseapp.com",
    projectId: "TU_PROJECT_ID",
    storageBucket: "TU_PROJECT_ID.appspot.com",
    messagingSenderId: "TU_MESSAGING_SENDER_ID",
    appId: "TU_APP_ID",
    measurementId: "TU_MEASUREMENT_ID"
}
```

3. Personaliza la información del evento:
   - Nombre y fecha del evento
   - Información de padres y padrinos
   - Itinerario
   - Ubicaciones (con coordenadas)
   - Hoteles sugeridos
   - Código de vestimenta
   - Mesas de regalos
   - Galería de fotos

### 3. Obtener Coordenadas para Maps/Waze

Para cada ubicación (iglesia, salón, hoteles):

1. Ve a [Google Maps](https://maps.google.com)
2. Busca la ubicación
3. Haz clic derecho y selecciona las coordenadas
4. Copia las coordenadas (formato: lat, lng)
5. Pégalas en el archivo `config.js`

O usa [LatLong.net](https://www.latlong.net/) para buscar coordenadas por dirección.

### 4. Agregar Imágenes

Puedes usar:
- URLs de imágenes en servicios como [Imgur](https://imgur.com) o [Cloudinary](https://cloudinary.com)
- Firebase Storage (recomendado para mejor rendimiento)

Para usar Firebase Storage:

1. Ve a Firebase Console > Storage
2. Sube tus imágenes
3. Haz clic en la imagen y copia la URL
4. Pega la URL en `config.js`

## 📦 Desplegar en Firebase

### Instalación de Firebase CLI

```bash
npm install -g firebase-tools
```

### Iniciar sesión en Firebase

```bash
firebase login
```

### Inicializar Firebase en el proyecto

```bash
firebase init
```

Selecciona:
- ✅ Hosting
- Elige tu proyecto de Firebase
- Public directory: `.` (directorio actual)
- Configure as single-page app: `No`
- Set up automatic builds: `No`

### Desplegar

```bash
firebase deploy
```

Tu invitación estará disponible en: `https://TU_PROJECT_ID.web.app`

## 🔗 URLs Personalizadas con Parámetros

Puedes crear URLs personalizadas para cada invitado:

```
https://TU_PROJECT_ID.web.app?idInvitado=12345
```

El ID del invitado se guardará junto con la confirmación de asistencia.

## 📊 Ver Confirmaciones

Las confirmaciones se guardan en Firestore Database. Para verlas:

1. Ve a Firebase Console
2. Selecciona tu proyecto
3. Ve a **Firestore Database**
4. Verás una colección llamada `confirmations` con todas las respuestas

## 🎨 Personalización Avanzada

### Elementos SVG Decorativos

El proyecto incluye 6 archivos SVG personalizados inspirados en elementos de Primera Comunión:

1. **chalice.svg** - Cáliz con hostia (símbolo principal)
2. **candle.svg** - Vela litúrgica con cruz
3. **bible.svg** - Biblia con lirios blancos
4. **cross.svg** - Cruz decorativa dorada
5. **eucalyptus.svg** - Rama de eucalipto
6. **floral-branch.svg** - Rama con flores azules

📖 Ver [ELEMENTOS-SVG.md](ELEMENTOS-SVG.md) para más detalles sobre uso, animaciones y personalización.

### Cambiar Colores

Edita las variables CSS en `styles.css`:

```css
:root {
    --primary-color: #8B7355;
    --secondary-color: #D4AF37;
    --accent-color: #2C3E50;
}
```

### Cambiar Fuentes

Las fuentes actuales son:
- **Cormorant Garamond** (títulos)
- **Montserrat** (texto)

Para cambiar, modifica el enlace en `index.html` y las referencias en `styles.css`.

## 📱 Funcionalidades

### Confirmación de Asistencia

- Los invitados pueden confirmar directamente desde la invitación
- Se guarda nombre, email, teléfono, número de acompañantes y mensaje
- Los datos se almacenan en Firestore

### Integración con Maps

- **Google Maps**: Abre la aplicación de Maps con la ubicación exacta
- **Waze**: Abre Waze con navegación directa al lugar

### Agregar al Calendario

Genera un archivo `.ics` compatible con:
- Google Calendar
- Apple Calendar
- Outlook
- Otros calendarios

## 🔒 Seguridad de Firebase

Para producción, configura reglas de seguridad en Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /confirmations/{confirmation} {
      allow create: if true;
      allow read, update, delete: if false;
    }
  }
}
```

Esto permite que cualquiera pueda crear confirmaciones, pero solo tú puedes leerlas desde la consola de Firebase.

## 🛠️ Soporte

Si tienes problemas:
1. Verifica que todas las URLs de Firebase sean correctas
2. Asegúrate de que Firestore esté activado
3. Revisa la consola del navegador para errores
4. Verifica que las coordenadas estén en formato correcto (lat, lng)

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal.

## 🎉 Personalización de Mesas de Regalos

Las mesas de regalos incluidas por defecto son:
- Liverpool
- Amazon

Puedes agregar más o cambiarlas según tus necesidades en `config.js`.

---

**¡Que tengas un evento maravilloso! 🎊**
