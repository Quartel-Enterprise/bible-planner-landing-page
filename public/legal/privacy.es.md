---
title: Política de Privacidad
updated: 2027-01-01
---

## 1. Introducción {#introduction}

¡Bienvenido a Bible Planner! Esta Política de Privacidad explica cómo recopilamos, usamos, almacenamos y protegemos tu información cuando utilizas nuestra aplicación (disponible en Android, iOS, macOS, Windows y Web) y nuestro sitio web. Bible Planner es desarrollado por PI Software LTDA ("nosotros"). Al usar la App, aceptas la recopilación y el uso de información de acuerdo con esta Política.

## 2. Información que Recopilamos {#information-we-collect}

### 2.1 Datos de Cuenta (Al Iniciar Sesión)

Iniciar sesión es opcional: la mayoría de las funciones funcionan sin una cuenta. Si eliges iniciar sesión con Google o Apple (a través de Supabase Auth), recopilamos:

- Nombre y correo electrónico asociados a tu cuenta de Google o Apple
- Foto de perfil (si el proveedor de inicio de sesión la proporciona)
- Proveedor de autenticación utilizado y fecha/hora de tus inicios de sesión
- Nombre de usuario y foto de perfil personalizados, si eliges editarlos en la App (la foto que subes se almacena en nuestro servicio de almacenamiento en la nube, Supabase Storage)

### 2.2 Dispositivos Conectados y Sincronización

Al iniciar sesión, Bible Planner te permite gestionar los dispositivos conectados a tu cuenta en la pantalla 'Detalles de la Cuenta'. Para ello, almacenamos:

- Nombre y modelo del dispositivo
- Fecha del último inicio de sesión en cada dispositivo
- Ubicación aproximada del dispositivo (ciudad y país), estimada a partir de la dirección IP cuando inicias sesión o abres la App. Para ello, la dirección IP se consulta en el servicio ipapi.co; guardamos solo la ciudad y el país, y no recopilamos ubicación GPS precisa

### 2.3 Datos de Uso de la Aplicación

Bible Planner almacena la siguiente información relacionada con tu uso de la aplicación:

- Progreso de Lectura: estado de lectura de libros, capítulos y versículos, y las fechas en que completaste los días del plan
- Notas Personales: notas que creas en los días del plan de lectura y en los versículos
- Anotaciones: versículos destacados (con los colores elegidos) y versículos guardados
- Favoritos y Preferencias: libros favoritos, plan de lectura seleccionado, versión de la Biblia, tema visual, colores dinámicos (Material You), idioma y apariencia de la lectura
- Episodios: hasta dónde escuchaste cada episodio, cuáles completaste y si marcaste que te gustó o no te gustó

### 2.4 Funciones con Inteligencia Artificial

La App ofrece estudios del día y del capítulo y un chat sobre la Biblia, generados por inteligencia artificial. Para ello, nuestro servidor utiliza la API de Google Gemini:

- Estudios: enviamos a Gemini el pasaje bíblico, la versión y el idioma seleccionados. El estudio generado puede reutilizarse para otros lectores del mismo pasaje, ya que no contiene datos tuyos
- Chat: enviamos a Gemini tu pregunta, los mensajes recientes de la misma conversación y, cuando lo hay, el pasaje que estás leyendo. No enviamos tu nombre ni tu correo electrónico
- Historial del chat: tus preguntas, las respuestas y los borradores no enviados se guardan en tu cuenta para que puedas continuar la conversación en cualquier dispositivo. Puedes eliminar cada conversación desde la App
- Límites de uso: registramos qué estudios desbloqueaste y cuántas preguntas hiciste, para aplicar los límites del plan gratuito
- Recomendamos no incluir en el chat datos personales sensibles, tuyos o de otras personas

### 2.5 Datos de Suscripción (Opcional)

Si eliges suscribirte a Bible Planner Pro, la compra se procesa a través de Google Play Store (Android), de Apple App Store (iOS y macOS) o, en las versiones para Windows y Web, de una página de pago operada por RevenueCat. Utilizamos RevenueCat para gestionar el estado de tu suscripción en todas las plataformas.

- No recopilamos ni almacenamos detalles de pago ni tarjetas de crédito.
- Recibimos la confirmación de la suscripción e información sobre ella, como plan, tienda y vigencia, para desbloquear las funciones Pro y permitirte gestionarla.
- RevenueCat recibe un identificador de tu cuenta de Bible Planner (o un identificador aleatorio, si no has iniciado sesión), para que la suscripción funcione en todos tus dispositivos.
- En las aplicaciones para Android, iOS y macOS, RevenueCat también puede recibir el identificador de instalación de Firebase, usado para contabilizar las compras en nuestras métricas.

### 2.6 Datos de Analítica y Diagnóstico

En las aplicaciones para Android, iOS y macOS, utilizamos Firebase Analytics, Firebase Crashlytics, Firebase Remote Config y, en las plataformas de Apple, Firebase Performance Monitoring, para entender cómo se utiliza la App, identificar fallos y mejorar tu experiencia. En la aplicación para Windows, usamos para ello Google Analytics, con un identificador aleatorio de la instalación, y Sentry, que recibe los informes de fallos. Esto incluye:

- Pantallas visitadas y acciones realizadas en la App (ej.: completar un día de lectura, abrir un plan, iniciar o completar un episodio)
- En las búsquedas, solo información como la longitud del texto buscado, nunca el texto en sí. El contenido de tus notas y de los mensajes del chat tampoco se envía a la analítica
- Informes de errores y fallos de la aplicación
- Información técnica del dispositivo: modelo, sistema operativo, versión de la App, idioma y tema
- Si eres suscriptor Pro (sin detalles de la suscripción) — usado solo para segmentar métricas de uso
- Estos datos se tratan de forma agregada y, en la mayoría de los casos, no se vinculan directamente a tu nombre o correo electrónico

En la versión Web de la App usamos Google Analytics (Firebase) solo si lo aceptas en el aviso que muestra la App. Hasta entonces, y si lo rechazas, no se carga ningún código de analítica y no se envía nada a Google Analytics. Si lo aceptas, recibe las pantallas que visitas, las acciones que realizas, si eres suscriptor Pro, información técnica de tu navegador y dispositivo, tu idioma y tu ubicación aproximada, y usa cookies (_ga y _ga_NB0EFEKLPG) con un identificador aleatorio del navegador. No las usamos para publicidad. Puedes cambiar tu elección en cualquier momento en Perfil, en «Cookies de análisis»; rechazar detiene la recopilación y borra esas cookies.

En la versión Web también enviamos informes de errores y fallos a Firebase Crashlytics, aceptes o no la analítica. Este recibe un registro cuando comienza una visita, lo que nos permite contar las visitas de cada instalación y ver en cuántas de ellas hay fallos, y, cuando algo falla, el tipo, el mensaje y la traza técnica del error, junto con la versión de la App, un identificador aleatorio de la visita y un identificador aleatorio de instalación de Firebase guardado en tu navegador. Como en cualquier solicitud web, tu dirección IP y la identificación de tu navegador (user agent) llegan a Google cuando se envían estos datos. No añadimos a estos informes tu nombre, correo electrónico ni identificador de cuenta, aunque el mensaje o la traza técnica de un error puede contener ocasionalmente información sobre ti.

### 2.7 Publicidad (Videos con Recompensa)

En Android e iOS, la App puede ofrecerte ver un video corto con recompensa para desbloquear un estudio con IA más, cuando se acaben los gratuitos, o la narración de un capítulo. Verlo es siempre opcional: también puedes suscribirte a Pro o simplemente no desbloquearlo. Los videos los muestra Google AdMob, que puede recopilar:

- El identificador de publicidad del dispositivo (Advertising ID en Android; en iOS no pedimos permiso de seguimiento, por lo que no se usa el IDFA)
- Información técnica del dispositivo, como modelo, sistema operativo, dirección IP e idioma
- Interacciones con el anuncio, como visualizaciones, clics y si se otorgó la recompensa
- Donde la ley exige consentimiento (por ejemplo, en el Espacio Económico Europeo, el Reino Unido y algunos estados de EE. UU.), pedimos tu elección mediante la plataforma de consentimiento de Google antes de mostrar cualquier anuncio; puedes cambiarla en cualquier momento en Perfil > Opciones de privacidad
- Nuestro servidor registra qué estudios y capítulos se desbloquearon y cuándo, para aplicar los límites del plan gratuito

### 2.8 Medición de Anuncios e Instalaciones

Promocionamos Bible Planner en plataformas de anuncios, como los anuncios de ChatGPT (OpenAI). Para medir si estos anuncios funcionan, utilizamos:

- En el sitio web (bibleplanner.app, no en la versión Web de la App): Google Analytics (Firebase), que registra las páginas visitadas y los clics; el píxel de medición de OpenAI y el Meta Pixel, que registran las páginas visitadas y los clics en los botones de descarga, y usan cookies propias del sitio (como __oppref y __obref) para asociar la visita al anuncio en el que se hizo clic
- En el enlace a Google Play: transmitimos los identificadores de la campaña y del clic en el anuncio, para que la App sepa de qué anuncio provino la instalación
- En la App de Android, en la primera apertura: enviamos a nuestro servidor un identificador aleatorio de la instalación, el identificador del clic en el anuncio (si existe) y tu ID de publicidad de Google (salvo que hayas desactivado la personalización de anuncios). Nuestro servidor reenvía estos datos a OpenAI, junto con la dirección IP y el tipo de dispositivo, solo para atribuir la instalación a la campaña
- Estos datos no incluyen tu nombre, correo electrónico ni el contenido de la App. Puedes restablecer o desactivar el ID de publicidad en los ajustes de Android

### 2.9 Audio de los Capítulos y Episodios

Puedes escuchar capítulos narrados y los episodios sobre los libros de la Biblia:

- La narración de los capítulos usa voces generadas por el servicio de voz de Microsoft Azure, que recibe solo el texto bíblico, sin datos tuyos. Para escuchar es necesario iniciar sesión
- Los audios y videos son entregados por Cloudflare, que procesa datos técnicos de la conexión, como la dirección IP
- Si estás en el plan gratuito, registramos qué capítulos desbloqueaste para escuchar y cuándo, para aplicar el límite diario
- Tu posición en los episodios y tus votos de me gusta o no me gusta se vinculan a tu cuenta cuando inicias sesión
- Los episodios descargados permanecen en tu dispositivo y puedes eliminarlos desde la App

### 2.10 Micrófono, Cámara y Fotos

Estos accesos son opcionales y se usan solo cuando utilizas la función:

- Micrófono y reconocimiento de voz: usados para la búsqueda por voz. El servicio de reconocimiento de tu sistema o navegador (como los de Google o Apple) convierte el habla en texto y puede procesar el audio en sus servidores. No grabamos ni almacenamos el audio
- Cámara y fotos: usadas para la foto de perfil, que se envía a nuestro almacenamiento en la nube, y para crear imágenes de versículos, con una foto tuya como fondo si lo deseas. Las imágenes de versículos se crean en tu dispositivo y solo salen de él si las compartes

### 2.11 Seguridad y Prevención de Abusos

Para confirmar que las solicitudes a nuestro servidor provienen de la App legítima, utilizamos Firebase App Check. Este recurre a Play Integrity (Android), a App Attest o DeviceCheck (Apple) y a reCAPTCHA Enterprise (Web), que analizan información técnica del dispositivo o del navegador. En Windows, nuestro servidor pregunta a Microsoft Store si la App se obtuvo allí, con un código que la tienda genera para tu cuenta de Microsoft y que no nos dice quién eres. También enviamos a nuestro servidor la versión de la App y la plataforma.

### 2.12 Datos que NO Recopilamos

Bible Planner NO recopila:

- Información de contactos de tu dispositivo
- Historial de navegación de otras aplicaciones o sitios web
- Datos biométricos (huella digital, reconocimiento facial)
- Ubicación GPS precisa
- Grabaciones de tu voz
- Datos de tarjeta o cuenta bancaria (procesados exclusivamente por las tiendas de aplicaciones o por la página de pago web)

## 3. Cómo Utilizamos tu Información {#how-we-use-your-information}

Utilizamos la información recopilada para:

- Mantener y sincronizar tu progreso de lectura, anotaciones, notas, episodios y preferencias entre dispositivos
- Autenticar tu cuenta y permitir la gestión de dispositivos conectados
- Generar los estudios con IA y las respuestas del chat que solicitas
- Entregar la narración de los capítulos y los episodios
- Entender qué episodios gustan, para mejorar los próximos
- Procesar y validar suscripciones Pro y aplicar los límites del plan gratuito
- Entender cómo se utiliza la App, corregir fallos y priorizar mejoras
- Proteger nuestros servicios contra el fraude y el uso indebido
- Mostrar, cuando tú lo elijas, videos con recompensa que desbloquean contenido
- Medir el rendimiento de nuestras campañas publicitarias
- Cumplir con obligaciones legales, cuando corresponda

## 4. Almacenamiento y Transferencia de Datos {#data-storage-and-transfers}

### 4.1 Almacenamiento Local

Tu progreso de lectura, anotaciones, notas, preferencias y descargas se almacenan localmente en tu dispositivo. En la versión Web, se guardan en el almacenamiento de tu navegador, junto con tu sesión y el identificador de instalación de Firebase usado para los informes de fallos, tu elección sobre las cookies de análisis y, si las aceptas, esas cookies (Sección 2.6); borrar los datos del sitio en el navegador los elimina. Si no inicias sesión, tu progreso, tus anotaciones y tus notas permanecen solo en tu dispositivo.

### 4.2 Sincronización en la Nube (Al Iniciar Sesión)

Al iniciar sesión, tu progreso, anotaciones, notas, favoritos, preferencias, conversaciones del chat, progreso y votos en los episodios y la lista de dispositivos conectados también se almacenan en nuestra base de datos en la nube, alojada por Supabase, para permitir la sincronización entre dispositivos. Los servidores utilizados por nuestros proveedores (como Supabase, Google, Cloudflare, RevenueCat y Sentry) pueden estar ubicados fuera de Brasil; en esos casos, adoptamos los cuidados exigidos por la legislación aplicable para proteger tus datos en transferencias internacionales.

### 4.3 Retención de Datos

Mantenemos los datos de tu cuenta mientras esté activa. Cuando eliminas tu cuenta desde la App, los datos vinculados a ella se borran de nuestra base de datos activa en el momento de la eliminación, excepto cuando la ley exija su retención. Las copias de seguridad que mantiene el proveedor de la base de datos pueden contener esos datos durante un período limitado, hasta que se reemplacen. Los registros mantenidos por terceros, como los de compras en las tiendas de aplicaciones y en RevenueCat, los datos de analítica y los informes de fallos, siguen los plazos de retención de esos servicios.

## 5. Compartición de Datos y Servicios de Terceros {#data-sharing-and-third-party-services}

Bible Planner no vende tus datos. Compartimos información solo con los servicios necesarios para el funcionamiento, la mejora y la promoción de la App:

- Supabase: autenticación de cuenta, base de datos en la nube, almacenamiento de archivos (foto de perfil), sincronización en tiempo real y ejecución de nuestro servidor
- Google Gemini: generación de los estudios con IA y de las respuestas del chat
- Microsoft Azure: generación de las voces que narran los capítulos (recibe solo el texto bíblico)
- Cloudflare: alojamiento del sitio y de la versión Web y entrega de los audios y videos
- Firebase y Google Analytics (Google): analítica, informes de fallos (Crashlytics), rendimiento, configuración remota de funciones y verificación de la App (App Check)
- Sentry: informes de fallos de la aplicación para Windows
- Microsoft Store: distribución de la aplicación para Windows y verificación de la App
- ipapi.co: estimación de la ciudad y el país a partir de la dirección IP, para la lista de dispositivos conectados
- Google AdMob: visualización de los videos con recompensa opcionales y gestión del consentimiento publicitario
- RevenueCat: gestión y validación de suscripciones (en las versiones para Windows y Web, también el pago)
- Google Sign-In y Sign in with Apple: autenticación de cuenta
- Tiendas de Aplicaciones (Apple/Google): procesamiento de pagos
- OpenAI (anuncios de ChatGPT) y Meta: medición de campañas publicitarias (visitas al sitio, clics de descarga e instalaciones atribuidas)

## 6. Tus Derechos de Privacidad {#your-privacy-rights}

De acuerdo con la Ley General de Protección de Datos de Brasil (LGPD) y otras leyes de privacidad aplicables, tienes derecho a:

- Confirmar si tratamos tus datos
- Acceder, corregir o actualizar tus datos
- Solicitar la eliminación o anonimización de tus datos personales
- Solicitar la portabilidad de tus datos
- Revocar tu consentimiento en cualquier momento
- Obtener información sobre con quién se comparten tus datos

## 7. Eliminación de Cuenta y Datos {#account-and-data-deletion}

Puedes eliminar tu cuenta directamente en la App, con la opción "Eliminar cuenta" del Perfil. La eliminación es permanente y borra de nuestros servidores tu cuenta, foto de perfil, progreso, anotaciones, notas, conversaciones y borradores del chat, registros de uso de la IA y de contenidos desbloqueados, datos de episodios, preferencias y dispositivos conectados. Las copias de seguridad y los registros de compra siguen la Sección 4.3. La eliminación no cancela la suscripción Pro: cancélala antes en la tienda o en la App, en la versión para Windows o Web, donde te hayas suscrito. Si no tienes acceso a la App, solicita la eliminación por correo a quare.software@gmail.com, indicando el correo utilizado para iniciar sesión. También puedes borrar tu progreso de lectura desde la propia App, sin eliminar la cuenta.

## 8. Privacidad de los Niños {#childrens-privacy}

Bible Planner no está dirigido a niños menores de 13 años y no recopilamos intencionalmente datos personales de niños en ese rango de edad. Si tomamos conocimiento de que hemos recopilado datos personales de un niño sin el consentimiento de sus padres o tutores, tomaremos medidas para eliminar esa información.

## 9. Seguridad {#security}

Adoptamos medidas técnicas y organizativas razonables para proteger tus datos contra el acceso no autorizado, la pérdida o la alteración. Sin embargo, ningún método de transmisión o almacenamiento electrónico es 100% seguro, y no podemos garantizar una seguridad absoluta.

## 10. Cambios a esta Política {#changes-to-this-policy}

Podemos actualizar esta Política de Privacidad periódicamente para reflejar cambios en la App o en los requisitos legales. La fecha de 'Última actualización' en la parte superior de esta página indica la versión más reciente. Recomendamos revisar esta página regularmente.

## 11. Contacto {#contact-us}

Si tienes preguntas sobre esta Política de Privacidad o deseas ejercer tus derechos de privacidad, contáctanos en quare.software@gmail.com.

> **Resumen**
>
> Bible Planner funciona sin conexión para el progreso básico de lectura y ofrece inicio de sesión opcional (Google/Apple) para sincronizar tus datos entre dispositivos y usar funciones como los estudios con IA, el chat y la narración de los capítulos. Al iniciar sesión, recopilamos tu nombre, correo electrónico, foto de perfil y la ubicación aproximada de los dispositivos conectados a tu cuenta. Las preguntas del chat son procesadas por Google Gemini y se guardan en tu cuenta hasta que las elimines. Utilizamos Firebase, Google Analytics y, en Windows, Sentry para entender el uso de la App y del sitio y corregir fallos (en la versión Web, la analítica solo si la aceptas), y medimos nuestras campañas publicitarias con los píxeles de OpenAI y Meta. Los anuncios en la App aparecen solo como videos con recompensa opcionales. No vendemos tus datos. Puedes eliminar tu cuenta y tus datos en cualquier momento desde la propia App o por correo a quare.software@gmail.com.
