# 🎨 Guía de Diseño Visual

## Concepto del Diseño

La invitación digital está inspirada en el estilo de acuarela con elementos de Primera Comunión, utilizando una paleta de colores suaves en azul, verde y dorado que transmite:

- **Serenidad**: Azules suaves como el cielo
- **Naturaleza**: Verdes de eucalipto y follaje
- **Sacralidad**: Dorados para elementos litúrgicos
- **Pureza**: Blancos y cremas

## 🌸 Jerarquía Visual

### Hero Section (Primera Impresión)
```
┌─────────────────────────────────────┐
│   🌿    Gracias por celebrar    🌿  │
│                                     │
│         Iker & Ari                  │
│       25-07-2026                    │
│                                     │
│              ↓                      │
└─────────────────────────────────────┘
```

**Elementos**:
- Ramas florales flotantes a los lados
- Texto en fuente cursiva (Dancing Script)
- Nombres en fuente decorativa (Pacifico)
- Fondo degradado azul-crema suave

### Sección de Invitación
```
┌─────────────────────────────────────┐
│         🕯️            🕯️             │
│    ┌─────────────────────┐          │
│    │   Estimado Invitado │          │
│    │   ¡Los esperamos!   │          │
│    │        1 PASE       │          │
│    │  [Confirmar Asist.] │          │
│    └─────────────────────┘          │
│              ⚱️                      │
└─────────────────────────────────────┘
```

**Elementos**:
- Velas en las esquinas superiores
- Cáliz como símbolo central de fondo
- Card con borde azul claro
- Botones en colores primarios

## 🎭 Animaciones y Efectos

### Animaciones Sutiles
Todas las animaciones son suaves y no distraen:

1. **Flotación** (floatGentle)
   - Elementos: Ramas florales en esquinas
   - Duración: 6 segundos
   - Movimiento: 8px vertical

2. **Parpadeo de velas** (candleFlicker)
   - Elementos: Velas decorativas
   - Duración: 3 segundos
   - Efecto: Cambio leve de opacidad

3. **Rotación** (rotateGentle)
   - Elementos: Cruz central
   - Duración: 20 segundos
   - Efecto: Rotación completa muy lenta

4. **Balanceo** (swayEucalyptus)
   - Elementos: Ramas de eucalipto
   - Duración: 10 segundos
   - Efecto: Movimiento lateral suave

### Interactividad

**Efectos Hover**:
- Cards: Elevan 5px con sombra aumentada
- Botones: Cambio de color y elevación 2px
- Links: Transición de color suave

**Transiciones**:
- Todas las transiciones usan `ease` para suavidad
- Duración estándar: 0.3s

## 📐 Espaciado y Proporción

### Grid System
```css
Contenedor máximo: 1200px
Padding lateral: 20px
Gap entre cards: 2rem (32px)
Secciones padding: 80px vertical
```

### Tamaños de Fuente
```
Hero title: 5rem → 3rem → 2.5rem (desktop → tablet → mobile)
Section h2: 3.5rem (Great Vibes)
Texto normal: 1rem (Quicksand)
Subtítulos: 1.1-1.3rem
```

## 🎨 Paleta de Colores Completa

### Colores Principales
```css
--primary-color: #7BA5D6    /* Azul suave principal */
--secondary-color: #9DC3E6  /* Azul claro secundario */
--accent-color: #A8BCA1     /* Verde suave */
```

### Colores Decorativos
```css
--floral-blue: #8AB8E6      /* Azul de flores */
--floral-green: #B8C5A8     /* Verde de hojas */
--cream-bg: #FDFCF9         /* Fondo crema */
```

### Colores de Elementos SVG

**Dorados (Litúrgicos)**:
- `#D4AF37` - Principal
- `#F4E4C1` - Claro
- `#B8941E` - Oscuro

**Verdes (Naturaleza)**:
- `#A8BCA1` - Claro
- `#8FAF7E` - Medio
- `#7A9B6E` - Oscuro

**Azules (Flores)**:
- `#8AB8E6` - Principal
- `#9DC3E6` - Claro
- `#7BA5D6` - Medio

## 🖼️ Composición de Secciones

### Pattern de Decoración Estándar
```
┌─────────────────────────────────────┐
│ 🌿                             🌿   │ ← Ramas florales
│                                     │
│           TÍTULO                    │
│                                     │
│        [Contenido]                  │
│                                     │
│  🌿                           🌿    │ ← Decoración adicional
└─────────────────────────────────────┘
```

### Layers (Z-index)
```
Modal: 1000
Hero content: 2
Decoraciones: 0-1
Overlay: 1
Background: -1
```

## 📱 Diseño Responsive

### Breakpoints
```css
Desktop: > 768px
  - Todas las decoraciones visibles
  - Grid de 2-3 columnas
  - Decoraciones a opacidad completa

Tablet: ≤ 768px
  - Decoraciones reducidas 50-70%
  - Grid de 1-2 columnas
  - Opacidad reducida

Mobile: ≤ 480px
  - Decoraciones hero y centrales ocultas
  - Grid de 1 columna
  - Solo decoraciones de esquina a 5% opacidad
```

### Estrategia Mobile-First
1. Contenido primero
2. Decoraciones secundarias
3. Mantener legibilidad
4. Reducir peso visual

## 🎯 Principios de Diseño

### 1. Minimalismo Elegante
- Espacios en blanco generosos
- No sobrecargar con decoraciones
- Cada elemento tiene propósito

### 2. Jerarquía Clara
- Título > Subtítulo > Contenido
- Visual guía el ojo naturalmente
- CTA (Call to Action) destacado

### 3. Consistencia
- Mismo border-radius (15-20px)
- Sombras uniformes
- Espaciado consistente

### 4. Accesibilidad
- Contraste adecuado (texto oscuro en fondos claros)
- Tamaños de fuente legibles
- Botones grandes para móvil (min 44px)

## 🌟 Elementos Destacados

### Cards con Personalidad
```css
Características:
- Background blanco
- Border 2px colored
- Border-radius 15-20px
- Sombra suave (rgba)
- Hover: elevación + sombra aumentada
```

### Botones con Estilo
```css
Primario:
- Relleno azul (#7BA5D6)
- Texto blanco
- Hover: más claro (#8AB8E6)

Secundario:
- Outline azul
- Texto azul
- Hover: relleno azul
```

## 🎨 Tips de Personalización

### Para cambiar el tema general:
1. Modifica los colores en `:root` (styles.css)
2. Actualiza `dressCode.colors` en config.js
3. Si quieres, edita los SVGs con nuevos colores

### Para agregar más decoraciones:
1. Crea nuevos SVGs o usa los existentes
2. Agrégalos en HTML con clase específica
3. Estiliza en CSS con animación
4. Asegura responsive behavior

### Para cambiar fuentes:
1. Importa nuevas fuentes en index.html
2. Actualiza font-family en:
   - body (texto general)
   - h1-h6 (títulos)
   - .event-name (nombre principal)

## 📊 Balance Visual

```
Decoración: 20%
Espacio blanco: 30%
Contenido: 40%
Imágenes: 10%
```

Este balance mantiene el sitio:
- ✅ Ligero visualmente
- ✅ Fácil de navegar
- ✅ Elegante sin sobrecarga
- ✅ Rápido de cargar

---

**Recuerda**: Menos es más. Cada elemento decorativo debe sumar al diseño, no distraer del contenido principal.
