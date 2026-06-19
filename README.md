# ProyectaPro - Mockup de Plataforma

Este es el mockup interactivo de la plataforma digital para la formulación de proyectos de inversión pública e IOARR.

## Descripción

El proyecto consiste en la creación de una plataforma digital orientada a profesionales, estudiantes y organizaciones que requieren aprender, elaborar o recibir acompañamiento para el llenado de documentación técnica relacionada con proyectos de inversión pública.

La propuesta de valor es transformar el conocimiento experto tradicional en un servicio digital accesible, escalable y disponible bajo demanda.

## Vistas Incluidas en el Mockup

1. **Landing Page (`/`):** Presenta la propuesta de valor y los planes de suscripción (Estudiante, Profesional, Corporativo). Incluye modal de inicio de sesión.
2. **Dashboard (`/dashboard`):** Panel de control simulado con estadísticas del usuario y proyectos recientes.
3. **Workspace (`/workspace`):** Editor del proyecto con:
   - Panel de navegación lateral por secciones (Resumen, Identificación, Formulación, Evaluación).
   - Tooltips interactivos con guías normativas para cada campo.
   - Simulación de un asistente de IA que autocompleta/mejora campos específicos.
   - Panel lateral desplegable con un Mentor Experto (chat 24/7).
4. **Biblioteca de Formatos (`/templates`):** Vista para buscar y filtrar plantillas disponibles según el nivel de suscripción.
5. **Mi Equipo (`/team`):** Vista para la gestión colaborativa y de roles incluida en el plan Corporativo.

## Tecnologías Utilizadas

- **React 19**
- **TypeScript**
- **Vite** (Herramienta de construcción)
- **Tailwind CSS v4** (Estilos y diseño UI)
- **React Router v7** (Navegación entre vistas)
- **Lucide React** (Iconografía)

## Instrucciones para Ejecutar

Para correr este mockup en tu computadora local:

1. Abre una terminal y navega hasta la carpeta `app`:
   ```bash
   cd app
   ```
2. (Opcional) Si aún no lo has hecho, instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abre tu navegador en la URL que indique la consola (generalmente `http://localhost:5173/`).
