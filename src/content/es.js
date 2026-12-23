// Todo el texto en español. Tiene las mismas claves que src/content/en.js; una prueba lo comprueba.

const es = {
  lang: "es",
  role: "Desarrollador full stack",

  ui: {
    skip: "Ir al contenido",
    nav: { about: "Sobre mí", work: "Trabajos", plans: "Planes", contact: "Contacto", resume: "Currículum" },
    navLabel: "Principal",
    switchTo: "English",
    switchLabel: "Read this page in English",
    newTab: "se abre en otra pestaña",
    profiles: "Perfiles",
    emailMe: "Correo",
    footer: "Hecho con React, Three.js y Motion. Diseñado y escrito en Filadelfia.",
    download: "Descargar mi currículum",
    viewResume: "Ver currículum",
    downloadPdf: "Descargar currículum (PDF)",
    seeCode: "Ver el código en GitHub",
    codePrivate: "El código es privado porque es de un proyecto para un cliente. Puedo mostrártelo en una llamada.",
    visitLive: "Visitar el sitio",
    readCase: "Ver el caso completo",
    backToWork: "Todos los trabajos",
    nextProject: "Siguiente proyecto",
    pauseMotion: "Pausar movimiento",
    playMotion: "Reanudar movimiento",
    verify: "Verificar esta credencial",
    about: "Sobre",
  },

  home: {
    availability: "Abierto a empleo, Filadelfia o remoto",
    title: "Páginas web que tu negocio maneja solo.",
    lead: "Sitios rápidos en español, inglés o los dos, con un panel opcional para cambiar precios, fotos y promociones tú mismo.",
    byline: "Desarrollador full stack en Filadelfia. Construyo sitios y apps con React y Next.js, en español e inglés. Experiencia en soporte técnico y examen CompTIA A+ Core 1 aprobado.",
    bylineShort: "Desarrollador React, Next.js y Node.js en Filadelfia. Soporte técnico, bilingüe.",
    photoAlt: "Geovany Cardoza Vélez",
    logoAlt: "La marca DevGio, una G trazada por nueve puntos, armada en 3D",
    doorsLabel: "Escoge qué te trae por aquí",
    doors: {
      business: { title: "Tengo un negocio", text: "Páginas, apps y logos, planes y precios, y los sitios que he hecho." },
      hiring: { title: "Contrátame", text: "Destrezas, proyectos y currículum: React, Next.js y Node.js." },
    },

    timeLabel: "Filadelfia",
    workTitle: "Trabajos seleccionados",
    workLead: "Páginas que hoy funcionan para salones en Puerto Rico y una repostería en Filadelfia, cada una con su propio panel.",
    allWork: "Ver todos los trabajos",
    business: {
      title: "Para negocios",
      intro: "Para salones, reposterías y otros negocios locales: una página que te trae citas y pedidos, con un panel opcional para cambiar precios, fotos y promociones tú mismo.",
      servicesTitle: "Lo que hago",
      serviceGroups: [
        {
          title: "Construir",
          items: [
            { title: "Páginas web", text: "Sitios rápidos en español, inglés o los dos, con un panel opcional para cambiar precios, fotos y promociones." },
            { title: "Aplicaciones web y SaaS", text: "Portales de clientes, paneles y productos por suscripción con inicio de sesión, pagos y base de datos." },
            { title: "Pedidos y tiendas en línea", text: "Menús, catálogos y pagos en línea, o pedidos que llegan completos a WhatsApp." },
            { title: "Asistentes de IA y automatización", text: "Asistentes de chat que conocen tu negocio, y flujos que conectan las apps que ya usas." },
          ],
        },
        {
          title: "Marca y búsqueda",
          items: [
            { title: "Logos e identidad de marca", text: "Un logo construido sobre una retícula, colores, tipografía y una guía corta, con archivos para imprimir y para la web." },
            { title: "Impresos y gráficos para redes", text: "Volantes, tarjetas de presentación, tarjetas con QR y publicaciones del tamaño correcto." },
            { title: "Búsqueda y presencia en Google", text: "Perfil de Negocio en Google, Search Console, datos estructurados y un sitio rápido que Google entiende." },
          ],
        },
      ],
      plansTeaser: "Cuatro planes con alcance por escrito y precio fijo, desde una página inicial hasta citas y pagos en línea.",
      plansLink: "Ver planes y precios",
      processTitle: "Así va un proyecto",
      process: [
        { title: "Hablamos", text: "Una llamada o un mensaje corto sobre tu negocio, tus clientes y lo que hoy no funciona." },
        { title: "Recibes un plan y un precio", text: "El alcance por escrito, un precio fijo y una fecha, antes de empezar." },
        { title: "Yo construyo, tú revisas", text: "Ves la página en tu celular mientras se hace y me dices qué cambiar." },
        { title: "Lanzamiento y entrega", text: "Tu dominio, tu contraseña del panel, un código QR para el mostrador y yo a un mensaje de distancia." },
      ],
      cta: "Cuéntame de tu negocio",
    },

    hiring: {
      title: "Contrátame",
      bio: [
        "Construyo y mantengo aplicaciones web que negocios reales usan a diario: tres sitios de clientes en línea, cada uno con panel para el dueño y app instalable, y un plugin de código abierto para Claude Code con 66 pruebas automáticas. Mi trabajo más reciente es para DevGio, mi propio estudio, con un flujo de ingeniería asistido por IA que yo dirijo.",
        "También tengo experiencia práctica en soporte técnico. He reparado computadoras, preparado estaciones de trabajo y mantenido funcionando los sistemas de un fabricante de puertas y marcos en Filadelfia. Eso me enseñó el valor de las cosas que siguen funcionando.",
        "Empecé a aprender programación por mi cuenta en 2017, con libros, cursos, videotutoriales y documentación oficial. Después completé el Penn LPS Coding Boot Camp de la Universidad de Pensilvania en 2020 y aprobé el examen CompTIA A+ Core 1. Trabajo en español e inglés.",
      ],
      facts: [
        ["Vivo en", "Filadelfia, PA. Abierto a trabajo remoto"],
        ["Estudié en", "Penn LPS Coding Boot Camp, 2020"],
        ["Aprobado", "Examen CompTIA A+ Core 1"],
        ["Idiomas", "Español e inglés"],
        ["Busco", "Empleo a tiempo completo como desarrollador full stack o front end, en Filadelfia o remoto"],
      ],
      stackTitle: "Con qué trabajo",
      credentialsTitle: "Credenciales",
      openSourceTitle: "Código abierto",
      bootcampTitle: "Lo que aprendí en el boot camp, y dónde se ve",
      bootcampIntro: "El curso va del navegador al servidor y a aplicaciones completas. Estas son las tres etapas en el orden en que las aprendí, y dónde se ven en trabajos que están en línea hoy.",
      inMyWork: "En mi trabajo:",
      cta: "Escríbeme sobre un puesto",
    },
  },

  plans: {
    title: "Planes y precios",
    lead: "Cada plan empieza con el alcance por escrito y un precio fijo. Los precios de Puerto Rico y de Estados Unidos son distintos porque los costos son distintos.",
    regions: { pr: "Puerto Rico", us: "Estados Unidos" },
    from: "desde",
    items: [
      {
        key: "starter", name: "Inicial", level: 3, for: "Una primera página para que te encuentren", price: "De $300 a $800",
        includes: ["Una página que funciona en cualquier celular", "Español, inglés o los dos", "Botones de WhatsApp y llamada, tu horario y un mapa", "Configuración de tu Perfil de Negocio en Google", "Un código QR para el mostrador o tus volantes"],
      },
      {
        key: "essential", name: "Esencial", level: 5, for: "Un sitio bilingüe completo", pr: "$1,350", us: "$2,250",
        includes: ["Hasta 5 páginas en español e inglés", "Formulario de contacto, botón de WhatsApp y código QR", "Perfil de Negocio en Google y configuración básica para búsquedas", "Hecho primero para el celular"],
      },
      {
        key: "recommended", name: "Recomendado", level: 7, featured: true, for: "Un sitio que actualizas tú mismo", pr: "$2,500", us: "$4,100",
        includes: ["Todo lo del Esencial, hasta 8 páginas", "Panel para cambiar precios, fotos y promociones", "App instalable y citas o pedidos por WhatsApp", "Estadísticas de visitas y 1 hora de adiestramiento"],
      },
      {
        key: "comprehensive", name: "Completo", level: 9, for: "Citas, personal y pagos", pr: "$3,800", us: "$6,400",
        includes: ["Todo lo del Recomendado, hasta 15 páginas", "Panel para varios usuarios, categorías y horarios", "Citas y pedidos más completos, con pagos en línea si los quieres", "Datos estructurados para búsquedas locales y 2 horas de adiestramiento"],
      },
    ],
    care: "Plan de mantenimiento opcional después del lanzamiento: desde $45 al mes en Puerto Rico y $75 en Estados Unidos, para actualizaciones, copias de seguridad y cambios pequeños.",
    note: "Los precios son por mi trabajo. El dominio, el hosting y las comisiones de pago se cobran al costo, a tu nombre.",
  },

  work: {
    title: "Trabajos",
    lead: "Páginas para clientes reales, en línea hoy, y herramientas de código abierto. Cada caso tiene el sitio y grabaciones de cómo se usa. El trabajo de código abierto enlaza a su código.",
    clientWork: "Trabajo para clientes",
    otherWork: "Código abierto y este sitio",
    goal: "El objetivo",
    built: "Lo que hice",
    meta: { client: "Cliente", stack: "Hecho con", status: "Estado" },
    recordings: "Grabaciones",
  },

  contact: {
    title: "Contacto",
    lead: "Cuéntame a qué se dedica tu negocio y qué necesitas. Contesto en un día laborable o menos, en español o en inglés.",
    leadJob: "Cuéntame del puesto y de tu equipo. Estoy abierto a empleo a tiempo completo en Filadelfia o remoto, y contesto en un día laborable o menos.",
    direct: "O escríbeme directamente a",
    topicLegend: "Te escribo por",
    topics: { business: "Una página web o app para mi negocio", job: "Una oferta de empleo", other: "Otra cosa" },
    name: "Nombre",
    email: "Correo electrónico",
    message: "Mensaje",
    send: "Abrir correo para enviar",
    sendDirect: "Enviar mensaje",
    sending: "Enviando…",
    delivered: "Mensaje enviado. Contesto en un día laborable o menos.",
    failed: "No se pudo enviar el mensaje desde aquí, así que tu aplicación de correo debe abrirse con el mensaje listo. Si no se abre, copia el mensaje y envíalo a",
    privacy: "Tu mensaje llega a mi correo a través de Resend, un servicio de correo. Esta página no lo guarda.",
    sent: "Tu aplicación de correo debe abrirse con el mensaje listo. Envíalo desde ahí para que me llegue. Si no se abre, copia el mensaje y envíalo a",
    copy: "Copiar mensaje",
    copied: "Mensaje copiado.",
    copyFailed: "No se pudo copiar el mensaje. Selecciona el texto de arriba y cópialo.",
    errors: {
      name: "Escribe tu nombre.",
      email: "Escribe tu correo electrónico.",
      emailFormat: "Escribe un correo como nombre@ejemplo.com.",
      message: "Escribe un mensaje.",
    },
    subject: { business: "Consulta de proyecto de", job: "Oportunidad de empleo para Geovany, de", other: "Mensaje del portafolio de" },
  },

  cta: {
    title: "Se hace una vez. Lo manejas tú.",
    text: "¿Tienes un proyecto o un puesto en mente? Páginas, apps o marcas. Contesto en un día laborable o menos, en español o en inglés.",
    button: "Empecemos a hablar",
  },

  resume: {
    title: "Currículum",
    summary: "Desarrollador full stack y front end que construye sitios y apps con React, Next.js y Node.js, en español e inglés, con experiencia en soporte técnico. Examen CompTIA A+ Core 1 aprobado.",
    file: "/Geovany-Cardoza-Resume-ES.pdf",
    location: "Filadelfia, PA, o remoto",
    contactLabel: "Contacto",
    skills: "Destrezas",
    projects: "Proyectos seleccionados",
    clientGroup: "Trabajo para clientes y código abierto",
    studioGroup: "DevGio, mi negocio unipersonal en Filadelfia",
    experience: "Experiencia relevante",
    fullHistory: "El PDF incluye cada empleo desde 2015.",
    education: "Educación",
    certifications: "Exámenes",
    clientItems: [
        { name: "Maris Nails Studio", status: "En línea", text: "Sitio en Next.js, app instalable y panel del dueño para un salón de uñas en Toa Baja, Puerto Rico.", href: "https://www.marisnailstudio.com/" },
        { name: "Blooming Grace Studio", status: "En línea", text: "Sitio pensado primero para celular, con filtros de servicios, promociones por fecha y panel, para un estudio en Cabo Rojo, Puerto Rico.", href: "https://blooming-grace-site.vercel.app/" },
        { name: "Blessed Bakes", status: "En línea", text: "Sitio y app bilingües con animación en Three.js y formulario de pedidos por WhatsApp para una repostería en Filadelfia.", href: "https://blessed-bakes-site.vercel.app/" },
        { name: "DevGio AgentKit", status: "Código abierto, versión 1.0.0, MIT", text: "Plugin para Claude Code con 26 agentes especialistas, controles de seguridad y 66 pruebas automáticas.", href: "https://github.com/Geovany87/devgio-agentkit" },
    ],
    studioItems: [
        { name: "DevGio AgentKit Pro", status: "Prototipo, todavía no está a la venta", text: "53 habilidades de agente para Claude Code y Codex y 24 herramientas locales de línea de comandos en Python, con pruebas unitarias." },
        { name: "Aether Studio", status: "Vista previa privada, sin publicar", text: "Página única de vista previa de productos, sin React, que funciona sin conexión, revisada según WCAG 2.2 AA y probada con Playwright y axe en 10 temas de color. Su animación principal de 5 segundos se genera localmente con Python y FFmpeg." },
    ],
    aiNote: "Los proyectos de DevGio se construyeron con agentes de IA para programar (Claude Code y Codex) bajo mi dirección, un flujo de ingeniería asistido por IA.",
  },

  notFound: { title: "Esta página no existe", lead: "Puede que el enlace sea viejo o esté mal escrito.", home: "Ir a la página principal" },

  projects: {
    maris: {
      title: "Maris Nails Studio",
      client: "Salón de uñas en Toa Baja, Puerto Rico",
      status: "En línea en marisnailstudio.com",
      summary: "Página web, app instalable y panel de administración para la dueña. Las clientas ven servicios, precios y trabajos recientes, y envían una solicitud de cita que abre WhatsApp con todo ya escrito.",
      goal: "Darle al salón un solo lugar para mostrar servicios, precios y trabajos, y convertir cada cita en un mensaje de WhatsApp completo, mientras la dueña actualiza precios y fotos ella misma.",
      built: [
        "Panel donde la dueña edita precios, servicios, promociones, fotos y políticas, con cambios en línea en segundos y sin volver a publicar",
        "Contenido guardado como un archivo JSON en Vercel Blob, con validación en el servidor e inicio de sesión con cookie firmada, sin base de datos",
        "App instalable con pasos distintos para Android, iPhone y navegadores dentro de otras apps",
        "Códigos QR en volantes impresos que llevan directo a la página",
      ],
      imageAlt: "Página principal de Maris Nails Studio: el titular “Uñas hechas con calma y al detalle” junto a la foto de un manicure",
      media: {
        admin: { label: "Recorrido por el panel", note: "La dueña entra y edita la portada, los datos del negocio, los servicios y la galería." },
        phone: { label: "Recorrido en el celular", note: "El sitio en línea a 390 px de ancho, con la barra de citas fija abajo." },
      },
    },
    blooming: {
      title: "Blooming Grace Studio",
      client: "Estudio de cabello, uñas y belleza en Cabo Rojo, Puerto Rico",
      status: "En línea en Vercel, dominio propio muy pronto",
      summary: "Un sitio pensado para el celular donde las clientas filtran servicios por categoría, ven promociones y fotos de antes y después, y envían una consulta por WhatsApp antes de reservar.",
      goal: "Que las clientas encuentren el servicio correcto desde el celular y pregunten antes de reservar, con especiales de temporada que se manejan solos.",
      built: [
        "Menú de servicios con filtros por categoría y precios opcionales, tomados de la página de citas del estudio",
        "Formulario de consulta que revisa cada campo y abre WhatsApp con el mensaje listo, sin guardar datos de clientas",
        "Especiales de temporada que aparecen y desaparecen solos por fecha, en hora de Puerto Rico",
        "Panel protegido con contraseña, regeneración estática incremental y app instalable",
      ],
      imageAlt: "Página principal de Blooming Grace Studio: titular dorado sobre azul oscuro, junto a la foto del letrero del estudio",
      media: {
        phone: { label: "Recorrido en el celular", note: "El sitio en línea a 390 px de ancho: portada, servicios y promociones." },
      },
    },
    blessed: {
      title: "Blessed Bakes",
      client: "Repostería casera en Filadelfia",
      status: "En línea en Vercel, en español e inglés",
      summary: "Página bilingüe y app instalable. Los clientes ven fresas cubiertas de chocolate, cakesicles y cake pops con precios, y envían el pedido completo por WhatsApp o texto.",
      goal: "Reemplazar el ir y venir de mensajes en Instagram con un menú con precios y un formulario que le prepara al cliente el pedido completo, en español o en inglés.",
      built: [
        "Portada en Three.js con una fresa bañada en crema que se inclina hacia el cursor y gira al bajar, con GSAP ScrollTrigger",
        "Una animación 3D o de Paper.js para cada dulce del menú, que carga solo cerca de la pantalla y se pausa al salir",
        "Inglés en / y español en /es con los mismos componentes, y un panel donde la dueña edita los dos idiomas",
        "Formulario que escribe el pedido completo para WhatsApp o SMS, sin guardar nada en el servidor",
      ],
      imageAlt: "Página principal de Blessed Bakes: el titular “Sweet treats for every craving” junto a una fresa 3D bañada en crema",
      media: {
        laptop: { label: "Recorrido en laptop", note: "La fresa 3D girando al bajar, y luego el menú con una animación para cada dulce." },
        phone: { label: "Recorrido en el celular", note: "El sitio en línea a 390 px de ancho, con la barra de pedido rápido abajo." },
      },
    },
    "devgio-agentkit": {
      title: "DevGio AgentKit",
      client: "Plugin de código abierto para Claude Code",
      status: "Versión 1.0.0 en GitHub, licencia MIT",
      summary: "Un plugin para Claude Code que funciona como un pequeño estudio de especialistas de IA: 26 agentes para aplicaciones web, logos, cotizaciones para Puerto Rico y Estados Unidos, revisiones de seguridad, automatización industrial e I+D.",
      goal: "Que un asistente de programación con IA trabaje como un estudio cuidadoso: planificar primero, construir en un git worktree aparte y demostrar que el trabajo pasa sus pruebas antes de darlo por terminado.",
      built: [
        "26 agentes, cada uno con una tarea específica, sus propios permisos y worktrees aislados para los que construyen, generados desde una sola fuente en Python",
        "Una habilidad de enrutamiento con 13 referencias, cada dato verificado en fuentes primarias, fechado y con nivel de confianza",
        "Hooks de seguridad en Node para Windows, macOS y Linux que bloquean cambios a archivos secretos, desvíos de TLS y borrados del directorio raíz",
        "Activación automática al iniciar la sesión, para que los agentes correctos entren cuando pides crear, construir, diseñar o cotizar",
        "Un optimizador clásico que reduce suites de pruebas, un validador y 66 pruebas automáticas en Ubuntu y Windows",
      ],
      liveLabel: "Ver cómo instalarlo",
      imageAlt: "Portada de DevGio AgentKit: 26 agentes, 13 referencias investigadas, 66 pruebas automáticas y los dos comandos de instalación",
      media: {},
    },
    portfolio: {
      title: "Este portafolio",
      client: "Aplicación React de una página, en español e inglés",
      status: "El sitio en el que estás",
      summary: "Reconstruido a partir del proyecto de portafolio del Penn LPS Coding Boot Camp: páginas prerrenderizadas en dos idiomas, un caso para cada proyecto y el logo de DevGio en 3D.",
      goal: "Mostrar a empleadores y clientes trabajo real y publicado en un solo lugar, rápido en un celular lento y legible sin JavaScript.",
      built: [
        "El logo de DevGio en Three.js: se arma desde puntos dispersos, sigue tu cursor, se desarma al bajar y se detiene fuera de la pantalla o en pausa",
        "Cada ruta en español e inglés prerrenderizada a HTML estático, con enlaces hreflang para los buscadores",
        "Formulario de contacto que se organiza por tema, con campos requeridos y revisión del formato del correo",
        "Lint, pruebas y compilación en cada push con GitHub Actions",
      ],
      liveLabel: "Volver a la página principal",
      imageAlt: "Página principal de este portafolio: la marca DevGio en 3D junto al titular",
      media: {},
    },
  },

  certifications: {
    penn: {
      name: "Desarrollo Web Full-Stack",
      issuer: "Penn LPS Coding Boot Camp, Universidad de Pensilvania",
      verb: "completado en",
      summary: "Un programa intensivo full stack basado en MERN: la interfaz, el servidor, la base de datos y la publicación.",
      covers: ["HTML, CSS y JavaScript", "React", "Node.js y Express", "MongoDB y MySQL", "APIs REST", "Git y trabajo en equipo"],
    },
    udemy: {
      name: "The Web Developer Bootcamp",
      issuer: "Udemy, con Colt Steele",
      verb: "completado en",
      summary: "Un curso en línea de 47 horas que terminé antes del boot camp de Penn: front end, back end y bases de datos.",
      covers: ["HTML y CSS", "JavaScript", "Node.js y Express", "MongoDB", "REST"],
    },
    aplus: {
      name: "Examen CompTIA A+ Core 1",
      issuer: "CompTIA",
      verb: "aprobado",
      summary: "El primero de los dos exámenes de A+. Cubre hardware, redes, dispositivos móviles, virtualización y nube, y resolución de problemas.",
      covers: ["Hardware", "Redes", "Dispositivos móviles", "Virtualización y nube", "Resolución de problemas"],
    },
  },

  bootcamp: [
    {
      phase: "Front end",
      learned: ["HTML5 y CSS3", "Flexbox, Grid y Bootstrap", "JavaScript y jQuery", "el DOM y las APIs del navegador", "APIs de terceros", "Git y GitHub"],
      applied: "Cada sitio de cliente se hace primero para un celular de 320 px, y luego para tableta, laptop y pantallas anchas.",
    },
    {
      phase: "Back end",
      learned: ["Node.js y npm", "JavaScript orientado a objetos y pruebas", "Express.js y rutas REST", "MySQL y Sequelize", "MVC con Handlebars", "MongoDB y Mongoose"],
      applied: "Los paneles de los clientes validan y guardan el contenido en el servidor, detrás de una contraseña y una cookie firmada.",
    },
    {
      phase: "Full stack",
      learned: ["componentes y estado en React", "el stack MERN", "autenticación con JSON Web Tokens", "aplicaciones web progresivas", "publicación", "proyectos en grupo en un repositorio compartido"],
      applied: "Los tres sitios de clientes se instalan en el celular como apps, y este portafolio es el del curso, reconstruido.",
    },
  ],

  proficiencies: [
    { area: "Lenguajes", items: ["JavaScript (ES6+)", "HTML5", "CSS3", "Python", "SQL (MySQL)", "Bash y PowerShell"] },
    { area: "Front end", items: ["React", "Next.js", "Vite y React Router", "Diseño responsivo, primero para celular", "Tailwind CSS", "Three.js, GSAP y Motion"] },
    { area: "Back end y herramientas", items: ["Node.js y Express.js", "APIs REST", "MongoDB y MySQL", "Autenticación y cookies firmadas", "Git y GitHub Actions", "Vercel y Netlify"] },
    { area: "Pruebas y accesibilidad", items: ["Vitest y Testing Library", "Playwright y axe", "ESLint", "Accesibilidad (WCAG 2.2)", "SEO y Core Web Vitals"] },
    { area: "Diseño y contenido", items: ["Diseño de logos y SVG", "InDesign y Photoshop", "PDF accesibles etiquetados", "Remotion y FFmpeg"] },
    { area: "Flujo asistido por IA", items: ["Claude Code y Codex", "Habilidades y plugins de agentes", "Desarrollo con pruebas primero y revisión humana"] },
    { area: "Soporte técnico", items: ["CompTIA A+ Core 1 (examen aprobado)", "Solución de problemas de Windows", "Reparación y mantenimiento de PC", "Instalación y diagnóstico de redes", "Preparación de estaciones de trabajo"] },
  ],

  experience: [
    {
      title: "Desarrollador web independiente",
      place: "Filadelfia, PA",
      when: "2022 al presente",
      points: [
        "Diseño, construyo y mantengo páginas web, paneles de administración y apps instalables para pequeños negocios",
        "Entregué Maris Nails Studio y Blooming Grace Studio para salones en Puerto Rico, y Blessed Bakes para una repostería de Filadelfia",
      ],
    },
    {
      title: "Técnico de soporte informático y soldador (contrato)",
      place: "HMF Express, Filadelfia, PA",
      when: "dic. 2024 a jun. 2025",
      points: [
        "Instalé computadoras de taller, di mantenimiento a los sistemas y resolví fallas de hardware y red para reducir el tiempo perdido",
        "Revisé el gabinete de servidores y red y escribí un plan práctico de modernización",
        "Convertí problemas diarios de seguimiento en un prototipo de quiosco en JavaScript, con acceso por credencial, seguimiento de piezas por código de barras y QR, y rutas por estación",
        "Fabriqué y reparé piezas de metal con soldadura MIG, siguiendo los planos técnicos de los ingenieros",
      ],
    },
  ],

  education: [
    { title: "Certificado en Desarrollo Web Full Stack", place: "Penn LPS Coding Boot Camp, Universidad de Pensilvania", year: "2020" },
    { title: "The Web Developer Bootcamp (curso en línea, 47 horas)", place: "Udemy, con Colt Steele", year: "2020" },
    { title: "Reparación y Mantenimiento de PC", place: "ICPR Junior College, Mayagüez, Puerto Rico", year: "2011" },
  ],

  pages: {
    "/": {
      title: "Geovany Cardoza Vélez | Desarrollador full stack en Filadelfia",
      description: "Páginas web en español e inglés que los pequeños negocios de Filadelfia y Puerto Rico manejan solos. Abierto a empleo full stack.",
    },
    "/portfolio": {
      title: "Trabajos | Geovany Cardoza Vélez",
      description: "Trabajo para clientes de Geovany Cardoza Vélez: Maris Nails Studio, Blooming Grace Studio y Blessed Bakes, más DevGio AgentKit, de código abierto. Cada uno con su enlace.",
    },
    "/plans": {
      title: "Planes y precios | Geovany Cardoza Vélez",
      description: "Planes de páginas web para pequeños negocios, desde una página inicial de $300 hasta citas y pagos, con precios para Puerto Rico y Estados Unidos y un plan de mantenimiento opcional.",
    },
    "/contact": {
      title: "Contacto | Geovany Cardoza Vélez",
      description: "Cuéntale a Geovany Cardoza Vélez de tu negocio, tu proyecto o tu oferta de empleo. Contesta en un día laborable o menos, en español o en inglés.",
    },
    "/resume": {
      title: "Currículum | Geovany Cardoza Vélez",
      description: "Currículum de Geovany Cardoza Vélez, desarrollador full stack y front end en Filadelfia: React, Next.js, Node.js, proyectos y CompTIA A+ Core 1. Descarga el PDF.",
    },
  },
  caseStudyTitle: (title) => `${title}, caso | Geovany Cardoza Vélez`,
  notFoundPage: { title: "Página no encontrada | Geovany Cardoza Vélez", description: "Esta página no existe." },
  ogAlt: "Geovany Cardoza Vélez, desarrollador full stack en Filadelfia. Páginas web y aplicaciones en React, Next.js y Node.js, en inglés y español",
};

export default es;
