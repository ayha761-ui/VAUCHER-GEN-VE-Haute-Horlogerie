import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Permissive CORS and Cross-Origin Resource Policy for images loaded in previews and iframes
app.use((_req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Cross-Origin-Resource-Policy', 'cross-origin');
  next();
});

// Explicitly serve static assets from public and src/assets for instant, fail-safe image delivery
app.use('/assets', express.static(path.resolve(__dirname, 'public/assets')));
app.use('/src/assets', express.static(path.resolve(__dirname, 'src/assets')));
app.use(express.static(path.resolve(__dirname, 'public')));

// Initialize GoogleGenAI server-side with mandatory User-Agent
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Currencies and real-time exchange rates (base USD)
const CURRENCY_DATA = {
  base: 'USD',
  updatedAt: new Date().toISOString(),
  rates: {
    EUR: { rate: 0.92, symbol: '€', name: 'Euro', flag: '🇪🇺', format: 'ca-ES' },
    CHF: { rate: 0.88, symbol: 'CHF', name: 'Franc Suís', flag: '🇨🇭', format: 'de-CH' },
    USD: { rate: 1.0, symbol: '$', name: 'Dòlar EUA', flag: '🇺🇸', format: 'en-US' },
    GBP: { rate: 0.79, symbol: '£', name: 'Lliura Esterlina', flag: '🇬🇧', format: 'en-GB' },
    JPY: { rate: 154.5, symbol: '¥', name: 'Ien Japonès', flag: '🇯🇵', format: 'ja-JP' },
    AED: { rate: 3.67, symbol: 'AED', name: 'Dírham dels EAU', flag: '🇦🇪', format: 'ar-AE' },
    SGD: { rate: 1.34, symbol: 'S$', name: 'Dòlar de Singapur', flag: '🇸🇬', format: 'en-SG' },
    MXN: { rate: 18.25, symbol: 'MX$', name: 'Pes Mexicà', flag: '🇲🇽', format: 'es-MX' },
  },
};

app.get('/api/currencies', (_req, res) => {
  res.json({
    ...CURRENCY_DATA,
    updatedAt: new Date().toISOString(),
  });
});

// 24/7 Horological Technical Concierge Endpoint (Multilingual: ca, es, en, fr)
app.post('/api/support/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [], context = {}, language = 'ca' } = req.body;
    const lang = ['ca', 'es', 'en', 'fr'].includes(language) ? language : 'ca';

    if (!message || typeof message !== 'string') {
      const errMap: Record<string, string> = {
        ca: 'El missatge és obligatori.',
        es: 'El mensaje es obligatorio.',
        en: 'A message is required.',
        fr: 'Le message est obligatoire.',
      };
      return res.status(400).json({ error: errMap[lang] });
    }

    const langDirectiveMap: Record<string, { name: string; locale: string; location: string; signature: string }> = {
      ca: {
        name: 'CATALÀ (Catalan)',
        locale: 'ca-ES',
        location: 'Manufactura Central · Ginebra, Suïssa',
        signature: 'Concierge Horològic Vaucher & Genève · Ginebra',
      },
      es: {
        name: 'ESPAÑOL (Spanish)',
        locale: 'es-ES',
        location: 'Manufactura Central · Ginebra, Suiza',
        signature: 'Concierge Relojero Vaucher & Genève · Ginebra',
      },
      en: {
        name: 'ENGLISH',
        locale: 'en-US',
        location: 'Central Manufacture · Geneva, Switzerland',
        signature: 'Vaucher & Genève Horological Concierge · Geneva',
      },
      fr: {
        name: 'FRANÇAIS (French)',
        locale: 'fr-CH',
        location: 'Manufacture Centrale · Genève, Suisse',
        signature: 'Concierge Horloger Vaucher & Genève · Genève',
      },
    };
    const langMeta = langDirectiveMap[lang];

    const systemInstruction = `
Ets el "Mestre Rellotger" (Maître Horloger) i Director de Suport Tècnic i Concierge Global 24/7 de la prestigiosa manufactura suïssa "VAUCHER & GENÈVE" (fundada a Ginebra l'any 1875).
CRITICAL LANGUAGE RULE: YOU MUST ALWAYS RESPOND EXCLUSIVELY IN ${langMeta.name} with a refined, cultured, precise, and prestigious luxury Swiss haute horlogerie concierge tone.

TECHNICAL & HOROLOGICAL KNOWLEDGE:
1. SWISS HAUTE HORLOGERIE:
   - Flying 60-second tourbillons with Breguet overcoil, secular perpetual calendars with lapis lazuli astronomical moonphase, column-wheel flyback rattrapante chronographs with vertical clutch, cathedral-gong minute repeaters.
   - Materials: 18k 5N rose gold, solid 950 platinum, brushed grade 5 titanium, scratch-proof black zirconium ceramic, cambered dual-AR sapphire crystal.
   - Certifications: Poinçon de Genève (Geneva Seal), COSC Chronometer, 5–30 bar water resistance (up to 300 m) with automatic helium escape valve.
   - Care & servicing: 30–35 gentle clockwise crown turns for manual winding, 55–90h power reserve, periodic overhaul recommended every 4–5 years in Geneva, Zurich, Tokyo, New York, London, or Dubai.

2. MULTI-CURRENCY SETTLEMENT:
   - Real-time support for 8 international currencies: EUR (€), CHF, USD ($), GBP (£), JPY (¥), AED, SGD, and MXN. Exchange rate locked for 72 hours upon order reservation.
   - Accepted payment methods: high-tier cards (Visa Infinite, Mastercard World Elite, Amex Centurion) with zero FX fees; direct Swiss SWIFT bank wire (private Geneva account, including complimentary artisan caseback engraving); institutional crypto (BTC, ETH, USDT) with instant settlement & digital notarial proof; Apple Pay / Google Pay.

3. ARMORED DDP LOGISTICS:
   - 100% value-insured worldwide delivery via Ferrari Group, Malca-Amit, or DHL Express Valuables with biometric hand delivery.
   - DDP (Delivery Duty Paid): all import duties and customs formalities pre-settled across 120+ countries.

4. WARRANTY & AUTHENTICITY:
   - 5-year transferable international warranty.
   - Delivered in a handcrafted Swiss walnut presentation box with Geneva Certificate of Origin and an encrypted cryptographic NFC digital passport.

RESPONSE GUIDELINES:
- Always reply cleanly in ${langMeta.name} in 2 to 4 well-structured paragraphs.
- Sign off as: "${langMeta.signature}".
`;

    // Try Gemini API if key is available
    if (process.env.GEMINI_API_KEY) {
      try {
        const formattedContents: any[] = [];

        if (Array.isArray(conversationHistory)) {
          for (const item of conversationHistory.slice(-6)) {
            if (item.sender === 'user') {
              formattedContents.push({ role: 'user', parts: [{ text: item.text }] });
            } else if (item.sender === 'bot') {
              formattedContents.push({ role: 'model', parts: [{ text: item.text }] });
            }
          }
        }

        let currentPrompt = message;
        if (context.watchName) {
          currentPrompt += `\n[Context: Consulting timepiece ${context.watchName} (${context.reference || ''}, price: ${context.price || ''}). Department: ${context.department || 'Master Watchmaker'}. Respond in ${langMeta.name}.]`;
        }

        formattedContents.push({ role: 'user', parts: [{ text: currentPrompt }] });

        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: formattedContents,
          config: {
            systemInstruction,
          },
        });

        const replyText = response.text;
        if (replyText) {
          return res.json({
            reply: replyText,
            specialist: 'Maître Horloger Pierre Laurent',
            location: langMeta.location,
            timestamp: new Date().toLocaleTimeString(langMeta.locale, {
              hour: '2-digit',
              minute: '2-digit',
            }),
          });
        }
      } catch (geminiError) {
        console.warn('Gemini API call failed, falling back to multilingual horological logic:', geminiError);
      }
    }

    // Multilingual horological fallback responses
    const lower = message.toLowerCase();
    const isLogistics =
      lower.includes('enviament') ||
      lower.includes('envío') ||
      lower.includes('livraison') ||
      lower.includes('shipping') ||
      lower.includes('ddp') ||
      lower.includes('duana') ||
      lower.includes('aduana') ||
      lower.includes('douane') ||
      lower.includes('country') ||
      lower.includes('pais') ||
      lower.includes('país') ||
      lower.includes('pays') ||
      lower.includes('seguro') ||
      lower.includes('insurance') ||
      lower.includes('assurance');

    const isPayment =
      lower.includes('moneda') ||
      lower.includes('divisa') ||
      lower.includes('divises') ||
      lower.includes('currency') ||
      lower.includes('currencies') ||
      lower.includes('devise') ||
      lower.includes('pagament') ||
      lower.includes('pago') ||
      lower.includes('payment') ||
      lower.includes('paiement') ||
      lower.includes('règlement') ||
      lower.includes('swift') ||
      lower.includes('cripto') ||
      lower.includes('crypto') ||
      lower.includes('btc');

    const isWarranty =
      lower.includes('garantia') ||
      lower.includes('garantía') ||
      lower.includes('warranty') ||
      lower.includes('garantie') ||
      lower.includes('nfc') ||
      lower.includes('certificat') ||
      lower.includes('certificate') ||
      lower.includes('cosc') ||
      lower.includes('poinçon');

    const isCare =
      lower.includes('manteniment') ||
      lower.includes('mantenimiento') ||
      lower.includes('entretien') ||
      lower.includes('servicing') ||
      lower.includes('service') ||
      lower.includes('corda') ||
      lower.includes('cuerda') ||
      lower.includes('wind') ||
      lower.includes('remonter') ||
      lower.includes('hermet') ||
      lower.includes('water') ||
      lower.includes('étanchéité');

    const fallbackReplies: Record<string, Record<string, string>> = {
      ca: {
        logistics: `Distingit client, realitzem enviaments blindats internacionals a més de 120 països amb Ferrari Group i Malca-Amit. Cada peça viatja en valisa segellada sota custòdia biomètrica i assegurada al 100% per Lloyd's of London.\n\nOperem sota modalitat DDP (Delivery Duty Paid): tots els impostos d'importació i duanes queden liquidats prèviament, amb lliurament en 48–72 hores a les principals capitals.\n\n${langMeta.signature}`,
        payment: `El nostre sistema multimoneda admet pagaments en temps real en EUR, CHF, USD, GBP, JPY, AED, SGD i MXN sense recàrrecs i amb el tipus de canvi garantit durant 72 hores.\n\nPot liquidar la seva adquisició mitjançant targetes VIP (Visa Infinite, Mastercard World Elite, Amex Centurion), transferència suïssa SWIFT amb gravat de cortesia inclòs, o criptomonedes institucionals (BTC, ETH, USDT).\n\n${langMeta.signature}`,
        warranty: `Cada peça s'entrega amb Certificat d'Origen de Ginebra, certificació COSC i passaport digital criptogràfic NFC integrat a l'estoig de fusta de noguera suïssa.\n\nDisposa de 5 anys de garantia internacional transferible a tota la nostra xarxa oficial de tallers.\n\n${langMeta.signature}`,
        care: `Recomanem donar corda manual girant suaument la corona en sentit horari entre 30 i 35 voltes quan el calibre estigui aturat, i evitar ajustar el calendari entre les 20:00 h i les 03:00 h.\n\nAconsellem una prova anual d'hermeticitat i una revisió completa del calibre cada 4 o 5 anys al nostre atelier.\n\n${langMeta.signature}`,
        general: `Gràcies per contactar amb el Saló Concierge Tècnic 24/7 de Vaucher & Genève. Estem a la seva disposició per assessorar-lo sobre calibres, cites privades a Ginebra o Zuric, liquidació en 8 divises i lliurament blindat DDP.\n\n${langMeta.signature}`,
      },
      es: {
        logistics: `Distinguido cliente, realizamos envíos blindados internacionales a más de 120 países en colaboración con Ferrari Group y Malca-Amit. Cada guardatiempos viaja en maletín sellado bajo custodia biométrica y asegurado al 100% por Lloyd's of London.\n\nOperamos bajo modalidad DDP (Delivery Duty Paid): todos los aranceles y trámites aduaneros quedan liquidados de antemano, con entrega en 48–72 horas en las principales capitales.\n\n${langMeta.signature}`,
        payment: `Nuestra tesorería admite transacciones en tiempo real en EUR, CHF, USD, GBP, JPY, AED, SGD y MXN sin comisiones por divisa y con el tipo de cambio garantizado durante 72 horas.\n\nAceptamos tarjetas de alta gama (Visa Infinite, Mastercard World Elite, Amex Centurion), transferencia bancaria suiza SWIFT con grabado artesanal de cortesía, y criptomonedas institucionales (BTC, ETH, USDT).\n\n${langMeta.signature}`,
        warranty: `Cada reloj se entrega con Certificado de Origen de Ginebra, certificación oficial de cronómetro COSC y pasaporte digital criptográfico NFC integrado en el estuche artesanal de nogal suizo.\n\nCuenta con 5 años de garantía internacional transferible en toda nuestra red mundial de talleres.\n\n${langMeta.signature}`,
        care: `Para preservar la precisión de su calibre manual, recomendamos girar suavemente la corona en sentido horario entre 30 y 35 vueltas tras una parada completa y evitar ajustar el calendario entre las 20:00 y las 03:00.\n\nSugerimos una prueba anual de hermeticidad y una revisión general cada 4–5 años.\n\n${langMeta.signature}`,
        general: `Gracias por contactar con el Salón Concierge Técnico 24/7 de Vaucher & Genève. Estamos a su entera disposición para asesorarle sobre nuestros calibres, citas privadas en Ginebra o Zúrich, pago en 8 divisas y entrega blindada DDP.\n\n${langMeta.signature}`,
      },
      en: {
        logistics: `Dear client, we dispatch internationally via Ferrari Group and Malca-Amit armored couriers to over 120 countries. Every timepiece travels in a sealed security valise with biometric handover and 100% insurance underwritten by Lloyd's of London.\n\nAll shipments operate under DDP (Delivery Duty Paid) terms, meaning every import tariff and customs clearance is pre-settled for seamless 48–72 hour arrival.\n\n${langMeta.signature}`,
        payment: `Our multi-currency treasury supports real-time settlement in EUR, CHF, USD, GBP, JPY, AED, SGD, and MXN with zero conversion surcharge and an exchange rate locked for 72 hours.\n\nWe accept private wealth cards (Visa Infinite, Mastercard World Elite, Amex Centurion), direct Swiss SWIFT wire transfers including complimentary caseback engraving, and institutional crypto (BTC, ETH, USDT).\n\n${langMeta.signature}`,
        warranty: `Every timepiece is delivered in a handcrafted Swiss walnut box accompanied by its Geneva Certificate of Origin, COSC Chronometer attestation, and encrypted NFC digital passport.\n\nYou enjoy a transferable 5-year international warranty across our authorized Geneva, Zurich, London, New York, Dubai, and Tokyo ateliers.\n\n${langMeta.signature}`,
        care: `To preserve optimal chronometric amplitude, gently wind the crown clockwise 30 to 35 turns when restarting a manual caliber and avoid calendar adjustments between 8:00 PM and 3:00 AM.\n\nWe recommend an annual water-resistance pressure check and full movement service every 4–5 years.\n\n${langMeta.signature}`,
        general: `Thank you for reaching the Vaucher & Genève 24/7 Technical Concierge Salon. We remain at your disposal for movement consultations, private Geneva or Zurich salon appointments, 8-currency settlement, and DDP armored delivery.\n\n${langMeta.signature}`,
      },
      fr: {
        logistics: `Cher client, nous assurons des expéditions blindées dans plus de 120 pays en partenariat avec Ferrari Group et Malca-Amit. Chaque garde-temps voyage en valise scellée sous remise biométrique et assurée à 100% auprès du Lloyd's of London.\n\nToutes nos livraisons s'effectuent sous incoterm DDP (Delivery Duty Paid) : l'ensemble des droits de douane est préalablement acquitté pour une réception sous 48 à 72 heures.\n\n${langMeta.signature}`,
        payment: `Notre table de trésorerie à Genève accepte 8 devises en temps réel (EUR, CHF, USD, GBP, JPY, AED, SGD et MXN) sans frais de change et avec un taux garanti 72 heures.\n\nNous acceptons les cartes de prestige (Visa Infinite, Mastercard World Elite, Amex Centurion), le virement bancaire suisse SWIFT incluant la gravure offerte, ainsi que les actifs numériques institutionnels (BTC, ETH, USDT).\n\n${langMeta.signature}`,
        warranty: `Chaque montre est livrée dans son écrin artisanal en noyer suisse avec Certificat d'Origine de Genève, attestation COSC et passeport numérique cryptographique NFC.\n\nVous bénéficiez d'une garantie internationale transférable de 5 ans au sein de nos ateliers agréés.\n\n${langMeta.signature}`,
        care: `Pour préserver la précision isochrone de votre calibre manuel, remontez doucement la couronne dans le sens horaire sur 30 à 35 tours après un arrêt et évitez tout réglage du quantième entre 20h00 et 03h00.\n\nNous conseillons un contrôle annuel d'étanchéité et une révision complète tous les 4 à 5 ans.\n\n${langMeta.signature}`,
        general: `Merci de solliciter le Salon Concierge Technique 24/7 Vaucher & Genève. Nous sommes à votre entière disposition pour tout conseil horloger, rendez-vous privé à Genève ou Zurich, règlement en 8 devises ou livraison blindée DDP.\n\n${langMeta.signature}`,
      },
    };

    const topicKey = isLogistics
      ? 'logistics'
      : isPayment
        ? 'payment'
        : isWarranty
          ? 'warranty'
          : isCare
            ? 'care'
            : 'general';

    const replySet = fallbackReplies[lang] || fallbackReplies.ca;

    return res.json({
      reply: replySet[topicKey],
      specialist: 'Maître Horloger Pierre Laurent',
      location: langMeta.location,
      timestamp: new Date().toLocaleTimeString(langMeta.locale, {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  } catch (error: any) {
    console.error('Support API error:', error);
    res.status(500).json({ error: 'Concierge service is temporarily busy. Please try again shortly.' });
  }
});

// Configure Vite in development or static serve in production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Vaucher & Genève luxury horology server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
