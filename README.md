# Proyecto-Final-Front-End-CV
Este repositorio contiene la actividad final de la materia de Diseño Front-End del estudiante Victor Javier Jurado Sanchez Jr.

¿De qué trata?
Este proyecto es un sitio web estático en español que presenta un currículum y portafolio profesional en dos versiones: una base y otra extendida. No requiere una aplicación de servidor para mostrar el contenido.

Funcionalidades
- Presenta perfil, intereses, experiencia y proyectos, formación, habilidades, certificaciones, herramientas y datos de contacto.
- Permite cambiar entre la versión base y la extendida.
- Genera la mayor parte del contenido desde un archivo de datos común, para mantener ambas versiones alineadas.
- Incluye diseño adaptable a pantallas pequeñas y grandes.
- Ofrece modo oscuro y controles para reproducir, pausar y detener música ambiental.
- Muestra enlaces relacionados con algunos proyectos.
- Incluye formularios de contacto visuales. Actualmente no envían mensajes a un servicio; al enviarlos muestran un aviso.

Estructura del proyecto
PLANTILLA_BASE/
|-- Plantilla.html          Página base del currículum.
|-- Extendido.html          Página extendida, diseñada con Bootstrap.
|-- css/
|   |-- style.css           Estilos de la página base.
|   |-- extendido.css       Estilos de la página extendida.
|-- js/
|   |-- cv-data.js          Datos compartidos del currículum y portafolio.
|   |-- base.js             Inserta los datos en la página base.
|   |-- app.js              Inserta los datos en la página extendida.
|   |-- settings.js         Controla ajustes, tema oscuro y música.
|-- bootstrap/
|   |-- bootstrap.min.css   Estilos locales de Bootstrap 5.3.9.
|   |-- bootstrap.bundle.min.js
|   |-- LICENSE             Licencia de Bootstrap.
|-- IMG/                    Recursos gráficos, de audio y documentos del sitio.

Cómo abrirlo
Abre Plantilla.html en un navegador para ver la página base. Desde ahí puedes ir a la versión extendida. El proyecto utiliza archivos locales y no incluye un proceso de compilación.
