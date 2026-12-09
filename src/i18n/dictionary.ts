export const LANGS = ["en", "pt", "es"] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_LABELS: Record<Lang, string> = {
  en: "EN",
  pt: "PT",
  es: "ES",
};

export type Dictionary = (typeof dictionary)["en"];

export const dictionary = {
  en: {
    htmlLang: "en",
    nav: { about: "ABOUT", work: "WORK", contact: "CONTACT", resume: "RESUME" },
    loading: { a: "Full-Stack Engineer", b: "Web & Mobile" },
    landing: { hello: "Hello! I'm", role: "A Full-Stack" },
    about: {
      title: "About Me",
      p1: "Full-Stack Software Engineer, 5+ years building web and mobile products that handle money and scale.",
      p2: "Today at PowerComm, on a platform used by Globo, B3, Azul, CNN and Embraer — 600k+ employees, 28+ countries. Before that, at the fintech Frotabank, I owned the web app, two React Native apps and the services behind BRL 8B+ moved in one semester.",
      p3: "Microsoft certified (AZ-900, DP-900). Speaker at Campus Party Brasil 2025.",
    },
    whatIDo: {
      title: { l1a: "W", l1b: "HAT", l2a: "I", l2b: " DO" },
      descLabel: "Description",
      skillsLabel: "Skillset & tools",
      card1: {
        title: "SHIP PRODUCTS",
        desc: "I take a feature from the data model to the screen someone uses — web, mobile and the API in between.",
      },
      card2: {
        title: "MAKE IT HOLD",
        desc: "Systems where being wrong costs money: payments that must never be counted twice, secrets that stay encrypted, workloads that stopped taking four times longer than needed.",
      },
    },
    career: {
      title1: "My career",
      title2: "experience",
      now: "NOW",
      items: {
        codecrafters: {
          role: "Software Engineer & PM",
          desc: "Full-stack web and mobile with React and React Native, leading frontend teams and owning the product lifecycle.",
        },
        frotabank: {
          role: "Full Stack Engineer",
          desc: "Owned the React web app, two React Native apps and the Node.js/C# services at a fintech that moved BRL 8B+ in a single semester.",
        },
        powercomm: {
          role: "Full Stack Engineer",
          desc: "Global internal communication platform for Globo, B3, Azul, CNN and Embraer. Moved Azure Batch workloads to Azure Functions, cutting execution time ~75%.",
        },
      },
    },
    work: {
      title1: "My",
      title2: "Work",
      label: "What it is",
      stackLabel: "Stack",
      projects: {
        erp: {
          name: "Gestão ERP + CRM",
          category: "Own product · In production",
          desc: "ERP and CRM on one database, with collection running end to end. A payment becomes revenue only after the backend re-queries Mercado Pago — never because a webhook arrived. An HMAC signature, an idempotency key and a unique index mean a replay never charges or messages a customer twice.",
        },
        powercomm: {
          name: "PowerComm Platform",
          category: "Enterprise SaaS · Current role",
          desc: "Internal communication platform reaching 600k+ employees across 28+ countries, at Globo, B3, Azul, CNN, Dasa, C&A and Embraer.",
        },
        azure: {
          name: "Azure Batch → Azure Functions",
          category: "Cloud · Performance",
          desc: "Moved critical workloads off Azure Batch, cutting execution time by roughly 75% and removing the pool warm-up that made short jobs expensive.",
        },
        frotabank: {
          name: "Frotabank — web, mobile & APIs",
          category: "Fintech · Full Stack",
          desc: "Systems that moved BRL 8B+ in transfers in one semester. Led the class-to-function-component migration on apps with 100k+ downloads.",
        },
        threed: {
          name: "3D on the web",
          category: "Own work · WebGL",
          desc: "A three-floor house that assembles itself as the page scrolls: a paused GSAP timeline scrubbed from the scroll offset, scoped so React StrictMode's double mount can't corrupt the animation targets.",
        },
        talk: {
          name: "MongoDB User Group · talk",
          category: "Community · Speaking",
          desc: "How companies actually use AI today, from the hiring funnel to the revenue line. 56 slides as a self-contained web deck, every figure sourced.",
        },
      },
      figures: {
        powercomm: { metric: "600k+", caption: "employees reached" },
        azure: { metric: "-75%", caption: "execution time" },
        frotabank: { metric: "BRL 8B+", caption: "moved in one semester" },
      },
      links: { live: "Live", code: "Code", deck: "Deck" },
    },
    techstack: { title: "My Techstack" },
    contact: {
      title: "Contact",
      email: "Email",
      location: "Location",
      locationValue: "Brazil · Remote",
      social: "Social",
      developedBy: "Developed by",
      designBy: "Design by",
    },
  },

  pt: {
    htmlLang: "pt-BR",
    nav: { about: "SOBRE", work: "PROJETOS", contact: "CONTATO", resume: "CURRÍCULO" },
    loading: { a: "Engenheiro Full-Stack", b: "Web & Mobile" },
    landing: { hello: "Olá! Eu sou o", role: "Engenheiro" },
    about: {
      title: "Sobre mim",
      p1: "Engenheiro de software full-stack, 5+ anos construindo produtos web e mobile que lidam com dinheiro e escala.",
      p2: "Hoje na PowerComm, numa plataforma usada por Globo, B3, Azul, CNN e Embraer — 600 mil+ funcionários, 28+ países. Antes, na fintech Frotabank, fui dono do app web, de dois apps React Native e dos serviços por trás de R$ 8 bi+ movimentados em um semestre.",
      p3: "Certificado Microsoft (AZ-900, DP-900). Palestrante na Campus Party Brasil 2025.",
    },
    whatIDo: {
      title: { l1a: "O", l1b: " QUE", l2a: "F", l2b: "AÇO" },
      descLabel: "Descrição",
      skillsLabel: "Tecnologias",
      card1: {
        title: "ENTREGO PRODUTO",
        desc: "Levo a funcionalidade do modelo de dados até a tela que alguém usa — web, mobile e a API no meio.",
      },
      card2: {
        title: "FAÇO AGUENTAR",
        desc: "Sistemas onde errar custa dinheiro: pagamento que não pode ser contado duas vezes, segredo que fica cifrado, carga que parou de demorar quatro vezes mais que o necessário.",
      },
    },
    career: {
      title1: "Minha carreira",
      title2: "experiência",
      now: "HOJE",
      items: {
        codecrafters: {
          role: "Engenheiro de Software & PM",
          desc: "Full-stack web e mobile com React e React Native, liderando times de frontend e cuidando do ciclo do produto.",
        },
        frotabank: {
          role: "Engenheiro Full Stack",
          desc: "Dono do app web em React, de dois apps React Native e dos serviços Node.js/C# numa fintech que movimentou R$ 8 bi+ em um único semestre.",
        },
        powercomm: {
          role: "Engenheiro Full Stack",
          desc: "Plataforma global de comunicação interna para Globo, B3, Azul, CNN e Embraer. Migrei cargas do Azure Batch para Azure Functions, cortando ~75% do tempo de execução.",
        },
      },
    },
    work: {
      title1: "Meus",
      title2: "Projetos",
      label: "O que é",
      stackLabel: "Stack",
      projects: {
        erp: {
          name: "Gestão ERP + CRM",
          category: "Produto próprio · Em produção",
          desc: "ERP e CRM num banco só, com a cobrança rodando de ponta a ponta. Um pagamento só vira receita depois que o backend reconsulta o Mercado Pago — nunca porque chegou um webhook. Assinatura HMAC, chave de idempotência e índice único garantem que um reenvio nunca cobra nem avisa o cliente duas vezes.",
        },
        powercomm: {
          name: "Plataforma PowerComm",
          category: "SaaS corporativo · Cargo atual",
          desc: "Plataforma de comunicação interna que alcança 600 mil+ funcionários em 28+ países, em Globo, B3, Azul, CNN, Dasa, C&A e Embraer.",
        },
        azure: {
          name: "Azure Batch → Azure Functions",
          category: "Cloud · Performance",
          desc: "Tirei cargas críticas do Azure Batch, cortando cerca de 75% do tempo de execução e eliminando o aquecimento de pool que encarecia jobs curtos.",
        },
        frotabank: {
          name: "Frotabank — web, mobile e APIs",
          category: "Fintech · Full Stack",
          desc: "Sistemas que movimentaram R$ 8 bi+ em transferências num semestre. Liderei a migração de Class para Function Components em apps com 100 mil+ downloads.",
        },
        threed: {
          name: "3D na web",
          category: "Trabalho próprio · WebGL",
          desc: "Uma casa de três andares que se monta conforme a página rola: uma timeline do GSAP pausada e escrubada pelo scroll, isolada para que a montagem dupla do StrictMode não corrompa os alvos da animação.",
        },
        talk: {
          name: "MongoDB User Group · palestra",
          category: "Comunidade · Palestra",
          desc: "Como as empresas estão usando IA hoje, do processo seletivo à linha de receita. 56 slides num deck web autocontido, cada número com fonte.",
        },
      },
      figures: {
        powercomm: { metric: "600 mil+", caption: "funcionários alcançados" },
        azure: { metric: "-75%", caption: "tempo de execução" },
        frotabank: { metric: "R$ 8 bi+", caption: "movimentados num semestre" },
      },
      links: { live: "Ver", code: "Código", deck: "Deck" },
    },
    techstack: { title: "Minha Stack" },
    contact: {
      title: "Contato",
      email: "E-mail",
      location: "Localização",
      locationValue: "Brasil · Remoto",
      social: "Redes",
      developedBy: "Desenvolvido por",
      designBy: "Design de",
    },
  },

  es: {
    htmlLang: "es",
    nav: { about: "SOBRE MÍ", work: "PROYECTOS", contact: "CONTACTO", resume: "CV" },
    loading: { a: "Ingeniero Full-Stack", b: "Web y Móvil" },
    landing: { hello: "¡Hola! Soy", role: "Ingeniero" },
    about: {
      title: "Sobre mí",
      p1: "Ingeniero de software full-stack, 5+ años construyendo productos web y móviles que manejan dinero y escala.",
      p2: "Hoy en PowerComm, en una plataforma usada por Globo, B3, Azul, CNN y Embraer — 600 mil+ empleados, 28+ países. Antes, en la fintech Frotabank, fui responsable de la app web, de dos apps React Native y de los servicios detrás de BRL 8 mil millones+ movidos en un semestre.",
      p3: "Certificado Microsoft (AZ-900, DP-900). Ponente en Campus Party Brasil 2025.",
    },
    whatIDo: {
      title: { l1a: "Q", l1b: "UÉ", l2a: "H", l2b: "AGO" },
      descLabel: "Descripción",
      skillsLabel: "Tecnologías",
      card1: {
        title: "ENTREGO PRODUCTO",
        desc: "Llevo una funcionalidad del modelo de datos hasta la pantalla que alguien usa — web, móvil y la API en medio.",
      },
      card2: {
        title: "LO HAGO AGUANTAR",
        desc: "Sistemas donde equivocarse cuesta dinero: pagos que nunca deben contarse dos veces, secretos que siguen cifrados, cargas que dejaron de tardar cuatro veces más de lo necesario.",
      },
    },
    career: {
      title1: "Mi carrera",
      title2: "experiencia",
      now: "HOY",
      items: {
        codecrafters: {
          role: "Ingeniero de Software & PM",
          desc: "Full-stack web y móvil con React y React Native, liderando equipos de frontend y gestionando el ciclo del producto.",
        },
        frotabank: {
          role: "Ingeniero Full Stack",
          desc: "Responsable de la app web en React, de dos apps React Native y de los servicios Node.js/C# en una fintech que movió BRL 8 mil millones+ en un solo semestre.",
        },
        powercomm: {
          role: "Ingeniero Full Stack",
          desc: "Plataforma global de comunicación interna para Globo, B3, Azul, CNN y Embraer. Migré cargas de Azure Batch a Azure Functions, recortando ~75% del tiempo de ejecución.",
        },
      },
    },
    work: {
      title1: "Mis",
      title2: "Proyectos",
      label: "Qué es",
      stackLabel: "Stack",
      projects: {
        erp: {
          name: "Gestão ERP + CRM",
          category: "Producto propio · En producción",
          desc: "ERP y CRM en una sola base de datos, con el cobro funcionando de punta a punta. Un pago solo se convierte en ingreso después de que el backend reconsulta Mercado Pago — nunca porque llegó un webhook. Una firma HMAC, una clave de idempotencia y un índice único garantizan que un reenvío nunca cobre ni avise al cliente dos veces.",
        },
        powercomm: {
          name: "Plataforma PowerComm",
          category: "SaaS corporativo · Puesto actual",
          desc: "Plataforma de comunicación interna que alcanza 600 mil+ empleados en 28+ países, en Globo, B3, Azul, CNN, Dasa, C&A y Embraer.",
        },
        azure: {
          name: "Azure Batch → Azure Functions",
          category: "Cloud · Rendimiento",
          desc: "Saqué cargas críticas de Azure Batch, recortando cerca del 75% del tiempo de ejecución y eliminando el calentamiento de pool que encarecía los trabajos cortos.",
        },
        frotabank: {
          name: "Frotabank — web, móvil y APIs",
          category: "Fintech · Full Stack",
          desc: "Sistemas que movieron BRL 8 mil millones+ en transferencias en un semestre. Lideré la migración de Class a Function Components en apps con 100 mil+ descargas.",
        },
        threed: {
          name: "3D en la web",
          category: "Trabajo propio · WebGL",
          desc: "Una casa de tres pisos que se arma a medida que la página se desplaza: una línea de tiempo de GSAP pausada y recorrida por el scroll, aislada para que el doble montaje de StrictMode no corrompa los objetivos de la animación.",
        },
        talk: {
          name: "MongoDB User Group · charla",
          category: "Comunidad · Ponencia",
          desc: "Cómo las empresas usan IA hoy, desde el proceso de selección hasta la línea de ingresos. 56 diapositivas en un deck web autocontenido, cada dato con fuente.",
        },
      },
      figures: {
        powercomm: { metric: "600 mil+", caption: "empleados alcanzados" },
        azure: { metric: "-75%", caption: "tiempo de ejecución" },
        frotabank: { metric: "R$ 8 mil mill.+", caption: "movidos en un semestre" },
      },
      links: { live: "Ver", code: "Código", deck: "Deck" },
    },
    techstack: { title: "Mi Stack" },
    contact: {
      title: "Contacto",
      email: "Correo",
      location: "Ubicación",
      locationValue: "Brasil · Remoto",
      social: "Redes",
      developedBy: "Desarrollado por",
      designBy: "Diseño de",
    },
  },
} satisfies Record<Lang, unknown>;
