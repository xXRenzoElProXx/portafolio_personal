# Portafolio web - Renzo Crisanto

Portafolio personal de Renzo Crisanto, estudiante de Ingeniería de Software en la Universidad San Ignacio del Loyola. Presenta su experiencia en soporte de TI y gestión técnica, formación, habilidades y medios de contacto.

## Stack

- React 19
- Vite
- CSS personalizado
- Montserrat Variable

## Desarrollo

```bash
npm install
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
```

## Información del perfil

- Experiencia: Practicante de Oficina Técnica - OTC en ZWEI Hunde Ingenieros SAC (agosto a diciembre de 2025).
- Educación: Ingeniería de Software en la Universidad San Ignacio del Loyola (2022 - actualidad).
- Tecnologías: JavaScript, Java, C++, MySQL, SQL Server, HTML, CSS, React, Bootstrap y Tailwind.
- Idiomas: Castellano nativo e inglés intermedio.
- Contacto: renzocrisanto2023@gmail.com · +51 938 755 228.

## Rediseño visual

- **Tipografía:** Sora (títulos), Instrument Sans (texto) y JetBrains Mono (detalles técnicos), instaladas con `@fontsource-variable`.
- **Iconos:** Font Awesome Free (`@fortawesome/fontawesome-free`).
- **Temas:** modo claro y oscuro (`data-theme` en `<html>`), con preferencia guardada y respeto por el tema del sistema. Los colores viven en variables CSS al inicio de `src/styles.css`.
- **Movimiento:** scroll con inercia (solo mouse), fondo aurora con partículas, indicadores deslizantes, botones magnéticos, revelado al hacer scroll y transición circular al cambiar de tema. Las animaciones completas se activan al cargar y permanecen activas; no hay un control manual de movimiento.
- **Datos:** el contenido sigue en `src/pages/*.json` y en las constantes de `src/main.jsx` (`stats`, `journey`, `EMAIL`, `PHONE`, `WHATSAPP`).

Comandos: `npm install`, `npm run dev`, `npm run build`.

## Rendimiento

El scroll y las animaciones están optimizados para no recalcular estilos de toda la página en cada cuadro:

- Los efectos ligados al scroll o al mouse (barra de progreso, parallax, brillo del cursor) escriben estilos directamente en pocos elementos, **no** en variables CSS de `:root`.
- El canvas de partículas limita su resolución, agrupa las líneas en pocos trazos, usa distancias al cuadrado y baja de frecuencia mientras haces scroll.
- El fondo usa degradados radiales en lugar de filtros `blur` grandes, y solo la barra superior usa `backdrop-filter`.
- Medición en un perfil de Chrome durante un scroll: ~97 % menos tiempo en cálculo de estilos y ~72 % menos trabajo total.

## Aparición al hacer scroll

Los bloques entran con animación al llegar a la pantalla (`useSoftScroll` en `src/main.jsx` y reglas `.rv` al final de `src/styles.css`). Cada grupo tiene su variante (`data-rv`): `up`, `left`, `right`, `zoom`, `pop` y `fade`. Los que entran a la vez se escalonan de izquierda a derecha y las animaciones completas están activas desde la carga.
