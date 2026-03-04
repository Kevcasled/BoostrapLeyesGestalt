# Leyes de la Gestalt en Diseño Web

Autor: Kevin Castellon
Modulo: M9 - Disseny d'Interficies Web
Curso: 2DAW
Centre: Centre d'Estudis Monlau

---

## Descripcion

Pagina educativa que explica las ocho leyes de la Gestalt aplicadas al diseno de interfaces web. Cada ley incluye un parrafo explicativo y un ejemplo visual interactivo. Construido con Bootstrap 5 y CSS personalizado, sin dependencias adicionales.

---

## Leyes representadas

1. Proximidad - Los elementos cercanos se perciben como grupo.
2. Semejanza - Los elementos con caracteristicas visuales compartidas se perciben como relacionados.
3. Continuidad - El ojo sigue lineas o secuencias de elementos de forma natural.
4. Cierre - El cerebro completa formas incompletas automaticamente.
5. Figura-fondo - El ojo separa objetos del fondo basandose en contraste y posicion.
6. Simetria y orden (Pragnanz) - Preferimos formas simples, equilibradas y simetricas.
7. Region comun - Los elementos dentro de un area delimitada se perciben como grupo.
8. Destino comun - Los elementos que se mueven en la misma direccion se perciben como grupo.

---

## Ejemplos visuales

| Ley | Ejemplo implementado |
|-----|----------------------|
| Proximidad | Tres grupos de puntos separados por un espacio mayor entre grupos |
| Semejanza | Cuadrados alternando entre gris y morado; los del mismo color se agrupan mentalmente |
| Continuidad | Secuencia de puntos con animacion encadenada que el ojo sigue como linea |
| Cierre | Circulo con un sector transparente y triangulo con una muesca; se perciben completos |
| Figura-fondo | Circulo grande (fondo) con circulo pequeno interior (figura) en contraste |
| Simetria | Cuadricula 3x3 con patron en cruz; la disposicion simetrica facilita la comprension |
| Region comun | Dos contenedores con borde discontinuo, cada uno agrupa elementos distintos |
| Destino comun | Tres flechas animadas moviendose juntas hacia la derecha |

---

## Efecto Parallax

Aplicado en tres secciones:

- Semejanza (seccion 2): fondo con background-attachment fixed.
- Cierre (seccion 4): fondo con background-attachment fixed.
- Simetria (seccion 6): fondo con background-attachment fixed.

En cada caso se superpone una capa semitransparente (rgba 0,0,0,0.5) para garantizar la legibilidad del texto. En moviles el efecto fijo se desactiva automaticamente (background-attachment scroll) para evitar problemas de rendimiento en iOS.

---

## Accesibilidad

- Jerarquia de titulos: H1 en el hero, H2 para cada ley.
- Contraste: el texto blanco sobre fondos parallax esta protegido por un overlay oscuro. El resto sigue los colores del sistema Bootstrap.
- Alternativas al color: todos los ejemplos visuales tienen role="img" y aria-label descriptivo para lectores de pantalla. Los elementos decorativos internos llevan aria-hidden="true".
- Scroll suave: activado mediante scroll-behavior smooth en CSS.
- Offset de navbar: las secciones tienen scroll-margin-top de 70px para que el titulo no quede oculto bajo la barra fija al navegar por anclajes.
- Scrollspy: activo mediante data-bs-spy="scroll" en el body.
- Cierre del menu en movil: al pulsar un enlace de navegacion en pantallas pequenas, el menu se cierra automaticamente.

---

## Tema visual

- Color principal: #6366f1 (indigo suave), aplicado como variable CSS --primary-color.
- Radio de borde: 12px como variable CSS --border-radius.
- Modo oscuro: implementado con el sistema de color modes de Bootstrap 5 (data-bs-theme). El usuario puede alternar entre claro y oscuro con el boton de la navbar. La preferencia se guarda en localStorage.
- Tipografia: tipografia del sistema (Bootstrap por defecto).

---

## Despliegue

Sitio estatico desplegado en Vercel (HTML + CSS + JS sin compilacion).

Pasos realizados:
1. Repositorio subido a GitHub.
2. En Vercel: New Project > Import Git Repository > seleccionar el repo.
3. Build Command dejado vacio (sitio estatico).
4. Vercel genera una URL publica del tipo https://nombre-proyecto.vercel.app.

---

## Estructura del proyecto

```
BoostrapLeyesGestalt/
|-- index.html
|-- styles.css
|-- script.js
|-- README.md
|-- media/
    |-- pawel-czerwinski-5mhH4db_79I-unsplash.jpg
    |-- photo-1760659391924-86d657118008.avif
```
