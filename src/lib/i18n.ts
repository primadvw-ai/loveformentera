export const LANGS = ['en',  'es',  'it',  'de'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

/** Nomi delle sezioni nell'URL, per lingua */
export const ROUTES = {
  it: { esperienze: 'esperienze', notizie: 'notizie', eventi: 'eventi', mercati: 'mercati', localita: 'localita', bike: 'in-bici', golf: 'golf', wedding: 'wedding', nightlife: 'by-night', partner: 'diventa-partner', chi: 'chi-siamo', privacy: 'privacy', crediti: 'crediti', network: 'il-network' },
  de: { esperienze: 'erlebnisse', notizie: 'news', eventi: 'veranstaltungen', mercati: 'wochenmaerkte', localita: 'orte', bike: 'mit-dem-rad', golf: 'golf', wedding: 'wedding', nightlife: 'by-night', partner: 'partner-werden', chi: 'ueber-uns', privacy: 'datenschutz', crediti: 'bildnachweise', network: 'netzwerk' },
  en: { esperienze: 'experiences', notizie: 'news', eventi: 'events', mercati: 'markets', localita: 'places', bike: 'by-bike', golf: 'golf', wedding: 'wedding', nightlife: 'by-night', partner: 'become-a-partner', chi: 'about', privacy: 'privacy', crediti: 'credits', network: 'network' },
  es: { esperienze: 'experiencias', notizie: 'noticias', eventi: 'eventos', mercati: 'mercados', localita: 'lugares', bike: 'en-bici', golf: 'golf', wedding: 'bodas', nightlife: 'de-noche', partner: 'hazte-partner', chi: 'quienes-somos', privacy: 'privacidad', crediti: 'creditos', network: 'la-red' },
} as const;
export type Section = keyof (typeof ROUTES)['it'];

export function url(lang: Lang, section?: Section, slug?: string, hash?: string) {
  const parts: string[] = [];
  if (lang !== DEFAULT_LANG) parts.push(lang);
  if (section) parts.push(ROUTES[lang][section]);
  if (slug) parts.push(slug);
  return '/' + parts.join('/') + (parts.length ? '/' : '') + (hash ? '#' + hash : '');
}

export const SPONDE = {
  norte: { it: "La Savina, Es Pujols e Ses Illetes", de: "La Savina, Es Pujols und Ses Illetes", en: "La Savina, Es Pujols and Ses Illetes", es: "La Savina, Es Pujols y Ses Illetes" },
  centro: { it: "Sant Francesc, Sant Ferran e Barbaria", de: "Sant Francesc, Sant Ferran und Barbaria", en: "Sant Francesc, Sant Ferran and Barbaria", es: "Sant Francesc, Sant Ferran y Barbaria" },
  mola: { it: "Es Caló, Migjorn e La Mola", de: "Es Caló, Migjorn und La Mola", en: "Es Caló, Migjorn and La Mola", es: "Es Caló, Migjorn y La Mola" },
} as const;
export type Sponda = keyof typeof SPONDE;

export const XP_CATS = {
  spiagge: { it: 'Spiagge e mare', de: 'Strände und Meer', en: 'Beaches and sea', es: 'Playas y mar' },
  barca: { it: 'In barca', de: 'Mit dem Boot', en: 'By boat', es: 'En barco' },
  famiglie: { it: 'Con i bambini', de: 'Mit Kindern', en: 'With children', es: 'Con niños' },
  cultura: { it: 'Cultura e storia', de: 'Kultur und Geschichte', en: 'Culture and history', es: 'Cultura e historia' },
  sport: { it: 'Sport e golf', de: 'Sport und Golf', en: 'Sport and golf', es: 'Deporte y golf' },
  gusto: { it: 'Gusto', de: 'Genuss', en: 'Food and wine', es: 'Gastronomía' },
  benessere: { it: 'Benessere', de: 'Wohlbefinden', en: 'Wellbeing', es: 'Bienestar' },
  romantiche: { it: 'Romantiche', de: 'Romantisch', en: 'Romantic', es: 'Románticas' },
  soggiorni: { it: 'Soggiorni', de: 'Unterkünfte', en: 'Stays', es: 'Alojamientos' },
} as const;
export type XpCat = keyof typeof XP_CATS;

export const EV_CATS = {
  sagra: { it: 'Sagre e gusto', de: 'Feste und Genuss', en: 'Food festivals', es: 'Fiestas gastronómicas' },
  mercato: { it: 'Mercati e fiere', de: 'Märkte', en: 'Markets and fairs', es: 'Mercados y ferias' },
  cultura: { it: 'Cultura e musica', de: 'Kultur und Musik', en: 'Culture and music', es: 'Cultura y música' },
  sport: { it: 'Sport', de: 'Sport', en: 'Sport', es: 'Deporte' },
  famiglie: { it: 'Famiglie', de: 'Familien', en: 'Families', es: 'Familias' },
  altro: { it: 'Altri eventi', de: 'Weitere', en: 'Other events', es: 'Otros eventos' },
} as const;

export const WEEKDAYS = {
  it: ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'],
  de: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  es: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
};

export const LOCALE: Record<Lang, string> = { it: 'it-IT', de: 'de-DE', en: 'en-GB', es: 'es-ES' };

const it = {
  claim: "Il portale dell'isola di Formentera",
  nav: { esperienze: 'Esperienze', notizie: 'Notizie', eventi: 'Eventi', mercati: 'Mercati', localita: 'Località', bike: 'In bici', golf: 'Golf', wedding: 'Wedding', nightlife: 'By night', partner: 'Diventa partner' },
  book: "Prenota un'esperienza",
  search: 'Cerca',
  openMenu: 'Apri il menu',
  closeMenu: 'Chiudi il menu',
  home: 'Loveformentera, home',
  hero: {
    eyebrow: "Sant Francesc, Es Pujols, Ses Illetes e La Mola",
    a: "Formentera,",
    pre: 'da',
    words: ['amare.', 'vivere.', 'nuotare.', 'scoprire.'],
    sub: "Eventi, esperienze e notizie di ogni giorno: le spiagge di Ses Illetes, i fari, le strade in bici e il mare più limpido del Mediterraneo.",
    cta1: 'Scopri le esperienze',
    cta2: 'Eventi della settimana',
    images: 'Immagini',
  },
  form: { what: 'Cosa', whatPh: 'Esperienze, luoghi, eventi', where: 'Dove', wherePh: "Tutta l'isola", when: 'Quando', whenPh: 'Scegli la data', who: 'Chi', whoVal: '2 persone' },
  oggi: {
    title: 'Oggi a Formentera', updated: 'Aggiornato alle', meteo: 'Meteo', wind: 'Vento', knots: 'km/h',
    ferries: 'Battelli', ferriesOk: 'Nessun avviso', ferriesOne: '1 avviso attivo', ferriesWarn: 'avvisi attivi', level: 'Livello del lago', levelAt: 'rilevato il',
  },
  xp: {
    eyebrow: 'Cose da fare', title: 'Scegli come vivere Formentera.', all: 'Tutte', from: 'da', recommended: 'Consigliato',
    allLink: 'Tutte le esperienze', prev: 'Esperienze precedenti', next: 'Esperienze successive', filter: 'Filtra per tipo',
    duration: 'Durata', where: 'Dove', partner: 'Fonte ufficiale', bookNow: 'Vai al sito ufficiale', request: 'Richiedi disponibilità',
    requestText: 'Scrivici la data e il numero di persone: ti rispondiamo con la conferma del partner.',
    name: 'Nome', email: 'Email', date: 'Data preferita', people: 'Persone', message: 'Messaggio', send: 'Invia la richiesta',
    sent: 'Richiesta inviata. Ti rispondiamo entro 24 ore.', example: 'Esempio', soon: 'Prossimamente', soonText: 'Le proposte di visita e degustazione sono in aggiornamento. Saranno prenotabili da qui appena disponibili.', visitSite: 'Visita il sito', noResults: 'Nessuna esperienza per questa ricerca.',
    others: 'Altre esperienze', listIntro: 'Cose da fare a Formentera e dintorni, scelte dalla redazione, con il collegamento diretto per orari e prenotazioni.',
    sponsoredNote: 'Contenuto in evidenza di un partner',
  },
  news: {
    eyebrow: 'Notizie', title: 'Da Formentera.', all: 'Tutte le notizie', others: 'Dalle altre testate', live: 'Aggiornato automaticamente',
    read: 'min di lettura', guides: 'Guide e racconti', listIntro: 'Le guide della redazione e le notizie delle testate locali, in un solo posto.',
    feedNote: 'Titoli e link dalle testate locali. Gli articoli si aprono sul sito della fonte.', back: 'Tutte le notizie', related: 'Da leggere anche',
    empty: 'Nessuna notizia al momento.', latest: 'Ultime notizie', source: 'Fonte',
  },
  events: {
    eyebrow: 'Eventi', title: 'Cosa succede a Formentera.', all: 'Tutti gli eventi', week: 'Questa settimana', markets: 'Mercati settimanali',
    marketsIntro: 'I mercati della zona giorno per giorno. Orario indicativo 8-13, salvo diversa indicazione.', today: 'Oggi', source: 'Fonte',
    allSponde: 'Tutte le zone', allCats: 'Tutti i tipi', empty: 'Nessun evento in programma con questi filtri.', listIntro: 'Concerti, feste, sagre e appuntamenti a Formentera, aggiornati ogni giorno.',
    info: 'Dettagli e orari', verify: 'Date e programmi possono cambiare: verifica sempre sulla fonte prima di partire.', upcoming: 'In programma',
    weekly: 'ogni settimana', farmers: 'Mercato agricolo', evening: 'serale', nth: 'Solo alcune settimane del mese',
  },
  places: { eyebrow: "L'isola", title: 'Formentera e dintorni, luogo per luogo.', all: 'Tutte le località', explore: 'Esplora', listIntro: "Sant Francesc, La Savina, Es Pujols, Sant Ferran e La Mola: i luoghi dell'isola tra le saline e i fari.", xpHere: 'Esperienze in zona', evHere: 'Eventi in zona', marketsHere: 'Mercato settimanale' },
  partners: { label: 'Consigliato da Loveformentera', sub: 'Partner selezionati', slot: 'Il tuo spazio qui' },
  newsletter: {
    eyebrow: 'La newsletter del venerdì', title: 'Formentera nel weekend, ogni venerdì.', text: "Eventi, mare e notizie scelte dalla redazione, nella tua lingua.",
    email: 'Email', ph: 'nome@esempio.it', lang: 'Lingua della newsletter', submit: 'Iscriviti', privacy: "Iscrivendoti accetti l'informativa privacy. Puoi cancellarti in ogni momento.",
    invalid: 'Inserisci un indirizzo email valido, ad esempio nome@esempio.it.',
  },
  footer: {
    about: "Il portale dell'isola di Formentera: esperienze, eventi, notizie e luoghi da Ses Illetes al faro della Mola.",
    colLake: 'Formentera', colInfo: 'Loveformentera', about2: 'Chi siamo', advertise: 'Pubblicità', contact: 'Contatti', privacy: 'Privacy e cookie', credits: 'Crediti fotografici',
    sponsored: 'I contenuti sponsorizzati sono sempre segnalati',
  },
  partnerPage: {
    eyebrow: 'Per le attività di Formentera', title: "Fatti scegliere da chi ama Formentera.",
    intro: 'Loveformentera porta ogni giorno sul portale turisti e residenti che cercano cosa fare a Formentera. Le attività partner compaiono dove contano, sempre segnalate e senza banner.',
    offers: [
      { t: 'Scheda esperienza', d: 'La tua esperienza sul portale, in tre lingue, con le richieste che arrivano direttamente a te, senza commissioni.' },
      { t: 'Consigliato da Loveformentera', d: 'Il bollino con il cuore sulle tue schede e la presenza nella striscia dei partner.' },
      { t: 'Sponsor di sezione', d: 'Un solo sponsor per sezione e per zona: per esempio "I ristoranti del mese" a Es Pujols.' },
      { t: 'Newsletter del venerdì', d: 'Uno spazio dedicato nella newsletter, in italiano, tedesco o inglese.' },
    ],
    radart: {
      eyebrow: 'Strumenti per gli operatori', title: 'Radart: i dati del tuo mercato, letti con chiarezza.',
      intro: 'Radart è la piattaforma di analisi per hotel, ristoranti e operatori del turismo. Mette su una mappa le strutture della tua zona e ti aiuta a capire come ti posizioni rispetto ai concorrenti, prima di decidere prezzi, investimenti e comunicazione.',
      points: [
        { t: 'Analisi della zona', d: 'Scegli un comune o un’area sulla mappa e vedi quali strutture ci sono e come sono distribuite.' },
        { t: 'Confronto con i concorrenti', d: 'Metti la tua struttura accanto a quelle simili e leggi le differenze in una sola schermata.' },
        { t: 'Stagionalità', d: 'L’andamento nel corso dell’anno, per capire quando conviene spingere e quando preparare la stagione.' },
        { t: 'Report pronti', d: 'Ogni analisi si esporta in PDF o CSV, da portare in riunione o al consulente.' },
      ],
      note: 'Radart è un progetto dello stesso gruppo di lavoro di Loveformentera. È un servizio separato dal portale.',
      cta: 'Chiedi una demo',
    },
    formTitle: 'Parliamone', company: 'Attività', phone: 'Telefono', interest: 'Mi interessa', send: 'Invia', sent: 'Grazie, ti ricontattiamo a breve.',
  },
  about: {
    title: 'Chi siamo',
    body: [
      "Loveformentera è un portale dedicato all'isola di Formentera: Sant Francesc e La Savina, Es Pujols e Sant Ferran, le spiagge del parco naturale di Ses Salines e l'altopiano della Mola. Fa parte di The Love Network, la rete di portali di Lovegarda.",
      "Raccogliamo ogni giorno eventi, mercati e appuntamenti dai siti ufficiali del Consell e degli enti turistici, segnaliamo attività dell'isola e scriviamo guide pensate per chi Formentera la vuole vivere davvero, in quattro lingue.",
      'Non siamo un ente pubblico né un consorzio turistico: i contenuti sponsorizzati sono sempre segnalati come tali.',
    ],
  },
  privacy: {
    title: 'Privacy e cookie',
    body: [
      'Informativa ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR). Ultimo aggiornamento: 1 ottobre 2026.',
      'Titolare del trattamento: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), P.IVA e C.F. 04491740983. Per qualsiasi richiesta sulla privacy puoi scrivere a info@loveformentera.eu.',
      'Dati di navigazione: per far funzionare il sito e proteggerlo da abusi, il server che lo ospita registra in modo automatico dati tecnici come indirizzo IP, data e ora della richiesta e tipo di browser. Base giuridica: legittimo interesse del titolare alla sicurezza del servizio (art. 6.1.f GDPR).',
      'Newsletter: trattiamo l’indirizzo email e la lingua scelta per inviarti la newsletter del venerdì. Base giuridica: il tuo consenso (art. 6.1.a GDPR), che puoi revocare in ogni momento con il link presente in ogni invio o scrivendo a info@loveformentera.eu.',
      'Richieste di disponibilità per le esperienze: trattiamo nome, email, data, numero di persone e messaggio per verificare la disponibilità con l’attività che organizza l’esperienza. Questi dati sono comunicati solo a quell’attività, che li tratta come autonomo titolare. Base giuridica: esecuzione di misure precontrattuali su tua richiesta (art. 6.1.b GDPR).',
      'Contatti per diventare partner: trattiamo i dati dell’attività e della persona di riferimento (nome, email, telefono, messaggio) per rispondere alla richiesta commerciale. Base giuridica: misure precontrattuali (art. 6.1.b GDPR).',
      'Fornitori che trattano i dati per nostro conto: Cloudflare, Inc. (hosting del sito), con sede negli Stati Uniti. Il trasferimento avviene con le garanzie previste dagli articoli 44 e seguenti del GDPR (Data Privacy Framework UE-USA o clausole contrattuali standard). Il riquadro meteo interroga direttamente dal tuo browser il servizio Open-Meteo, che riceve il tuo indirizzo IP per rispondere alla richiesta. Alcuni link verso GetYourGuide e Stay22 sono link di affiliazione: se prenoti, riceviamo una commissione, senza costi per te. La mappa degli alloggi di Stay22 e il calcolo dei percorsi di Google Maps si caricano solo se premi il relativo pulsante; da quel momento il servizio esterno riceve il tuo indirizzo IP e applica la propria informativa.',
      'Conservazione: le richieste di disponibilità e di contatto sono conservate per 24 mesi; i dati della newsletter fino alla revoca del consenso; i dati di navigazione per il tempo strettamente necessario alla sicurezza del servizio.',
      'Cookie: il sito non usa cookie di profilazione, cookie statistici o strumenti di tracciamento di terze parti, e i caratteri tipografici sono serviti dal nostro server. Per questo non ti chiediamo alcun consenso all’apertura del sito.',
      'I tuoi diritti: puoi chiedere in ogni momento l’accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità e opporti al trattamento (articoli 15-22 GDPR) scrivendo a info@loveformentera.eu. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).',
    ],
  },
  credits: { title: 'Crediti fotografici', intro: 'Le immagini provengono da Wikimedia Commons e sono usate secondo le rispettive licenze.' },
  common: { readMore: 'Leggi', back: 'Indietro', notFound: 'Pagina non trovata', notFoundText: 'La pagina che cerchi non esiste o è stata spostata.', goHome: 'Torna alla home', skip: 'Vai al contenuto' },
};

type Dict = typeof it;

const de: Dict = {
  claim: "Das Portal zur Insel Formentera",
  nav: { esperienze: 'Erlebnisse', notizie: 'News', eventi: 'Veranstaltungen', mercati: 'Märkte', localita: 'Orte', bike: 'Mit dem Rad', golf: 'Golf', wedding: 'Wedding', nightlife: 'Nachtleben', partner: 'Partner werden' },
  book: 'Erlebnis buchen',
  search: 'Suchen',
  openMenu: 'Menü öffnen',
  closeMenu: 'Menü schließen',
  home: 'Loveformentera, Startseite',
  hero: {
    eyebrow: "Sant Francesc, Es Pujols, Ses Illetes und La Mola", a: "Formentera,", pre: 'zum', words: ['Verlieben.', 'Erleben.', 'Schwimmen.', 'Entdecken.'],
    sub: "Veranstaltungen, Erlebnisse und tägliche News: die Strände von Ses Illetes, die Leuchttürme, die Radwege und das klarste Wasser des Mittelmeers.",
    cta1: 'Erlebnisse entdecken', cta2: 'Veranstaltungen der Woche', images: 'Bilder',
  },
  form: { what: 'Was', whatPh: 'Erlebnisse, Orte, Events', where: 'Wo', wherePh: "Ganze Insel", when: 'Wann', whenPh: 'Datum wählen', who: 'Wer', whoVal: '2 Personen' },
  oggi: {
    title: 'Heute auf Formentera', updated: 'Aktualisiert um', meteo: 'Wetter', wind: 'Wind', knots: 'km/h',
    ferries: 'Schiffe', ferriesOk: 'Keine Meldungen', ferriesOne: '1 aktive Meldung', ferriesWarn: 'aktive Meldungen', level: 'Wasserstand', levelAt: 'gemessen am',
  },
  xp: {
    eyebrow: 'Buchbare Erlebnisse', title: 'Wähle, wie du Formentera erlebst.', all: 'Alle', from: 'ab', recommended: 'Empfohlen',
    allLink: 'Alle Erlebnisse', prev: 'Vorherige Erlebnisse', next: 'Nächste Erlebnisse', filter: 'Nach Art filtern',
    duration: 'Dauer', where: 'Wo', partner: 'Offizielle Quelle', bookNow: 'Zur offiziellen Website', request: 'Verfügbarkeit anfragen',
    requestText: 'Schreib uns Datum und Personenzahl: Wir antworten mit der Bestätigung des Partners.',
    name: 'Name', email: 'E-Mail', date: 'Wunschdatum', people: 'Personen', message: 'Nachricht', send: 'Anfrage senden',
    sent: 'Anfrage gesendet. Wir antworten innerhalb von 24 Stunden.', example: 'Beispiel', soon: 'Demnächst', soonText: 'Die Besuchs- und Verkostungsangebote werden derzeit überarbeitet. Sie sind hier buchbar, sobald sie verfügbar sind.', visitSite: 'Zur Website', noResults: 'Keine Erlebnisse für diese Suche.',
    others: 'Weitere Erlebnisse', listIntro: 'Erlebnisse auf Formentera und Umgebung, von der Redaktion ausgewählt, mit direktem Link für Öffnungszeiten und Buchung.',
    sponsoredNote: 'Hervorgehobener Inhalt eines Partners',
  },
  news: {
    eyebrow: 'News', title: 'Aus Formentera.', all: 'Alle News', others: 'Aus der Lokalpresse', live: 'Automatisch aktualisiert',
    read: 'Min. Lesezeit', guides: 'Reiseführer und Geschichten', listIntro: 'Die Reiseführer der Redaktion und die News der Lokalpresse an einem Ort.',
    feedNote: 'Schlagzeilen und Links aus der Lokalpresse (auf Italienisch). Die Artikel öffnen sich auf der Website der Quelle.', back: 'Alle News', related: 'Lesenswert',
    empty: 'Derzeit keine News.', latest: 'Neueste News', source: 'Quelle',
  },
  events: {
    eyebrow: 'Veranstaltungen', title: 'Was auf Formentera los ist.', all: 'Alle Veranstaltungen', week: 'Diese Woche', markets: 'Wochenmärkte',
    marketsIntro: 'Die Märkte der Gegend Tag für Tag. Richtzeit 8 bis 13 Uhr, sofern nicht anders angegeben.', today: 'Heute', source: 'Quelle',
    allSponde: 'Alle Gebiete', allCats: 'Alle Arten', empty: 'Keine Veranstaltungen mit diesen Filtern.', listIntro: 'Konzerte, Feste und Termine auf Formentera, täglich aktualisiert.',
    info: 'Details und Zeiten', verify: 'Termine und Programme können sich ändern: Bitte vor der Abfahrt bei der Quelle prüfen.', upcoming: 'Demnächst',
    weekly: 'jede Woche', farmers: 'Bauernmarkt', evening: 'abends', nth: 'Nur an bestimmten Wochen im Monat',
  },
  places: { eyebrow: "Die Insel", title: 'Formentera und Umgebung, Ort für Ort.', all: 'Alle Orte', explore: 'Entdecken', listIntro: "Sant Francesc, La Savina, Es Pujols, Sant Ferran und La Mola: die Orte der Insel zwischen Salinen und Leuchttürmen.", xpHere: 'Erlebnisse in der Nähe', evHere: 'Veranstaltungen in der Nähe', marketsHere: 'Wochenmarkt' },
  partners: { label: 'Empfohlen von Loveformentera', sub: 'Ausgewählte Partner', slot: 'Ihr Platz hier' },
  newsletter: {
    eyebrow: 'Der Freitags-Newsletter', title: 'Formentera am Wochenende, jeden Freitag.', text: "Veranstaltungen, Meer und News, ausgewählt von der Redaktion, in deiner Sprache.",
    email: 'E-Mail', ph: 'name@beispiel.de', lang: 'Sprache des Newsletters', submit: 'Anmelden', privacy: 'Mit der Anmeldung akzeptierst du die Datenschutzerklärung. Abmeldung jederzeit möglich.',
    invalid: 'Bitte gib eine gültige E-Mail-Adresse ein, zum Beispiel name@beispiel.de.',
  },
  footer: {
    about: "Das Portal zur Insel Formentera: Erlebnisse, Veranstaltungen, News und Orte von Ses Illetes bis zum Leuchtturm von La Mola.",
    colLake: 'Formentera', colInfo: 'Loveformentera', about2: 'Über uns', advertise: 'Werbung', contact: 'Kontakt', privacy: 'Datenschutz und Cookies', credits: 'Bildnachweise',
    sponsored: 'Gesponserte Inhalte sind immer gekennzeichnet',
  },
  partnerPage: {
    eyebrow: 'Für Betriebe auf Formentera', title: "Lass dich von Formentera-Fans finden.",
    intro: 'Loveformentera bringt täglich Gäste und Einheimische auf das Portal, die Ideen für Formentera suchen. Partnerbetriebe erscheinen dort, wo es zählt, immer gekennzeichnet und ohne Banner.',
    offers: [
      { t: 'Erlebnis-Eintrag', d: 'Dein Erlebnis auf dem Portal, in vier Sprachen, mit Anfragen direkt an dich, ohne Provision.' },
      { t: 'Empfohlen von Loveformentera', d: 'Das Herz-Siegel auf deinen Einträgen und Präsenz in der Partnerleiste.' },
      { t: 'Rubrik-Sponsor', d: 'Ein Sponsor pro Rubrik und Gebiet, zum Beispiel "Die Restaurants des Monats" in Es Pujols.' },
      { t: 'Freitags-Newsletter', d: 'Ein eigener Platz im Newsletter, auf Englisch, Spanisch, Italienisch oder Deutsch.' },
    ],
    radart: {
      eyebrow: 'Werkzeuge für Betriebe', title: 'Radart: die Daten deines Marktes, klar gelesen.',
      intro: 'Radart ist die Analyseplattform für Hotels, Restaurants und touristische Betriebe. Sie zeigt die Betriebe deiner Gegend auf einer Karte und hilft dir zu verstehen, wie du im Vergleich zum Wettbewerb dastehst, bevor du über Preise, Investitionen und Kommunikation entscheidest.',
      points: [
        { t: 'Gebietsanalyse', d: 'Wähle eine Gemeinde oder ein Gebiet auf der Karte und sieh, welche Betriebe es gibt und wie sie verteilt sind.' },
        { t: 'Vergleich mit dem Wettbewerb', d: 'Stelle deinen Betrieb neben ähnliche und lies die Unterschiede auf einem Bildschirm.' },
        { t: 'Saisonalität', d: 'Der Verlauf über das Jahr, um zu erkennen, wann sich Einsatz lohnt und wann die Saison vorzubereiten ist.' },
        { t: 'Fertige Berichte', d: 'Jede Analyse lässt sich als PDF oder CSV exportieren.' },
      ],
      note: 'Radart ist ein Projekt desselben Teams wie Loveformentera. Es ist ein vom Portal getrennter Dienst.',
      cta: 'Demo anfragen',
    },
    formTitle: 'Sprechen wir darüber', company: 'Betrieb', phone: 'Telefon', interest: 'Interesse an', send: 'Senden', sent: 'Danke, wir melden uns in Kürze.',
  },
  about: {
    title: 'Über uns',
    body: [
      "Loveformentera ist ein Portal über die Insel Formentera: Sant Francesc und La Savina, Es Pujols und Sant Ferran, die Strände im Naturpark Ses Salines und das Plateau La Mola. Es gehört zu The Love Network, dem Portalnetzwerk von Lovegarda.",
      "Wir sammeln täglich Veranstaltungen, Märkte und Termine von den offiziellen Websites des Consell und der Tourismusämter, stellen Betriebe der Insel vor und schreiben Reiseführer in vier Sprachen für alle, die Formentera wirklich erleben wollen.",
      'Wir sind weder eine Behörde noch ein Tourismusverband: Gesponserte Inhalte sind immer als solche gekennzeichnet.',
    ],
  },
  privacy: {
    title: 'Datenschutz und Cookies',
    body: [
      'Datenschutzhinweise gemäß Artikel 13 und 14 der Verordnung (EU) 2016/679 (DSGVO). Stand: 1. Oktober 2026.',
      'Verantwortlicher: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), Italien, USt-IdNr. und Steuernummer 04491740983. Für Anfragen zum Datenschutz schreib an info@loveformentera.eu.',
      'Nutzungsdaten: Damit die Website funktioniert und vor Missbrauch geschützt ist, speichert der Server automatisch technische Daten wie IP-Adresse, Datum und Uhrzeit der Anfrage und Browsertyp. Rechtsgrundlage: berechtigtes Interesse an der Sicherheit des Dienstes (Art. 6 Abs. 1 lit. f DSGVO).',
      'Newsletter: Wir verarbeiten deine E-Mail-Adresse und die gewählte Sprache, um dir den Freitags-Newsletter zu senden. Rechtsgrundlage: deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die du jederzeit über den Link in jeder Ausgabe oder per E-Mail an info@loveformentera.eu widerrufen kannst.',
      'Verfügbarkeitsanfragen für Erlebnisse: Wir verarbeiten Name, E-Mail, Datum, Personenzahl und Nachricht, um die Verfügbarkeit beim Veranstalter des Erlebnisses zu prüfen. Diese Daten werden nur an diesen Veranstalter weitergegeben, der sie als eigener Verantwortlicher verarbeitet. Rechtsgrundlage: vorvertragliche Maßnahmen auf deine Anfrage (Art. 6 Abs. 1 lit. b DSGVO).',
      'Partneranfragen: Wir verarbeiten die Daten des Betriebs und der Ansprechperson (Name, E-Mail, Telefon, Nachricht), um die geschäftliche Anfrage zu beantworten. Rechtsgrundlage: vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO).',
      'Auftragsverarbeiter: Cloudflare, Inc. (Hosting der Website) mit Sitz in den USA. Die Übermittlung erfolgt mit den Garantien der Artikel 44 ff. DSGVO (EU-US Data Privacy Framework oder Standardvertragsklauseln). Das Wetter-Feld fragt direkt aus deinem Browser den Dienst Open-Meteo ab, der dafür deine IP-Adresse erhält. Einige Links zu GetYourGuide und Stay22 sind Affiliate-Links: Wenn du buchst, erhalten wir eine Provision, ohne Mehrkosten für dich. Die Unterkunftskarte von Stay22 und die Routenberechnung von Google Maps werden erst geladen, wenn du auf die jeweilige Schaltfläche klickst; ab dann erhält der externe Dienst deine IP-Adresse und wendet seine eigene Datenschutzerklärung an.',
      'Speicherdauer: Verfügbarkeits- und Kontaktanfragen werden 24 Monate gespeichert, Newsletter-Daten bis zum Widerruf der Einwilligung, Nutzungsdaten nur so lange, wie es für die Sicherheit des Dienstes nötig ist.',
      'Cookies: Die Website verwendet keine Profiling- oder Statistik-Cookies und keine Tracking-Tools von Dritten; die Schriften werden von unserem eigenen Server geladen. Deshalb fragen wir beim Öffnen der Website keine Einwilligung ab.',
      'Deine Rechte: Du kannst jederzeit Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen sowie der Verarbeitung widersprechen (Art. 15-22 DSGVO), per E-Mail an info@loveformentera.eu. Außerdem hast du das Recht, Beschwerde bei der italienischen Datenschutzbehörde (Garante per la protezione dei dati personali, www.garanteprivacy.it) oder bei der Aufsichtsbehörde deines Wohnsitzlandes einzulegen.',
    ],
  },
  credits: { title: 'Bildnachweise', intro: 'Die Bilder stammen von Wikimedia Commons und werden gemäß den jeweiligen Lizenzen verwendet.' },
  common: { readMore: 'Lesen', back: 'Zurück', notFound: 'Seite nicht gefunden', notFoundText: 'Die gesuchte Seite existiert nicht oder wurde verschoben.', goHome: 'Zur Startseite', skip: 'Zum Inhalt' },
};

const en: Dict = {
  claim: "The guide to the island of Formentera",
  nav: { esperienze: 'Experiences', notizie: 'News', eventi: 'Events', mercati: 'Markets', localita: 'Places', bike: 'By bike', golf: 'Golf', wedding: 'Wedding', nightlife: 'By night', partner: 'Become a partner' },
  book: 'Book an experience',
  search: 'Search',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  home: 'Loveformentera, home',
  hero: {
    eyebrow: "Sant Francesc, Es Pujols, Ses Illetes and La Mola", a: "Formentera,", pre: 'to', words: ['love.', 'live.', 'swim.', 'discover.'],
    sub: "Events, experiences and daily news: the beaches of Ses Illetes, the lighthouses, the cycle routes and the clearest water in the Mediterranean.",
    cta1: 'Discover experiences', cta2: "This week's events", images: 'Images',
  },
  form: { what: 'What', whatPh: 'Experiences, places, events', where: 'Where', wherePh: "The whole island", when: 'When', whenPh: 'Pick a date', who: 'Who', whoVal: '2 people' },
  oggi: {
    title: 'Today in Formentera', updated: 'Updated at', meteo: 'Weather', wind: 'Wind', knots: 'km/h',
    ferries: 'Ferries', ferriesOk: 'No notices', ferriesOne: '1 active notice', ferriesWarn: 'active notices', level: 'Lake level', levelAt: 'measured on',
  },
  xp: {
    eyebrow: 'Bookable experiences', title: 'Choose how to live Formentera.', all: 'All', from: 'from', recommended: 'Recommended',
    allLink: 'All experiences', prev: 'Previous experiences', next: 'Next experiences', filter: 'Filter by type',
    duration: 'Duration', where: 'Where', partner: 'Official source', bookNow: 'Go to the official website', request: 'Check availability',
    requestText: 'Send us the date and number of people: we reply with the partner’s confirmation.',
    name: 'Name', email: 'Email', date: 'Preferred date', people: 'People', message: 'Message', send: 'Send request',
    sent: 'Request sent. We reply within 24 hours.', example: 'Example', soon: 'Coming soon', soonText: 'Visits and tastings are being updated. You will be able to book them here as soon as they are available.', visitSite: 'Visit the website', noResults: 'No experiences match this search.',
    others: 'More experiences', listIntro: 'Things to do in and around Formentera, picked by our editors, with a direct link for hours and bookings.',
    sponsoredNote: 'Featured partner content',
  },
  news: {
    eyebrow: 'News', title: 'From Formentera.', all: 'All news', others: 'From the local press', live: 'Updated automatically',
    read: 'min read', guides: 'Guides and stories', listIntro: 'Our editorial guides and the local press headlines, in one place.',
    feedNote: 'Headlines and links from the local press (in Spanish and Catalan). Articles open on the source website.', back: 'All news', related: 'Read next',
    empty: 'No news at the moment.', latest: 'Latest news', source: 'Source',
  },
  events: {
    eyebrow: 'Events', title: "What's on in Formentera.", all: 'All events', week: 'This week', markets: 'Weekly markets',
    marketsIntro: 'Local markets day by day. Usually 8am to 1pm unless stated otherwise.', today: 'Today', source: 'Source',
    allSponde: 'All areas', allCats: 'All types', empty: 'No events match these filters.', listIntro: 'Concerts, festivals and events in Formentera, updated daily.',
    info: 'Details and times', verify: 'Dates and programmes can change: always check the source before you go.', upcoming: 'Coming up',
    weekly: 'every week', farmers: "Farmers' market", evening: 'evening', nth: 'Only on certain weeks of the month',
  },
  places: { eyebrow: "The island", title: 'Formentera and around, place by place.', all: 'All places', explore: 'Explore', listIntro: "Sant Francesc, La Savina, Es Pujols, Sant Ferran and La Mola: the places of the island between the salt pans and the lighthouses.", xpHere: 'Experiences nearby', evHere: 'Events nearby', marketsHere: 'Weekly market' },
  partners: { label: 'Recommended by Loveformentera', sub: 'Selected partners', slot: 'Your space here' },
  newsletter: {
    eyebrow: 'The Friday newsletter', title: 'Formentera this weekend, every Friday.', text: "Events, sea and news picked by our editors, in your language.",
    email: 'Email', ph: 'name@example.com', lang: 'Newsletter language', submit: 'Subscribe', privacy: 'By subscribing you accept the privacy policy. Unsubscribe at any time.',
    invalid: 'Enter a valid email address, for example name@example.com.',
  },
  footer: {
    about: "The guide to the island of Formentera: experiences, events, news and places from Ses Illetes to the La Mola lighthouse.",
    colLake: 'Formentera', colInfo: 'Loveformentera', about2: 'About', advertise: 'Advertising', contact: 'Contact', privacy: 'Privacy and cookies', credits: 'Photo credits',
    sponsored: 'Sponsored content is always labelled',
  },
  partnerPage: {
    eyebrow: 'For Formentera businesses', title: "Get chosen by people who love Formentera.",
    intro: 'Every day Loveformentera brings visitors and locals looking for things to do in Formentera. Partner businesses appear where it matters, always labelled and with no banners.',
    offers: [
      { t: 'Experience listing', d: 'Your experience on the portal, in four languages, with enquiries sent straight to you and no commission.' },
      { t: 'Recommended by Loveformentera', d: 'The heart badge on your listings and a place in the partner strip.' },
      { t: 'Section sponsor', d: 'One sponsor per section and area, for example "Restaurants of the month" in Es Pujols.' },
      { t: 'Friday newsletter', d: 'A dedicated slot in the newsletter, in English, Spanish, Italian or German.' },
    ],
    radart: {
      eyebrow: 'Tools for businesses', title: 'Radart: your market data, read clearly.',
      intro: 'Radart is the analysis platform for hotels, restaurants and tourism businesses. It puts the businesses in your area on a map and helps you see how you compare with competitors before deciding on prices, investments and communication.',
      points: [
        { t: 'Area analysis', d: 'Pick a town or an area on the map and see which businesses are there and how they are spread.' },
        { t: 'Competitor comparison', d: 'Put your business next to similar ones and read the differences on a single screen.' },
        { t: 'Seasonality', d: 'The trend across the year, to see when to push and when to prepare the season.' },
        { t: 'Ready-made reports', d: 'Every analysis exports to PDF or CSV.' },
      ],
      note: 'Radart is a project by the same team behind Loveformentera. It is a separate service from the portal.',
      cta: 'Ask for a demo',
    },
    formTitle: "Let's talk", company: 'Business', phone: 'Phone', interest: "I'm interested in", send: 'Send', sent: "Thank you, we'll be in touch soon.",
  },
  about: {
    title: 'About',
    body: [
      "Loveformentera is a guide to the island of Formentera: Sant Francesc and La Savina, Es Pujols and Sant Ferran, the beaches of Ses Salines Natural Park and the La Mola plateau. It is part of The Love Network, the family of guides started by Lovegarda.",
      "Every day we collect events, markets and dates from the official websites of the Consell and the tourist boards, feature local businesses and write guides, in four languages, for people who want to truly live Formentera.",
      'We are neither a public body nor a tourist board: sponsored content is always labelled as such.',
    ],
  },
  privacy: {
    title: 'Privacy and cookies',
    body: [
      'Privacy notice under Articles 13 and 14 of Regulation (EU) 2016/679 (GDPR). Last updated: 1 October 2026.',
      'Data controller: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), Italy, VAT and tax number 04491740983. For any privacy request, write to info@loveformentera.eu.',
      'Browsing data: to run the website and protect it from abuse, the hosting server automatically records technical data such as IP address, date and time of the request and browser type. Legal basis: our legitimate interest in the security of the service (Art. 6(1)(f) GDPR).',
      'Newsletter: we process your email address and chosen language to send you the Friday newsletter. Legal basis: your consent (Art. 6(1)(a) GDPR), which you can withdraw at any time through the link in every issue or by writing to info@loveformentera.eu.',
      'Availability requests for experiences: we process your name, email, date, number of people and message to check availability with the business running the experience. This data is shared only with that business, which processes it as an independent controller. Legal basis: pre-contractual steps at your request (Art. 6(1)(b) GDPR).',
      'Partner enquiries: we process the details of the business and contact person (name, email, phone, message) to answer the commercial enquiry. Legal basis: pre-contractual steps (Art. 6(1)(b) GDPR).',
      'Processors: Cloudflare, Inc. (website hosting), based in the United States. Transfers take place under the safeguards of Articles 44 et seq. GDPR (EU-US Data Privacy Framework or standard contractual clauses). The weather panel queries the Open-Meteo service directly from your browser, which receives your IP address to answer the request. Some links to GetYourGuide and Stay22 are affiliate links: if you book, we earn a commission at no extra cost to you. The Stay22 accommodation map and Google Maps route planning only load when you press the relevant button; from then on the external service receives your IP address and applies its own privacy policy.',
      'Retention: availability and contact requests are kept for 24 months, newsletter data until you withdraw consent, and browsing data only as long as needed for the security of the service.',
      'Cookies: this website uses no profiling or analytics cookies and no third-party tracking tools, and fonts are served from our own server. That is why we do not ask for consent when you open the site.',
      'Your rights: you can request access, rectification, erasure, restriction of processing and data portability, and object to processing (Articles 15-22 GDPR), at any time by writing to info@loveformentera.eu. You also have the right to lodge a complaint with the Italian data protection authority (Garante per la protezione dei dati personali, www.garanteprivacy.it) or the authority in your country of residence.',
    ],
  },
  credits: { title: 'Photo credits', intro: 'Images come from Wikimedia Commons and are used under their respective licences.' },
  common: { readMore: 'Read', back: 'Back', notFound: 'Page not found', notFoundText: 'The page you are looking for does not exist or has moved.', goHome: 'Back to home', skip: 'Skip to content' },
};

const es: Dict = {
  claim: "El portal de la isla de Formentera",
  nav: { esperienze: 'Experiencias', notizie: 'Noticias', eventi: 'Eventos', mercati: 'Mercados', localita: 'Lugares', bike: 'En bici', golf: 'Golf', wedding: 'Bodas', nightlife: 'De noche', partner: 'Hazte partner' },
  book: 'Reserva una experiencia',
  search: 'Buscar',
  openMenu: 'Abrir el menú',
  closeMenu: 'Cerrar el menú',
  home: 'Loveformentera, portada',
  hero: {
    eyebrow: "Sant Francesc, Es Pujols, Ses Illetes y La Mola", a: "Formentera,", pre: 'a', words: ['amar.', 'vivir.', 'nadar.', 'descubrir.'],
    sub: "Eventos, experiencias y noticias de cada día: las playas de Ses Illetes, los faros, las rutas en bici y el agua más transparente del Mediterráneo.",
    cta1: 'Descubre las experiencias', cta2: "Eventos de la semana", images: 'Imágenes',
  },
  form: { what: 'Qué', whatPh: 'Experiencias, lugares, eventos', where: 'Dónde', wherePh: "Toda la isla", when: 'Cuándo', whenPh: 'Elige la fecha', who: 'Quién', whoVal: '2 personas' },
  oggi: {
    title: 'Hoy en Formentera', updated: 'Actualizado a las', meteo: 'Tiempo', wind: 'Viento', knots: 'km/h',
    ferries: 'Ferris', ferriesOk: 'Sin avisos', ferriesOne: '1 aviso activo', ferriesWarn: 'avisos activos', level: 'Nivel del lago', levelAt: 'medido el',
  },
  xp: {
    eyebrow: 'Experiencias reservables', title: 'Elige cómo vivir Formentera.', all: 'Todas', from: 'de', recommended: 'Recomendado',
    allLink: 'Todas las experiencias', prev: 'Experiencias anteriores', next: 'Experiencias siguientes', filter: 'Filtrar por tipo',
    duration: 'Duración', where: 'Dónde', partner: 'Fuente oficial', bookNow: 'Ir a la web oficial', request: 'Consulta disponibilidad',
    requestText: 'Escríbenos la fecha y el número de personas: te respondemos con la confirmación del partner.',
    name: 'Nombre', email: 'Email', date: 'Fecha preferida', people: 'Personas', message: 'Mensaje', send: 'Enviar la solicitud',
    sent: 'Solicitud enviada. Te respondemos en 24 horas.', example: 'Ejemplo', soon: 'Próximamente', soonText: 'Las visitas y degustaciones se están actualizando. Podrás reservarlas aquí en cuanto estén disponibles.', visitSite: 'Visita la web', noResults: 'Ninguna experiencia coincide con esta búsqueda.',
    others: 'Más experiencias', listIntro: 'Qué hacer en Formentera y alrededores, elegido por la redacción, con enlace directo a horarios y reservas.',
    sponsoredNote: 'Contenido destacado de un partner',
  },
  news: {
    eyebrow: 'Noticias', title: 'Desde Formentera.', all: 'Todas las noticias', others: 'De la prensa local', live: 'Actualizado automáticamente',
    read: 'min de lectura', guides: 'Guías y relatos', listIntro: 'Las guías de la redacción y los titulares de la prensa local, en un solo lugar.',
    feedNote: 'Titulares y enlaces de la prensa local. Los artículos se abren en la web de la fuente.', back: 'Todas las noticias', related: 'Lee también',
    empty: 'No hay noticias por ahora.', latest: 'Últimas noticias', source: 'Fuente',
  },
  events: {
    eyebrow: 'Eventos', title: "Qué pasa en Formentera.", all: 'Todos los eventos', week: 'Esta semana', markets: 'Mercados semanales',
    marketsIntro: 'Los mercados de la zona día a día. Horario orientativo de 8 a 13 h, salvo indicación.', today: 'Hoy', source: 'Fuente',
    allSponde: 'Todas las zonas', allCats: 'Todos los tipos', empty: 'Ningún evento coincide con estos filtros.', listIntro: 'Conciertos, fiestas y eventos en Formentera, actualizados cada día.',
    info: 'Detalles y horarios', verify: 'Fechas y programas pueden cambiar: consulta siempre la fuente antes de ir.', upcoming: 'Próximamente',
    weekly: 'cada semana', farmers: "Mercado de agricultores", evening: 'por la tarde', nth: 'Solo algunas semanas del mes',
  },
  places: { eyebrow: "La isla", title: 'Formentera y alrededores, lugar a lugar.', all: 'Todos los lugares', explore: 'Explora', listIntro: "Sant Francesc, La Savina, Es Pujols, Sant Ferran y La Mola: los lugares de la isla entre las salinas y los faros.", xpHere: 'Experiencias cerca', evHere: 'Eventos cerca', marketsHere: 'Mercado semanal' },
  partners: { label: 'Recomendado por Loveformentera', sub: 'Partners seleccionados', slot: 'Tu espacio aquí' },
  newsletter: {
    eyebrow: 'La newsletter del viernes', title: 'Formentera este fin de semana, cada viernes.', text: "Eventos, mar y noticias elegidos por la redacción, en tu idioma.",
    email: 'Email', ph: 'nombre@ejemplo.com', lang: 'Idioma de la newsletter', submit: 'Suscríbete', privacy: 'Al suscribirte aceptas la política de privacidad. Puedes darte de baja cuando quieras.',
    invalid: 'Introduce una dirección de email válida, por ejemplo nombre@ejemplo.com.',
  },
  footer: {
    about: "El portal de la isla de Formentera: experiencias, eventos, noticias y lugares de Ses Illetes al faro de La Mola.",
    colLake: 'Formentera', colInfo: 'Loveformentera', about2: 'Quiénes somos', advertise: 'Publicidad', contact: 'Contacto', privacy: 'Privacidad y cookies', credits: 'Créditos de las fotos',
    sponsored: 'El contenido patrocinado siempre está señalado',
  },
  partnerPage: {
    eyebrow: 'Para las empresas de Formentera', title: "Que te elija quien ama Formentera.",
    intro: 'Cada día Loveformentera reúne a visitantes y residentes que buscan qué hacer en Formentera. Las empresas partner aparecen donde cuenta, siempre señaladas y sin banners.',
    offers: [
      { t: 'Ficha de experiencia', d: 'Tu experiencia en el portal, en cuatro idiomas, con las solicitudes directamente a ti y sin comisiones.' },
      { t: 'Recomendado por Loveformentera', d: 'El sello del corazón en tus fichas y un lugar en la franja de partners.' },
      { t: 'Patrocinador de sección', d: 'Un patrocinador por sección y zona, por ejemplo "Los restaurantes del mes" en Es Pujols.' },
      { t: 'Newsletter del viernes', d: 'Un espacio dedicado en la newsletter, en inglés, español, italiano o alemán.' },
    ],
    radart: {
      eyebrow: 'Herramientas para empresas', title: 'Radart: los datos de tu mercado, fáciles de leer.',
      intro: 'Radart es la plataforma de análisis para hoteles, restaurantes y empresas turísticas. Sitúa en el mapa los negocios de tu zona y te ayuda a ver cómo te comparas con la competencia antes de decidir precios, inversiones y comunicación.',
      points: [
        { t: 'Análisis de zona', d: 'Elige un municipio o una zona en el mapa y mira qué negocios hay y cómo se distribuyen.' },
        { t: 'Comparativa con la competencia', d: 'Pon tu negocio junto a otros similares y lee las diferencias en una sola pantalla.' },
        { t: 'Estacionalidad', d: 'La tendencia a lo largo del año, para ver cuándo apretar y cuándo preparar la temporada.' },
        { t: 'Informes listos', d: 'Cada análisis se exporta en PDF o CSV.' },
      ],
      note: 'Radart es un proyecto del mismo equipo de Loveformentera. Es un servicio independiente del portal.',
      cta: 'Pide una demo',
    },
    formTitle: "Hablemos", company: 'Empresa', phone: 'Teléfono', interest: "Me interesa", send: 'Enviar', sent: "Gracias, te contactaremos pronto.",
  },
  about: {
    title: 'Quiénes somos',
    body: [
      "Loveformentera es un portal dedicado a la isla de Formentera: Sant Francesc y La Savina, Es Pujols y Sant Ferran, las playas del parque natural de Ses Salines y la meseta de La Mola. Forma parte de The Love Network, la red de portales de Lovegarda.",
      "Cada día reunimos eventos, mercados y citas de las webs oficiales del Consell y de los organismos turísticos, damos a conocer empresas de la isla y escribimos guías en cuatro idiomas para quien quiere vivir Formentera de verdad.",
      'No somos un organismo público ni una oficina de turismo: el contenido patrocinado siempre está señalado como tal.',
    ],
  },
  privacy: {
    title: 'Privacidad y cookies',
    body: [
      'Información sobre privacidad conforme a los artículos 13 y 14 del Reglamento (UE) 2016/679 (RGPD). Última actualización: 1 de octubre de 2026.',
      'Responsable del tratamiento: UN1QUE S.R.L., Contrada Santa Chiara 31, 25125 Brescia (BS), Italia, NIF/IVA 04491740983. Para cualquier solicitud sobre privacidad, escribe a info@loveformentera.eu.',
      'Datos de navegación: para hacer funcionar la web y protegerla de abusos, el servidor de alojamiento registra automáticamente datos técnicos como la dirección IP, la fecha y hora de la solicitud y el tipo de navegador. Base jurídica: nuestro interés legítimo en la seguridad del servicio (art. 6.1.f RGPD).',
      'Newsletter: tratamos tu dirección de email y el idioma elegido para enviarte la newsletter del viernes. Base jurídica: tu consentimiento (art. 6.1.a RGPD), que puedes retirar en cualquier momento con el enlace de cada envío o escribiendo a info@loveformentera.eu.',
      'Solicitudes de disponibilidad de experiencias: tratamos tu nombre, email, fecha, número de personas y mensaje para comprobar la disponibilidad con la empresa que organiza la experiencia. Estos datos solo se comparten con esa empresa, que los trata como responsable independiente. Base jurídica: medidas precontractuales a petición tuya (art. 6.1.b RGPD).',
      'Solicitudes de partners: tratamos los datos de la empresa y de la persona de contacto (nombre, email, teléfono, mensaje) para responder a la consulta comercial. Base jurídica: medidas precontractuales (art. 6.1.b RGPD).',
      'Encargados del tratamiento: Cloudflare, Inc. (alojamiento de la web), con sede en Estados Unidos. Las transferencias se realizan con las garantías de los artículos 44 y siguientes del RGPD (EU-US Data Privacy Framework o cláusulas contractuales tipo). El panel del tiempo consulta el servicio Open-Meteo directamente desde tu navegador, que recibe tu dirección IP para responder. Algunos enlaces a GetYourGuide y Stay22 son de afiliación: si reservas, recibimos una comisión sin coste adicional para ti. El mapa de alojamientos de Stay22 y las rutas de Google Maps solo se cargan cuando pulsas el botón correspondiente; a partir de ese momento el servicio externo recibe tu dirección IP y aplica su propia política de privacidad.',
      'Conservación: las solicitudes de disponibilidad y contacto se conservan 24 meses, los datos de la newsletter hasta que retires el consentimiento y los datos de navegación solo el tiempo necesario para la seguridad del servicio.',
      'Cookies: esta web no usa cookies de perfilado ni de analítica ni herramientas de seguimiento de terceros, y las fuentes se sirven desde nuestro propio servidor. Por eso no pedimos el consentimiento al abrir la web.',
      'Tus derechos: puedes solicitar el acceso, la rectificación, la supresión, la limitación del tratamiento y la portabilidad de los datos, y oponerte al tratamiento (artículos 15-22 RGPD), en cualquier momento escribiendo a info@loveformentera.eu. También tienes derecho a presentar una reclamación ante la autoridad italiana de protección de datos (Garante per la protezione dei dati personali, www.garanteprivacy.it) o ante la autoridad de tu país de residencia, como la Agencia Española de Protección de Datos.',
    ],
  },
  credits: { title: 'Créditos de las fotos', intro: 'Las imágenes proceden de Wikimedia Commons y se usan según sus respectivas licencias.' },
  common: { readMore: 'Leer', back: 'Volver', notFound: 'Página no encontrada', notFoundText: 'La página que buscas no existe o se ha movido.', goHome: 'Volver a la portada', skip: 'Ir al contenido' },
};

export const UI: Record<Lang, Dict> = { it, de, en, es };
export const t = (lang: Lang) => UI[lang];

export const ART_CATS: Record<string, Record<Lang, string>> = {
  guide: { it: 'Guide', de: 'Reiseführer', en: 'Guides', es: 'Guías' },
  enogastronomia: { it: 'Enogastronomia', de: 'Essen und Wein', en: 'Food and wine', es: 'Gastronomía' },
  cultura: { it: 'Cultura', de: 'Kultur', en: 'Culture', es: 'Cultura' },
  natura: { it: 'Natura', de: 'Natur', en: 'Nature', es: 'Naturaleza' },
  eventi: { it: 'Eventi', de: 'Veranstaltungen', en: 'Events', es: 'Eventos' },
  notizie: { it: 'Notizie', de: 'News', en: 'News', es: 'Noticias' },
};
export const artCat = (c: string, lang: Lang) => ART_CATS[c]?.[lang] ?? c.replace(/-/g, ' ');

/** Titoli e descrizioni pensati per i motori di ricerca (pagine elenco e località) */
export const SEO: Record<string, Record<Lang, { t: string; d: string }>> = {
  mercati: {
    en: { t: "Christmas market and markets in Formentera", d: "The Mercat de Nadal in Plaça de la Constitució, Sant Francesc, until 10 January 2027, the second-hand market and the summer markets of La Mola and Sant Ferran." },
    es: { t: "Mercado de Navidad y mercadillos en Formentera", d: "El Mercat de Nadal en la Plaça de la Constitució de Sant Francesc hasta el 10 de enero de 2027, el mercadillo de segunda mano y los mercadillos de verano de La Mola y Sant Ferran." },
    it: { t: "Mercatino di Natale e mercati a Formentera", d: "Il Mercat de Nadal in Plaça de la Constitució a Sant Francesc fino al 10 gennaio 2027, il mercato dell'usato e i mercati d'estate di La Mola e Sant Ferran." },
    de: { t: "Weihnachtsmarkt und Märkte auf Formentera", d: "Der Mercat de Nadal auf der Plaça de la Constitució in Sant Francesc bis 10. Januar 2027, der Flohmarkt und die Sommermärkte von La Mola und Sant Ferran." },
  },
  esperienze: {
    en: { t: "Things to do in Formentera", d: "Ses Illetes, the La Mola lighthouse, sunset at Cap de Barbaria, the Camí de sa Pujada, the Ca na Costa tomb and S'Espalmador: things to do in Formentera." },
    es: { t: "Qué hacer en Formentera", d: "Ses Illetes, el faro de La Mola, la puesta de sol en el Cap de Barbaria, el Camí de sa Pujada, el sepulcro de Ca na Costa y S'Espalmador: qué hacer en Formentera." },
    it: { t: "Cosa fare a Formentera", d: "Ses Illetes, il faro della Mola, il tramonto al Cap de Barbaria, il Camí de sa Pujada, il sepolcro di Ca na Costa e S'Espalmador: le cose da fare a Formentera." },
    de: { t: "Erlebnisse auf Formentera", d: "Ses Illetes, der Leuchtturm von La Mola, der Sonnenuntergang am Cap de Barbaria, der Camí de sa Pujada, das Grab von Ca na Costa und S'Espalmador: Erlebnisse auf Formentera." },
  },
  notizie: {
    en: { t: "Formentera news", d: "News from the island of Formentera from the local press, updated every day: events, ferries, sea and what is on." },
    es: { t: "Noticias de Formentera", d: "Las noticias de la isla de Formentera de la prensa local, actualizadas cada día: eventos, barcos, mar y citas." },
    it: { t: "Notizie da Formentera", d: "Le notizie dell'isola di Formentera dalla stampa locale, aggiornate ogni giorno: eventi, traghetti, mare e appuntamenti." },
    de: { t: "Nachrichten aus Formentera", d: "Aktuelle Nachrichten von der Insel Formentera aus den lokalen Medien, täglich aktualisiert: Veranstaltungen, Fähren, Meer und Termine." },
  },
  eventi: {
    en: { t: "Formentera events", d: "The events calendar for Formentera: Christmas in Sant Francesc, concerts, New Year’s Eve and the Three Kings, updated every day." },
    es: { t: "Eventos en Formentera", d: "El calendario de eventos de Formentera: la Navidad en Sant Francesc, conciertos, Fin de Año y Reyes, actualizado cada día." },
    it: { t: "Eventi a Formentera", d: "Il calendario degli eventi a Formentera: Natale a Sant Francesc, concerti, Capodanno e Re Magi, aggiornato ogni giorno." },
    de: { t: "Veranstaltungen auf Formentera", d: "Der Veranstaltungskalender für Formentera: Weihnachten in Sant Francesc, Konzerte, Silvester und Heilige Drei Könige, täglich aktualisiert." },
  },
  localita: {
    en: { t: "Formentera: what to see", d: "Sant Francesc, La Savina, Es Pujols, Sant Ferran and La Mola: what to see on the island, with upcoming events." },
    es: { t: "Formentera: qué ver", d: "Sant Francesc, La Savina, Es Pujols, Sant Ferran y La Mola: qué ver en la isla, con los próximos eventos." },
    it: { t: "Formentera: cosa vedere", d: "Sant Francesc, La Savina, Es Pujols, Sant Ferran e La Mola: cosa vedere sull'isola, con gli eventi in programma." },
    de: { t: "Formentera: Sehenswertes", d: "Sant Francesc, La Savina, Es Pujols, Sant Ferran und La Mola: Sehenswertes auf der Insel, mit aktuellen Veranstaltungen." },
  },
  bike: {
    en: { t: "Formentera by bike: routes, GPX and QR", d: "La Savina to Es Pujols, Sant Francesc to Cap de Barbaria and the climb to La Mola and its lighthouse: bike routes with outline, profile and GPX track." },
    es: { t: "Formentera en bici: rutas, GPX y QR", d: "La Savina-Es Pujols, Sant Francesc-Cap de Barbaria y la subida a La Mola hasta el faro: rutas en bici con trazado, perfil y track GPX." },
    it: { t: "Formentera in bici: percorsi, GPX e QR", d: "La Savina-Es Pujols, Sant Francesc-Cap de Barbaria e la salita alla Mola fino al faro: percorsi in bici con tracciato, profilo e traccia GPX." },
    de: { t: "Formentera mit dem Rad: Routen, GPX und QR", d: "La Savina-Es Pujols, Sant Francesc-Cap de Barbaria und der Anstieg nach La Mola bis zum Leuchtturm: Radrouten mit Verlauf, Profil und GPX-Track." },
  },
  partner: {
    en: { t: "Become a Loveformentera partner", d: "Hotels, restaurants, rentals and operators in Formentera: a listing in four languages with a direct link to your own booking, no commissions." },
    es: { t: "Hazte partner de Loveformentera", d: "Hoteles, restaurantes, alquileres y empresas de la isla: una ficha en cuatro idiomas con enlace directo a tu reserva, sin comisiones." },
    it: { t: "Diventa partner di Loveformentera", d: "Hotel, ristoranti, noleggi e operatori dell'isola: una scheda in quattro lingue con link diretto alla vostra prenotazione, senza commissioni." },
    de: { t: "Partner von Loveformentera werden", d: "Hotels, Restaurants, Verleihe und Anbieter auf Formentera: ein Eintrag in vier Sprachen mit direktem Link zu Ihrer Buchung, ohne Provisionen." },
  },
};
export const PLACE_SEO: Record<Lang, (name: string) => string> = {
  it: (n) => `${n}: cosa vedere ed eventi`,
  de: (n) => `${n}: Sehenswertes und Events`,
  en: (n) => `${n}: what to see and events`,
  es: (n) => `${n}: qué ver y eventos`,
};
export const PLACE_DESC: Record<Lang, (name: string, tag: string) => string> = {
  it: (n, tg) => `${n}. ${tg}: cosa vedere ed eventi in programma, aggiornati ogni giorno.`,
  de: (n, tg) => `${n}. ${tg}: Sehenswertes und aktuelle Veranstaltungen, täglich aktualisiert.`,
  en: (n, tg) => `${n}. ${tg}: what to see and upcoming events, updated every day.`,
  es: (n, tg) => `${n}. ${tg}: qué ver y próximos eventos, actualizados cada día.`,
};
