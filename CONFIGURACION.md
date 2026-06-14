# 🚀 Guía Rápida de Configuración

## Pasos para Configurar tu Invitación

### 1️⃣ Crear Proyecto en Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Haz clic en **"Agregar proyecto"**
3. Nombra tu proyecto (ejemplo: "invitacion-iker-2026")
4. Desactiva Google Analytics (opcional)
5. Haz clic en **"Crear proyecto"**

### 2️⃣ Configurar Firestore Database

1. En el menú lateral, selecciona **"Firestore Database"**
2. Haz clic en **"Crear base de datos"**
3. Selecciona **"Iniciar en modo de prueba"**
4. Elige la ubicación más cercana (ejemplo: "us-central1")
5. Haz clic en **"Habilitar"**

### 3️⃣ Configurar Reglas de Seguridad en Firestore

1. Ve a **Firestore Database** > **Reglas**
2. Copia el contenido del archivo `firestore.rules`
3. Pégalo en el editor
4. Haz clic en **"Publicar"**

### 4️⃣ Registrar tu Aplicación Web

1. En Firebase Console, ve a **Configuración del proyecto** (ícono de engranaje)
2. En la sección **"Tus apps"**, haz clic en el ícono **"</>"** (Web)
3. Registra la app con un nombre (ejemplo: "Invitación Web")
4. **NO** selecciones "También configurar Firebase Hosting"
5. Haz clic en **"Registrar app"**
6. **Copia la configuración de Firebase** que aparece

### 5️⃣ Configurar el Proyecto

1. Abre el archivo `config.js` en tu editor
2. Reemplaza la sección `firebase` con tus datos:

```javascript
firebase: {
    apiKey: "AIzaSy...",  // Copia desde Firebase Console
    authDomain: "tu-proyecto.firebaseapp.com",
    projectId: "tu-proyecto",
    storageBucket: "tu-proyecto.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123",
    measurementId: "G-XXXXXXXXXX"
}
```

### 6️⃣ Personalizar Datos del Evento

En `config.js`, actualiza:

#### ✏️ Información Básica
```javascript
name: "XV Años de María",
date: "15 de Agosto, 2026",
```

#### 👨‍👩‍👧 Familia
```javascript
family: {
    parentsTitle: "Mis Padres",
    parent1: "Tu Nombre",
    parent2: "Tu Nombre",
    godparentsTitle: "Mis Padrinos",
    godparent1: "Nombre Padrino",
    godparent2: "Nombre Padrino"
}
```

#### 📍 Ubicaciones (MUY IMPORTANTE)

Para cada ubicación, necesitas las coordenadas GPS:

**Opción 1: Usar Google Maps**
1. Abre [Google Maps](https://maps.google.com)
2. Busca el lugar (ejemplo: "Iglesia San José, Ciudad de México")
3. Haz clic derecho en el marcador
4. Selecciona las coordenadas (aparecen arriba)
5. Cópialas (formato: 19.4326, -99.1332)

**Opción 2: Usar LatLong.net**
1. Ve a [LatLong.net](https://www.latlong.net/)
2. Escribe la dirección
3. Copia las coordenadas

**Ejemplo de configuración:**
```javascript
locations: [
    {
        name: "Iglesia San José",
        address: "Av. Principal 123, Ciudad",
        time: "5:00 PM",
        lat: "19.4326",  // ← Coordenadas
        lng: "-99.1332", // ← Coordenadas
        image: ""
    }
]
```

#### 🏨 Hoteles

Mismo proceso que ubicaciones:

```javascript
hotels: [
    {
        name: "Hotel Fiesta Inn",
        address: "Av. Reforma 789",
        lat: "19.4300",
        lng: "-99.1300",
        phone: "+52 55 1234 5678",
        website: "https://www.fiestamericana.com",
        image: ""
    }
]
```

#### 🎁 Mesas de Regalos

```javascript
gifts: {
    registries: [
        {
            name: "Liverpool",
            url: "https://www.liverpool.com.mx/tu-mesa",
            logo: "URL_DEL_LOGO"
        },
        {
            name: "Amazon",
            url: "https://www.amazon.com.mx/tu-lista",
            logo: "URL_DEL_LOGO"
        }
    ]
}
```

### 7️⃣ Agregar Imágenes (Opcional)

**Opción A: Usar URLs Externas**
- Sube imágenes a [Imgur](https://imgur.com)
- Copia la URL directa de la imagen
- Pégala en `config.js`

**Opción B: Usar Firebase Storage (Recomendado)**
1. Ve a Firebase Console > **Storage**
2. Haz clic en **"Comenzar"**
3. Acepta las reglas por defecto
4. Sube tus imágenes
5. Haz clic en la imagen > Copiar URL
6. Pega en `config.js`

### 8️⃣ Instalar Firebase CLI

Abre tu terminal y ejecuta:

```bash
npm install -g firebase-tools
```

### 9️⃣ Iniciar Sesión en Firebase

```bash
firebase login
```

Se abrirá un navegador para que inicies sesión con tu cuenta de Google.

### 🔟 Inicializar Firebase en el Proyecto

1. Abre la terminal en la carpeta del proyecto
2. Ejecuta:

```bash
firebase init
```

3. Selecciona:
   - ✅ **Hosting** (usa las flechas y espacio)
   - Presiona Enter

4. Selecciona: **"Use an existing project"**
5. Elige tu proyecto de la lista
6. **Public directory**: escribe `.` (punto) y presiona Enter
7. **Single-page app**: escribe `n` (no) y presiona Enter
8. **Automatic builds**: escribe `n` (no) y presiona Enter

### 1️⃣1️⃣ Desplegar a Firebase

```bash
firebase deploy
```

¡Listo! Tu invitación estará en:
```
https://TU-PROYECTO.web.app
```

## 📧 Crear URLs Personalizadas

Puedes crear URLs únicas para cada invitado:

```
https://TU-PROYECTO.web.app?idInvitado=001
https://TU-PROYECTO.web.app?idInvitado=002
```

El ID se guardará con la confirmación de asistencia.

## 📊 Ver las Confirmaciones

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona tu proyecto
3. Ve a **Firestore Database**
4. Verás la colección `confirmations` con todas las respuestas

Puedes exportarlas a Excel desde ahí.

## 🆘 Problemas Comunes

### Error: "Firebase config not found"
- Verifica que copiaste correctamente la configuración en `config.js`

### Error: "Permission denied"
- Asegúrate de haber configurado las reglas de Firestore correctamente

### Las ubicaciones no abren Maps/Waze
- Verifica que las coordenadas estén en formato correcto: `"19.4326"` (con comillas)
- Asegúrate de que `lat` y `lng` estén separados

### Error al desplegar
- Ejecuta `firebase login` de nuevo
- Verifica que estés en la carpeta correcta
- Ejecuta `firebase init` de nuevo si es necesario

## 💡 Tips Finales

1. **Prueba localmente primero**: Usa `firebase serve` para ver la invitación antes de desplegarla
2. **Revisa en móvil**: La mayoría de invitados verán la invitación en su teléfono
3. **Coordenadas precisas**: Verifica que las coordenadas sean exactas para que Maps funcione bien
4. **Backup de confirmaciones**: Exporta las confirmaciones periódicamente desde Firestore

---

**¿Necesitas ayuda?** Revisa el archivo `README.md` para más detalles.
