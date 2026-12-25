# Design List — Guía de Estilos y Criterios Visuales de Lawlet

Este documento define la identidad visual, paleta cromática, tipografías y lineamientos de experiencia de usuario (UX/UI) aplicados en Lawlet para garantizar una interfaz sobria, profesional, accesible y adaptada a la práctica jurídica.

---

## 1. Paleta de Colores Principal

| Rol Semántico | Color Hex | Uso / Componente |
| :--- | :--- | :--- |
| **Primario (Azul Jurídico)** | `#1E3A8A` | Barras de navegación, botones de acción primaria, encabezados destacados. |
| **Secundario (Azul Marino Profundo)** | `#0F172A` | Fondos de barra lateral, contraste de texto principal. |
| **Acento / Éxito (Verde Esmeralda)** | `#059669` | Indicadores de estado activo, guardado exitoso, snapshots congelados. |
| **Advertencia (Ámbar Legal)** | `#D97706` | Documentos en revisión, alertas de diagnóstico pendiente. |
| **Peligro / Bloqueo (Rojo Carmesí)** | `#DC2626` | Eliminación, funciones bloqueadas por Feature Access sin plan. |
| **Fondo Base (Modo Claro)** | `#F8FAFC` | Fondo de la aplicación y paneles de lectura. |
| **Superficie / Papel** | `#FFFFFF` | Lienzo del editor de documentos, tarjetas de clientes y expedientes. |
| **Borde / Separador** | `#E2E8F0` | Líneas divisorias, bordes de tablas y paneles. |

---

## 2. Tipografía y Jerarquía

* **Fuente de Interfaz (UI)**: `Inter`, `system-ui`, `-apple-system`, `sans-serif` (legibilidad limpia en alta densidad de información).
* **Fuente del Editor Jurídico**: `Merriweather`, `Georgia`, `serif` (diseñada para lectura prolongada de textos legales formales).
* **Fuente de Variables / Código**: `JetBrains Mono`, `Consolas`, `monospace` (para visualización clara de triggers `@!var` y tokens).

---

## 3. Componentes Visuales Clave

1. **Panel Flotante de Autocompletado**:
   - Fondo: `#FFFFFF` con sombra pronunciada (`box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1)`).
   - Borde: `#CBD5E1`.
   - Elemento activo / enfocado: Fondo `#EFF6FF` con texto `#1D4ED8`.
   - Subrayado de coincidencia: `#2563EB` con grosor de 1.5px.
2. **Insignias de Estado (Badges)**:
   - *Borrador*: Fondo `#F1F5F9`, Texto `#475569`.
   - *Presentado*: Fondo `#ECFDF5`, Texto `#065F46`.
   - *Snapshot Inmutable*: Fondo `#F3E8FF`, Texto `#6B21A8`.
3. **Botón de Donación (PayPal)**:
   - Color oficial PayPal / Dorado elegante `#0070BA` o `#FFC439` con texto de alto contraste `#003087`.
