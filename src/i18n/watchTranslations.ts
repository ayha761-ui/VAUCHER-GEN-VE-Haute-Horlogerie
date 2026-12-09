import { LanguageCode, Watch } from '../types';

type WatchLocalizedFields = Partial<
  Pick<Watch, 'collection' | 'badge' | 'complication' | 'certification' | 'description' | 'editionLimit'>
> & {
  movement?: Partial<Watch['movement']>;
  case?: Partial<Watch['case']>;
  dial?: Partial<Watch['dial']>;
  strap?: Partial<Watch['strap']>;
  smartFeatures?: Partial<NonNullable<Watch['smartFeatures']>>;
};

const WATCH_TRANSLATIONS: Record<Exclude<LanguageCode, 'ca'>, Record<string, WatchLocalizedFields>> = {
  es: {
    'vg-astralis-tourbillon': {
      badge: 'Obra Maestra',
      complication: 'Tourbillon 60s · Calendario Perpetuo · Fases de Luna Astronómica',
      certification: 'Poinçon de Genève (Sello de Ginebra) & Cronómetro COSC',
      editionLimit: 'Edición limitada y numerada a 25 ejemplares mundiales',
      description:
        'Una cima indiscutible de la alta relojería suiza. El Astralis conjuga un tourbillon volante de un minuto con un calendario perpetuo secular que no requiere ajuste manual hasta el año 2100. Cada componente ha sido acabado artesanalmente en nuestros talleres históricos de Ginebra.',
      movement: {
        type: 'Cuerda Manual',
        frequencyHz: '21.600 alt/h (3 Hz)',
        finishing: 'Côtes de Genève circulares, ángulos biselados y pulidos a mano con diamante',
      },
      case: {
        material: 'Oro Rosa 5N de 18 quilates',
        bezel: 'Oro rosa 18k pulido espejo con moldura estriada fina artesanal',
        crystal: 'Cristal de zafiro curvado con tratamiento antirreflejos en ambas caras',
        caseback: 'Fondo de cristal de zafiro transparente que revela la jaula del tourbillon',
      },
      dial: {
        color: 'Gris antracita esqueletizado con subesferas de plata opalina y disco lunar de lapislázuli',
        indices: 'Cifras romanas aplicadas en oro rosa 18k',
        hands: 'Agujas estilo hoja en oro rosa pulido',
      },
      strap: {
        material: 'Piel de aligátor del Misisipi marrón oscuro cosida a mano tono sobre tono',
        clasp: 'Cierre desplegable de triple lámina en oro rosa 18k con cruz de Ginebra grabada',
      },
    },
    'vg-dame-celeste-diamonds': {
      badge: 'Alta Joyería Femenina',
      complication: 'Fases de Luna Poéticas · Doble Bisel de 78 Diamantes Brillantes · Nácar Natural',
      certification: 'Poinçon de Genève (Sello de Ginebra) & Certificado Gemológico Oficial',
      editionLimit: 'Serie limitada a 30 ejemplares numerados',
      description:
        'Una creación sublime que fusiona la alta joyería ginebrina con la precisión mecánica más refinada. La esfera de nácar natural iridiscente acoge una complicación poética de fases lunares que sigue el ciclo sinódico exacto de 29 días, 12 horas y 44 minutos.',
      movement: {
        type: 'Automático con rotor en oro de 22k cincelado a mano',
        frequencyHz: '28.800 alt/h (4 Hz)',
        finishing: 'Grabado guilloché a mano, perlados y biseles pulidos con madera de boj',
      },
      case: {
        material: 'Oro Rosa 5N de 18 quilates con 78 diamantes talla brillante (1.92 ct, VVS-E)',
        bezel: 'Engaste pavé en doble hilera de diamantes seleccionados individualmente en Ginebra',
        crystal: 'Cristal de zafiro curvado ultraclaro con doble antirreflejos',
        caseback: 'Fondo de zafiro con masa oscilante en oro de 22k en forma de constelación astral',
      },
      dial: {
        color: 'Nácar natural blanco australiano con disco lunar en oro y cielo azul estrellado',
        indices: '12 diamantes talla brillante aplicados sobre chatones de oro rosa',
        hands: 'Agujas de acero azulado a 300°C estilo poire',
      },
      strap: {
        material: 'Satén de seda blanco de alta costura con forro interior de aligátor',
        clasp: 'Hebilla desplegable en oro rosa 18k engastada con 24 diamantes brillantes',
      },
    },
    'vg-dame-sapphire-tourbillon': {
      badge: 'Pieza Única Joyería',
      complication: 'Tourbillon Volante Esqueletizado Floral · Bisel de Zafiros Baguette Azul Royal',
      certification: 'Poinçon de Genève (Sello de Ginebra) & Certificado Gemológico SSEF',
      editionLimit: 'Pieza de alta joyería por encargo exclusivo',
      description:
        'Una joya mecánica incomparable. Los maestros artesanos han transformado la platina del movimiento en un ramo de flores de nieve alpinas en oro blanco y diamantes, en cuyo centro flota el tourbillon volante regulador a las 6 horas.',
      movement: {
        type: 'Cuerda Manual esqueletizada a mano con motivos florales',
        frequencyHz: '21.600 alt/h (3 Hz)',
        finishing: 'Pétalos florales cincelados a mano en oro blanco 18k engastados con microdiamantes',
      },
      case: {
        material: 'Oro Blanco de 18 quilates con 36 zafiros baguette azul royal de Birmania (3.40 ct)',
        bezel: 'Engaste invisible con zafiros baguette calibrados y asas engastadas con pavé',
        crystal: 'Cristal de zafiro transparente ultrarresistente a arañazos',
        caseback: 'Exhibición total de zafiro que revela el puente floral grabado a mano',
      },
      dial: {
        color: 'Arquitectura esqueletizada tridimensional con motivos florales alpinos suizos',
        indices: 'Puntos de diamante talla rosa engastados en el anillo horario de zafiro',
        hands: 'Agujas Dauphine de acero pavonado en azul cobalto',
      },
      strap: {
        material: 'Piel de aligátor azul marino satinado con forro de becerro suizo hipoalergénico',
        clasp: 'Cierre desplegable en oro blanco 18k con motivo floral engastado',
      },
    },
    'vg-connecte-titanium': {
      badge: 'Lujo Inteligente',
      complication: 'Módulo Conectado EAL6+ · Telemetría Biométrica & Calibres Virtuales de Ginebra',
      certification: 'Certificación Suiza de Ciberseguridad & Norma ISO de Hermeticidad',
      editionLimit: 'Serie numerada a 200 unidades internacionales',
      description:
        'La fusión perfecta entre la nobleza de los materiales de la manufactura y la más alta tecnología suiza. Permite lucir en la muñeca los calibres emblemáticos de Ginebra bajo un cristal de zafiro inmutable, con telemetría médica y llave criptográfica para cámaras blindadas.',
      smartFeatures: {
        connectivity: 'GPS Satelital Dual L1/L5, Bluetooth 5.4 LE, NFC de Acceso a Maletín Blindado',
        os: 'Horlogerie OS Suisse Cifrado con chip aislado',
      },
      movement: {
        type: 'Híbrido Conectado Alta Relojería',
        frequencyHz: 'Arquitectura ultraeficiente de bajo consumo',
        finishing: 'Chasis interno de aluminio aeronáutico con tornillos de titanio grado 5 azulados',
      },
      case: {
        material: 'Titanio Grado 5 cepillado con bisel cerámico de circonio negro',
        bezel: 'Cerámica de circonio graduada con cifras grabadas en platino líquido',
        crystal: 'Pantalla AMOLED de cristal de zafiro de 1.43" con brillo de 1.800 nits',
        caseback: 'Cerámica pura con sensores biométricos integrados y carga magnética rápida',
      },
      dial: {
        color: 'Interfaz configurable con réplica milimétrica de los calibres mecánicos de Ginebra',
        indices: 'Representación ultraprecisa de índices luminiscentes con contraste de 1.000.000:1',
        hands: 'Agujas virtuales fotorrealistas con sombras dinámicas y física gravitacional',
      },
      strap: {
        material: 'Brazalete híbrido de caucho FKM fluorado con inserción superior de aligátor',
        clasp: 'Cierre desplegable en titanio grado 5 con doble pulsador de seguridad',
      },
    },
    'vg-connecte-or-rose': {
      badge: 'Oro Macizo & IA',
      complication: 'Oro Rosa 18k · Alertas Privadas Cifradas · Monitorización Cardíaca Clínica',
      certification: 'Certificación Médica CE & Poinçon de Qualité Horlogère',
      editionLimit: 'Serie exclusiva bajo pedido con iniciales grabadas en la corona',
      description:
        'Un reloj inteligente ejecutivo concebido para quienes no aceptan concesiones entre el oro macizo tradicional y la productividad global. Sus agujas físicas de oro se apartan suavemente para revelar notificaciones bancarias privadas cifradas de extremo a extremo.',
      smartFeatures: {
        connectivity: 'NFC Privado Bancario, Wi-Fi 6E, Bluetooth 5.4, GPS Global',
        os: 'Vaucher Swiss Executive OS con interfaz confidencial',
      },
      movement: {
        type: 'Híbrido Conectado Alta Relojería',
        frequencyHz: 'Coprocesador biométrico dedicado de 64 bits',
        finishing: 'Blindaje electromagnético en oro puro para evitar interferencias',
      },
      case: {
        material: 'Oro Rosa 5N de 18 quilates macizo con bisel pulido y estriado',
        bezel: 'Oro rosa 18k grabado a mano',
        crystal: 'Cristal de zafiro curvado doble reflexión con revestimiento oleofóbico',
        caseback: 'Zafiro y oro rosa 18k con cristal biofísico y grabado individual de manufactura',
      },
      dial: {
        color: 'Esfera híbrida dorada con tres subcuadrantes digitales de alertas cifradas',
        indices: 'Índices aplicados de oro rosa integrados con la pantalla OLED de fondo',
        hands: 'Agujas mecánicas de oro rosa accionadas por micromotores paso a paso suizos',
      },
      strap: {
        material: 'Piel de aligátor azul marino satinado con forro de caucho impermeable',
        clasp: 'Hebilla desplegable en oro rosa 18k con motivo floral de Ginebra',
      },
    },
    'vg-squelette-platine-tourbillon': {
      badge: 'Gran Complicación',
      complication: 'Tourbillon Abierto · Arquitectura Tridimensional Esqueletizada',
      certification: 'Poinçon de Genève (Sello de Ginebra)',
      editionLimit: 'Pieza exclusiva bajo pedido con grabado de iniciales personalizado',
      description:
        'Una auténtica escultura mecánica suspendida en el aire. Los maestros artesanos han retirado más del 70% del metal superfluo de las platinas para dejar flotando en el vacío el órgano oscilador del tourbillon y el tren de engranajes.',
      movement: {
        type: 'Cuerda Manual esqueletizada a mano',
        frequencyHz: '21.600 alt/h (3 Hz)',
        finishing: 'Biselados a 45° pulidos a mano, flancos estirados con polvo de diamante',
      },
      case: {
        material: 'Platino 950 macizo',
        bezel: 'Platino pulido y satinado en los flancos de la carrura',
        crystal: 'Cúpula de cristal de zafiro de grado aeroespacial',
        caseback: 'Zafiro integral que permite admirar el paso de la luz por el movimiento',
      },
      dial: {
        color: 'Esfera esqueletizada de cristal de zafiro con anillo horario plateado',
        indices: 'Marcadores aplicados pavonados en azul cobalto térmico',
        hands: 'Agujas de acero azulado al fuego mediante tratamiento térmico tradicional a 300°C',
      },
      strap: {
        material: 'Aligátor negro mate con escamas cuadradas seleccionadas pieza a pieza',
        clasp: 'Cierre desplegable ergonómico en Platino 950',
      },
    },
    'vg-chronographe-rattrapante': {
      badge: 'Colección Histórica',
      complication: 'Cronógrafo Flyback con Rueda de Columnas · Calendario Completo',
      certification: 'Certificado de Precisión Cronómetro COSC',
      editionLimit: 'Producción artesanal limitada a 50 unidades al año',
      description:
        'Inspirado en los cronógrafos de aviación y náutica de los años cincuenta, este modelo combina la suavidad del embrague vertical con la precisión de un calendario completo. Su esfera azul noche cautiva por su profundidad cromática y distinción aristocrática.',
      movement: {
        type: 'Automático con masa oscilante en oro macizo de 22k',
        frequencyHz: '28.800 alt/h (4 Hz)',
        finishing: 'Perlados en la platina base, palancas con pulido espejo negro',
      },
      case: {
        material: 'Oro Rosa 18k con bisel estriado de inspiración clásica',
        bezel: 'Bisel moleteado a mano con técnica tradicional de guilloché',
        crystal: 'Zafiro sintético ultrarresistente con revestimiento hidrófobo',
        caseback: 'Fondo roscado con zafiro y grabado individual de manufactura',
      },
      dial: {
        color: 'Azul noche con acabado rayos de sol (soleil) y fases lunares doradas',
        indices: 'Índices baguette facetados de oro rosa aplicados a mano',
        hands: 'Agujas Dauphine de oro rosa con trotadora central de cronógrafo',
      },
      strap: {
        material: 'Cuero de curtición vegetal cosido a mano con forro de becerro hipoalergénico',
        clasp: 'Hebilla clásica en oro rosa macizo 18k',
      },
    },
    'vg-abyssus-deep-diver': {
      badge: 'Instrumento Profesional',
      complication: 'Inmersión de Alta Profundidad · Válvula de Helio Automática',
      certification: 'Norma ISO 6425 para relojes de buceo & Certificado COSC',
      description:
        'Forjado para conquistar los abismos oceánicos sin renunciar a la máxima distinción de la alta relojería suiza. El titanio grado 5 asegura una ligereza incomparable y una resistencia absoluta a la corrosión marina.',
      movement: {
        type: 'Automático bidireccional',
        frequencyHz: '28.800 alt/h (4 Hz)',
        finishing: 'Rotor de tungsteno con acabado cepillado vertical y tornillos azulados',
      },
      case: {
        material: 'Titanio Grado 5 con bisel cerámico negro de circonio',
        bezel: 'Cerámica técnica negra graduada con cifras grabadas en platino líquido',
        crystal: 'Cristal de zafiro plano de 3.8 mm de grosor antirrayaduras',
        caseback: 'Fondo ciego roscado en titanio con el grabado del hipocampo de Ginebra',
      },
      dial: {
        color: 'Negro con textura "guilloché clous de Paris" e índices luminiscentes',
        indices: 'Aplicados de oro blanco tratados con Super-LumiNova® Grado X1',
        hands: 'Agujas esqueletizadas anchas con luminiscencia azul abisal',
      },
      strap: {
        material: 'Brazalete integrado en titanio grado 5 con microajuste rápido sin herramientas',
        clasp: 'Cierre de seguridad con doble pulsador y extensión de buceo',
      },
    },
  },

  en: {
    'vg-astralis-tourbillon': {
      badge: 'Masterpiece',
      complication: '60s Flying Tourbillon · Secular Perpetual Calendar · Astronomical Moonphase',
      certification: 'Poinçon de Genève (Geneva Seal) & COSC Chronometer',
      editionLimit: 'Limited & numbered edition of 25 timepieces worldwide',
      description:
        'An undisputed pinnacle of Swiss haute horlogerie. The Astralis unites a one-minute flying tourbillon with a secular perpetual calendar requiring no manual correction until the year 2100. Every gear-train component is finished by hand in our historic Geneva workshops.',
      movement: {
        type: 'Manual Winding',
        frequencyHz: '21,600 vph (3 Hz)',
        finishing: 'Circular Côtes de Genève, hand-chamfered angles polished with diamond paste',
      },
      case: {
        material: '18k 5N Rose Gold',
        bezel: 'Mirror-polished 18k rose gold with finely fluted artisan molding',
        crystal: 'Domed sapphire crystal with dual-sided anti-reflective coating',
        caseback: 'Exhibition sapphire caseback revealing the tourbillon carriage',
      },
      dial: {
        color: 'Openworked anthracite grey with opaline silver subdials and lapis lazuli lunar disc',
        indices: 'Applied Roman numerals in 18k rose gold',
        hands: 'Leaf-shaped hands in mirror-polished rose gold',
      },
      strap: {
        material: 'Dark brown Mississippiensis alligator leather with tone-on-tone hand stitching',
        clasp: '18k rose gold triple-blade folding clasp engraved with the Geneva Cross',
      },
    },
    'vg-dame-celeste-diamonds': {
      badge: 'Ladies High Jewelry',
      complication: 'Poetic Moonphase · Double Bezel of 78 Brilliant Diamonds · Natural Mother-of-Pearl',
      certification: 'Poinçon de Genève (Geneva Seal) & Official Gemological Certificate',
      editionLimit: 'Limited series of 30 numbered timepieces',
      description:
        'A sublime creation merging Geneva high jewelry with refined mechanical precision. Its iridescent Australian mother-of-pearl dial frames a poetic moonphase tracking the exact 29-day, 12-hour, 44-minute synodic cycle.',
      movement: {
        type: 'Automatic with hand-chiseled 22k gold rotor',
        frequencyHz: '28,800 vph (4 Hz)',
        finishing: 'Hand guilloché engraving, perlage, and boxwood-polished bevels',
      },
      case: {
        material: '18k 5N Rose Gold set with 78 brilliant-cut diamonds (1.92 ct, VVS-E)',
        bezel: 'Double-row pavé bezel individually selected and hand-set in Geneva',
        crystal: 'Ultra-clear cambered sapphire crystal with double anti-reflective treatment',
        caseback: 'Sapphire caseback showcasing the 22k gold constellation oscillating weight',
      },
      dial: {
        color: 'Australian white mother-of-pearl with solid gold moon disc over starry midnight sky',
        indices: '12 brilliant-cut diamond hour markers set in rose gold chatons',
        hands: 'Flame-blued 300°C steel poire hands',
      },
      strap: {
        material: 'Haute-couture white silk satin lined with supple alligator leather',
        clasp: '18k rose gold folding buckle set with 24 brilliant-cut diamonds',
      },
    },
    'vg-dame-sapphire-tourbillon': {
      badge: 'Unique Jewelry Piece',
      complication: 'Floral Skeleton Flying Tourbillon · Royal Blue Baguette Sapphire Bezel',
      certification: 'Poinçon de Genève (Geneva Seal) & SSEF Gemological Certificate',
      editionLimit: 'Bespoke high jewelry creation crafted to order',
      description:
        'An incomparable mechanical jewel. Our master artisans sculpted the mainplate into an Alpine bouquet of white gold and diamonds, framing the weightless flying tourbillon regulator suspended at 6 o’clock.',
      movement: {
        type: 'Hand-skeletonized Manual Winding with floral motifs',
        frequencyHz: '21,600 vph (3 Hz)',
        finishing: 'Hand-engraved 18k white gold petals set with micro-diamonds',
      },
      case: {
        material: '18k White Gold with 36 Burmese royal blue baguette sapphires (3.40 ct)',
        bezel: 'Invisible-set calibrated baguette sapphires with pavé diamond lugs',
        crystal: 'Scratch-resistant ultra-clear sapphire crystal',
        caseback: 'Full sapphire exhibition caseback revealing the hand-engraved floral bridge',
      },
      dial: {
        color: 'Three-dimensional openworked floral Alpine snowflake architecture',
        indices: 'Rose-cut diamond points mounted on the sapphire chapter ring',
        hands: 'Dauphine hands in cobalt flame-blued steel',
      },
      strap: {
        material: 'Midnight-blue satin alligator leather with hypoallergenic Swiss calf lining',
        clasp: '18k white gold deployant clasp with gem-set floral motif',
      },
    },
    'vg-connecte-titanium': {
      badge: 'Connected Luxury',
      complication: 'EAL6+ Connected Enclave · Biometric Telemetry & Virtual Geneva Calibers',
      certification: 'Swiss Cybersecurity Certification & ISO Water-Resistance Standard',
      editionLimit: 'Limited international series of 200 numbered pieces',
      description:
        'A seamless union of noble watchmaking materials and cutting-edge Swiss engineering. Wear faithful digital renditions of our iconic Geneva calibers beneath scratch-proof sapphire, paired with clinical health telemetry and an encrypted key for armored custody vaults.',
      smartFeatures: {
        connectivity: 'Dual-band L1/L5 Satellite GPS, Bluetooth 5.4 LE, Vault Access NFC',
        os: 'Encrypted Horlogerie OS Suisse with hardware-isolated enclave',
      },
      movement: {
        type: 'Connected Hybrid Haute Horlogerie',
        frequencyHz: 'Ultra-low-power dual-core architecture',
        finishing: 'Aerospace-grade chassis with blued grade 5 titanium screws',
      },
      case: {
        material: 'Brushed Grade 5 Titanium with black zirconium ceramic bezel',
        bezel: 'Graduated zirconium ceramic inlaid with liquid platinum numerals',
        crystal: '1.43" AMOLED sapphire crystal display at 1,800 nits peak brightness',
        caseback: 'Pure ceramic back integrating medical optical sensors & fast magnetic charge',
      },
      dial: {
        color: 'Customizable interface replicating iconic mechanical Geneva calibers',
        indices: 'High-contrast 1,000,000:1 luminescent markers',
        hands: 'Photorealistic virtual hands with dynamic light-reactive shadows',
      },
      strap: {
        material: 'Hybrid FKM fluoroelastomer strap with alligator leather upper inlay',
        clasp: 'Grade 5 titanium folding clasp with dual safety pushers',
      },
    },
    'vg-connecte-or-rose': {
      badge: 'Solid Gold & AI',
      complication: '18k Rose Gold · Encrypted Private Alerts · Clinical Cardiac Monitoring',
      certification: 'CE Medical Certification & Hallmark of Horological Quality',
      editionLimit: 'Bespoke executive series with personalized crown engraving',
      description:
        'An executive hybrid timepiece crafted for collectors who refuse compromise between solid 18k gold horology and global connectivity. Its physical gold hands glide aside smoothly to reveal end-to-end encrypted private banking alerts.',
      smartFeatures: {
        connectivity: 'Private Banking NFC, Wi-Fi 6E, Bluetooth 5.4, Global GPS',
        os: 'Vaucher Swiss Executive OS with confidential interface',
      },
      movement: {
        type: 'Connected Hybrid Haute Horlogerie',
        frequencyHz: 'Dedicated 64-bit biometric coprocessor',
        finishing: 'Pure gold electromagnetic shielding mass',
      },
      case: {
        material: 'Solid 18k 5N Rose Gold with polished and fluted bezel',
        bezel: 'Hand-engraved 18k rose gold',
        crystal: 'Double-reflective cambered sapphire with oleophobic coating',
        caseback: 'Sapphire and 18k rose gold with biophysical window and individual serial engraving',
      },
      dial: {
        color: 'Gilded hybrid dial with three digital encrypted-alert subdials',
        indices: 'Applied rose gold numerals seamlessly integrated over the OLED matrix',
        hands: 'Physical 18k rose gold hands driven by Swiss stepper micromotors',
      },
      strap: {
        material: 'Midnight-blue satin alligator leather lined with waterproof technical rubber',
        clasp: '18k rose gold deployant clasp with Geneva floral engraving',
      },
    },
    'vg-squelette-platine-tourbillon': {
      badge: 'Grand Complication',
      complication: 'Openworked Tourbillon · 3D Skeleton Architecture',
      certification: 'Poinçon de Genève (Geneva Seal)',
      editionLimit: 'Collector commission with bespoke caseback initial engraving',
      description:
        'A mechanical sculpture suspended in mid-air. Our artisans carved away over 70% of surplus metal from the mainplate and bridges, leaving the tourbillon oscillator and gear train floating within light.',
      movement: {
        type: 'Hand-Skeletonized Manual Winding',
        frequencyHz: '21,600 vph (3 Hz)',
        finishing: '45° hand-polished interior bevels & diamond-paste drawn flanks',
      },
      case: {
        material: 'Solid 950 Platinum',
        bezel: 'Mirror-polished & satin-brushed 950 platinum case flanks',
        crystal: 'Aerospace-grade domed sapphire crystal',
        caseback: 'Full sapphire back flooding the skeletonized caliber with light',
      },
      dial: {
        color: 'Sapphire crystal skeleton dial with silvered perimeter chapter ring',
        indices: 'Applied markers flame-blued to deep cobalt',
        hands: 'Traditional 300°C flame-blued steel hands',
      },
      strap: {
        material: 'Matte black alligator leather with hand-selected square scales',
        clasp: 'Ergonomic folding clasp in solid 950 Platinum',
      },
    },
    'vg-chronographe-rattrapante': {
      badge: 'Historic Collection',
      complication: 'Column-Wheel Flyback Chronograph · Complete Calendar',
      certification: 'COSC Chronometer Precision Certificate',
      editionLimit: 'Artisanal production limited to 50 pieces per year',
      description:
        'Inspired by 1950s aviation and marine chronographs, this timepiece pairs the silky actuation of a vertical clutch with a full calendar. Its midnight-blue sunray dial captivates with aristocratic depth.',
      movement: {
        type: 'Automatic with solid 22k gold rotor',
        frequencyHz: '28,800 vph (4 Hz)',
        finishing: 'Circular-grained mainplate & black-mirror polished steel levers',
      },
      case: {
        material: '18k Rose Gold with classic fluted bezel',
        bezel: 'Hand-knurled bezel finished with traditional engine-turned guilloché',
        crystal: 'Ultra-resistant synthetic sapphire with hydrophobic treatment',
        caseback: 'Screw-down sapphire exhibition back individually numbered',
      },
      dial: {
        color: 'Sunburst midnight blue with golden moonphase display',
        indices: 'Hand-applied faceted 18k rose gold baton markers',
        hands: 'Rose gold Dauphine hands with central chronograph sweep hand',
      },
      strap: {
        material: 'Hand-stitched vegetable-tanned leather with hypoallergenic calfskin lining',
        clasp: 'Classic tang buckle in solid 18k rose gold',
      },
    },
    'vg-abyssus-deep-diver': {
      badge: 'Professional Instrument',
      complication: 'Deep Saturation Diving · Automatic Helium Escape Valve',
      certification: 'ISO 6425 Diver Standard & COSC Chronometer Certificate',
      description:
        'Forged to conquer the oceanic abyss without sacrificing Swiss haute horlogerie elegance. Grade 5 titanium delivers featherlight ergonomics alongside total immunity to saltwater corrosion.',
      movement: {
        type: 'Bidirectional Automatic',
        frequencyHz: '28,800 vph (4 Hz)',
        finishing: 'Vertically brushed tungsten rotor with thermally blued screws',
      },
      case: {
        material: 'Grade 5 Titanium with black zirconium ceramic bezel',
        bezel: 'Graduated technical black ceramic engraved with liquid platinum',
        crystal: '3.8 mm thick flat scratch-proof sapphire crystal',
        caseback: 'Solid screw-down titanium caseback engraved with the Geneva hippocampus',
      },
      dial: {
        color: 'Matte black "Clous de Paris" guilloché grid with luminous markers',
        indices: 'White gold appliqués filled with Grade X1 Super-LumiNova®',
        hands: 'Broad openworked hands with high-visibility abyssal blue glow',
      },
      strap: {
        material: 'Integrated Grade 5 titanium bracelet with tool-free micro-adjustment',
        clasp: 'Twin-trigger safety clasp with integrated diver extension',
      },
    },
  },

  fr: {
    'vg-astralis-tourbillon': {
      badge: 'Chef-d’Œuvre',
      complication: 'Tourbillon 60s · Quantième Perpétuel · Phases de Lune Astronomiques',
      certification: 'Poinçon de Genève & Chronomètre COSC',
      editionLimit: 'Édition limitée et numérotée à 25 exemplaires mondiaux',
      description:
        'Un sommet incontesté de la haute horlogerie suisse. L’Astralis associe un tourbillon volant d’une minute à un quantième perpétuel séculaire sans correction requise jusqu’en 2100. Chaque composant est terminé à la main dans nos ateliers historiques de Genève.',
      movement: {
        type: 'Remontage Manuel',
        frequencyHz: '21 600 alt/h (3 Hz)',
        finishing: 'Côtes de Genève circulaires, angles anglés et polis à la main au diamant',
      },
      case: {
        material: 'Or Rose 5N 18 carats',
        bezel: 'Or rose 18k poli miroir avec carrure cannelée artisanale',
        crystal: 'Glace saphir bombée avec traitement antireflet double face',
        caseback: 'Fond saphir transparent dévoilant la cage du tourbillon',
      },
      dial: {
        color: 'Gris anthracite squeletté avec compteurs argent opalin et disque lunaire en lapis-lazuli',
        indices: 'Chiffres romains appliqués en or rose 18k',
        hands: 'Aiguilles feuille en or rose poli',
      },
      strap: {
        material: 'Alligator du Mississippi brun foncé cousu main ton sur ton',
        clasp: 'Boucle déployante triple lame en or rose 18k gravée de la croix de Genève',
      },
    },
    'vg-dame-celeste-diamonds': {
      badge: 'Haute Joaillerie Dame',
      complication: 'Phases de Lune Poétiques · Double Lunette 78 Diamants · Nacre Naturelle',
      certification: 'Poinçon de Genève & Certificat Gemmologique Officiel',
      editionLimit: 'Série limitée à 30 exemplaires numérotés',
      description:
        'Une création sublime unissant haute joaillerie genevoise et précision mécanique. Son cadran en nacre naturelle irisée accueille une complication poétique des phases de lune suivant le cycle synodique exact de 29 jours, 12 heures et 44 minutes.',
      movement: {
        type: 'Automatique avec rotor en or 22k ciselé à la main',
        frequencyHz: '28 800 alt/h (4 Hz)',
        finishing: 'Gravure guillochée main, perlage et anglage au bois de buis',
      },
      case: {
        material: 'Or Rose 5N 18 carats serti de 78 diamants taille brillant (1,92 ct, VVS-E)',
        bezel: 'Sertissage pavé double rang de diamants sélectionnés individuellement à Genève',
        crystal: 'Glace saphir bombée ultra-claire double antireflet',
        caseback: 'Fond saphir révélant la masse oscillante en or 22k en forme de constellation',
      },
      dial: {
        color: 'Nacre blanche australienne avec lune en or sur ciel étoilé bleu nuit',
        indices: '12 diamants taille brillant appliqués sur chatons en or rose',
        hands: 'Aiguilles poire en acier bleui à la flamme à 300°C',
      },
      strap: {
        material: 'Satin de soie blanc haute couture doublé d’alligator souple',
        clasp: 'Boucle déployante en or rose 18k sertie de 24 diamants brillants',
      },
    },
    'vg-dame-sapphire-tourbillon': {
      badge: 'Pièce Unique Joaillerie',
      complication: 'Tourbillon Volant Squelette Floral · Lunette Saphirs Baguette Bleu Royal',
      certification: 'Poinçon de Genève & Certificat Gemmologique SSEF',
      editionLimit: 'Pièce de haute joaillerie réalisée sur commande',
      description:
        'Un joyau mécanique incomparable. Nos maîtres artisans ont sculpté la platine en un bouquet de fleurs alpines d’or blanc et de diamants, au cœur duquel flotte le tourbillon volant à 6 heures.',
      movement: {
        type: 'Remontage Manuel squeletté à la main aux motifs floraux',
        frequencyHz: '21 600 alt/h (3 Hz)',
        finishing: 'Pétales floraux ciselés main en or blanc 18k sertis de micro-diamants',
      },
      case: {
        material: 'Or Blanc 18 carats serti de 36 saphirs baguette bleu royal de Birmanie (3,40 ct)',
        bezel: 'Serti invisible de saphirs baguette calibrés et cornes pavées de diamants',
        crystal: 'Verre saphir inrayable haute transparence',
        caseback: 'Fond saphir intégral dévoilant le pont floral gravé à la main',
      },
      dial: {
        color: 'Architecture squelettée tridimensionnelle inspirée des fleurs des neiges suisses',
        indices: 'Diamants taille rose sertis sur le tour d’heures en saphir',
        hands: 'Aiguilles Dauphine en acier bleui cobalt',
      },
      strap: {
        material: 'Alligator bleu nuit satiné doublé de veau suisse hypoallergénique',
        clasp: 'Boucle déployante en or blanc 18k à motif floral serti',
      },
    },
    'vg-connecte-titanium': {
      badge: 'Luxe Connecté',
      complication: 'Module Connecté EAL6+ · Télémétrie Biométrique & Calibres Virtuels',
      certification: 'Certification Suisse de Cybersécurité & Norme ISO d’Étanchéité',
      editionLimit: 'Série numérotée à 200 unités internationales',
      description:
        'L’alliance parfaite entre la noblesse horlogère et la haute technologie suisse. Portez au poignet les calibres emblématiques de Genève sous un saphir inaltérable, doté de télémétrie médicale et d’une clé cryptographique pour chambres fortes.',
      smartFeatures: {
        connectivity: 'GPS Satellitaire Dual L1/L5, Bluetooth 5.4 LE, NFC Accès Coffre Blindé',
        os: 'Horlogerie OS Suisse Chiffré à puce isolée',
      },
      movement: {
        type: 'Hybride Connecté Haute Horlogerie',
        frequencyHz: 'Architecture basse consommation ultra-efficace',
        finishing: 'Châssis en aluminium aéronautique à vis en titane grade 5 bleuies',
      },
      case: {
        material: 'Titane Grade 5 brossé avec lunette en céramique de zirconium noir',
        bezel: 'Céramique de zirconium graduée aux chiffres gravés en platine liquide',
        crystal: 'Écran AMOLED saphir 1,43" d’une luminosité de 1 800 nits',
        caseback: 'Fond céramique intégrant capteurs biométriques et charge magnétique rapide',
      },
      dial: {
        color: 'Interface personnalisable répliquant les calibres mécaniques de Genève',
        indices: 'Index luminescents haute précision à contraste 1 000 000:1',
        hands: 'Aiguilles virtuelles photoréalistes avec ombres dynamiques',
      },
      strap: {
        material: 'Bracelet hybride en caoutchouc fluoré FKM à insert alligator',
        clasp: 'Boucle déployante en titane grade 5 à double poussoir de sécurité',
      },
    },
    'vg-connecte-or-rose': {
      badge: 'Or Massif & IA',
      complication: 'Or Rose 18k · Alertes Privées Chiffrées · Suivi Cardiaque Clinique',
      certification: 'Certification Médicale CE & Poinçon de Qualité Horlogère',
      editionLimit: 'Série exclusive sur commande avec initiales gravées à la couronne',
      description:
        'Une montre connectée exécutive conçue pour ceux qui refusent tout compromis entre l’or massif traditionnel et la connectivité mondiale. Ses aiguilles physiques en or s’effacent doucement pour dévoiler des alertes bancaires confidentielles chiffrées.',
      smartFeatures: {
        connectivity: 'NFC Bancaire Privé, Wi-Fi 6E, Bluetooth 5.4, GPS Mondial',
        os: 'Vaucher Swiss Executive OS à interface confidentielle',
      },
      movement: {
        type: 'Hybride Connecté Haute Horlogerie',
        frequencyHz: 'Coprocesseur biométrique dédié 64 bits',
        finishing: 'Blindage électromagnétique en or pur',
      },
      case: {
        material: 'Or Rose 5N 18 carats massif à lunette polie et cannelée',
        bezel: 'Or rose 18k gravé à la main',
        crystal: 'Saphir bombé double réflexion à traitement oléophobe',
        caseback: 'Saphir et or rose 18k à fenêtre biophysique et gravure individuelle',
      },
      dial: {
        color: 'Cadran hybride doré à trois sous-compteurs numériques chiffrés',
        indices: 'Chiffres appliqués en or rose superposés à l’écran OLED',
        hands: 'Aiguilles mécaniques en or rose entraînées par micromoteurs suisses',
      },
      strap: {
        material: 'Alligator bleu nuit satiné doublé de caoutchouc étanche haute résistance',
        clasp: 'Boucle déployante en or rose 18k à motif floral de Genève',
      },
    },
    'vg-squelette-platine-tourbillon': {
      badge: 'Grande Complication',
      complication: 'Tourbillon Squelette · Architecture Tridimensionnelle',
      certification: 'Poinçon de Genève',
      editionLimit: 'Pièce d’exception sur commande avec gravure d’initiales offerte',
      description:
        'Une véritable sculpture mécanique suspendue dans le vide. Nos maîtres artisans ont évidé plus de 70% de la matière superflue afin de laisser flotter dans la lumière l’organe régulateur du tourbillon et les rouages.',
      movement: {
        type: 'Remontage Manuel squeletté main',
        frequencyHz: '21 600 alt/h (3 Hz)',
        finishing: 'Anglages rentrants à 45° polis main, flancs étirés à la poudre de diamant',
      },
      case: {
        material: 'Platine 950 massif',
        bezel: 'Platine poli et satiné sur les flancs de carrure',
        crystal: 'Dôme en saphir de grade aérospatial',
        caseback: 'Fond saphir intégral laissant traverser la lumière',
      },
      dial: {
        color: 'Cadran squelette en glace saphir et tour d’heures argenté',
        indices: 'Index appliqués bleu cobalt par traitement thermique',
        hands: 'Aiguilles en acier bleui à la flamme à 300°C',
      },
      strap: {
        material: 'Alligator noir mat à grandes écailles carrées sélectionnées pièce par pièce',
        clasp: 'Boucle déployante ergonomique en Platine 950',
      },
    },
    'vg-chronographe-rattrapante': {
      badge: 'Collection Historique',
      complication: 'Chronographe Flyback à Roue à Colonnes · Quantième Complet',
      certification: 'Certificat de Précision Chronomètre COSC',
      editionLimit: 'Production artisanale limitée à 50 pièces par an',
      description:
        'Inspiré des chronographes d’aviation et de marine des années cinquante, ce modèle unit la douceur d’un embrayage vertical à la précision d’un calendrier complet sur un cadran bleu nuit soleillé d’une rare élégance.',
      movement: {
        type: 'Automatique avec masse oscillante en or massif 22k',
        frequencyHz: '28 800 alt/h (4 Hz)',
        finishing: 'Platine perlée et leviers d’acier à poli noir spéculaire',
      },
      case: {
        material: 'Or Rose 18k avec lunette cannelée classique',
        bezel: 'Lunette moletée main selon le guillochage traditionnel',
        crystal: 'Saphir synthétique ultrarésistant à revêtement hydrophobe',
        caseback: 'Fond vissé avec verre saphir et gravure individuelle',
      },
      dial: {
        color: 'Bleu nuit soleillé avec phases de lune dorées',
        indices: 'Index baguettes facettés en or rose appliqués main',
        hands: 'Aiguilles Dauphine en or rose et trotteuse centrale de chronographe',
      },
      strap: {
        material: 'Cuir à tannage végétal cousu main doublé de veau hypoallergénique',
        clasp: 'Boucle ardillon classique en or rose massif 18k',
      },
    },
    'vg-abyssus-deep-diver': {
      badge: 'Instrument Professionnel',
      complication: 'Plongée Grande Profondeur · Valve à Hélium Automatique',
      certification: 'Norme ISO 6425 Plongée & Certificat COSC',
      description:
        'Forgé pour conquérir les abysses océaniques sans renier l’excellence de la haute horlogerie suisse. Le titane grade 5 assure une légèreté exceptionnelle et une résistance absolue à la corrosion saline.',
      movement: {
        type: 'Automatique bidirectionnel',
        frequencyHz: '28 800 alt/h (4 Hz)',
        finishing: 'Rotor en tungstène brossé vertical à vis bleuies',
      },
      case: {
        material: 'Titane Grade 5 avec lunette en céramique noire de zirconium',
        bezel: 'Céramique technique noire graduée gravée en platine liquide',
        crystal: 'Glace saphir plate de 3,8 mm inrayable',
        caseback: 'Fond plein vissé en titane gravé de l’hippocampe de Genève',
      },
      dial: {
        color: 'Noir texturé "guilloché clous de Paris" avec index luminescents',
        indices: 'Appliques en or blanc garnies de Super-LumiNova® Grade X1',
        hands: 'Larges aiguilles squelettées à luminescence bleu abyssal',
      },
      strap: {
        material: 'Bracelet intégré en titane grade 5 avec micro-ajustement sans outil',
        clasp: 'Boucle déployante de sécurité à double poussoir et rallonge de plongée',
      },
    },
  },
};

export function getLocalizedWatch(watch: Watch, lang: LanguageCode): Watch {
  if (lang === 'ca') return watch;

  const overrides = WATCH_TRANSLATIONS[lang]?.[watch.id];
  if (!overrides) return watch;

  return {
    ...watch,
    badge: overrides.badge ?? watch.badge,
    complication: overrides.complication ?? watch.complication,
    certification: overrides.certification ?? watch.certification,
    description: overrides.description ?? watch.description,
    editionLimit: overrides.editionLimit ?? watch.editionLimit,
    movement: overrides.movement ? { ...watch.movement, ...overrides.movement } : watch.movement,
    case: overrides.case ? { ...watch.case, ...overrides.case } : watch.case,
    dial: overrides.dial ? { ...watch.dial, ...overrides.dial } : watch.dial,
    strap: overrides.strap ? { ...watch.strap, ...overrides.strap } : watch.strap,
    smartFeatures:
      watch.smartFeatures && overrides.smartFeatures
        ? { ...watch.smartFeatures, ...overrides.smartFeatures }
        : watch.smartFeatures,
  };
}
