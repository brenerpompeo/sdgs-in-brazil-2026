export const ptBR = {
  meta: {
    siteName: 'SDGs in Brazil',
    routes: {
      home: {
        title: 'SDGs in Brazil | Pacto Global da ONU – Rede Brasil na Sede da ONU',
        description:
          'Fórum de lideranças empresariais brasileiras na Sede das Nações Unidas, em Nova York, na semana da Assembleia Geral da ONU. Reviva a edição 2026 e seja avisado(a) da edição 2027.',
      },
      editions: {
        title: 'Edições | SDGs in Brazil',
        description:
          'Acervo das edições do SDGs in Brazil: palestrantes, números e registros oficiais de cada edição na Sede da ONU, em Nova York.',
      },
      e2026: {
        title: 'SDGs in Brazil 2026 | Rumo a 2030: O Tempo da Prova',
        description:
          'Palestrantes, números e registro da edição 2026 do SDGs in Brazil, realizada em 18 de setembro de 2026 na Sede da ONU, em Nova York, na semana da AGNU-81.',
      },
      e2025: {
        title: 'SDGs in Brazil 2025 | Galeria oficial',
        description:
          'Galeria oficial da edição 2025 do SDGs in Brazil na Sede das Nações Unidas, em Nova York.',
      },
    },
  },

  common: {
    // Artes com texto embutido no arquivo. O dicionário en-US aponta para as versões
    // *_en.png; enquanto elas não existirem, resolveArt cai para estas.
    dateImage: './assets/data_horizontal.png',
    brandsImage: './assets/marcas-v2.png',
    brandsAlt:
      'Edição 2026 — Realização: Pacto Global da ONU - Rede Brasil. Patrocínio máster: Aegea. Patrocínio: Itaú, Nestlé, Motiva. Apoio: Bradesco, Missão do Brasil junto à ONU',
    skipToContent: 'Pular para o conteúdo',
    backToTop: 'Voltar ao topo ↑',
    close: 'Fechar',
    languageSwitch: 'Trocar idioma',
    interestNotice: {
      title: 'SOBRE A MANIFESTAÇÃO DE INTERESSE',
      body: 'Enviar seu contato não garante participação. A participação em cada edição está sujeita à aprovação da organização e à disponibilidade de vagas.',
    },
  },

  labels: {
    unHqShort: 'SEDE ONU NY',
    unHqNy: 'SEDE DA ONU NY',
    photosCount: (n: number) => `${n} FOTOS`,
    officialRecord: 'Registro Oficial do Evento',
    zoomHd: 'Clique para ampliar em HD',
    viewDetails: 'Ver Detalhes →',
    defaultPillar: 'Pacto Global da ONU - Rede Brasil',
    sessionType: {
      'Abertura': 'ABERTURA',
      'Keynote': 'KEYNOTE',
      'Painel': 'PAINEL',
      'Entrevista': 'ENTREVISTA',
      'Talk': 'TALK',
      'Almoço': 'ALMOÇO',
      'Encerramento': 'ENCERRAMENTO',
    },
    speakerCategory: {
      'Keynote': 'KEYNOTE',
      'Painelista': 'PAINELISTA',
      'Moderador': 'MODERADOR',
      'Liderança Institucional': 'LIDERANÇA INSTITUCIONAL',
    },
  },

  nav: {
    mainLabel: 'Navegação principal',
    footerLabel: 'Navegação do rodapé',
    menuOpen: 'Abrir menu de navegação',
    menuClose: 'Fechar menu de navegação',
    home: 'Início',
    about: 'Sobre',
    edition2026: 'Edição 2026',
    context: 'Contexto',
    pacto: 'Pacto Global',
    gallery: 'Galeria',
    social: 'Redes',
    faq: 'FAQ',
    partner: 'Seja parceiro',
    editions: 'Edições',
    edition2025: 'Edição 2025',
  },

  phase: {
    nextEdition: 'Próxima edição',
    dateTba: 'Data a anunciar',
    venueTba: 'Local a anunciar',
    status: {
      'em-preparacao': 'Em preparação',
      'data-confirmada': 'Data confirmada',
      'inscricoes-abertas': 'Inscrições abertas',
    },
    notify: 'Quero ser avisado(a)',
    register: 'Inscreva-se',
    notifySubject: (year: number) => `Quero ser avisado(a) – SDGs in Brazil ${year}`,
    mailtoHint: 'Abre seu aplicativo de e-mail com uma mensagem pronta para a equipe do evento.',
    edition: (year: number) => `Edição ${year}`,
  },

  hero: {
    valueProp:
      'O fórum que leva a liderança empresarial brasileira à Sede das Nações Unidas, em Nova York, na semana da Assembleia Geral da ONU.',
    relive: (year: number) => `Reviver a edição ${year}`,
    countdownLabel: 'CONTAGEM REGRESSIVA PARA A ABERTURA',
    days: 'Dias',
    hours: 'Horas',
    minutes: 'Minutos',
    seconds: 'Segundos',
    brandsLabel: (year: number) => `EDIÇÃO ${year} · REALIZAÇÃO, PATROCÍNIO E APOIO`,
    photoCredit: 'FOTOS DE FUNDO · EDIÇÃO 2025',
  },

  preloader: {
    venue: 'SEDE DAS NAÇÕES UNIDAS · NOVA YORK',
    org: 'Pacto Global da ONU - Rede Brasil',
    tagline: 'EVIDÊNCIAS & IMPACTO REAL',
    toward2030: 'RUMO A 2030',
  },

  aboutForum: {
    eyebrow: 'SOBRE O SDGS IN BRAZIL',
    title: 'Liderança empresarial brasileira na Sede da ONU.',
    intro:
      'O SDGs in Brazil é o fórum do Pacto Global da ONU – Rede Brasil que reúne, em Nova York, na semana da Assembleia Geral das Nações Unidas, empresas brasileiras comprometidas com a Agenda 2030.',
    audienceTitle: 'Para quem',
    audience:
      'CEOs, conselheiros e executivos C-Suite de empresas, em especial participantes do Pacto Global da ONU – Rede Brasil, ao lado de diplomatas, autoridades governamentais e convidados.',
    deliversEyebrow: 'O QUE O SDGS IN BRAZIL ENTREGA',
    delivers: [
      {
        title: 'Palco na Sede da ONU',
        desc: 'Keynotes, painéis e entrevistas no complexo das Nações Unidas em Nova York, com a liderança empresarial brasileira no centro do debate.',
      },
      {
        title: 'Diálogo com a diplomacia e o sistema multilateral',
        desc: 'Empresas lado a lado com diplomatas, autoridades e representantes de organismos como a Missão do Brasil junto às Nações Unidas e o Pacto Global da ONU.',
      },
      {
        title: 'Visibilidade internacional da agenda empresarial brasileira',
        desc: 'Compromissos e resultados do setor privado brasileiro apresentados na semana em que o mundo se reúne para a Assembleia Geral.',
      },
      {
        title: 'Evidência em vez de intenção',
        desc: 'Uma programação centrada em métricas, casos e resultados verificáveis rumo aos Objetivos de Desenvolvimento Sustentável.',
      },
    ],
  },

  lastEdition: {
    eyebrow: (year: number) => `ÚLTIMA EDIÇÃO · ${year}`,
    facts: {
      date: 'Data',
      venue: 'Local',
      context: 'Contexto',
      participants: 'Participantes',
    },
    participants: 'CEOs, diplomatas, autoridades e especialistas',
    numbers: {
      sessions: 'sessões de conteúdo',
      speakers: 'palestrantes',
      audience: 'participantes',
      photos: 'fotos oficiais',
    },
    videoTitle: 'Vídeo memória',
    videoPending: 'Vídeo memória em produção',
    videoPendingText: 'Os melhores momentos do encontro serão publicados aqui.',
    speakersTitle: (year: number) => `Palestrantes da edição ${year}`,
    viewEdition: (year: number) => `Ver a edição ${year} completa`,
    viewSchedule: 'Ver programação completa',
    archiveLabel: 'ACERVO',
    archiveTitle: 'Todas as edições do SDGs in Brazil',
    archiveAll: 'Ver todas as edições',
  },

  partnerBand: {
    eyebrow: 'PARCERIAS',
    title: (year: number) => `Associe sua marca à edição ${year} do SDGs in Brazil.`,
    cta: 'Quero ser parceiro',
  },

  context: {
    eyebrow: 'CONTEXTO',
    title: 'Por que a semana da Assembleia Geral, em Nova York.',
    ungaTitle: 'A Assembleia Geral da ONU',
    ungaBody:
      'Todo mês de setembro, a abertura da Assembleia Geral reúne em Nova York chefes de Estado e de governo, diplomatas e organismos multilaterais. É a semana em que a agenda global de desenvolvimento recebe mais atenção.',
    agendaTitle: 'A Agenda 2030 e os ODS',
    agendaBody:
      'Adotada em 2015 pelos Estados-membros da ONU, a Agenda 2030 reúne 17 Objetivos de Desenvolvimento Sustentável. Cumpri-los depende também do setor privado.',
    whyTitle: 'Por que isso importa para as empresas brasileiras',
    statsLabel: 'DADOS DO CONTEXTO APRESENTADO NA EDIÇÃO 2026',
  },

  pacto: {
    eyebrow: 'SOBRE O REALIZADOR',
    title: 'Pacto Global da ONU – Rede Brasil',
    globalTitle: 'Sobre o Pacto Global da ONU',
    globalP1:
      'Como uma iniciativa especial do Secretário-Geral da ONU, o Pacto Global das Nações Unidas é uma convocação para que as empresas de todo o mundo alinhem suas operações e estratégias a dez princípios universais nas áreas de direitos humanos, trabalho, meio ambiente e anticorrupção.',
    globalP2:
      'Lançado em 2000, o Pacto Global orienta e apoia a comunidade empresarial global no avanço das metas e valores da ONU por meio de práticas corporativas responsáveis. Tem mais de 20 mil participantes distribuídos em 62 redes que cobrem 77 países, sendo a maior iniciativa de sustentabilidade corporativa do mundo. Há ainda 5 Hubs em diferentes regiões do mundo e mais 14 gerentes nacionais responsáveis pelo processo de implementação em mais 20 países.',
    globalLink: 'Siga @globalcompact · www.unglobalcompact.org ↗',
    brazilTitle: 'O Pacto Global – Rede Brasil',
    brazilP1:
      'O Pacto Global – Rede Brasil foi criado em 2003 e, hoje, é a segunda maior rede local do mundo, com mais de 2.000 participantes. Os mais de 60 projetos conduzidos no país abrangem, principalmente, os temas: Água, Oceano, Resíduos, Agricultura, Florestas, Clima, Direitos Humanos e Trabalho, Anticorrupção, Engajamento e Comunicação.',
    brazilP2:
      'No Brasil, o Pacto Global articula empresas em torno de compromissos estratégicos que fortalecem competitividade, integridade, inclusão e ação climática.',
    brazilLink: 'Siga @pactoglobalonubr · www.pactoglobal.org.br ↗',
    logoAlt: 'Logo Pacto Global da ONU - Rede Brasil',
    stats: [
      { value: '2.000+', label: 'Participantes Rede Brasil' },
      { value: '393', label: 'Org. Ambição 2030' },
      { value: '2Mi+', label: 'Trabalhadores Impactados' },
      { value: '2ª Maior', label: 'Rede Local do Mundo' },
    ],
    partnersLabel: (year: number) => `REALIZAÇÃO, PATROCÍNIO E APOIO DA EDIÇÃO ${year}`,
  },

  social: {
    eyebrow: 'REDES SOCIAIS',
    title: 'Acompanhe o SDGs in Brazil.',
    subtitle: 'Novidades da próxima edição e registros das anteriores nos perfis oficiais.',
  },

  gallery: {
    eyebrow: 'EDIÇÃO 2025 · SEDE DA ONU NY',
    title: 'Galeria da edição 2025.',
    subtitle: (count: number) =>
      `Momentos do SDGs in Brazil 2025 na Sede das Nações Unidas — ${count} registros oficiais.`,
    photoAlt: (id: number) => `SDGs in Brazil 2025 · registro oficial nº ${id}`,
    cardTitle: 'SDGs in Brazil 2025',
    dragHint: 'ARRASTE PARA EXPLORAR',
    prev: 'Foto anterior',
    next: 'Próxima foto',
    lightboxVenue: 'EDIÇÃO 2025 · SEDE DAS NAÇÕES UNIDAS · NOVA YORK',
    lightboxTitle: (id: number) => `Registro oficial SDGs in Brazil 2025 nº ${id}`,
    openHd: 'Abrir em HD ↗',
  },

  faq: {
    eyebrow: 'DÚVIDAS FREQUENTES',
    title: 'Perguntas frequentes.',
    titleAccent: 'O fórum e a próxima edição.',
    items: {
      what: {
        q: 'O que é o SDGs in Brazil?',
        a: 'É o fórum que reúne lideranças empresariais brasileiras na Sede das Nações Unidas, em Nova York, durante a semana da Assembleia Geral da ONU, para debater o papel do setor privado brasileiro na Agenda 2030 e nos Objetivos de Desenvolvimento Sustentável.',
      },
      organizer: {
        q: 'Quem organiza?',
        a: 'A realização é do Pacto Global da ONU – Rede Brasil. Cada edição conta com patrocinadores e apoiadores próprios; os da edição 2026 aparecem na seção sobre o Pacto Global.',
      },
      who: {
        q: 'Quem pode participar?',
        a: 'O público é formado por CEOs, presidentes, conselheiros e executivos C-Suite de empresas, em especial participantes do Pacto Global da ONU – Rede Brasil, além de diplomatas, autoridades governamentais e convidados. A participação depende de aprovação da organização e da disponibilidade de vagas.',
      },
      accreditation: {
        q: 'Como funciona o credenciamento na ONU?',
        a: 'O acesso ao complexo das Nações Unidas exige credenciamento prévio e individual, conforme as regras de segurança da ONU. Quem tem a participação aprovada recebe as orientações da organização por e-mail. Documento de viagem válido (passaporte e, quando aplicável, visto) é responsabilidade de cada participante.',
      },
      past: {
        q: 'Onde vejo os palestrantes das edições passadas?',
        a: 'Cada edição tem sua página no acervo. A edição 2026 reúne palestrantes e números; a edição 2025, a galeria de fotos oficial.',
      },
      press: {
        q: 'Sou da imprensa. Como faço a cobertura?',
        a: 'Jornalistas precisam de credenciamento de imprensa específico para cada edição, solicitado à organização. As orientações são divulgadas quando a data da edição é confirmada; até lá, use os canais oficiais do Pacto Global da ONU – Rede Brasil.',
      },
    },
    whenQ: (year: number) => `Quando é a edição ${year}?`,
    whenA: (year: number, date: string | null, venue: string | null) =>
      date
        ? `A edição ${year} acontece em ${date}${venue ? `, ${venue}` : ' (local a anunciar)'}. Os detalhes são publicados neste site.`
        : `A edição ${year} está em preparação. Data e local ainda não foram anunciados — use "Quero ser avisado(a)" para receber a confirmação.`,
    sponsorQ: 'Como minha empresa pode patrocinar?',
    sponsorA: (name: string, year: number) =>
      `Fale com ${name}, da equipe de parcerias, pelo e-mail indicado na seção "Seja parceiro". Ele envia as informações de patrocínio e apoio da edição ${year}.`,
    links: {
      past: 'Ver edições →',
      press: 'pactoglobal.org.br ↗',
      sponsor: 'Ir para "Seja parceiro" →',
    },
  },

  partner: {
    eyebrow: 'SEJA PARCEIRO',
    title: (year: number) => `Seja patrocinador da edição ${year}.`,
    body: (year: number) =>
      `A edição ${year} do SDGs in Brazil está em preparação. Fale com a equipe de parcerias para conhecer as possibilidades de patrocínio e apoio.`,
    benefitsTitle: 'O que sua marca ganha',
    benefits: [
      { title: 'VISIBILIDADE INSTITUCIONAL', desc: 'Associação a um fórum de alto nível que, nas edições realizadas, ocupou a Sede das Nações Unidas em Nova York.' },
      { title: 'RELACIONAMENTO C-SUITE', desc: 'Contato qualificado com lideranças do setor privado, governo, diplomacia e sociedade civil.' },
      { title: 'ASSOCIAÇÃO DE IMPACTO', desc: 'Posicionar sua marca na vanguarda da agenda socioambiental e dos Objetivos de Desenvolvimento Sustentável.' },
      { title: 'REDE GLOBAL DE CONTATOS', desc: 'Fortalecimento de parcerias estratégicas com organizações comprometidas com evidências e métricas reais.' },
    ],
    contactEyebrow: 'PARCERIAS E APOIO COMERCIAL',
    contactBody: 'Fale com a coordenação de parcerias para receber as cotas de patrocínio e as contrapartidas da próxima edição.',
    contactCta: 'Falar com parcerias →',
    mailSubject: (year: number) => `Interesse em patrocínio – SDGs in Brazil ${year}`,
    notifyTitle: 'Quer participar da próxima edição?',
    notifyBody: 'Receba a confirmação de data, local e abertura das manifestações de interesse.',
  },

  cta: {
    title: (year: number) => `A edição ${year} já está em preparação.`,
    subtitle:
      'Data, local e abertura das manifestações de interesse serão anunciados neste site. Deixe seu contato para ser avisado(a) primeiro.',
    partnerCta: 'Seja parceiro',
  },

  pageHeader: {
    breadcrumbLabel: 'Trilha de navegação',
    realized: 'Edição realizada',
    archive: 'Acervo',
    onThisPage: 'Nesta página',
  },

  edition: {
    sections: {
      about: 'Abertura',
      schedule: 'Programação',
      speakers: 'Palestrantes',
      venue: 'Local',
      partners: 'Parceiros',
      gallery: 'Galeria',
      leaders: 'Quem já passou',
    },
    partnersEyebrow: (year: number) => `EDIÇÃO ${year} · REALIZAÇÃO, PATROCÍNIO E APOIO`,
    partnersTitle: 'Quem tornou a edição possível.',
    dateAlt: '18 de setembro de 2026 - Sede da ONU - Nova York',
    title: (year: number) => `SDGs in Brazil ${year}`,
  },

  editionsPage: {
    title: 'Edições do SDGs in Brazil',
    subtitle: 'Palestrantes, números e registros de cada edição, reunidos em um só lugar.',
    statusRealized: 'Realizada',
    viewEdition: (year: number) => `Ver edição ${year} →`,
    contents: {
      schedule: 'Programação',
      speakers: 'Palestrantes',
      gallery: 'Galeria de fotos',
    },
  },

  about: {
    eyebrow: 'ABERTURA DA EDIÇÃO 2026 · SEDE DA ONU NY',
    title: 'Rumo a 2030: O Tempo da Prova.',
    quote: '"Comprometemos. Agimos. Agora, provamos."',
    stats: [
      { value: '35%', label: 'das metas dos ODS no caminho certo para 2030' },
      { value: '18%', label: 'das metas registraram retrocesso desde 2015' },
      { value: '4 Anos', label: 'era a janela restante, em 2026, para cumprir a Agenda 2030' },
    ],
    diagnosisEyebrow: 'DIAGNÓSTICO E CONTEXTO GLOBAL',
    diagnosisTitle: 'A Urgência de Resultados Verificáveis na Sede da ONU',
    diagnosisP1Before:
      'Dez anos após a adoção da Agenda 2030, o mundo fez avanços reais, mas o Relatório ODS 2025 da ONU é contundente: nenhum dos 17 Objetivos está no ritmo necessário. Com um déficit de financiamento de ',
    diagnosisP1Highlight: 'US$ 4 trilhões por ano',
    diagnosisP1After:
      ' nos países em desenvolvimento, estes quatro anos finais exigem comprovação empírica.',
    diagnosisP2:
      'Na sexta-feira que antecedeu a Assembleia Geral da ONU (AGNU-81), a liderança empresarial brasileira ocupou a Sede das Nações Unidas em Nova York para demonstrar que a sustentabilidade é o caminho para a perenidade dos negócios.',
    metaVenue: 'AGNU-81 · SEDE ONU NY',
    metaDate: '18 DE SETEMBRO DE 2026',
    officialRecord: 'FOTO · EDIÇÃO 2025',
    brandCity: 'SDGs in Brazil · Nova York',
    brandVenue: 'Sede das Nações Unidas',
    photos: [
      { tag: 'EDIÇÃO 2025 · SEDE DA ONU', title: 'Edição 2025 na ECOSOC Chamber das Nações Unidas' },
      { tag: 'EDIÇÃO 2025 · PLENÁRIA', title: 'Liderança Empresarial em Diálogo Multilateral' },
      { tag: 'EDIÇÃO 2025 · DEBATES', title: 'Compromissos Climáticos e Transição Justa' },
    ],
    forcesEyebrow: 'O CENÁRIO DE 2026',
    forcesTitle: 'Três Forças Simultâneas que Definem a Liderança Global',
    forcesSubtitle:
      'O mercado passou a exigir prova em vez de intenção. Quem possui substância empírica ocupa posição de vantagem competitiva real.',
    forcesFooterLabel: 'SDGs IN BRAZIL',
    forcesFooterCta: 'EVIDÊNCIAS 2026',
    forces: [
      {
        num: 'FORÇA 01',
        tag: 'Geopolítica & Mercados',
        title: 'O mundo se reorganizou',
        desc: 'Geopolítica instável, fragmentação de cadeias de valor e novos critérios socioambientais redefinem quem acessa mercados e capital global.',
      },
      {
        num: 'FORÇA 02',
        tag: 'Substância & Métricas',
        title: 'O ESG fatigue é real — e presente',
        desc: 'O mercado vive um momento de ceticismo crescente em relação à agenda ESG — não porque o tema perdeu relevância, mas para mostrar seu protagonismo na agenda de sustentabilidade.',
      },
      {
        num: 'FORÇA 03',
        tag: 'Compliance & Transparência',
        title: 'A prova é o novo padrão',
        desc: 'Rastreabilidade em tempo real e novas regulações globais tornaram a transparência verificável uma exigência mínima.',
      },
    ],
  },

  footer: {
    realization: 'REALIZAÇÃO',
    description:
      'Fórum de lideranças empresariais brasileiras na Sede das Nações Unidas, em Nova York, na semana da Assembleia Geral da ONU.',
    copyright: (year: number) =>
      `© ${year} SDGs in Brazil · Pacto Global da ONU - Rede Brasil. Todos os direitos reservados.`,
    cookiePreferences: 'Preferências de Cookies',
    tags: {
      sdgs: '18 ODS',
      agenda: 'AGENDA 2030',
      unga: 'SEMANA DA AGNU',
    },
  },

  schedule: {
    eyebrow: 'AGENDA OFICIAL · SEDE DA ONU NY',
    title: 'Grade de Programação.',
    titleAccent: '18 de Setembro de 2026.',
    subtitle:
      'A edição alternou keynotes, painéis com perguntas da plateia, entrevistas e talks, com foco nos 4 Pilares do Pacto Global da ONU - Rede Brasil. Programação conforme a agenda oficial divulgada.',
    periods: { all: 'Programação Completa', manha: 'Manhã (09h - 13h)', tarde: 'Tarde (13h - 18h)' },
    pillars: {
      'session-1': 'Movimento 1 · Governança',
      'session-2': 'Movimento 1 · Geopolítica',
      'session-3': 'Movimento 2 · Métricas ESG',
      'session-4': 'Movimento 2 · Anticorrupção & Integridade',
      'session-5': 'Almoço Executivo',
      'session-6': 'Movimento 2 · Gestão Hídrica',
      'session-7': 'Movimento 2 · IA & Ética Algorítmica',
      'session-8': 'Movimento 2 · Direitos Humanos',
      'session-9': 'Movimento 3 · Propósito & Valor',
      'session-10': 'Movimento 3 · Bioeconomia',
      'session-11': 'Movimento 3 · Transparência',
      'session-12': 'Movimento 3 · Visão de Futuro',
      'session-13': 'Encerramento Institucional',
    },
  },

  speakers: {
    eyebrow: 'PALESTRANTES DA EDIÇÃO 2026 · SEDE ONU NY',
    title: 'Corpo de Palestrantes.',
    titleAccent: 'Lideranças Globais & Nacionais.',
    subtitle:
      'CEOs, diplomatas e especialistas que integraram a programação de 2026 para apresentar evidências e métricas de transformação sustentável.',
    brandLabel: 'SDGs IN BRAZIL',
  },

  pastLeaders: {
    eyebrow: 'LEGADO & TRAJETÓRIA NA ONU',
    title: 'Quem já passou pelo SDGs in Brazil.',
    titleAccent: 'Protagonismo em Nova York.',
    subtitle:
      'CEOs, conselheiros, atletas, artistas e diplomatas de grande relevância internacional que já protagonizaram os painéis do SDGs in Brazil nas edições anteriores.',
    scrollHint: 'Role o mouse ou arraste lateralmente',
    fallbackQuote:
      'Personalidade de grande relevância no engajamento socioambiental e liderança na Sede da ONU em Nova York.',
  },

  sessionModal: {
    closeLabel: 'Fechar modal',
    aboutSession: 'SOBRE A SESSÃO',
    speakersLabel: 'ORADORES PARTICIPANTES',
    brand: 'SDGs IN BRAZIL 2026',
    venue: 'SEDE ONU NY',
  },

  venue: {
    eyebrow: 'LOCAL DA EDIÇÃO 2026 · NOVA YORK',
    title: 'Sede das Nações Unidas.',
    subtitle:
      'A edição 2026 foi realizada no complexo oficial das Nações Unidas em Manhattan, durante a semana da 81ª Assembleia Geral da ONU.',
    mapTitle: 'Sede das Nações Unidas - Google Maps',
    mapCaption: '📍 SEDE DAS NAÇÕES UNIDAS · NY 10017',
    details: [
      { title: 'Endereço', detail: '405 E 42nd St\nNew York, NY 10017\nEstados Unidos' },
      { title: 'Data & Horário', detail: '18 de setembro de 2026\n10:00 às 20:30 (EDT)' },
      { title: 'Contexto', detail: 'Semana da 81ª Assembleia Geral da ONU\nSexta-feira que antecedeu a AGNU-81' },
      { title: 'Realização', detail: 'Pacto Global da ONU - Rede Brasil' },
    ],
  },

  legal: {
    termsOfUse: 'Termos de Uso',
    privacyPolicy: 'Política de Privacidade',
  },
} as const;
