# Guía rápida de estilos

Los estilos ya no están concentrados en un solo archivo. Cada página carga únicamente su hoja de estilos, además de los estilos comunes que necesita.

## Qué archivo editar

| Archivo | Qué controla |
|---|---|
| `base.css` | Colores globales, tipografía, reinicio y contenedor general de las páginas. |
| `portada.css` | Tarjeta, textos y botón de la portada. |
| `pantalla-1.css` | Tarjetas de Meri/Kito, carta, marco floral, fotos y enredaderas. |
| `pantalla-2.css` | Carrusel, tarjetas de razones y sus detalles visuales. |
| `pantalla-3.css` | Cielo nocturno, constelación, estrellas y flor central. |
| `pantalla-4.css` | Paisaje, nubes, tarjetas de canciones, lluvia y karaoke. |
| `navegacion.css` | Barra inferior compartida: Atrás, indicador de página y Siguiente. |
| `efectos.css` | Globos, partículas de la portada, destellos y brillos decorativos generales. |

## Personalizar rápidamente

### Barra inferior
Edita las variables al inicio de `navegacion.css`:
- `--navigation-background`: fondo de la barra.
- `--navigation-border`: borde.
- `--navigation-text`: texto e indicador.
- `--navigation-next`: color de Siguiente.
- `--navigation-shadow`: sombra.

### Globos y partículas de la portada
En `js/script.js`:
- `colors`: colores de los globos.
- `balloonCount`: cantidad de globos.
- `size`: tamaño aleatorio de los globos.
- En `setupBirthdayParticles()`, `number.value` controla la cantidad de partículas; `color.value`, sus colores; `size.value`, su tamaño; y `move.speed`, su velocidad.

Los acabados visuales de los globos están en `efectos.css`.

### Flores del carrusel
En `js/pantalla-2.js` puedes modificar la lista `flowers`, la lista `colors`, el tamaño de fuente y el número inicial del ciclo `for`.

### Estrellas y cometas
En `js/pantalla-3.js`, busca `length: 42` para la cantidad de estrellas pequeñas y `scheduleComet` para la frecuencia de los cometas. Los estilos están en `pantalla-3.css`.

### Canciones y lluvia nocturna
- Canciones, mensajes y tiempos del karaoke: `js/pantalla-4.js`.
- Apariencia de la lluvia, nubes y paisaje: `pantalla-4.css`.
- Cantidad de gotas de tsParticles: busca `number: { value: 64` en `js/pantalla-4.js`.

## Importante
No borres los enlaces `<link rel="stylesheet">` del HTML si no vas a sustituirlos. Si cambias un archivo CSS, normalmente no necesitas tocar JavaScript. Para comprobar cambios publicados, recarga la página con **Ctrl + F5**.
