# EXAMEN TEST · Inteligencia Artificial · v1.05

Aplicación web estática para realizar un examen de 50 preguntas tipo test y descargar un PDF con los resultados. Diseñada para GitHub Pages. **No hay Firebase, base de datos, cuentas, panel del profesor ni envío automático de resultados.** El alumno descarga el PDF y lo entrega por el medio indicado por el profesor.

## Qué cambia en v1.05

**Existen dos PDF distintos según el acceso a la revisión:**

1. **Sin código:** `Descargar PDF de resultados` produce una única página que identifica al alumno, grupo, fecha/hora de inicio y fin, tiempo, nota, aciertos, errores, blancos y la ampliación. **No contiene preguntas, opciones, respuestas elegidas ni soluciones.**
2. **Después de introducir el código de revisión facilitado por el profesor:** se muestra en pantalla la revisión completa y el botón principal pasa a `Descargar PDF completo (50 preguntas)`. El PDF incluye la portada de resultados y **las 50 preguntas en su orden original, las cuatro opciones originales, la elegida por el alumno, la correcta y el estado (correcta / incorrecta / sin contestar)**. Los aciertos se distinguen en verde; los errores, en rojo; los blancos, en color neutro. Contiene también la ampliación de tiempo si fue solicitada.

Después de desbloquear la corrección sigue existiendo el botón secundario `Descargar solo resumen`. El acceso a las soluciones se bloquea nuevamente cuando se recarga la página.

## Funcionamiento

1. Abrir la aplicación; introducir **nombre, apellidos y grupo**. El grupo se elige en un desplegable obligatorio **A–H**.
2. Pulsar **Aceptar**, leer las instrucciones y pulsar **Comenzar examen**.
3. Contestar 50 preguntas de cuatro opciones y una respuesta correcta cada una. Las preguntas y opciones se mezclan **independientemente**. El alumno puede navegar, borrar o cambiar respuestas.
4. La primera duración es de **30 minutos**. Al agotarse, el alumno puede finalizar o solicitar **una única ampliación de 10 minutos**. El tiempo adicional cuenta desde el minuto 30, de modo que el plazo máximo de cualquier examen es **40 minutos desde el inicio**, incluso aunque se cierre la página. No se pueden modificar respuestas mientras se está eligiendo la ampliación. Si no se acepta, el examen se da por finalizado a los 30 minutos. Si se acepta, se registra la ampliación y se permiten respuestas hasta el minuto 40.
5. Cuando finaliza se calcula la nota: **acierto +0,20; error −0,05; blanco 0; mínimo 0 y máximo 10**. El alumno ve sus datos y el resumen, sin las soluciones. Descarga el PDF y lo entrega manualmente.
6. El código de revisión permite consultar la revisión y descargar el **PDF completo de corrección**.

### Banco de preguntas

El banco contiene **exactamente 50 preguntas**, con 200 opciones. Se mantienen los cambios pedagógicos de las preguntas **15, 29, 31 y 49** aprobados para la versión 1.03.

El orden original del banco está conservado en `data/questions.json`. También está incorporado en `index.html` para evitar que la interfaz deje de funcionar al abrir un único archivo local. En GitHub Pages, la aplicación intenta leer el JSON de forma opcional, sin impedir que funcione si esa lectura falla. Si modificas el banco para una futura evaluación, es conveniente actualizar **ambas copias** para que los usos locales y en GitHub coincidan.

### Recuperación

Se guarda en el navegador local del alumno el intento, su orden aleatorio, respuestas, datos y tiempos. Si se recarga o se cierra la página, puede retomarse en ese **mismo navegador, dispositivo y origen** si aún hay tiempo. El reloj sigue corriendo desde la hora real de inicio. Un intento finalizado no se puede modificar.

La versión 1.05 intenta **recuperar los intentos locales válidos de v1.04** sin perder sus respuestas, incluso si estaban terminados.

## Cómo publicarla en GitHub Pages

1. Descarga y descomprime `EXAMEN_TEST_v1.05_GITHUB.zip`.
2. Sube **el contenido de la carpeta descomprimida** al directorio raíz del repositorio de GitHub, no solo el ZIP.
3. En el repositorio, entra en **Settings → Pages** y publica desde la rama `main`, carpeta `/ (root)`.
4. Abre la URL pública. Si aparece una edición anterior, fuerza la recarga con **Ctrl + Mayús + R**. El Service Worker se actualiza al cambiar de versión.

Archivos:
- `index.html`: aplicación completa, sin dependencias externas, con preguntas integradas y generación local del PDF.
- `data/questions.json`: copia editable del banco de 50 preguntas.
- `sw.js`: caché de archivos públicos para acceso sin conexión después de la primera carga.
- `test.html`: copia íntegra del examen para pruebas manuales.
- `README.md`: documentación de uso e instalación.

El archivo `EXAMEN_TEST_v1.05_HTML_INDEPENDIENTE.html` se entrega también por separado; contiene la aplicación completa. **Hay que descargarlo y abrirlo con Chrome, Edge o Firefox. La vista previa de HTML de ChatGPT puede bloquear JavaScript.**

## Límites y privacidad

- Ningún dato del alumno, respuestas, nota ni PDF se envía automáticamente a servidores externos. No se usa Firebase ni analítica. La consulta `fetch` opcional lee un recurso **público del mismo repositorio**, no envía datos del examen.
- El progreso se guarda en `localStorage` del navegador. Borrar los datos del sitio, cambiar de navegador o dispositivo puede eliminarlo.
- **El código de revisión no es un mecanismo de seguridad fuerte:** al no existir backend, una persona con conocimientos técnicos puede inspeccionar los archivos y localizar las respuestas y el código. Este diseño es adecuado como barrera práctica de uso habitual, no como examen invulnerable a trampas.
- Un usuario técnicamente avanzado también puede alterar su almacenamiento local o la hora del dispositivo, y el PDF descargado no incorpora una firma digital que garantice que no fue modificado.
- No se pueden recibir PDF automáticamente: los estudiantes deben enviarlos manualmente.

## Pruebas realizadas

Se comprobó en Chromium (con carga controlada del HTML por restricciones de navegación del entorno) la identificación, inicio, aleatorización, elección y borrado de respuestas, recuperación local, puntuación de 40 aciertos y 10 errores (7,50), bloqueo con código incorrecto, desbloqueo con código correcto, PDF resumen de una página, PDF completo de 50 preguntas y 200 opciones, ampliación de 10 minutos, rechazo de ampliación y diseño móvil. El PDF se abrió y verificó con un lector PDF independiente.

La publicación real en tu repositorio y su comportamiento con la caché histórica deben verificarse en el propio GitHub Pages.
