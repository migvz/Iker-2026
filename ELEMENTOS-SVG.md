# Elementos SVG Decorativos - Primera Comunión

Este proyecto incluye varios archivos SVG personalizados inspirados en elementos de Primera Comunión con estilo de acuarela.

## 📁 Archivos SVG Creados

### 1. **chalice.svg** (Cáliz con Hostia)
- **Dimensiones**: 200x300px
- **Descripción**: Cáliz dorado con hostia consagrada arriba, símbolo central de la Primera Comunión
- **Colores**: Dorado (#D4AF37, #F4E4C1), blanco (#FFFFFF)
- **Uso**: Decoración principal en sección de invitación

### 2. **candle.svg** (Vela con Cruz)
- **Dimensiones**: 100x180px
- **Descripción**: Vela litúrgica color marfil con cruz dorada y llama encendida
- **Colores**: Marfil (#FFF9E6), dorado (#D4AF37), llama (naranja-amarillo)
- **Uso**: Decoración en esquinas de tarjetas, elementos flotantes
- **Animación**: Efecto de parpadeo suave de vela

### 3. **bible.svg** (Biblia con Lirios)
- **Dimensiones**: 200x150px
- **Descripción**: Biblia cerrada color café con cruz dorada, decorada con lirios blancos
- **Colores**: Café (#9D8B7A), dorado (#D4AF37), blanco (#FFFFFF), verde (#8FAF7E)
- **Uso**: Decoración en sección de mesas de regalos

### 4. **cross.svg** (Cruz Decorativa)
- **Dimensiones**: 100x150px
- **Descripción**: Cruz simple y elegante en tonos dorados y crema
- **Colores**: Crema (#E8D5C4), dorado (#D4AF37)
- **Uso**: Decoración central flotante en sección familiar
- **Animación**: Rotación suave continua

### 5. **eucalyptus.svg** (Rama de Eucalipto)
- **Dimensiones**: 150x200px
- **Descripción**: Rama de eucalipto con hojas verdes alternadas
- **Colores**: Verde claro (#A8BCA1), verde medio (#8FAF7E), verde oscuro (#7A9B6E)
- **Uso**: Decoración lateral en varias secciones
- **Animación**: Balanceo suave tipo follaje

### 6. **floral-branch.svg** (Rama Floral con Flores Azules)
- **Dimensiones**: 250x100px
- **Descripción**: Rama curva con hojas verdes y flores azules de 5 pétalos
- **Colores**: Azul (#8AB8E6, #9DC3E6), verde (#A8BCA1, #8FAF7E)
- **Uso**: Decoración en esquinas superiores de todas las secciones
- **Animación**: Flotación suave

## 🎨 Paleta de Colores Principal

```css
Azules (Flores):
- #8AB8E6 (Azul floral principal)
- #9DC3E6 (Azul claro secundario)
- #7BA5D6 (Azul medio)
- #E8F4F8 (Azul muy claro/blanco)

Verdes (Hojas):
- #A8BCA1 (Verde claro)
- #8FAF7E (Verde medio)
- #7A9B6E (Verde oscuro)
- #B8C5A8 (Verde suave)

Dorados (Elementos litúrgicos):
- #D4AF37 (Dorado principal)
- #F4E4C1 (Dorado claro)
- #B8941E (Dorado oscuro)

Neutros:
- #FFF9E6 (Marfil/crema)
- #F5F0E1 (Beige claro)
- #E8D5C4 (Beige medio)
```

## 📍 Ubicación de SVGs en el Sitio

### Hero Section
- **Decoración**: floral-branch.svg (izquierda y derecha del nombre)
- **Posición**: Flotante alrededor del título
- **Opacidad**: 25%

### Sección de Invitación
- **Fondo**: chalice.svg (centrado arriba)
- **Esquinas**: candle.svg (izquierda y derecha)
- **Opacidad**: 12-20%

### Sección Familiar
- **Laterales**: eucalyptus.svg (izquierda y derecha)
- **Centro**: cross.svg (flotante con rotación)
- **Opacidad**: 8-10%

### Sección Timeline
- **Laterales**: cross.svg (bordes exteriores)
- **Opacidad**: 8%

### Sección de Regalos
- **Laterales**: bible.svg (izquierda y derecha)
- **Opacidad**: 8%

### Sección Código de Vestimenta
- **Decoración**: eucalyptus.svg (ramas laterales)
- **Opacidad**: 12%

### Todas las Secciones
- **Esquinas superiores**: floral-branch.svg
- **Opacidad**: 15%
- **Animación**: Flotación suave

## 🎭 Animaciones Aplicadas

### floatGentle (Ramas florales)
- **Duración**: 6 segundos
- **Efecto**: Movimiento vertical suave (-8px)
- **Tipo**: ease-in-out infinite

### candleFlicker (Velas)
- **Duración**: 3 segundos
- **Efecto**: Cambio de opacidad (0.2 a 0.25)
- **Tipo**: ease-in-out infinite

### rotateGentle (Cruz central)
- **Duración**: 20 segundos
- **Efecto**: Rotación completa 360°
- **Tipo**: linear infinite

### swayEucalyptus (Eucalipto)
- **Duración**: 10 segundos
- **Efecto**: Balanceo lateral con rotación
- **Tipo**: ease-in-out infinite

### floatDecoration (Decoraciones hero)
- **Duración**: 8 segundos
- **Efecto**: Flotación vertical (-15px) con rotación
- **Tipo**: ease-in-out infinite

## 📱 Comportamiento Responsive

### Tablets (< 768px)
- Tamaño reducido al 50-70%
- Opacidad reducida
- Animaciones mantenidas

### Móviles (< 480px)
- Decoraciones hero y centrales ocultas
- Solo esquinas con opacidad 5%
- Sin animaciones complejas

## 🔧 Cómo Usar los SVGs

### Directamente en HTML:
```html
<img src="images/chalice.svg" alt="Cáliz">
```

### Como fondo en CSS:
```css
background-image: url('images/floral-branch.svg');
background-size: contain;
background-repeat: no-repeat;
```

### Con animación personalizada:
```css
.mi-elemento {
    background-image: url('images/candle.svg');
    animation: miAnimacion 5s ease-in-out infinite;
}
```

## 🎨 Personalización

Todos los SVGs están creados con gradientes y pueden ser fácilmente personalizados:

1. Abre el archivo .svg en un editor de texto
2. Busca los `<linearGradient>` o `<radialGradient>`
3. Modifica los colores en las etiquetas `<stop>`
4. Guarda y recarga el navegador

### Ejemplo:
```xml
<stop offset="0%" style="stop-color:#TU_COLOR;stop-opacity:1" />
```

## 📄 Licencia

Estos SVGs son parte del proyecto de invitación y pueden ser modificados y reutilizados según sea necesario.

---

**Tip**: Para mejor rendimiento, los SVGs están optimizados y no requieren librerías adicionales. Son compatibles con todos los navegadores modernos.
