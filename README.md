# Valentina Hernandez Portafolio

intencional.

🅰️ SISTEMA TIPOGRÁFICO

Tipografías

Headings

DM Serif Display Italic

Body

Open Sans

Escala

--h1: clamp(52px, 7vw, 84px);
--h2: clamp(34px, 4vw, 48px);
--h3: 22px;

--body-lg: 18px;
--body: 16px;
--body-sm: 14px;

Jerarquía

H1

Solo usado en Hero

 serif italic

 protagonista visual

 máximo 2 líneas

H2

Títulos de sección

Body

Open Sans regular
line-height 1.6–1.7

🎨 COLORES

Fondo global

background: #0D0515;

Contenedores claros

background: #F7F7FD;

Texto

--text-primary: #1A1A1A;
--text-secondary: rgba(0,0,0,0.65);

--text-primary-dark: #FFFFFF;
--text-secondary-dark: rgba(255,255,255,0.75);

Gradiente de marca

Usar SOLO en:

 botones primarios,

 pequeños detalles,

 underline activo navbar.

linear-gradient(90deg, #7679EE, #9B77ED)

🧭 NAVBAR

Objetivo

Navbar flotante tipo iPhone:

 elegante,

 ligera,

 clara.

Layout

[ LOGO ]   [ MENU ]   [ ES/EN ]   [ CTA ]

Menú

 Inicio

 Proyectos

 Sobre mí

 Cómo trabajo

CTA:
“Hablemos”

Estilo

Glassmorphism suave:

background: rgba(255,255,255,0.08);
backdrop-filter: blur(20px);
border-radius: 999px;

Comportamiento

 fixed top

 scroll suave

 active state por sección

 scroll smooth al hacer click

Motion

MUY SUTIL:

opacity: 0 → 1
translateY: -8px → 0
duration: 0.4s

🌐 IDIOMA

OBLIGATORIO:

 Español

 Inglés

Implementar:

 toggle ES | EN

 sin reload

 detectar idioma navegador inicialmente

🦸 HERO

Objetivo

Comunicar:

 quién eres,

 qué haces,

 por qué importas.

En menos de 5 segundos.

📐 LAYOUT

[ TEXTO ]
[ ELEMENTO VISUAL ]

Desktop:
2 columnas

Mobile:
1 columna

🧾 CONTENIDO

Rol

Diseñadora de producto · UX/UI

Nombre

Valentina Hernández

Frase

Diseño productos que las personas comprenden, adoptan y quieren usar.

EN:
I design products people understand, adopt, and actually use.

CTAs

Primario:
Ver proyectos

Secundario:
Descargar CV

🎨 VISUAL DERECHO

Usar:

 gráfico hero,
o

 logo animado suavemente.

🎬 MOTION

NO usar animaciones complejas.

Solo:

 fade,

 translateY suave,

 float mínimo en gráfico.

Ejemplo:

opacity: 0 → 1
translateY: 12px → 0
duration: 500ms

📂 PROYECTOS

Objetivo

Mostrar proyectos rápidamente y permitir profundizar sin salir de la página.

Mantener overlay lateral.

📐 GRID

Desktop:

[ grande ] [ mediana ]
[ mediana ] [ grande ]

Mobile:
1 columna.

🧩 CARDS

Cada card debe incluir:

 categoría,

 título,

 descripción corta,

 CTA “Ver más”.

🎨 ESTILO

Cards premium minimalistas:

border-radius: 24px;
overflow: hidden;
background: rgba(255,255,255,0.04);

Hover:
MUY suave.

📖 OVERLAY LATERAL

Mantener

El overlay sí permanece porque:

 mejora narrativa,

 mantiene contexto,

 se percibe profesional,

 muestra pensamiento UX.

📐 ESTRUCTURA

[ Header ]
[ Hero visual ]
[ Resumen ]
[ Reto ]
[ Mi rol ]
[ Proceso ]
[ Resultado ]

🎨 ESTILO

background: #F7F7FD;
max-width: 720px;
padding: 40px;

🎬 MOTION

Simple:

slide-in lateral
duration: 0.4s

Sin efectos exagerados.

♿ UX OVERLAY

OBLIGATORIO:

✔ ESC cierra
✔ click afuera cierra
✔ scroll interno
✔ focus trap
✔ mantener posición del grid

👤 SOBRE MÍ

Objetivo

Comunicar:

 experiencia,

 enfoque,

 criterio,

 personalidad profesional.

📐 LAYOUT

[ FOTO ]
[ CONTENIDO ]

Desktop:
2 columnas.

Mobile:
1 columna.

🧾 CONTENIDO

Eyebrow

Sobre mí

Headline

Diseño con intención.

Descripción

Usar versión resumida:
máximo 2 párrafos.

🧩 TABS

Mantener tabs:

 Experiencia

 Estudios

 Habilidades

 Herramientas

Eliminar:

 exceso de contenido,

 bloques largos.

🎬 MOTION

Solo:

 fade,

 translateY,

 transición simple tabs.

💡 CÓMO TRABAJO

Mantener esta sección

Porque comunica pensamiento estratégico.

📐 ESTRUCTURA

3 bloques:

 Entender antes de diseñar

 Diseñar para generar valor

 Construir para escalar

🎨 ESTILO

Cards simples:

 fondo claro,

 icono minimal,

 texto corto.

🎬 MOTION

Hover sutil únicamente.

🧱 FOOTER

Contenido

¿Tienes un proyecto en mente?
Hablemos.

Disponible para proyectos freelance y posiciones remotas.

Email
LinkedIn
Teléfono

📱 RESPONSIVE

OBLIGATORIO:

 mobile-first,

 tipografía legible,

 spacing consistente,

 targets ≥ 44px.

♿ ACCESIBILIDAD

✔ contraste WCAG
✔ focus visible
✔ navegación teclado
✔ alt text imágenes
✔ overlays accesibles

🚫 ELIMINAR DEL MVP

❌ Splash screen
❌ Parallax complejo
❌ Motion avanzado
❌ Glow dinámico complejo
❌ Progress bars
❌ Scroll indicators complejos
❌ Animaciones innecesarias
❌ Efectos visuales excesivos
❌ Transiciones largas

🎯 RESULTADO ESPERADO

Un portafolio que se perciba:

 claro,

 elegante,

 maduro,

 estratégico,

 premium,

 profesional,

 fácil de navegar,

 alineado con estándares europeos de producto.

NO debe sentirse:

 experimental,

 sobre diseñado,

 pesado,

 lento,

 excesivamente visual

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4f23fe04-e02d-4d35-b03a-53a3cf5dbbaf).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
