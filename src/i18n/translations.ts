import { CurrencyCode, LanguageCode } from '../types';

export interface LanguageOption {
  code: LanguageCode;
  shortCode: string;
  label: string;
  nativeName: string;
  flag: string;
  locale: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'ca', shortCode: 'CA', label: 'Català', nativeName: 'Català', flag: '🏳️', locale: 'ca-ES' },
  { code: 'es', shortCode: 'ES', label: 'Español', nativeName: 'Español', flag: '🇪🇸', locale: 'es-ES' },
  { code: 'en', shortCode: 'EN', label: 'English', nativeName: 'English', flag: '🇬🇧', locale: 'en-US' },
  { code: 'fr', shortCode: 'FR', label: 'Français', nativeName: 'Français', flag: '🇨🇭', locale: 'fr-CH' },
];

export interface TranslationBundle {
  metaTitle: string;
  nav: {
    collection: string;
    women: string;
    womenMobile: string;
    smart: string;
    smartMobile: string;
    manufacture: string;
    officialSeal: string;
    warranty: string;
    warrantyMobile: string;
    tracking: string;
    contact: string;
    contactTitle: string;
    languageTitle: string;
    languageHeader: string;
    currencyTitle: string;
    currencyHeader: string;
    currencyFooter: string;
    valise: string;
    valiseTitle: string;
    menuLabel: string;
    studio3D: string;
    concierge: string;
  };
  currencyNames: Record<CurrencyCode, string>;
  hero: {
    eyebrowLeft: string;
    eyebrowRight: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    subtitleBefore: string;
    subtitleStrong1: string;
    subtitleMiddle: string;
    subtitleStrong2: string;
    exploreCta: string;
    studio3DCta: string;
    conciergeCta: string;
    featuredPrefix: string;
    ddpIncluded: string;
    badgeSmart: string;
    badgeWomen: string;
    badgeDefault: string;
    specSheetBtn: string;
    view3DBtn: string;
    selectorLabels: [string, string, string];
    kpis: [
      { value: string; desc: string },
      { value: string; desc: string },
      { value: string; desc: string },
      { value: string; desc: string },
    ];
  };
  catalog: {
    eyebrow: string;
    title: string;
    filters: {
      all: string;
      complications: string;
      women: string;
      smart: string;
      sport: string;
    };
    womenBadge: string;
    view3DTitle: string;
    view3DBtn: string;
    detailsBtn: string;
    perspectiveLabels: [string, string, string];
    perspectiveTitles: [string, string, string];
    ddpLabel: string;
    addToBag: string;
    added: string;
  };
  womenSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    defaultBadge: string;
    perspectiveLabels: [string, string, string];
    perspectiveTitles: [string, string, string];
    diamondsAndCase: string;
    complicationLabel: string;
    ddpFullLabel: string;
    detailsBtn: string;
    addToBag: string;
    added: string;
  };
  smartSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    defaultBadge: string;
    perspectives: {
      frontal: string;
      wrist: string;
      macro: string;
    };
    perspectiveTitles: {
      frontal: string;
      wrist: string;
      macro: string;
    };
    ecgClinical: string;
    batterySuffix: string;
    encryptedChip: string;
    techHeader: string;
    osLabel: string;
    connectivityLabel: string;
    ddpFullLabel: string;
    detailsBtn: string;
    addToBag: string;
    added: string;
  };
  manufacture: {
    eyebrow: string;
    title: string;
    paragraphBefore: string;
    paragraphMiddle: string;
    paragraphAfter: string;
    exploreSealBtn: string;
    consultMasterBtn: string;
    cards: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
    ];
  };
  footer: {
    description: string;
    collectionsHeading: string;
    links: {
      complications: string;
      women: string;
      smart: string;
      manufacture: string;
      tracking: string;
    };
    conciergeHeading: string;
    address: string;
    chatBtn: string;
    sealBtn: string;
    contactHeading: string;
    authorCredit: string;
    contactEmail: string;
    contactPhone: string;
    copyright: string;
    rightTag: string;
    updatedLabel: string;
    contactForm: {
      heading: string;
      subtitle: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      messagePlaceholder: string;
      submitBtn: string;
      sendingBtn: string;
      successMsg: string;
      errorMsg: string;
    };
  };
  floatingConcierge: {
    label: string;
    title: string;
  };
  logo: {
    subtitle: string;
    titleTooltip: string;
  };
  logoModal: {
    closeLabel: string;
    genevaPrefix: string;
    activeTourbillon: string;
    heritageLine: string;
    quote: string;
    pillars: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
    ];
    view3DBtn: string;
    backBtn: string;
  };
  productModal: {
    closeTitle: string;
    womenBadge: string;
    prevImage: string;
    nextImage: string;
    galleryLabels: [string, string, string];
    open3DTitle: string;
    movementLabel: string;
    reserveUnit: string;
    jewelsUnit: string;
    caseLabel: string;
    dialLabel: string;
    strapLabel: string;
    engravingLabel: string;
    engravingMax: string;
    engravingPlaceholder: string;
    explore3DBtn: string;
    askConciergeBtn: string;
    ddpFull: string;
    addToValiseBtn: string;
    addedBtn: string;
  };
  viewer3D: {
    atelierPrefix: string;
    closeTitle: string;
    presets: {
      angle: string;
      front: string;
      profile: string;
      caseback: string;
    };
    showControls: string;
    hideControls: string;
    explodedLabel: string;
    rotateTitle: string;
    addToBag: string;
    added: string;
    hint: string;
  };
  cart: {
    title: string;
    singularPiece: string;
    pluralPieces: string;
    closeLabel: string;
    emptyTitle: string;
    emptyDesc: string;
    emptyBtn: string;
    removeTitle: string;
    engravingPrefix: string;
    decreaseQty: string;
    increaseQty: string;
    custodyLabel: string;
    includedCourtesy: string;
    totalIn: string;
    proceedBtn: string;
    guaranteeNote: string;
  };
  checkout: {
    closeLabel: string;
    confirmedEyebrow: string;
    thankYou: string;
    confirmedDesc: string;
    orderRefLabel: string;
    valiseTrackingLabel: string;
    certificateLabel: string;
    destinationPrefix: string;
    settledIn: string;
    backToBoutique: string;
    gatewayEyebrow: string;
    title: string;
    currencyLabel: string;
    paymentMethodLabel: string;
    methods: {
      card: string;
      swift: string;
      crypto: string;
      apple_pay: string;
    };
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      countryLabel: string;
      defaultCountry: string;
      cityLabel: string;
      cityPlaceholder: string;
      addressLabel: string;
      addressPlaceholder: string;
    };
    validationError: string;
    summaryHeading: string;
    qtyLabel: string;
    engravingLabel: string;
    transportLabel: string;
    included: string;
    dutiesLabel: string;
    covered100: string;
    totalAmount: string;
    submitBtn: string;
    submittingBtn: string;
    securityNote: string;
  };
  support: {
    salonTitle: string;
    genevaLabel: string;
    closeLabel: string;
    deptHeading: string;
    attachedPieceHeading: string;
    noPieceSelected: string;
    atelierServicesHeading: string;
    requestAppointmentBtn: string;
    verifyNfcBtn: string;
    verifyNfcPromptWithWatch: string;
    verifyNfcPromptGeneric: string;
    maintenanceGuideBtn: string;
    maintenancePrompt: string;
    bookingHeader: string;
    cancelBtn: string;
    salonOptions: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
    ];
    slotOptions: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
    ];
    confirmBookingBtn: string;
    bookingPromptTemplate: string;
    nextAvailability: string;
    watchPartTemplate: string;
    languagesNote: string;
    resetChatTitle: string;
    consultingPiece: string;
    youLabel: string;
    draftingSuffix: string;
    inputPlaceholderPrefix: string;
    sendBtn: string;
    encryptedFooter: string;
    continuousService: string;
    fallbackReply: string;
    reconnectError: string;
    departments: {
      master: {
        title: string;
        shortLabel: string;
        specialistName: string;
        roleTitle: string;
        deskLocation: string;
        prompts: [string, string, string];
        welcomeNote: string;
      };
      logistics: {
        title: string;
        shortLabel: string;
        specialistName: string;
        roleTitle: string;
        deskLocation: string;
        prompts: [string, string, string];
        welcomeNote: string;
      };
      banking: {
        title: string;
        shortLabel: string;
        specialistName: string;
        roleTitle: string;
        deskLocation: string;
        prompts: [string, string, string];
        welcomeNote: string;
      };
    };
  };
  trackingPage: {
    backToBoutique: string;
    insuredBadge: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    inputLabel: string;
    inputPlaceholder: string;
    searchBtn: string;
    searchingBtn: string;
    sampleCodesLabel: string;
    emptyInputError: string;
    notFoundError: string;
    networkError: string;
    errorHint: string;
    shipmentRefLabel: string;
    progressLabel: string;
    completedSuffix: string;
    originLabel: string;
    destinationLabel: string;
    locationLabel: string;
    etaLabel: string;
    emptyStateTitle: string;
    emptyStateDesc: string;
    statuses: {
      delivered: { label: string; desc: string };
      inTransit: { label: string; desc: string };
      inWarehouse: { label: string; desc: string };
    };
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  ca: {
    metaTitle: 'VAUCHER & GENÈVE — Haute Horlogerie',
    nav: {
      collection: 'Col·lecció',
      women: 'Dona',
      womenMobile: 'Col·lecció Femenina',
      smart: 'Intel·ligents',
      smartMobile: 'Luxe Intel·ligent',
      manufacture: 'Manufactura',
      officialSeal: 'Segell Oficial',
      warranty: 'Garantia',
      warrantyMobile: 'Garantia 5 Anys',
      tracking: 'Seguiment',
      contact: 'Contacte',
      contactTitle: 'Anar a la secció de contacte',
      languageTitle: 'Canviar idioma de la boutique',
      languageHeader: 'Idioma',
      currencyTitle: 'Canviar divisa de pagament',
      currencyHeader: 'Divises de Pagament',
      currencyFooter: 'Conversió oficial · Tipus fixat 72h',
      valise: 'Valisa',
      valiseTitle: 'Veure Valisa de Comandes',
      menuLabel: 'Menú principal',
      studio3D: 'Estudi 3D',
      concierge: 'Concierge',
    },
    currencyNames: {
      EUR: 'Euro',
      CHF: 'Franc Suís',
      USD: 'Dòlar EUA',
      GBP: 'Lliura Esterlina',
      JPY: 'Ien Japonès',
      AED: 'Dírham dels EAU',
      SGD: 'Dòlar de Singapur',
      MXN: 'Pes Mexicà',
    },
    hero: {
      eyebrowLeft: 'Manufactura Suïssa des de 1875',
      eyebrowRight: 'Ginebra',
      titleBefore: 'L’Art Etern de la ',
      titleHighlight: 'Precisió',
      titleAfter: ' Suïssa',
      subtitleBefore:
        'Peces úniques d’alta rellotgeria mecànica, joieria femenina i rellotges intel·ligents d’or i titani. Adquisició internacional en ',
      subtitleStrong1: '8 divises',
      subtitleMiddle: ', entrega blindada DDP i atenció de mestre rellotger ',
      subtitleStrong2: '24/7',
      exploreCta: 'Explorar Col·lecció',
      studio3DCta: 'Estudi 3D 360°',
      conciergeCta: 'Concierge 24h',
      featuredPrefix: 'Peça Destacada',
      ddpIncluded: 'Aranzels DDP Inclosos',
      badgeSmart: 'Luxe Intel·ligent',
      badgeWomen: 'Alta Joieria Dona',
      badgeDefault: 'Alta Rellotgeria',
      specSheetBtn: 'Fitxa',
      view3DBtn: 'Veure en 3D',
      selectorLabels: ['Tourbillon Astralis', 'Dona & Diamants', 'Luxe Intel·ligent'],
      kpis: [
        { value: '120+ Països', desc: 'Lliurament DDP amb custòdia Ferrari Group' },
        { value: '8 Divises', desc: 'Canvi oficial garantit 72h sense comissions' },
        { value: '5 Anys', desc: 'Garantia oficial & certificat COSC' },
        { value: '24/7 Suport', desc: 'Mestres rellotgers en directe des de Ginebra' },
      ],
    },
    catalog: {
      eyebrow: 'Catàleg Oficial · Ginebra',
      title: 'Col·lecció d’Alta Rellotgeria',
      filters: {
        all: 'Totes les Peces',
        complications: 'Grans Complicacions',
        women: 'Col·lecció Femenina',
        smart: 'Luxe Intel·ligent',
        sport: 'Esport & Nàutica',
      },
      womenBadge: 'Col·lecció Femenina',
      view3DTitle: 'Veure en 3D interactiu',
      view3DBtn: '3D',
      detailsBtn: 'Detalls',
      perspectiveLabels: ['Esfera', 'Al Canell', 'Macro'],
      perspectiveTitles: [
        "Vista frontal d'esfera del rellotge",
        'Vista al canell del mateix rellotge',
        'Detall macro a 45° dels acabats',
      ],
      ddpLabel: 'Preu DDP',
      addToBag: 'A la Valisa',
      added: 'Afegit',
    },
    womenSection: {
      eyebrow: 'Alta Rellotgeria Femenina · Alta Joieria',
      title: 'Col·lecció Femenina & Alta Joieria',
      subtitle:
        'Calibres mecànics miniaturitzats amb fases lunars poètiques, esferes de nacre natural i diamants i safirs engastats artesanalment a Ginebra.',
      defaultBadge: 'Alta Joieria',
      perspectiveLabels: ['Esfera', 'Canell', 'Macro'],
      perspectiveTitles: [
        'Vista Frontal · Esfera',
        'Vista al Canell del Mateix Rellotge',
        'Detall Macro 45° · Engastat & Calibre',
      ],
      diamondsAndCase: 'Diamants & Caixa',
      complicationLabel: 'Complicació',
      ddpFullLabel: 'Preu DDP (Aranzels i Assegurança Inclosos)',
      detailsBtn: 'Detalls',
      addToBag: 'A la Valisa',
      added: 'Afegit!',
    },
    smartSection: {
      eyebrow: 'Alta Rellotgeria Connectada · EAL6+',
      title: 'Rellotges de Luxe & Intel·ligents',
      subtitle:
        'Enginyeria suïssa híbrida en titani grau 5 i or rosa massís de 18 quirats amb xip criptogràfic per a custòdia patrimonial i telemetria clínica.',
      defaultBadge: 'Luxe Intel·ligent',
      perspectives: {
        frontal: 'Esfera',
        wrist: 'Al Braç',
        macro: 'Macro',
      },
      perspectiveTitles: {
        frontal: "Veure vista frontal d'esfera",
        wrist: 'Veure com queda posat al braç',
        macro: 'Veure detall macro a 45°',
      },
      ecgClinical: 'ECG Clínic',
      batterySuffix: 'd bateria',
      encryptedChip: 'EAL6+ Xifrat',
      techHeader: 'Tecnologia i Connectivitat Suïssa',
      osLabel: 'Sistema Operatiu',
      connectivityLabel: 'Connectivitat',
      ddpFullLabel: 'Preu DDP (Aranzels i Assegurança Inclosos)',
      detailsBtn: 'Detalls',
      addToBag: 'A la Valisa',
      added: 'Afegit!',
    },
    manufacture: {
      eyebrow: 'Tradició & Savoir-Faire · Des de 1875',
      title: 'Manufactura Central a Ginebra',
      paragraphBefore: 'Cada calibre de ',
      paragraphMiddle:
        ' passa més de 400 hores als bancs de bisellat a mà, gravat artesanal i regulació isòcrona en cinc posicions. Els nostres mestres rellotgers assemblen manualment cada espiral Breguet i certifiquen cada calibre amb el ',
      paragraphAfter: 'Poinçon de Genève',
      exploreSealBtn: 'Explorar Segell Oficial',
      consultMasterBtn: 'Consultar Mestre Rellotger',
      cards: [
        {
          title: 'Poinçon de Genève & COSC',
          desc: 'Doble certificació d’excel·lència suïssa amb número de sèrie gravat individualment al pont del tourbillon.',
        },
        {
          title: 'Logística Blindada DDP',
          desc: 'Lliurament en mà amb Ferrari Group i Malca-Amit a 120+ països, tots els impostos i duanes inclosos.',
        },
        {
          title: 'Garantia 5 Anys',
          desc: 'Cobertura internacional transferible i passaport digital encriptat per NFC dins l’estoig de noguera.',
        },
        {
          title: 'Pagament Multimoneda',
          desc: 'EUR, CHF, USD, GBP, JPY, AED, SGD i MXN amb tipus garantit 72h, SWIFT, targetes i cripto institucional.',
        },
      ],
    },
    footer: {
      description:
        'Manufactura d’alta rellotgeria suïssa fundada a Ginebra el 1875. Peces mecàniques de gran complicació, alta joieria femenina i rellotgeria connectada certificada.',
      collectionsHeading: 'Col·leccions',
      links: {
        complications: 'Grans Complicacions',
        women: 'Col·lecció Femenina',
        smart: 'Luxe Intel·ligent',
        manufacture: 'Manufactura & Garantia',
        tracking: 'Seguiment d’Enviaments',
      },
      conciergeHeading: 'Concierge Global 24/7',
      address: 'Rue du Rhône 42, 1204 Genève · Suïssa',
      chatBtn: 'Xat Mestre Rellotger',
      sealBtn: 'Segell Oficial',
      contactHeading: 'Contacte i Crèdits del Projecte',
      authorCredit: 'Dissenyat i desenvolupat per un estudiant de l’Institut Vidal i Barraquer',
      contactEmail: 'vaucher.horlogerie.vb@gmail.com',
      contactPhone: '+34 612 84 93 20',
      copyright: 'VAUCHER & GENÈVE SA · Tots els drets reservats',
      rightTag: 'Poinçon de Genève · Lliurament DDP Global',
      updatedLabel: 'Actualitzat',
      contactForm: {
        heading: 'Consulta Directa amb el Taller',
        subtitle: 'Envia’ns una consulta sobre peces, cites privades o enviaments.',
        namePlaceholder: 'Nom complet',
        emailPlaceholder: 'Correu electrònic',
        messagePlaceholder: 'El teu missatge o referència de rellotge...',
        submitBtn: 'Enviar consulta',
        sendingBtn: 'Enviant...',
        successMsg: 'Consulta enviada correctament. Et respondrem aviat.',
        errorMsg: 'No s’ha pogut enviar el formulari. Torna-ho a provar.',
      },
    },
    floatingConcierge: {
      label: 'Concierge 24/7',
      title: 'Suport tècnic horològic 24/7',
    },
    logo: {
      subtitle: 'Manufactura · 1875',
      titleTooltip: 'Veure el calibre animat i el segell complet de Vaucher & Genève',
    },
    logoModal: {
      closeLabel: 'Tancar',
      genevaPrefix: 'Ginebra',
      activeTourbillon: 'Tourbillon 60s Actiu',
      heritageLine: 'Fundada el 1875 · Rue du Rhône, Ginebra',
      quote: '«Alta Rellotgeria Artesanal, Segell de Ginebra i Cronometria de Precisió»',
      pillars: [
        {
          title: 'Segell de Ginebra',
          desc: 'Acabats artesanals certificats punt per punt al cantó de Ginebra.',
        },
        {
          title: 'Calibres Propis',
          desc: 'Tourbillons volants, calendaris seculars i calibres connectats EAL6+.',
        },
        {
          title: 'Custòdia Global',
          desc: 'Passaport NFC criptogràfic i garantia internacional de 5 anys.',
        },
      ],
      view3DBtn: 'Veure Calibre 3D',
      backBtn: 'Tornar a la Boutique',
    },
    productModal: {
      closeTitle: 'Tancar',
      womenBadge: 'Col·lecció Femenina',
      prevImage: 'Imatge anterior',
      nextImage: 'Següent imatge',
      galleryLabels: [
        'Vista Frontal · Caixa & Esfera d’Alta Rellotgeria',
        'Perspectiva al Canell · Saló de Ginebra',
        'Detall Macro 45° · Acabats & Complicació',
      ],
      open3DTitle: 'Obrir model 3D interactiu 360°',
      movementLabel: 'Moviment & Calibre',
      reserveUnit: 'reserva',
      jewelsUnit: 'robins',
      caseLabel: 'Caixa & Hermeticitat',
      dialLabel: 'Esfera & Agulles',
      strapLabel: 'Corretja & Tancament',
      engravingLabel: 'Gravat Artesanal al Fons de Caixa (Cortesia Ginebra)',
      engravingMax: 'Màx. 16 caràcters',
      engravingPlaceholder: 'Ex: J.V. · XI.2026 (Opcional)',
      explore3DBtn: 'Explorar Model 3D Interactiu',
      askConciergeBtn: 'Consultar Mestre Rellotger 24/7',
      ddpFull: 'Preu Final DDP (Duanes i Assegurança Inclosos)',
      addToValiseBtn: 'Afegir a la Valisa Blindada',
      addedBtn: 'Afegit a la Valisa!',
    },
    viewer3D: {
      atelierPrefix: 'Atelier 3D Haute Horlogerie',
      closeTitle: 'Tancar visualitzador 3D',
      presets: {
        angle: '3D 45°',
        front: 'Esfera',
        profile: 'Perfil',
        caseback: 'Fons Safir',
      },
      showControls: 'Mostrar Controls 3D Realistes',
      hideControls: 'Ocultar Controls',
      explodedLabel: 'Desglossat',
      rotateTitle: 'Rotació automàtica 360°',
      addToBag: 'A la Valisa',
      added: 'Afegit!',
      hint: 'Arrossegueu per girar · Roda per ampliar',
    },
    cart: {
      title: 'Valisa de Comandes',
      singularPiece: 'peça seleccionada',
      pluralPieces: 'peces seleccionades',
      closeLabel: 'Tancar valisa',
      emptyTitle: 'La vostra valisa és buida',
      emptyDesc:
        'Seleccioneu qualsevol guardatemps d’alta rellotgeria per iniciar la reserva internacional assegurada.',
      emptyBtn: "Descobrir Rellotges d'Alta Complicació",
      removeTitle: 'Eliminar de la valisa',
      engravingPrefix: 'Gravat:',
      decreaseQty: 'Disminuir quantitat',
      increaseQty: 'Augmentar quantitat',
      custodyLabel: 'Custòdia Blindada & Aranzels DDP',
      includedCourtesy: 'Inclosos (Cortesia)',
      totalIn: 'Total en',
      proceedBtn: 'Procedir al Pagament Multimoneda',
      guaranteeNote: "Tipus de canvi garantit 72h · Assegurança Lloyd's 100%",
    },
    checkout: {
      closeLabel: 'Tancar',
      confirmedEyebrow: 'Adquisició Internacional Confirmada',
      thankYou: 'Gràcies,',
      confirmedDesc:
        'La vostra comanda ha estat assignada a la cambra de custòdia de Ginebra. Tots els aranzels DDP i la pòlissa d’assegurança al 100% estan activats.',
      orderRefLabel: 'Referència Comanda',
      valiseTrackingLabel: 'Valisa Blindada Ferrari Group',
      certificateLabel: 'Certificat d’Origen & NFC',
      destinationPrefix: 'Destinació:',
      settledIn: 'Import liquidat en',
      backToBoutique: 'Tornar a la Boutique Vaucher & Genève',
      gatewayEyebrow: 'Passarel·la Segura 3D-Secure 2.0 & SWIFT',
      title: 'Pagament Multimoneda & Lliurament Blindat',
      currencyLabel: 'Divisa de Liquidació (Tipus garantit 72h)',
      paymentMethodLabel: 'Mètode de Pagament',
      methods: {
        card: 'Targeta',
        swift: 'SWIFT Suís',
        crypto: 'Cripto BTC/ETH',
        apple_pay: 'Apple Pay',
      },
      fields: {
        nameLabel: 'Nom Complet (Titular Certificat) *',
        namePlaceholder: 'Marc Vaucher',
        emailLabel: 'Correu Electrònic Confidencial *',
        emailPlaceholder: 'client@domini.ch',
        phoneLabel: 'Telèfon per Custòdia Biomètrica',
        phonePlaceholder: '+376 / +34 / +41 ...',
        countryLabel: 'País de Destinació DDP *',
        defaultCountry: 'Andorra / Catalunya / Espanya',
        cityLabel: 'Ciutat *',
        cityPlaceholder: 'Barcelona / Ginebra / Londres',
        addressLabel: 'Adreça de Lliurament en Mà *',
        addressPlaceholder: 'Passeig de Gràcia, 44',
      },
      validationError:
        'Si us plau, completeu totes les dades obligatòries de custòdia i lliurament.',
      summaryHeading: 'Resum de la Valisa',
      qtyLabel: 'Quantitat:',
      engravingLabel: 'Gravat:',
      transportLabel: 'Transport Blindat Ferrari Group',
      included: 'Inclòs',
      dutiesLabel: 'Duanes i Aranzels DDP',
      covered100: 'Coberts 100%',
      totalAmount: 'Import Total',
      submitBtn: 'Confirmar i Liquidar Comanda',
      submittingBtn: 'Verificant Custòdia...',
      securityNote: 'Encriptació bancària TLS 1.3 · Passaport digital NFC inclòs',
    },
    support: {
      salonTitle: 'Saló Concierge 24/7',
      genevaLabel: 'Ginebra',
      closeLabel: 'Tancar concierge',
      deptHeading: 'Departament Especialitzat',
      attachedPieceHeading: 'Peça de Catàleg Associada',
      noPieceSelected: 'Cap peça seleccionada (Consulta General)',
      atelierServicesHeading: 'Serveis Directes d’Atelier',
      requestAppointmentBtn: 'Sol·licitar Cita Privada a Ginebra',
      verifyNfcBtn: 'Verificar Passaport NFC & COSC',
      verifyNfcPromptWithWatch:
        'Com puc verificar el Certificat COSC i el Passaport NFC criptogràfic per al model {watchName} ({reference})?',
      verifyNfcPromptGeneric:
        'Com funciona la verificació amb el Passaport Digital NFC i el Certificat Oficial COSC / Poinçon de Genève?',
      maintenanceGuideBtn: 'Guia d’Hermeticitat & Revisió',
      maintenancePrompt:
        'Quina pauta de manteniment periòdic i revisió d’hermeticitat recomana la manufactura cada 5 anys?',
      bookingHeader: 'Reserva de Saló Privat',
      cancelBtn: 'Cancel·lar',
      salonOptions: [
        { value: 'Saló Privat Rue du Rhône · Ginebra', label: 'Saló Ginebra · Rue du Rhône' },
        { value: 'Saló Bahnhofstrasse · Zuric', label: 'Saló Zuric · Bahnhofstrasse' },
        { value: 'Presentació en Videoconferència Encriptada', label: 'Videoconferència Privada 4K' },
      ],
      slotOptions: [
        { value: '11:00 CET · Matí', label: '11:00 CET' },
        { value: '16:00 CET · Tarda', label: '16:00 CET' },
        { value: '19:30 CET · Saló Privat', label: '19:30 CET' },
      ],
      confirmBookingBtn: 'Confirmar Sol·licitud amb Concierge',
      bookingPromptTemplate:
        'Sol·licito concertar una Cita Privada al {salon} per a la data {date} ({slot}){watchPart}. Confirmar disponibilitat del saló.',
      nextAvailability: 'Pròxima disponibilitat',
      watchPartTemplate: ' per inspeccionar la peça {watchName} ({reference})',
      languagesNote: 'Atenció en català, castellà, anglès i francès',
      resetChatTitle: 'Reiniciar conversa',
      consultingPiece: 'Peça en consulta:',
      youLabel: 'Vós',
      draftingSuffix: 'està redactant la resposta...',
      inputPlaceholderPrefix: 'Escriviu la vostra consulta per a',
      sendBtn: 'Enviar',
      encryptedFooter: 'Canal Confidencial Encriptat · Vaucher & Genève',
      continuousService: 'Servei Ininterromput 24h / 365d',
      fallbackReply:
        'Gràcies per la seva consulta. El nostre taller de Ginebra respondrà tot seguit.',
      reconnectError:
        'Disculpeu, la connexió segura amb Ginebra s’està restablint. Podeu tornar a enviar la vostra consulta en uns instants.',
      departments: {
        master: {
          title: 'Mestre Rellotger · Calibres',
          shortLabel: 'Calibres',
          specialistName: 'Maître Horloger Pierre Laurent',
          roleTitle: 'Director de Grans Complicacions',
          deskLocation: 'Manufactura Central · Ginebra',
          prompts: [
            'Detalls tècnics del tourbillon volant i espiral Breguet',
            'Com realitzar la corda manual i cuidar l’hermeticitat?',
            'Quines certificacions Poinçon de Genève i COSC inclou?',
          ],
          welcomeNote:
            'Benvingut al Saló Tècnic 24/7 de Vaucher & Genève. Soc el Mestre Rellotger Pierre Laurent. Puc assessorar-lo sobre l’arquitectura dels nostres calibres, acabats a mà o cures preventives.',
        },
        logistics: {
          title: 'Logística Blindada DDP',
          shortLabel: 'Logística',
          specialistName: 'Jean-Luc Rochat',
          roleTitle: 'Cap de Custòdia · Ferrari Group & Malca-Amit',
          deskLocation: 'Torre Logística · Aeroport de Ginebra',
          prompts: [
            'Com funciona el transport blindat DDP al meu país?',
            'Quina assegurança cobreix l’enviament internacional?',
            'Quant triga el lliurament amb custòdia biomètrica?',
          ],
          welcomeNote:
            'Coordinem la sortida directa des de la nostra cambra cuirassada de Ginebra fins al seu domicili mitjançant Ferrari Group o Malca-Amit sota règim DDP amb tots els aranzels liquidats.',
        },
        banking: {
          title: 'Banca Privada · 8 Divises',
          shortLabel: 'Divises & SWIFT',
          specialistName: 'Claire Delacroix',
          roleTitle: 'Assessora Patrimonial · Tresoreria',
          deskLocation: 'Rue du Rhône 42 · Ginebra',
          prompts: [
            'Quines 8 divises accepteu i com es fixa el tipus de canvi?',
            'Avantatges del pagament per transferència suïssa SWIFT',
            'Accepteu liquidació en BTC, ETH o USDT amb acta notarial?',
          ],
          welcomeNote:
            'La nostra taula de tresoreria a Ginebra garanteix el tipus de canvi en 8 divises durant 72 hores sense comissions ocultes, tant per SWIFT suís com per actius digitals o targeta VIP.',
        },
      },
    },
    trackingPage: {
      backToBoutique: 'Tornar a la botiga',
      insuredBadge: 'Logística Assegurada · Connexió en temps real',
      eyebrow: 'Centre de Seguiment d’Enviaments',
      title: 'Localitza el teu enviament',
      subtitle:
        'Consulta a l’instant l’estat logístic, la ruta assignada i la data prevista de lliurament del teu paquet mitjançant el codi de seguiment oficial.',
      inputLabel: 'Codi de seguiment',
      inputPlaceholder: 'Introdueix el codi (ex. TRK-001)',
      searchBtn: 'Cercar',
      searchingBtn: 'Cercant...',
      sampleCodesLabel: 'Codis de prova disponibles:',
      emptyInputError: 'Introdueix un codi de seguiment vàlid per iniciar la cerca.',
      notFoundError: 'Codi no trobat',
      networkError: 'No s’ha pogut connectar amb el servei de seguiment. Torna-ho a provar en uns instants.',
      errorHint:
        'Verifica que el codi de seguiment sigui correcte (per exemple, TRK-001, TRK-002 o TRK-003) i torna a fer la cerca.',
      shipmentRefLabel: 'Referència d’enviament',
      progressLabel: 'Progrés de l’enviament',
      completedSuffix: 'completat',
      originLabel: 'Origen',
      destinationLabel: 'Destí',
      locationLabel: 'Ubicació actual',
      etaLabel: 'Data prevista (ETA)',
      emptyStateTitle: 'Pendent de consulta',
      emptyStateDesc:
        'Escriu el teu número d’expedició al cercador superior o selecciona un dels codis de prova per veure’n el recorregut i la barra de progrés.',
      statuses: {
        delivered: {
          label: 'Lliurat',
          desc: 'Lliurament confirmat a la destinació final.',
        },
        inTransit: {
          label: 'En trànsit',
          desc: 'Enviament en ruta cap al centre de destinació.',
        },
        inWarehouse: {
          label: 'En magatzem',
          desc: 'Recepcionat i registrat al centre logístic d’origen.',
        },
      },
    },
  },

  es: {
    metaTitle: 'VAUCHER & GENÈVE — Alta Relojería Suiza',
    nav: {
      collection: 'Colección',
      women: 'Mujer',
      womenMobile: 'Colección Femenina',
      smart: 'Inteligentes',
      smartMobile: 'Lujo Inteligente',
      manufacture: 'Manufactura',
      officialSeal: 'Sello Oficial',
      warranty: 'Garantía',
      warrantyMobile: 'Garantía 5 Años',
      tracking: 'Seguimiento',
      contact: 'Contacto',
      contactTitle: 'Ir a la sección de contacto',
      languageTitle: 'Cambiar idioma de la boutique',
      languageHeader: 'Idioma',
      currencyTitle: 'Cambiar divisa de pago',
      currencyHeader: 'Divisas de Pago',
      currencyFooter: 'Conversión oficial · Tipo fijado 72h',
      valise: 'Bolsa',
      valiseTitle: 'Ver Bolsa de Compra',
      menuLabel: 'Menú principal',
      studio3D: 'Estudio 3D',
      concierge: 'Concierge',
    },
    currencyNames: {
      EUR: 'Euro',
      CHF: 'Franco Suizo',
      USD: 'Dólar EE. UU.',
      GBP: 'Libra Esterlina',
      JPY: 'Yen Japonés',
      AED: 'Dírham EAU',
      SGD: 'Dólar Singapur',
      MXN: 'Peso Mexicano',
    },
    hero: {
      eyebrowLeft: 'Manufactura Suiza desde 1875',
      eyebrowRight: 'Ginebra',
      titleBefore: 'El Arte Eterno de la ',
      titleHighlight: 'Precisión',
      titleAfter: ' Suiza',
      subtitleBefore:
        'Piezas únicas de alta relojería mecánica, joyería femenina y relojes inteligentes en oro y titanio. Adquisición internacional en ',
      subtitleStrong1: '8 divisas',
      subtitleMiddle: ', envío blindado DDP y atención de maestro relojero ',
      subtitleStrong2: '24/7',
      exploreCta: 'Explorar Colección',
      studio3DCta: 'Estudio 3D 360°',
      conciergeCta: 'Concierge 24h',
      featuredPrefix: 'Pieza Destacada',
      ddpIncluded: 'Aranceles DDP Incluidos',
      badgeSmart: 'Lujo Inteligente',
      badgeWomen: 'Alta Joyería Mujer',
      badgeDefault: 'Alta Relojería',
      specSheetBtn: 'Ficha',
      view3DBtn: 'Ver en 3D',
      selectorLabels: ['Tourbillon Astralis', 'Mujer & Diamantes', 'Lujo Inteligente'],
      kpis: [
        { value: '120+ Países', desc: 'Entrega DDP con custodia Ferrari Group' },
        { value: '8 Divisas', desc: 'Cambio oficial garantizado 72h sin comisiones' },
        { value: '5 Años', desc: 'Garantía oficial & certificado COSC' },
        { value: '24/7 Soporte', desc: 'Maestros relojeros en directo desde Ginebra' },
      ],
    },
    catalog: {
      eyebrow: 'Catálogo Oficial · Ginebra',
      title: 'Colección de Alta Relojería',
      filters: {
        all: 'Todas las Piezas',
        complications: 'Grandes Complicaciones',
        women: 'Colección Femenina',
        smart: 'Lujo Inteligente',
        sport: 'Deporte & Náutica',
      },
      womenBadge: 'Colección Femenina',
      view3DTitle: 'Ver en 3D interactivo',
      view3DBtn: '3D',
      detailsBtn: 'Detalles',
      perspectiveLabels: ['Esfera', 'En Muñeca', 'Macro'],
      perspectiveTitles: [
        'Vista frontal de esfera del reloj',
        'Vista en la muñeca del mismo reloj',
        'Detalle macro a 45° de los acabados',
      ],
      ddpLabel: 'Precio DDP',
      addToBag: 'Añadir a la Bolsa',
      added: 'Añadido',
    },
    womenSection: {
      eyebrow: 'Alta Relojería Femenina · Alta Joyería',
      title: 'Colección Femenina & Alta Joyería',
      subtitle:
        'Calibres mecánicos miniaturizados con fases lunares poéticas, esferas de nácar natural y diamantes y zafiros engastados artesanalmente en Ginebra.',
      defaultBadge: 'Alta Joyería',
      perspectiveLabels: ['Esfera', 'Muñeca', 'Macro'],
      perspectiveTitles: [
        'Vista Frontal · Esfera',
        'Vista en Muñeca del Mismo Reloj',
        'Detalle Macro 45° · Engaste & Calibre',
      ],
      diamondsAndCase: 'Diamantes & Caja',
      complicationLabel: 'Complicación',
      ddpFullLabel: 'Precio DDP (Aranceles y Seguro Incluidos)',
      detailsBtn: 'Detalles',
      addToBag: 'Añadir a la Bolsa',
      added: '¡Añadido!',
    },
    smartSection: {
      eyebrow: 'Alta Relojería Conectada · EAL6+',
      title: 'Relojes de Lujo e Inteligentes',
      subtitle:
        'Ingeniería suiza híbrida en titanio grado 5 y oro rosa macizo de 18 quilates con chip criptográfico para custodia patrimonial y telemetría clínica.',
      defaultBadge: 'Lujo Inteligente',
      perspectives: {
        frontal: 'Esfera',
        wrist: 'En Muñeca',
        macro: 'Macro',
      },
      perspectiveTitles: {
        frontal: 'Ver vista frontal de esfera',
        wrist: 'Ver cómo queda puesto en la muñeca',
        macro: 'Ver detalle macro a 45°',
      },
      ecgClinical: 'ECG Clínico',
      batterySuffix: 'd batería',
      encryptedChip: 'EAL6+ Cifrado',
      techHeader: 'Tecnología y Conectividad Suiza',
      osLabel: 'Sistema Operativo',
      connectivityLabel: 'Conectividad',
      ddpFullLabel: 'Precio DDP (Aranceles y Seguro Incluidos)',
      detailsBtn: 'Detalles',
      addToBag: 'Añadir a la Bolsa',
      added: '¡Añadido!',
    },
    manufacture: {
      eyebrow: 'Tradición & Savoir-Faire · Desde 1875',
      title: 'Manufactura Central en Ginebra',
      paragraphBefore: 'Cada calibre de ',
      paragraphMiddle:
        ' pasa más de 400 horas en los bancos de biselado, grabado a mano y regulación isócrona en cinco posiciones. Nuestros maestros relojeros ensamblan manualmente cada espiral Breguet y certifican cada pieza con el ',
      paragraphAfter: 'Poinçon de Genève',
      exploreSealBtn: 'Explorar Sello Oficial',
      consultMasterBtn: 'Consultar Maestro Relojero',
      cards: [
        {
          title: 'Poinçon de Genève & COSC',
          desc: 'Doble certificación de excelencia suiza con número de serie grabado individualmente en el puente del tourbillon.',
        },
        {
          title: 'Logística Blindada DDP',
          desc: 'Entrega en mano con Ferrari Group y Malca-Amit en 120+ países, todos los impuestos y aduanas incluidos.',
        },
        {
          title: 'Garantía 5 Años',
          desc: 'Cobertura internacional transferible y pasaporte digital encriptado por NFC dentro del estuche de nogal.',
        },
        {
          title: 'Pago Multimoneda',
          desc: 'EUR, CHF, USD, GBP, JPY, AED, SGD y MXN con tipo garantizado 72h, SWIFT, tarjetas y cripto institucional.',
        },
      ],
    },
    footer: {
      description:
        'Manufactura de alta relojería suiza fundada en Ginebra en 1875. Piezas mecánicas de gran complicación, alta joyería femenina y relojería conectada certificada.',
      collectionsHeading: 'Colecciones',
      links: {
        complications: 'Grandes Complicaciones',
        women: 'Colección Femenina',
        smart: 'Lujo Inteligente',
        manufacture: 'Manufactura & Garantía',
        tracking: 'Seguimiento de Envíos',
      },
      conciergeHeading: 'Concierge Global 24/7',
      address: 'Rue du Rhône 42, 1204 Genève · Suiza',
      chatBtn: 'Chat Maestro Relojero',
      sealBtn: 'Sello Oficial',
      contactHeading: 'Contacto y Créditos del Proyecto',
      authorCredit: 'Diseñado y desarrollado por un estudiante del Institut Vidal i Barraquer',
      contactEmail: 'vaucher.horlogerie.vb@gmail.com',
      contactPhone: '+34 612 84 93 20',
      copyright: 'VAUCHER & GENÈVE SA · Todos los derechos reservados',
      rightTag: 'Poinçon de Genève · Entrega DDP Global',
      updatedLabel: 'Actualizado',
      contactForm: {
        heading: 'Consulta Directa con el Taller',
        subtitle: 'Envíanos una consulta sobre piezas, citas privadas o envíos.',
        namePlaceholder: 'Nombre completo',
        emailPlaceholder: 'Correo electrónico',
        messagePlaceholder: 'Tu mensaje o referencia de reloj...',
        submitBtn: 'Enviar consulta',
        sendingBtn: 'Enviando...',
        successMsg: 'Consulta enviada correctamente. Te responderemos pronto.',
        errorMsg: 'No se pudo enviar el formulario. Inténtalo de nuevo.',
      },
    },
    floatingConcierge: {
      label: 'Concierge 24/7',
      title: 'Soporte técnico relojero 24/7',
    },
    logo: {
      subtitle: 'Manufactura · 1875',
      titleTooltip: 'Ver el calibre animado y el sello completo de Vaucher & Genève',
    },
    logoModal: {
      closeLabel: 'Cerrar',
      genevaPrefix: 'Ginebra',
      activeTourbillon: 'Tourbillon 60s Activo',
      heritageLine: 'Fundada en 1875 · Rue du Rhône, Ginebra',
      quote: '«Alta Relojería Artesanal, Sello de Ginebra y Cronometría de Precisión»',
      pillars: [
        {
          title: 'Sello de Ginebra',
          desc: 'Acabados artesanales certificados punto por punto en el cantón de Ginebra.',
        },
        {
          title: 'Calibres Propios',
          desc: 'Tourbillones volantes, calendarios seculares y calibres conectados EAL6+.',
        },
        {
          title: 'Custodia Global',
          desc: 'Pasaporte NFC criptográfico y garantía internacional de 5 años.',
        },
      ],
      view3DBtn: 'Ver Calibre 3D',
      backBtn: 'Volver a la Boutique',
    },
    productModal: {
      closeTitle: 'Cerrar',
      womenBadge: 'Colección Femenina',
      prevImage: 'Imagen anterior',
      nextImage: 'Siguiente imagen',
      galleryLabels: [
        'Vista Frontal · Caja & Esfera de Alta Relojería',
        'Perspectiva en Muñeca · Salón de Ginebra',
        'Detalle Macro 45° · Acabados & Complicación',
      ],
      open3DTitle: 'Abrir modelo 3D interactivo 360°',
      movementLabel: 'Movimiento & Calibre',
      reserveUnit: 'reserva',
      jewelsUnit: 'rubíes',
      caseLabel: 'Caja & Hermeticidad',
      dialLabel: 'Esfera & Agujas',
      strapLabel: 'Correa & Cierre',
      engravingLabel: 'Grabado Artesanal en Fondo de Caja (Cortesía Ginebra)',
      engravingMax: 'Máx. 16 caracteres',
      engravingPlaceholder: 'Ej: J.V. · XI.2026 (Opcional)',
      explore3DBtn: 'Explorar Modelo 3D Interactivo',
      askConciergeBtn: 'Consultar Maestro Relojero 24/7',
      ddpFull: 'Precio Final DDP (Aduanas y Seguro Incluidos)',
      addToValiseBtn: 'Añadir a la Bolsa',
      addedBtn: '¡Añadido a la Bolsa!',
    },
    viewer3D: {
      atelierPrefix: 'Atelier 3D Alta Relojería',
      closeTitle: 'Cerrar visor 3D',
      presets: {
        angle: '3D 45°',
        front: 'Esfera',
        profile: 'Perfil',
        caseback: 'Fondo Zafiro',
      },
      showControls: 'Mostrar Controles 3D Realistas',
      hideControls: 'Ocultar Controles',
      explodedLabel: 'Despiece',
      rotateTitle: 'Rotación automática 360°',
      addToBag: 'Añadir a la Bolsa',
      added: '¡Añadido!',
      hint: 'Arrastre para girar · Rueda para ampliar',
    },
    cart: {
      title: 'Bolsa de Compra',
      singularPiece: 'pieza seleccionada',
      pluralPieces: 'piezas seleccionadas',
      closeLabel: 'Cerrar bolsa',
      emptyTitle: 'Su bolsa está vacía',
      emptyDesc:
        'Seleccione cualquier guardatiempos de alta relojería para iniciar su reserva internacional asegurada.',
      emptyBtn: 'Descubrir Relojes de Alta Complicación',
      removeTitle: 'Eliminar de la bolsa',
      engravingPrefix: 'Grabado:',
      decreaseQty: 'Disminuir cantidad',
      increaseQty: 'Aumentar cantidad',
      custodyLabel: 'Custodia Blindada & Aranceles DDP',
      includedCourtesy: 'Incluidos (Cortesía)',
      totalIn: 'Total en',
      proceedBtn: 'Proceder al Pago Multimoneda',
      guaranteeNote: "Tipo de cambio garantizado 72h · Seguro Lloyd's 100%",
    },
    checkout: {
      closeLabel: 'Cerrar',
      confirmedEyebrow: 'Adquisición Internacional Confirmada',
      thankYou: 'Gracias,',
      confirmedDesc:
        'Su pedido ha sido asignado a la cámara de custodia de Ginebra. Todos los aranceles DDP y la póliza de seguro al 100% están activados.',
      orderRefLabel: 'Referencia Pedido',
      valiseTrackingLabel: 'Maletín Blindado Ferrari Group',
      certificateLabel: 'Certificado de Origen & NFC',
      destinationPrefix: 'Destino:',
      settledIn: 'Importe liquidado en',
      backToBoutique: 'Volver a la Boutique Vaucher & Genève',
      gatewayEyebrow: 'Pasarela Segura 3D-Secure 2.0 & SWIFT',
      title: 'Pago Multimoneda & Entrega Blindada',
      currencyLabel: 'Divisa de Liquidación (Tipo garantizado 72h)',
      paymentMethodLabel: 'Método de Pago',
      methods: {
        card: 'Tarjeta',
        swift: 'SWIFT Suizo',
        crypto: 'Cripto BTC/ETH',
        apple_pay: 'Apple Pay',
      },
      fields: {
        nameLabel: 'Nombre Completo (Titular Certificado) *',
        namePlaceholder: 'Marc Vaucher',
        emailLabel: 'Correo Electrónico Confidencial *',
        emailPlaceholder: 'cliente@dominio.ch',
        phoneLabel: 'Teléfono para Custodia Biométrica',
        phonePlaceholder: '+34 / +41 / +52 ...',
        countryLabel: 'País de Destino DDP *',
        defaultCountry: 'España / Andorra / Latinoamérica',
        cityLabel: 'Ciudad *',
        cityPlaceholder: 'Madrid / Barcelona / Ginebra',
        addressLabel: 'Dirección de Entrega en Mano *',
        addressPlaceholder: 'Calle de Serrano, 44',
      },
      validationError:
        'Por favor, complete todos los datos obligatorios de custodia y entrega.',
      summaryHeading: 'Resumen del Pedido',
      qtyLabel: 'Cantidad:',
      engravingLabel: 'Grabado:',
      transportLabel: 'Transporte Blindado Ferrari Group',
      included: 'Incluido',
      dutiesLabel: 'Aduanas y Aranceles DDP',
      covered100: 'Cubiertos 100%',
      totalAmount: 'Importe Total',
      submitBtn: 'Confirmar y Liquidar Pedido',
      submittingBtn: 'Verificando Custodia...',
      securityNote: 'Cifrado bancario TLS 1.3 · Pasaporte digital NFC incluido',
    },
    support: {
      salonTitle: 'Salón Concierge 24/7',
      genevaLabel: 'Ginebra',
      closeLabel: 'Cerrar concierge',
      deptHeading: 'Departamento Especializado',
      attachedPieceHeading: 'Pieza de Catálogo Asociada',
      noPieceSelected: 'Ninguna pieza seleccionada (Consulta General)',
      atelierServicesHeading: 'Servicios Directos de Atelier',
      requestAppointmentBtn: 'Solicitar Cita Privada en Ginebra',
      verifyNfcBtn: 'Verificar Pasaporte NFC & COSC',
      verifyNfcPromptWithWatch:
        '¿Cómo puedo verificar el Certificado COSC y el Pasaporte NFC criptográfico para el modelo {watchName} ({reference})?',
      verifyNfcPromptGeneric:
        '¿Cómo funciona la verificación con el Pasaporte Digital NFC y el Certificado Oficial COSC / Poinçon de Genève?',
      maintenanceGuideBtn: 'Guía de Hermeticidad & Revisión',
      maintenancePrompt:
        '¿Qué pauta de mantenimiento periódico y prueba de hermeticidad recomienda la manufactura cada 5 años?',
      bookingHeader: 'Reserva de Salón Privado',
      cancelBtn: 'Cancelar',
      salonOptions: [
        { value: 'Salón Privado Rue du Rhône · Ginebra', label: 'Salón Ginebra · Rue du Rhône' },
        { value: 'Salón Bahnhofstrasse · Zúrich', label: 'Salón Zúrich · Bahnhofstrasse' },
        { value: 'Presentación por Videoconferencia Cifrada', label: 'Videoconferencia Privada 4K' },
      ],
      slotOptions: [
        { value: '11:00 CET · Mañana', label: '11:00 CET' },
        { value: '16:00 CET · Tarde', label: '16:00 CET' },
        { value: '19:30 CET · Salón Privado', label: '19:30 CET' },
      ],
      confirmBookingBtn: 'Confirmar Solicitud con Concierge',
      bookingPromptTemplate:
        'Solicito concertar una Cita Privada en el {salon} para la fecha {date} ({slot}){watchPart}. Confirmar disponibilidad del salón.',
      nextAvailability: 'Próxima disponibilidad',
      watchPartTemplate: ' para inspeccionar la pieza {watchName} ({reference})',
      languagesNote: 'Atención en catalán, español, inglés y francés',
      resetChatTitle: 'Reiniciar conversación',
      consultingPiece: 'Pieza en consulta:',
      youLabel: 'Usted',
      draftingSuffix: 'está redactando la respuesta...',
      inputPlaceholderPrefix: 'Escriba su consulta para',
      sendBtn: 'Enviar',
      encryptedFooter: 'Canal Confidencial Cifrado · Vaucher & Genève',
      continuousService: 'Servicio Ininterrumpido 24h / 365d',
      fallbackReply:
        'Gracias por su consulta. Nuestro taller de Ginebra responderá a continuación.',
      reconnectError:
        'Disculpe, la conexión segura con Ginebra se está restableciendo. Puede volver a enviar su consulta en unos instantes.',
      departments: {
        master: {
          title: 'Maestro Relojero · Calibres',
          shortLabel: 'Calibres',
          specialistName: 'Maître Horloger Pierre Laurent',
          roleTitle: 'Director de Grandes Complicaciones',
          deskLocation: 'Manufactura Central · Ginebra',
          prompts: [
            'Detalles técnicos del tourbillon volante y espiral Breguet',
            '¿Cómo dar cuerda manual y cuidar la hermeticidad?',
            '¿Qué certificaciones Poinçon de Genève y COSC incluye?',
          ],
          welcomeNote:
            'Bienvenido al Salón Técnico 24/7 de Vaucher & Genève. Soy el Maestro Relojero Pierre Laurent. Puedo asesorarle sobre la arquitectura de nuestros calibres, acabados a mano o cuidados preventivos.',
        },
        logistics: {
          title: 'Logística Blindada DDP',
          shortLabel: 'Logística',
          specialistName: 'Jean-Luc Rochat',
          roleTitle: 'Jefe de Custodia · Ferrari Group & Malca-Amit',
          deskLocation: 'Torre Logística · Aeropuerto de Ginebra',
          prompts: [
            '¿Cómo funciona el transporte blindado DDP a mi país?',
            '¿Qué seguro cubre el envío internacional?',
            '¿Cuánto tarda la entrega con custodia biométrica?',
          ],
          welcomeNote:
            'Coordinamos la salida directa desde nuestra cámara acorazada en Ginebra hasta su domicilio mediante Ferrari Group o Malca-Amit bajo modalidad DDP con todos los aranceles liquidados.',
        },
        banking: {
          title: 'Banca Privada · 8 Divisas',
          shortLabel: 'Divisas & SWIFT',
          specialistName: 'Claire Delacroix',
          roleTitle: 'Asesora Patrimonial · Tesorería',
          deskLocation: 'Rue du Rhône 42 · Ginebra',
          prompts: [
            '¿Qué 8 divisas aceptan y cómo se fija el tipo de cambio?',
            'Ventajas del pago por transferencia suiza SWIFT',
            '¿Aceptan liquidación en BTC, ETH o USDT con acta notarial?',
          ],
          welcomeNote:
            'Nuestra mesa de tesorería en Ginebra garantiza el tipo de cambio en 8 divisas durante 72 horas sin comisiones ocultas, tanto por SWIFT suizo como mediante activos digitales o tarjeta VIP.',
        },
      },
    },
    trackingPage: {
      backToBoutique: 'Volver a la boutique',
      insuredBadge: 'Logística Asegurada · Conexión en tiempo real',
      eyebrow: 'Centro de Seguimiento de Envíos',
      title: 'Localiza tu envío',
      subtitle:
        'Consulta al instante el estado logístico, la ruta asignada y la fecha prevista de entrega de tu paquete mediante el código de seguimiento oficial.',
      inputLabel: 'Código de seguimiento',
      inputPlaceholder: 'Introduce el código (ej. TRK-001)',
      searchBtn: 'Buscar',
      searchingBtn: 'Buscando...',
      sampleCodesLabel: 'Códigos de prueba disponibles:',
      emptyInputError: 'Introduce un código de seguimiento válido para iniciar la búsqueda.',
      notFoundError: 'Código no encontrado',
      networkError: 'No se pudo conectar con el servicio de seguimiento. Inténtalo de nuevo en unos instantes.',
      errorHint:
        'Verifica que el código de seguimiento sea correcto (por ejemplo, TRK-001, TRK-002 o TRK-003) e inténtalo de nuevo.',
      shipmentRefLabel: 'Referencia de envío',
      progressLabel: 'Progreso del envío',
      completedSuffix: 'completado',
      originLabel: 'Origen',
      destinationLabel: 'Destino',
      locationLabel: 'Ubicación actual',
      etaLabel: 'Fecha prevista (ETA)',
      emptyStateTitle: 'Pendiente de consulta',
      emptyStateDesc:
        'Escribe tu número de expedición en el buscador superior o selecciona uno de los códigos de prueba para ver su recorrido y la barra de progreso.',
      statuses: {
        delivered: {
          label: 'Entregado',
          desc: 'Entrega confirmada en el destino final.',
        },
        inTransit: {
          label: 'En tránsito',
          desc: 'Envío en ruta hacia el centro de destino.',
        },
        inWarehouse: {
          label: 'En almacén',
          desc: 'Recepcionado y registrado en el centro logístico de origen.',
        },
      },
    },
  },

  en: {
    metaTitle: 'VAUCHER & GENÈVE — Swiss Haute Horlogerie',
    nav: {
      collection: 'Collection',
      women: 'Ladies',
      womenMobile: 'Ladies Collection',
      smart: 'Smartwatches',
      smartMobile: 'Connected Luxury',
      manufacture: 'Manufacture',
      officialSeal: 'Geneva Seal',
      warranty: 'Warranty',
      warrantyMobile: '5-Year Warranty',
      tracking: 'Tracking',
      contact: 'Contact',
      contactTitle: 'Go to contact section',
      languageTitle: 'Switch boutique language',
      languageHeader: 'Language',
      currencyTitle: 'Switch payment currency',
      currencyHeader: 'Payment Currencies',
      currencyFooter: 'Official rate · Locked for 72h',
      valise: 'Bag',
      valiseTitle: 'View Shopping Bag',
      menuLabel: 'Main menu',
      studio3D: '3D Studio',
      concierge: 'Concierge',
    },
    currencyNames: {
      EUR: 'Euro',
      CHF: 'Swiss Franc',
      USD: 'US Dollar',
      GBP: 'British Pound',
      JPY: 'Japanese Yen',
      AED: 'UAE Dirham',
      SGD: 'Singapore Dollar',
      MXN: 'Mexican Peso',
    },
    hero: {
      eyebrowLeft: 'Swiss Manufacture Since 1875',
      eyebrowRight: 'Geneva',
      titleBefore: 'The Eternal Art of Swiss ',
      titleHighlight: 'Precision',
      titleAfter: '',
      subtitleBefore:
        'Rare mechanical haute horlogerie, ladies high jewelry timepieces, and connected watches in solid gold and titanium. International acquisition in ',
      subtitleStrong1: '8 currencies',
      subtitleMiddle: ', DDP armored courier delivery, and ',
      subtitleStrong2: '24/7 master watchmaker support',
      exploreCta: 'Explore Collection',
      studio3DCta: '3D Studio 360°',
      conciergeCta: '24/7 Concierge',
      featuredPrefix: 'Featured Timepiece',
      ddpIncluded: 'DDP Duties Included',
      badgeSmart: 'Connected Luxury',
      badgeWomen: 'Ladies High Jewelry',
      badgeDefault: 'Haute Horlogerie',
      specSheetBtn: 'Details',
      view3DBtn: 'View in 3D',
      selectorLabels: ['Astralis Tourbillon', 'Ladies & Diamonds', 'Connected Luxury'],
      kpis: [
        { value: '120+ Countries', desc: 'DDP armored delivery via Ferrari Group' },
        { value: '8 Currencies', desc: 'Official rate locked 72h with zero fees' },
        { value: '5 Years', desc: 'International warranty & COSC certificate' },
        { value: '24/7 Support', desc: 'Master watchmakers live from Geneva' },
      ],
    },
    catalog: {
      eyebrow: 'Official Catalogue · Geneva',
      title: 'Haute Horlogerie Collection',
      filters: {
        all: 'All Timepieces',
        complications: 'Grand Complications',
        women: 'Ladies Collection',
        smart: 'Connected Luxury',
        sport: 'Sport & Nautical',
      },
      womenBadge: 'Ladies Collection',
      view3DTitle: 'Inspect in interactive 3D',
      view3DBtn: '3D',
      detailsBtn: 'Details',
      perspectiveLabels: ['Dial', 'On Wrist', 'Macro'],
      perspectiveTitles: [
        'Front studio dial view',
        'Same timepiece on the wrist',
        '45° macro detail of finishing',
      ],
      ddpLabel: 'DDP Price',
      addToBag: 'Add to Bag',
      added: 'Added',
    },
    womenSection: {
      eyebrow: 'Ladies Haute Horlogerie · High Jewelry',
      title: 'Ladies Collection & High Jewelry',
      subtitle:
        'Miniaturized mechanical calibers paired with poetic moonphases, natural mother-of-pearl dials, and hand-set diamonds and sapphires in Geneva.',
      defaultBadge: 'High Jewelry',
      perspectiveLabels: ['Dial', 'Wrist', 'Macro'],
      perspectiveTitles: [
        'Front View · Dial',
        'On-Wrist View of the Same Watch',
        '45° Macro Detail · Gem-Setting & Caliber',
      ],
      diamondsAndCase: 'Diamonds & Case',
      complicationLabel: 'Complication',
      ddpFullLabel: 'DDP Price (All Duties & Insurance Included)',
      detailsBtn: 'Details',
      addToBag: 'Add to Bag',
      added: 'Added!',
    },
    smartSection: {
      eyebrow: 'Connected Haute Horlogerie · EAL6+',
      title: 'Connected Luxury Timepieces',
      subtitle:
        'Hybrid Swiss engineering crafted in grade 5 titanium and 18k solid rose gold with isolated cryptographic enclave and clinical telemetry.',
      defaultBadge: 'Connected Luxury',
      perspectives: {
        frontal: 'Dial',
        wrist: 'On Wrist',
        macro: 'Macro',
      },
      perspectiveTitles: {
        frontal: 'Front studio dial view',
        wrist: 'View on the wrist',
        macro: '45° macro detail view',
      },
      ecgClinical: 'Clinical ECG',
      batterySuffix: 'd battery',
      encryptedChip: 'EAL6+ Enclave',
      techHeader: 'Swiss Technology & Connectivity',
      osLabel: 'Operating System',
      connectivityLabel: 'Connectivity',
      ddpFullLabel: 'DDP Price (All Duties & Insurance Included)',
      detailsBtn: 'Details',
      addToBag: 'Add to Bag',
      added: 'Added!',
    },
    manufacture: {
      eyebrow: 'Heritage & Savoir-Faire · Since 1875',
      title: 'Central Manufacture in Geneva',
      paragraphBefore: 'Every movement by ',
      paragraphMiddle:
        ' undergoes over 400 hours of hand-beveling, engraving, and five-position isochronous regulation. Our master watchmakers hand-assemble every Breguet overcoil and certify each caliber with the ',
      paragraphAfter: 'Geneva Seal (Poinçon de Genève)',
      exploreSealBtn: 'Explore Geneva Seal',
      consultMasterBtn: 'Consult Master Watchmaker',
      cards: [
        {
          title: 'Poinçon de Genève & COSC',
          desc: 'Dual Swiss certification of excellence with an individual serial number hand-engraved on the tourbillon bridge.',
        },
        {
          title: 'DDP Armored Logistics',
          desc: 'Hand-delivered worldwide via Ferrari Group and Malca-Amit across 120+ countries with all duties pre-cleared.',
        },
        {
          title: '5-Year Warranty',
          desc: 'Transferable international coverage and encrypted NFC digital passport inside the Swiss walnut presentation box.',
        },
        {
          title: 'Multi-Currency Settlement',
          desc: 'EUR, CHF, USD, GBP, JPY, AED, SGD, and MXN with a 72h rate lock via SWIFT, private cards, or institutional crypto.',
        },
      ],
    },
    footer: {
      description:
        'Independent Swiss haute horlogerie manufacture founded in Geneva in 1875. Grand complication calibers, ladies high jewelry, and certified connected watches.',
      collectionsHeading: 'Collections',
      links: {
        complications: 'Grand Complications',
        women: 'Ladies Collection',
        smart: 'Connected Luxury',
        manufacture: 'Manufacture & Warranty',
        tracking: 'Shipment Tracking',
      },
      conciergeHeading: '24/7 Global Concierge',
      address: 'Rue du Rhône 42, 1204 Geneva · Switzerland',
      chatBtn: 'Chat with Watchmaker',
      sealBtn: 'Geneva Seal',
      contactHeading: 'Contact & Project Credits',
      authorCredit: 'Designed and built by a student at Institut Vidal i Barraquer',
      contactEmail: 'vaucher.horlogerie.vb@gmail.com',
      contactPhone: '+34 612 84 93 20',
      copyright: 'VAUCHER & GENÈVE SA · All rights reserved',
      rightTag: 'Geneva Seal · Global DDP Delivery',
      updatedLabel: 'Updated',
      contactForm: {
        heading: 'Direct Atelier Inquiry',
        subtitle: 'Send us a question regarding timepieces, private salons, or shipments.',
        namePlaceholder: 'Full name',
        emailPlaceholder: 'Email address',
        messagePlaceholder: 'Your message or watch reference...',
        submitBtn: 'Send inquiry',
        sendingBtn: 'Sending...',
        successMsg: 'Inquiry sent successfully. We will reply shortly.',
        errorMsg: 'Could not send the form. Please try again.',
      },
    },
    floatingConcierge: {
      label: 'Concierge 24/7',
      title: '24/7 Horological Technical Concierge',
    },
    logo: {
      subtitle: 'Manufacture · 1875',
      titleTooltip: 'View live mechanical caliber and official Vaucher & Genève seal',
    },
    logoModal: {
      closeLabel: 'Close',
      genevaPrefix: 'Geneva',
      activeTourbillon: '60s Tourbillon Active',
      heritageLine: 'Founded in 1875 · Rue du Rhône, Geneva',
      quote: '“Artisanal Haute Horlogerie, Geneva Seal & Precision Chronometry”',
      pillars: [
        {
          title: 'Geneva Seal',
          desc: 'Handcrafted finishing inspected point by point within the Canton of Geneva.',
        },
        {
          title: 'In-House Calibers',
          desc: 'Flying tourbillons, secular perpetual calendars, and EAL6+ connected calibers.',
        },
        {
          title: 'Global Custody',
          desc: 'Cryptographic NFC passport and transferable 5-year international warranty.',
        },
      ],
      view3DBtn: 'Inspect 3D Caliber',
      backBtn: 'Return to Boutique',
    },
    productModal: {
      closeTitle: 'Close',
      womenBadge: 'Ladies Collection',
      prevImage: 'Previous image',
      nextImage: 'Next image',
      galleryLabels: [
        'Front Studio · Haute Horlogerie Case & Dial',
        'On-Wrist Perspective · Geneva Salon',
        '45° Macro Detail · Finishing & Complication',
      ],
      open3DTitle: 'Open interactive 360° 3D model',
      movementLabel: 'Movement & Caliber',
      reserveUnit: 'power reserve',
      jewelsUnit: 'jewels',
      caseLabel: 'Case & Water Resistance',
      dialLabel: 'Dial & Hands',
      strapLabel: 'Strap & Clasp',
      engravingLabel: 'Complimentary Caseback Engraving (Geneva Atelier)',
      engravingMax: 'Max. 16 characters',
      engravingPlaceholder: 'Ex: J.V. · XI.2026 (Optional)',
      explore3DBtn: 'Explore Interactive 3D Model',
      askConciergeBtn: 'Consult Master Watchmaker 24/7',
      ddpFull: 'Final DDP Price (Customs & Insurance Included)',
      addToValiseBtn: 'Add to Shopping Bag',
      addedBtn: 'Added to Bag!',
    },
    viewer3D: {
      atelierPrefix: '3D Haute Horlogerie Studio',
      closeTitle: 'Close 3D viewer',
      presets: {
        angle: '3D 45°',
        front: 'Dial',
        profile: 'Profile',
        caseback: 'Sapphire Back',
      },
      showControls: 'Show Realistic 3D Controls',
      hideControls: 'Hide Controls',
      explodedLabel: 'Exploded View',
      rotateTitle: '360° auto-rotation',
      addToBag: 'Add to Bag',
      added: 'Added!',
      hint: 'Drag to orbit · Scroll to zoom',
    },
    cart: {
      title: 'Shopping Bag',
      singularPiece: 'timepiece selected',
      pluralPieces: 'timepieces selected',
      closeLabel: 'Close shopping bag',
      emptyTitle: 'Your shopping bag is empty',
      emptyDesc:
        'Select any haute horlogerie timepiece to begin your fully insured international acquisition.',
      emptyBtn: 'Discover Grand Complication Watches',
      removeTitle: 'Remove from shopping bag',
      engravingPrefix: 'Engraving:',
      decreaseQty: 'Decrease quantity',
      increaseQty: 'Increase quantity',
      custodyLabel: 'Armored Custody & DDP Duties',
      includedCourtesy: 'Included (Complimentary)',
      totalIn: 'Total in',
      proceedBtn: 'Proceed to Multi-Currency Checkout',
      guaranteeNote: "72h rate lock · 100% Lloyd's of London insured",
    },
    checkout: {
      closeLabel: 'Close',
      confirmedEyebrow: 'International Acquisition Confirmed',
      thankYou: 'Thank you,',
      confirmedDesc:
        'Your order has been assigned to our Geneva high-security vault. All DDP customs duties and 100% insurance coverage are now active.',
      orderRefLabel: 'Order Reference',
      valiseTrackingLabel: 'Ferrari Group Armored Case',
      certificateLabel: 'Certificate of Origin & NFC',
      destinationPrefix: 'Destination:',
      settledIn: 'Settled in',
      backToBoutique: 'Return to Vaucher & Genève Boutique',
      gatewayEyebrow: 'Secure 3D-Secure 2.0 & SWIFT Gateway',
      title: 'Multi-Currency Settlement & Armored Delivery',
      currencyLabel: 'Settlement Currency (72h rate guarantee)',
      paymentMethodLabel: 'Payment Method',
      methods: {
        card: 'Card',
        swift: 'Swiss SWIFT',
        crypto: 'Crypto BTC/ETH',
        apple_pay: 'Apple Pay',
      },
      fields: {
        nameLabel: 'Full Name (Certificate Holder) *',
        namePlaceholder: 'Marc Vaucher',
        emailLabel: 'Confidential Email *',
        emailPlaceholder: 'client@domain.ch',
        phoneLabel: 'Phone for Biometric Handover',
        phonePlaceholder: '+41 / +44 / +1 ...',
        countryLabel: 'DDP Destination Country *',
        defaultCountry: 'Switzerland / United Kingdom / United States',
        cityLabel: 'City *',
        cityPlaceholder: 'London / Geneva / New York',
        addressLabel: 'Hand-Delivery Address *',
        addressPlaceholder: 'Rue du Rhône, 42',
      },
      validationError: 'Please complete all required armored custody and delivery fields.',
      summaryHeading: 'Order Summary',
      qtyLabel: 'Qty:',
      engravingLabel: 'Engraving:',
      transportLabel: 'Ferrari Group Armored Transport',
      included: 'Included',
      dutiesLabel: 'Customs & DDP Duties',
      covered100: '100% Covered',
      totalAmount: 'Total Amount',
      submitBtn: 'Confirm & Settle Order',
      submittingBtn: 'Verifying Custody...',
      securityNote: 'TLS 1.3 banking encryption · NFC digital passport included',
    },
    support: {
      salonTitle: '24/7 Concierge Salon',
      genevaLabel: 'Geneva',
      closeLabel: 'Close concierge',
      deptHeading: 'Specialist Department',
      attachedPieceHeading: 'Associated Timepiece',
      noPieceSelected: 'No piece selected (General Inquiry)',
      atelierServicesHeading: 'Direct Atelier Services',
      requestAppointmentBtn: 'Book Private Geneva Appointment',
      verifyNfcBtn: 'Verify NFC Passport & COSC',
      verifyNfcPromptWithWatch:
        'How can I verify the COSC Certificate and cryptographic NFC Passport for the {watchName} ({reference})?',
      verifyNfcPromptGeneric:
        'How does verification work with the NFC Digital Passport and official COSC / Poinçon de Genève certificate?',
      maintenanceGuideBtn: 'Water Resistance & Service Guide',
      maintenancePrompt:
        'What periodic servicing and pressure-testing schedule does the manufacture recommend every 5 years?',
      bookingHeader: 'Private Salon Reservation',
      cancelBtn: 'Cancel',
      salonOptions: [
        { value: 'Private Salon Rue du Rhône · Geneva', label: 'Geneva Salon · Rue du Rhône' },
        { value: 'Bahnhofstrasse Salon · Zurich', label: 'Zurich Salon · Bahnhofstrasse' },
        { value: 'Encrypted 4K Private Video Consultation', label: 'Private 4K Video Salon' },
      ],
      slotOptions: [
        { value: '11:00 CET · Morning', label: '11:00 CET' },
        { value: '16:00 CET · Afternoon', label: '16:00 CET' },
        { value: '19:30 CET · Private Evening', label: '19:30 CET' },
      ],
      confirmBookingBtn: 'Submit Salon Request',
      bookingPromptTemplate:
        'I would like to arrange a Private Appointment at {salon} for {date} ({slot}){watchPart}. Please confirm salon availability.',
      nextAvailability: 'Next availability',
      watchPartTemplate: ' to inspect the {watchName} ({reference})',
      languagesNote: 'Service in Catalan, Spanish, English & French',
      resetChatTitle: 'Reset conversation',
      consultingPiece: 'Consulting timepiece:',
      youLabel: 'You',
      draftingSuffix: 'is composing a reply...',
      inputPlaceholderPrefix: 'Write your inquiry for',
      sendBtn: 'Send',
      encryptedFooter: 'Encrypted Confidential Channel · Vaucher & Genève',
      continuousService: '24/7 / 365 Uninterrupted Service',
      fallbackReply: 'Thank you for your inquiry. Our Geneva workshop will respond shortly.',
      reconnectError:
        'Apologies, the secure Geneva link is reconnecting. Please resend your message in a moment.',
      departments: {
        master: {
          title: 'Master Watchmaker · Calibers',
          shortLabel: 'Calibers',
          specialistName: 'Master Watchmaker Pierre Laurent',
          roleTitle: 'Director of Grand Complications',
          deskLocation: 'Central Manufacture · Geneva',
          prompts: [
            'Technical details of the flying tourbillon and Breguet overcoil',
            'How should I hand-wind and care for water resistance?',
            'Which Poinçon de Genève & COSC certificates are included?',
          ],
          welcomeNote:
            'Welcome to the Vaucher & Genève 24/7 Technical Salon. I am Master Watchmaker Pierre Laurent. Ask me about our movement architecture, hand finishing, or preventive care.',
        },
        logistics: {
          title: 'DDP Armored Logistics',
          shortLabel: 'Logistics',
          specialistName: 'Jean-Luc Rochat',
          roleTitle: 'Head of Custody · Ferrari Group & Malca-Amit',
          deskLocation: 'Logistics Vault · Geneva Airport',
          prompts: [
            'How does armored DDP shipping work to my country?',
            'What insurance covers international transit?',
            'How fast is biometric hand-to-hand delivery?',
          ],
          welcomeNote:
            'We coordinate direct dispatch from our Geneva vault to your door via Ferrari Group or Malca-Amit under DDP terms with all customs duties pre-settled.',
        },
        banking: {
          title: 'Private Treasury · 8 Currencies',
          shortLabel: 'Currencies & SWIFT',
          specialistName: 'Claire Delacroix',
          roleTitle: 'Wealth Advisor · Geneva Treasury',
          deskLocation: 'Rue du Rhône 42 · Geneva',
          prompts: [
            'Which 8 currencies do you accept and how are rates locked?',
            'Benefits of settling via Swiss SWIFT wire transfer',
            'Do you accept BTC, ETH, or USDT with notarial receipt?',
          ],
          welcomeNote:
            'Our Geneva treasury desk locks exchange rates across 8 major currencies for 72 hours with zero conversion surcharge, supporting Swiss SWIFT, digital assets, and private cards.',
        },
      },
    },
    trackingPage: {
      backToBoutique: 'Return to boutique',
      insuredBadge: 'Insured Logistics · Real-Time Tracking',
      eyebrow: 'Shipment Tracking Center',
      title: 'Track your shipment',
      subtitle:
        'Instantly check the logistics status, assigned route, and estimated delivery date of your package using your official tracking code.',
      inputLabel: 'Tracking code',
      inputPlaceholder: 'Enter tracking code (e.g. TRK-001)',
      searchBtn: 'Search',
      searchingBtn: 'Searching...',
      sampleCodesLabel: 'Available sample codes:',
      emptyInputError: 'Please enter a valid tracking code to start searching.',
      notFoundError: 'Tracking code not found',
      networkError: 'Unable to reach the tracking service. Please try again in a moment.',
      errorHint:
        'Please verify that the tracking code is correct (for example, TRK-001, TRK-002, or TRK-003) and search again.',
      shipmentRefLabel: 'Shipment reference',
      progressLabel: 'Shipment progress',
      completedSuffix: 'completed',
      originLabel: 'Origin',
      destinationLabel: 'Destination',
      locationLabel: 'Current location',
      etaLabel: 'Estimated arrival (ETA)',
      emptyStateTitle: 'Ready to track',
      emptyStateDesc:
        'Enter your tracking number above or select one of the sample codes to inspect its route and live progress bar.',
      statuses: {
        delivered: {
          label: 'Delivered',
          desc: 'Delivery confirmed at final destination.',
        },
        inTransit: {
          label: 'In transit',
          desc: 'Shipment is en route to the destination hub.',
        },
        inWarehouse: {
          label: 'In warehouse',
          desc: 'Received and logged at the origin logistics center.',
        },
      },
    },
  },

  fr: {
    metaTitle: 'VAUCHER & GENÈVE — Haute Horlogerie Suisse',
    nav: {
      collection: 'Collection',
      women: 'Dame',
      womenMobile: 'Collection Dame',
      smart: 'Connectées',
      smartMobile: 'Luxe Connecté',
      manufacture: 'Manufacture',
      officialSeal: 'Poinçon Officiel',
      warranty: 'Garantie',
      warrantyMobile: 'Garantie 5 Ans',
      tracking: 'Suivi',
      contact: 'Contact',
      contactTitle: 'Aller à la section contact',
      languageTitle: 'Changer la langue de la boutique',
      languageHeader: 'Langue',
      currencyTitle: 'Changer la devise de paiement',
      currencyHeader: 'Devises de Paiement',
      currencyFooter: 'Taux officiel · Bloqué 72h',
      valise: 'Panier',
      valiseTitle: 'Voir votre Panier',
      menuLabel: 'Menu principal',
      studio3D: 'Studio 3D',
      concierge: 'Concierge',
    },
    currencyNames: {
      EUR: 'Euro',
      CHF: 'Franc Suisse',
      USD: 'Dollar US',
      GBP: 'Livre Sterling',
      JPY: 'Yen Japonais',
      AED: 'Dirham EAU',
      SGD: 'Dollar de Singapour',
      MXN: 'Peso Mexicain',
    },
    hero: {
      eyebrowLeft: 'Manufacture Suisse depuis 1875',
      eyebrowRight: 'Genève',
      titleBefore: 'L’Art Éternel de la ',
      titleHighlight: 'Précision',
      titleAfter: ' Suisse',
      subtitleBefore:
        'Garde-temps mécaniques de haute horlogerie, haute joaillerie féminine et montres connectées en or et titane. Acquisition internationale en ',
      subtitleStrong1: '8 devises',
      subtitleMiddle: ', livraison blindée DDP et maître horloger dédié ',
      subtitleStrong2: '24/7',
      exploreCta: 'Explorer la Collection',
      studio3DCta: 'Studio 3D 360°',
      conciergeCta: 'Concierge 24/7',
      featuredPrefix: 'Pièce d’Exception',
      ddpIncluded: 'Droits DDP Inclus',
      badgeSmart: 'Luxe Connecté',
      badgeWomen: 'Haute Joaillerie Dame',
      badgeDefault: 'Haute Horlogerie',
      specSheetBtn: 'Détails',
      view3DBtn: 'Voir en 3D',
      selectorLabels: ['Tourbillon Astralis', 'Dame & Diamants', 'Luxe Connecté'],
      kpis: [
        { value: '120+ Pays', desc: 'Livraison DDP sous escorte Ferrari Group' },
        { value: '8 Devises', desc: 'Taux officiel garanti 72h sans frais' },
        { value: '5 Ans', desc: 'Garantie internationale & certificat COSC' },
        { value: 'Support 24/7', desc: 'Maîtres horlogers en direct de Genève' },
      ],
    },
    catalog: {
      eyebrow: 'Catalogue Officiel · Genève',
      title: 'Collection de Haute Horlogerie',
      filters: {
        all: 'Toutes les Pièces',
        complications: 'Grandes Complications',
        women: 'Collection Dame',
        smart: 'Luxe Connecté',
        sport: 'Sport & Nautique',
      },
      womenBadge: 'Collection Dame',
      view3DTitle: 'Inspecter en 3D interactive',
      view3DBtn: '3D',
      detailsBtn: 'Détails',
      perspectiveLabels: ['Cadran', 'Au Poignet', 'Macro'],
      perspectiveTitles: [
        'Vue frontale du cadran',
        'Vue au poignet de la même montre',
        'Détail macro à 45° des finitions',
      ],
      ddpLabel: 'Prix DDP',
      addToBag: 'Ajouter au Panier',
      added: 'Ajouté',
    },
    womenSection: {
      eyebrow: 'Haute Horlogerie pour Dame · Haute Joaillerie',
      title: 'Collection Dame & Haute Joaillerie',
      subtitle:
        'Calibres mécaniques miniaturisés dotés de phases de lune poétiques, cadrans en nacre naturelle, diamants et saphirs sertis à la main à Genève.',
      defaultBadge: 'Haute Joaillerie',
      perspectiveLabels: ['Cadran', 'Poignet', 'Macro'],
      perspectiveTitles: [
        'Vue Frontale · Cadran',
        'Vue au Poignet de la Même Montre',
        'Détail Macro 45° · Sertissage & Calibre',
      ],
      diamondsAndCase: 'Diamants & Boîtier',
      complicationLabel: 'Complication',
      ddpFullLabel: 'Prix DDP (Droits de Douane et Assurance Inclus)',
      detailsBtn: 'Détails',
      addToBag: 'Ajouter au Panier',
      added: 'Ajouté !',
    },
    smartSection: {
      eyebrow: 'Haute Horlogerie Connectée · EAL6+',
      title: 'Montres de Luxe Connectées',
      subtitle:
        'Ingénierie suisse hybride en titane grade 5 et or rose massif 18 carats avec puce cryptographique dédiée et télémétrie clinique.',
      defaultBadge: 'Luxe Connecté',
      perspectives: {
        frontal: 'Cadran',
        wrist: 'Au Poignet',
        macro: 'Macro',
      },
      perspectiveTitles: {
        frontal: 'Vue frontale du cadran',
        wrist: 'Vue portée au poignet',
        macro: 'Détail macro à 45°',
      },
      ecgClinical: 'ECG Clinique',
      batterySuffix: 'j d’autonomie',
      encryptedChip: 'EAL6+ Chiffré',
      techHeader: 'Technologie & Connectivité Suisse',
      osLabel: 'Système d’Exploitation',
      connectivityLabel: 'Connectivité',
      ddpFullLabel: 'Prix DDP (Droits de Douane et Assurance Inclus)',
      detailsBtn: 'Détails',
      addToBag: 'Ajouter au Panier',
      added: 'Ajouté !',
    },
    manufacture: {
      eyebrow: 'Tradition & Savoir-Faire · Depuis 1875',
      title: 'Manufacture Centrale à Genève',
      paragraphBefore: 'Chaque calibre signé ',
      paragraphMiddle:
        ' bénéficie de plus de 400 heures d’anglage, de gravure main et de réglage isochrone sur cinq positions. Nos maîtres horlogers assemblent à la main chaque spiral Breguet sous le sceau du ',
      paragraphAfter: 'Poinçon de Genève',
      exploreSealBtn: 'Découvrir le Poinçon',
      consultMasterBtn: 'Consulter un Maître Horloger',
      cards: [
        {
          title: 'Poinçon de Genève & COSC',
          desc: 'Double certification d’excellence suisse avec numéro individuel gravé à la main sur le pont de tourbillon.',
        },
        {
          title: 'Logistique Blindée DDP',
          desc: 'Remise en main propre par Ferrari Group et Malca-Amit dans 120+ pays, droits de douane acquittés.',
        },
        {
          title: 'Garantie 5 Ans',
          desc: 'Couverture internationale transférable et passeport numérique chiffré NFC dans l’écrin en noyer suisse.',
        },
        {
          title: 'Règlement Multidevise',
          desc: 'EUR, CHF, USD, GBP, JPY, AED, SGD et MXN à taux garanti 72h par SWIFT, cartes ou crypto institutionnelle.',
        },
      ],
    },
    footer: {
      description:
        'Manufacture suisse de haute horlogerie fondée à Genève en 1875. Garde-temps à grandes complications, haute joaillerie et horlogerie connectée certifiée.',
      collectionsHeading: 'Collections',
      links: {
        complications: 'Grandes Complications',
        women: 'Collection Dame',
        smart: 'Luxe Connecté',
        manufacture: 'Manufacture & Garantie',
        tracking: 'Suivi d’Expédition',
      },
      conciergeHeading: 'Concierge Global 24/7',
      address: 'Rue du Rhône 42, 1204 Genève · Suisse',
      chatBtn: 'Contacter un Horloger',
      sealBtn: 'Poinçon Officiel',
      contactHeading: 'Contact & Crédits du Projet',
      authorCredit: 'Conçu et développé par un étudiant de l’Institut Vidal i Barraquer',
      contactEmail: 'vaucher.horlogerie.vb@gmail.com',
      contactPhone: '+34 612 84 93 20',
      copyright: 'VAUCHER & GENÈVE SA · Tous droits réservés',
      rightTag: 'Poinçon de Genève · Livraison DDP Mondiale',
      updatedLabel: 'Mis à jour',
      contactForm: {
        heading: 'Demande Directe à l’Atelier',
        subtitle: 'Envoyez-nous une question concernant nos garde-temps, salons ou livraisons.',
        namePlaceholder: 'Nom complet',
        emailPlaceholder: 'Adresse e-mail',
        messagePlaceholder: 'Votre message ou référence de montre...',
        submitBtn: 'Envoyer la demande',
        sendingBtn: 'Envoi...',
        successMsg: 'Demande envoyée avec succès. Nous vous répondrons bientôt.',
        errorMsg: 'Impossible d’envoyer le formulaire. Veuillez réessayer.',
      },
    },
    floatingConcierge: {
      label: 'Concierge 24/7',
      title: 'Concierge technique horloger 24/7',
    },
    logo: {
      subtitle: 'Manufacture · 1875',
      titleTooltip: 'Voir le calibre animé et le Poinçon Vaucher & Genève',
    },
    logoModal: {
      closeLabel: 'Fermer',
      genevaPrefix: 'Genève',
      activeTourbillon: 'Tourbillon 60s Actif',
      heritageLine: 'Maison Fondée en 1875 · Rue du Rhône, Genève',
      quote: '«Haute Horlogerie Artisanale, Poinçon de Genève & Chronométrie de Précision»',
      pillars: [
        {
          title: 'Poinçon de Genève',
          desc: 'Finitions artisanales certifiées composant par composant dans le canton de Genève.',
        },
        {
          title: 'Calibres de Manufacture',
          desc: 'Tourbillons volants, quantièmes séculaires et calibres connectés EAL6+.',
        },
        {
          title: 'Garde Internationale',
          desc: 'Passeport cryptographique NFC et garantie internationale de 5 ans.',
        },
      ],
      view3DBtn: 'Observer le Calibre 3D',
      backBtn: 'Retour à la Boutique',
    },
    productModal: {
      closeTitle: 'Fermer',
      womenBadge: 'Collection Dame',
      prevImage: 'Image précédente',
      nextImage: 'Image suivante',
      galleryLabels: [
        'Vue Frontale · Boîtier & Cadran de Haute Horlogerie',
        'Perspective au Poignet · Salon de Genève',
        'Détail Macro 45° · Finitions & Complication',
      ],
      open3DTitle: 'Ouvrir le modèle 3D interactif 360°',
      movementLabel: 'Mouvement & Calibre',
      reserveUnit: 'réserve',
      jewelsUnit: 'rubis',
      caseLabel: 'Boîtier & Étanchéité',
      dialLabel: 'Cadran & Aiguilles',
      strapLabel: 'Bracelet & Boucle',
      engravingLabel: 'Gravure Artisanale au Fond de Boîtier (Offerte à Genève)',
      engravingMax: 'Max. 16 caractères',
      engravingPlaceholder: 'Ex : J.V. · XI.2026 (Optionnel)',
      explore3DBtn: 'Explorer le Modèle 3D Interactif',
      askConciergeBtn: 'Consulter le Maître Horloger 24/7',
      ddpFull: 'Prix Final DDP (Douanes et Assurance Incluses)',
      addToValiseBtn: 'Ajouter au Panier',
      addedBtn: 'Ajouté au Panier !',
    },
    viewer3D: {
      atelierPrefix: 'Atelier 3D Haute Horlogerie',
      closeTitle: 'Fermer la vue 3D',
      presets: {
        angle: '3D 45°',
        front: 'Cadran',
        profile: 'Profil',
        caseback: 'Fond Saphir',
      },
      showControls: 'Afficher les Contrôles 3D Réalistes',
      hideControls: 'Masquer les Contrôles',
      explodedLabel: 'Vue Éclatée',
      rotateTitle: 'Rotation automatique 360°',
      addToBag: 'Ajouter au Panier',
      added: 'Ajouté !',
      hint: 'Glisser pour pivoter · Molette pour zoomer',
    },
    cart: {
      title: 'Votre Panier',
      singularPiece: 'pièce sélectionnée',
      pluralPieces: 'pièces sélectionnées',
      closeLabel: 'Fermer le panier',
      emptyTitle: 'Votre panier est vide',
      emptyDesc:
        'Sélectionnez un garde-temps de haute horlogerie pour effectuer votre acquisition internationale assurée.',
      emptyBtn: 'Découvrir les Grandes Complications',
      removeTitle: 'Retirer du panier',
      engravingPrefix: 'Gravure :',
      decreaseQty: 'Diminuer la quantité',
      increaseQty: 'Augmenter la quantité',
      custodyLabel: 'Transport Blindé & Droits DDP',
      includedCourtesy: 'Inclus (Offert)',
      totalIn: 'Total en',
      proceedBtn: 'Procéder au Règlement Multidevise',
      guaranteeNote: "Taux de change garanti 72h · Assurance Lloyd's 100%",
    },
    checkout: {
      closeLabel: 'Fermer',
      confirmedEyebrow: 'Acquisition Internationale Confirmée',
      thankYou: 'Merci,',
      confirmedDesc:
        'Votre commande a été confiée à notre chambre forte de Genève. Tous les droits DDP et la couverture d’assurance à 100% sont activés.',
      orderRefLabel: 'Référence Commande',
      valiseTrackingLabel: 'Mallette Blindée Ferrari Group',
      certificateLabel: 'Certificat d’Origine & NFC',
      destinationPrefix: 'Destination :',
      settledIn: 'Réglé en',
      backToBoutique: 'Retour à la Boutique Vaucher & Genève',
      gatewayEyebrow: 'Passerelle Sécurisée 3D-Secure 2.0 & SWIFT',
      title: 'Règlement Multidevise & Livraison Blindée',
      currencyLabel: 'Devise de Règlement (Taux garanti 72h)',
      paymentMethodLabel: 'Mode de Règlement',
      methods: {
        card: 'Carte',
        swift: 'SWIFT Suisse',
        crypto: 'Crypto BTC/ETH',
        apple_pay: 'Apple Pay',
      },
      fields: {
        nameLabel: 'Nom Complet (Titulaire Certificat) *',
        namePlaceholder: 'Marc Vaucher',
        emailLabel: 'E-mail Confidentiel *',
        emailPlaceholder: 'client@domaine.ch',
        phoneLabel: 'Téléphone pour Remise Biométrique',
        phonePlaceholder: '+41 / +33 / +377 ...',
        countryLabel: 'Pays de Destination DDP *',
        defaultCountry: 'Suisse / France / Monaco',
        cityLabel: 'Ville *',
        cityPlaceholder: 'Genève / Paris / Zurich',
        addressLabel: 'Adresse de Remise en Main Propre *',
        addressPlaceholder: 'Rue du Rhône, 42',
      },
      validationError:
        'Veuillez renseigner tous les champs obligatoires de garde et de livraison.',
      summaryHeading: 'Récapitulatif de la Commande',
      qtyLabel: 'Quantité :',
      engravingLabel: 'Gravure :',
      transportLabel: 'Transport Blindé Ferrari Group',
      included: 'Inclus',
      dutiesLabel: 'Douanes & Taxes DDP',
      covered100: 'Pris en charge à 100%',
      totalAmount: 'Montant Total',
      submitBtn: 'Confirmer et Régler la Commande',
      submittingBtn: 'Vérification Sécurisée...',
      securityNote: 'Chiffrement bancaire TLS 1.3 · Passeport numérique NFC inclus',
    },
    support: {
      salonTitle: 'Salon Concierge 24/7',
      genevaLabel: 'Genève',
      closeLabel: 'Fermer le concierge',
      deptHeading: 'Département Spécialisé',
      attachedPieceHeading: 'Garde-Temps Associé',
      noPieceSelected: 'Aucune pièce sélectionnée (Demande Générale)',
      atelierServicesHeading: 'Services Directs d’Atelier',
      requestAppointmentBtn: 'Prendre un Rendez-vous Privé',
      verifyNfcBtn: 'Vérifier Passeport NFC & COSC',
      verifyNfcPromptWithWatch:
        'Comment vérifier le Certificat COSC et le Passeport NFC cryptographique pour la pièce {watchName} ({reference}) ?',
      verifyNfcPromptGeneric:
        'Comment fonctionne la vérification via le Passeport Numérique NFC et le Certificat Officiel COSC / Poinçon de Genève ?',
      maintenanceGuideBtn: 'Guide d’Étanchéité & Révision',
      maintenancePrompt:
        'Quel entretien périodique et contrôle d’étanchéité la manufacture recommande-t-elle tous les 5 ans ?',
      bookingHeader: 'Réservation de Salon Privé',
      cancelBtn: 'Annuler',
      salonOptions: [
        { value: 'Salon Privé Rue du Rhône · Genève', label: 'Salon Genève · Rue du Rhône' },
        { value: 'Salon Bahnhofstrasse · Zurich', label: 'Salon Zurich · Bahnhofstrasse' },
        { value: 'Présentation en Visioconférence Chiffrée 4K', label: 'Visioconférence Privée 4K' },
      ],
      slotOptions: [
        { value: '11:00 CET · Matin', label: '11:00 CET' },
        { value: '16:00 CET · Après-midi', label: '16:00 CET' },
        { value: '19:30 CET · Soirée Privée', label: '19:30 CET' },
      ],
      confirmBookingBtn: 'Transmettre au Concierge',
      bookingPromptTemplate:
        'Je souhaite réserver un Rendez-vous Privé au {salon} le {date} ({slot}){watchPart}. Merci de confirmer la disponibilité.',
      nextAvailability: 'Prochaine disponibilité',
      watchPartTemplate: ' afin d’examiner la pièce {watchName} ({reference})',
      languagesNote: 'Accueil en catalan, espagnol, anglais et français',
      resetChatTitle: 'Réinitialiser la conversation',
      consultingPiece: 'Pièce examinée :',
      youLabel: 'Vous',
      draftingSuffix: 'rédige votre réponse...',
      inputPlaceholderPrefix: 'Rédigez votre question pour',
      sendBtn: 'Envoyer',
      encryptedFooter: 'Canal Confidentiel Chiffré · Vaucher & Genève',
      continuousService: 'Service continu 24h/24 · 7j/7',
      fallbackReply:
        'Merci pour votre message. Notre atelier de Genève vous répond dans un instant.',
      reconnectError:
        'Veuillez nous excuser, la liaison sécurisée avec Genève se rétablit. Réessayez dans un instant.',
      departments: {
        master: {
          title: 'Maître Horloger · Calibres',
          shortLabel: 'Calibres',
          specialistName: 'Maître Horloger Pierre Laurent',
          roleTitle: 'Directeur des Grandes Complications',
          deskLocation: 'Manufacture Centrale · Genève',
          prompts: [
            'Détails techniques du tourbillon volant et du spiral Breguet',
            'Comment remonter la montre manuellement et préserver l’étanchéité ?',
            'Quelles certifications Poinçon de Genève et COSC sont fournies ?',
          ],
          welcomeNote:
            'Bienvenue au Salon Technique 24/7 de Vaucher & Genève. Je suis le Maître Horloger Pierre Laurent. Je vous conseille sur l’architecture de nos calibres, nos finitions main et leur entretien.',
        },
        logistics: {
          title: 'Logistique Blindée DDP',
          shortLabel: 'Logistique',
          specialistName: 'Jean-Luc Rochat',
          roleTitle: 'Directeur de Garde · Ferrari Group & Malca-Amit',
          deskLocation: 'Centre Logistique · Aéroport de Genève',
          prompts: [
            'Comment fonctionne le transport blindé DDP vers mon pays ?',
            'Quelle assurance couvre le transit international ?',
            'Quel est le délai de remise biométrique en main propre ?',
          ],
          welcomeNote:
            'Nous orchestrons la sortie directe depuis notre chambre forte à Genève jusqu’à votre domicile via Ferrari Group ou Malca-Amit sous régime DDP, droits de douane acquittés.',
        },
        banking: {
          title: 'Trésorerie Privée · 8 Devises',
          shortLabel: 'Devises & SWIFT',
          specialistName: 'Claire Delacroix',
          roleTitle: 'Conseillère Patrimoniale · Trésorerie',
          deskLocation: 'Rue du Rhône 42 · Genève',
          prompts: [
            'Quelles 8 devises acceptez-vous et comment le taux est-il bloqué ?',
            'Avantages du règlement par virement suisse SWIFT',
            'Acceptez-vous BTC, ETH ou USDT avec attestation notariale ?',
          ],
          welcomeNote:
            'Notre table de trésorerie à Genève garantit le taux de change dans 8 devises pendant 72 heures sans frais cachés, par virement SWIFT suisse, actifs numériques ou carte privée.',
        },
      },
    },
    trackingPage: {
      backToBoutique: 'Retour à la boutique',
      insuredBadge: 'Logistique Assurée · Suivi en temps réel',
      eyebrow: 'Centre de Suivi des Expéditions',
      title: 'Localisez votre colis',
      subtitle:
        'Consultez instantanément le statut logistique, l’itinéraire assigné et la date d’arrivée estimée de votre expédition grâce à votre code de suivi officiel.',
      inputLabel: 'Code de suivi',
      inputPlaceholder: 'Entrez le code (ex. TRK-001)',
      searchBtn: 'Rechercher',
      searchingBtn: 'Recherche...',
      sampleCodesLabel: 'Codes de démonstration disponibles :',
      emptyInputError: 'Veuillez saisir un code de suivi valide pour lancer la recherche.',
      notFoundError: 'Code introuvable',
      networkError: 'Impossible de joindre le service de suivi. Veuillez réessayer dans un instant.',
      errorHint:
        'Vérifiez que le code de suivi est exact (par exemple, TRK-001, TRK-002 ou TRK-003) puis relancez la recherche.',
      shipmentRefLabel: 'Référence d’expédition',
      progressLabel: 'Progression de l’expédition',
      completedSuffix: 'effectué',
      originLabel: 'Origine',
      destinationLabel: 'Destination',
      locationLabel: 'Position actuelle',
      etaLabel: 'Date prévue (ETA)',
      emptyStateTitle: 'En attente de recherche',
      emptyStateDesc:
        'Saisissez votre numéro de suivi ci-dessus ou choisissez l’un des codes de test pour afficher son itinéraire et sa barre de progression.',
      statuses: {
        delivered: {
          label: 'Livré',
          desc: 'Livraison confirmée à destination finale.',
        },
        inTransit: {
          label: 'En transit',
          desc: 'Expédition en cours d’acheminement vers le centre de destination.',
        },
        inWarehouse: {
          label: 'En entrepôt',
          desc: 'Réceptionné et enregistré au centre logistique d’origine.',
        },
      },
    },
  },
};
