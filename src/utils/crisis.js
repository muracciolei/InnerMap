const CRISIS_KEYWORDS = [
  'suicide', 'suicidio', 'suicídio', 'suicida', 'suicider',
  'kill myself', 'matarme', 'me matar', 'me tuer', 'uccidermi', 'mich umbringen',
  'self harm', 'autolesión', 'automutilação', 'automutilation', 'autolesionismo', 'selbstverletzung',
  'end my life', 'terminar mi vida', 'acabar com minha vida',
  'want to die', 'quiero morir', 'quiero morirme', 'veux mourir', 'voglio morire', 'sterben will',
  'no reason to live', 'sin razón para vivir', 'sem razão para viver',
  'hopeless', 'sin esperanza', 'sem esperança', 'désespéré', 'senza speranza', 'hoffnungslos',
]

export function detectCrisis(text) {
  const lower = text.toLowerCase()
  return CRISIS_KEYWORDS.some((kw) => lower.includes(kw))
}

export const CRISIS_RESOURCES = {
  en: [
    { name: '988 Suicide & Crisis Lifeline', info: 'Call or text 988 (US)' },
    { name: 'Crisis Text Line', info: 'Text HOME to 741741 (US)' },
    { name: 'International Association for Suicide Prevention', info: 'https://www.iasp.info/resources/Crisis_Centres/' },
  ],
  es: [
    { name: 'Teléfono de la Esperanza', info: '717 003 717 (España)' },
    { name: 'Centro de Crisis', info: 'Busca ayuda profesional en tu área' },
  ],
  fr: [
    { name: 'Numéro national de prévention du suicide', info: '3114 (France)' },
    { name: 'SOS Amitié', info: '09 72 39 40 50' },
  ],
  it: [
    { name: 'Telefono Amico', info: '02 2327 2327' },
    { name: 'Telefono Azzurro', info: '19696' },
  ],
  de: [
    { name: 'Telefonseelsorge', info: '0800 111 0 111 (kostenlos, 24/7)' },
    { name: 'Telefonseelsorge', info: '0800 111 0 222' },
  ],
  pt: [
    { name: 'CVV — Centro de Valorização da Vida', info: '188 (Brasil)' },
    { name: 'SOS Voz Amiga', info: '213 544 545 (Portugal)' },
  ],
}
