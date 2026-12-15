/*
 * Criteri diagnostici delle tre cefalee primarie più comuni in PS, da ICHD-3 (2018):
 * 1.1 emicrania senza aura, 2.1–2.3 cefalea di tipo tensivo, 3.1 cefalea a grappolo.
 */
export const CEFALEE = [
  { nome: 'Emicrania', colore: 'bg-bordeaux' },
  { nome: 'Tensiva', colore: 'bg-verde' },
  { nome: 'Grappolo', colore: 'bg-oro' },
]

/** celle: emicrania, tensiva, grappolo */
export const CRITERI_CEFALEE: { voce: string; celle: [string, string, string] }[] = [
  { voce: 'Attacchi necessari', celle: ['≥ 5', '≥ 10', '≥ 5'] },
  { voce: 'Durata (non trattata)', celle: ['4–72 h', '30 min – 7 giorni', '15–180 min'] },
  {
    voce: 'Dolore',
    celle: [
      '≥ 2 su 4: unilaterale; pulsante; moderato-grave; peggiora con l’attività fisica o la fa evitare',
      '≥ 2 su 4: bilaterale; gravativo-costrittivo; lieve-moderato; non peggiora con l’attività fisica',
      'Grave o molto grave, unilaterale: orbitario, sovraorbitario e/o temporale',
    ],
  },
  {
    voce: 'Sintomi associati',
    celle: [
      '≥ 1: nausea e/o vomito; fotofobia e fonofobia insieme',
      'Niente nausea né vomito; al massimo una tra fotofobia e fonofobia',
      '≥ 1: segni autonomici dallo stesso lato*; irrequietezza o agitazione',
    ],
  },
  { voce: 'Frequenza', celle: ['Variabile. Cronica: ≥ 15 giorni/mese per > 3 mesi (≥ 8 emicranici)', 'Episodica: < 15 giorni/mese. Cronica: ≥ 15 per > 3 mesi', 'Da 1 ogni 2 giorni a 8 al giorno, a periodi'] },
]

export const NOTE_CEFALEE = [
  '* Iniezione congiuntivale o lacrimazione, congestione nasale o rinorrea, edema palpebrale, sudorazione di fronte e volto, miosi e/o ptosi.',
  'Aura: ≥ 2 attacchi con sintomi del tutto reversibili (visivi, sensitivi, del linguaggio…), che si estendono gradualmente in ≥ 5 min, durano 5–60 min ciascuno e sono seguiti dalla cefalea entro 60 min. Esordio improvviso, deficit motorio o prima aura: percorso ictus finché non escluso.',
  'Sempre: nessun’altra diagnosi spiega meglio il quadro. Al primo attacco, o se manca un solo criterio, la diagnosi è «probabile».',
]
