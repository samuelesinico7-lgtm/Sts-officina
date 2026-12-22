// Dati ripresi da officinameccanicasts.it (profilo, servizi, prodotti, parco macchine, contatti).
export const sts = { nome: 'Officina Meccanica S.T.S. Snc', via: 'Via Cubi', cap: '36030', citta: 'Valli del Pasubio', prov: 'VI', tel: '0445 630369', telUrl: '+390445630369', fax: '0445 592042', email: 'info@officinameccanicasts.it', piva: '01256640242' };
export const mappa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Officina Meccanica STS, Via Cubi, 36030 Valli del Pasubio VI');

/** d: diametro massimo del materiale in mm */
export const torni = [
  { n: 'Hitachi Seiki', d: 200, da: 'spezzone', x: ['Contropunta automatica'] },
  { n: 'Biglia', d: 68, da: 'barra', x: ['Contromandrino', 'Utensili motorizzati', 'Alimentatore di barre LNS'] },
  { n: 'Takang', d: 50, da: 'barra', x: ['Contromandrino indipendente', 'Utensili motorizzati', 'Alimentatore di barre Asmut'] },
  { n: 'Mori Seiki SL-15 MC', d: 42, da: 'barra', x: ['Utensili motorizzati', 'Alimentatore di barre LNS'] },
  { n: 'Mori Seiki SL-15', d: 42, da: 'barra', x: ['Alimentatore di barre LNS'] },
  { n: 'Antares 8600 T', d: 42, da: 'barra', x: ['Alimentatore di barre Asmut'] },
  { n: 'Antares Contor', d: 42, da: 'barra', x: ['Alimentatore di barre LNS'] },
  { n: 'Miyano', d: 34, da: 'barra', x: ['Contromandrino', 'Caricatore di barre Pietro Cucchi'] },
];
export const frese = [
  { n: 'Mori Seiki SV-400', c: [600, 430, 460], a: 'Quarto e quinto asse Nikken' },
  { n: 'Bridgeport NT 520V', c: [400, 600, 450], a: 'Quarto asse' },
  { n: 'Mori Seiki TV-30', c: [420, 300, 250], a: 'Quarto asse Nikken' },
  { n: 'Enshu DT Center', c: [400, 300, 400], a: 'Quarto asse' },
];
export const rettifiche = [
  { n: 'Studer S30', t: 'Esterni, a controllo numerico', x: 'Diametro fino a 120 mm, 800 mm tra le punte' },
  { n: 'Ribon RUR500', t: 'Esterni', x: '' }, { n: 'Ribon RI 250', t: 'Interni', x: '' }, { n: 'Magnaghi', t: 'Senza centri', x: '' },
];
export const altre = ['Levigatrice Sunnen ML 2000', 'Seghetto automatico Scortegagna', 'Stozzatrice Cams 200, corsa utile 200 mm, con divisore automatico', 'Brocciatrice Varinelli', 'Cinque trapani a colonna Famup', 'Buratto', 'Tornio parallelo', 'Fresatrice universale', 'Lapidello', 'Pallinatrice'];
export const trattamenti = ['Cementazione', 'Tempra', 'Tempra a induzione', 'Tempra in vuoto', 'Bonifica', 'Ossidazione dura'];
export const rivestimenti = ['Nichel chimico', 'Teflon', 'Rivestimento PVD', 'Nitrurazione ionica', 'Balinit C', 'Cromatura dura'];
export const protettivi = ['Anodizzazione', 'Zincatura', 'Brunitura'];
export const settori = ['Automotive', 'Macchine alimentari', 'Componentistica industriale', 'Elettronica', 'Oleodinamica e pneumatica'];
export const tipi = [
  { id: 'valvole', n: 'Valvole', alt: 'Cursore di valvola con gole e fori radiali' },
  { id: 'flange', n: 'Flange', alt: 'Flangia tornita con otto fori' },
  { id: 'perni', n: 'Perni', alt: 'Perno rettificato con testa e gola' },
  { id: 'bussole', n: 'Bussole temprate e rettificate', b: 'Bussole', alt: 'Bussola rettificata a specchio' },
  { id: 'cilindri', n: 'Cilindri e dosatori lappati', b: 'Cilindri', alt: 'Cilindro cavo con foro lappato' },
  { id: 'alberi', n: 'Alberi', alt: 'Albero a più diametri con sede per chiavetta' },
  { id: 'viti', n: 'Viti', alt: 'Vite a testa cilindrica con esagono incassato' },
  { id: 'raccordi', n: 'Raccordi', alt: 'Raccordo filettato con esagono' },
  { id: 'supporti', n: 'Supporti fresati', b: 'Supporti', alt: 'Supporto fresato ad angolo con fori' },
];
export const fasi = [
  { id: 'tornitura', n: 'Tornitura', f: 0, t: 'Otto torni a controllo numerico. Da barra fino a 68 mm, da spezzone fino a 200.' },
  { id: 'fresatura', n: 'Fresatura', f: 48, t: 'Quattro centri di lavoro, tutti con il quarto asse. Uno arriva al quinto.' },
  { id: 'tempra', n: 'Tempra', f: 74, t: 'Trattamenti termici e rivestimenti sono affidati a fornitori qualificati.' },
  { id: 'rettifica', n: 'Rettifica', f: 94, t: 'Esterni, interni e senza centri. Poi la lappatura dei fori, da 1,5 a 101,6 mm.' },
  { id: 'lotto', n: 'Lotto', f: 116, t: 'Produciamo serie piccole e medie, in base alle caratteristiche del particolare.' },
];
export const FOTOGRAMMI = 144;
