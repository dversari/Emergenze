/*
 * Riconoscimenti delle card: revisione tra pari (cerchio con le sigle) e impianto aziendale (scudo ASL).
 *
 * Chiave di una card: «<pagina>/<id>», es. 'linee-guida/colica-renale', 'percorsi/ebola', 'procedure/nbcr-vestizione',
 * 'dimissione/scabbia', 'anamnesi/trauma-cranico', 'antibiotici/pielonefrite', 'modulo/trasfusione'.
 *
 * REVISIONE: ogni voce porta l'impronta del contenuto revisionato. Se la card viene modificata dopo,
 * l'impronta non coincide più e il simbolo diventa grigio («modificata dopo la revisione»).
 * Per registrare una revisione: aggiungere la voce qui sotto e calcolare l'impronta con `npm run impronte`.
 *
 * AZIENDALE: deriva da `usatoIn` dei DOCUMENTI_ASL più le voci di AZIENDALI qui sotto
 * (id di un documento in Docs ASL, oppure riferimento libero se il documento non è ancora caricato).
 */
import { DOCUMENTI_ASL, type DocumentoAsl } from './documentiAsl'
import { CONDIZIONI } from './antibiotici'

/** Sigle dei colleghi (come nei turni). */
export const REVISORI: Record<string, string> = {
  VR: 'Daniele Versari', BN: 'Banchelli', DC: 'De Curtis', CG: 'Caruso', GR: 'Grassi', LO: 'Martino Longo', CL: 'Casalini',
  MT: 'Matteuzzi', EB: 'Emma Bosco', PT: 'Pollastri', MN: 'Monda', AB: 'Ambrosio', CH: 'Chiellini', GA: 'Galarducci',
  GE: 'Geri', CZ: 'Chiara Chizzolini', TA: 'Andrea Taddei', MI: 'Meoni', AP: 'Poggi',
}

export interface Revisione {
  sigla: keyof typeof REVISORI | string
  /** AAAA-MM-GG */
  data: string
  /** 'ok' = revisione conclusa e approvata; 'aperta' = revisione in corso, in attesa di approvazione definitiva */
  esito: 'ok' | 'aperta'
  nota?: string
  /** impronta del contenuto al momento della revisione (npm run impronte) */
  impronta?: string
}

export const REVISIONI: Record<string, Revisione[]> = {
  ...Object.fromEntries(CONDIZIONI.map((c) => [`antibiotici/${c.id}`, [{ sigla: 'CZ', data: '2026-11-17', esito: 'aperta' as const, nota: 'Revisione della scheda antibiotici.' }]])),
  'procedure/nbcr-svestizione': [
    { sigla: 'LO', data: '2026-11-13', esito: 'aperta', nota: 'Telino assorbente per chimico e biologico, adesivo o umido per il radiologico; decontaminazione tecnica prima della svestizione (lavaggio della tuta; contatore Geiger nel radiologico).' },
  ],
  'procedure/nbcr-antidoti': [
    { sigla: 'LO', data: '2026-11-13', esito: 'aperta', nota: 'Scorta antidoti ASL TC a Ponte a Niccheri; CAV di Pavia per la Scorta nazionale; REAC/TS.' },
  ],
  'linee-guida/emorragia-digestiva': [
    { sigla: 'EB', data: '2026-11-16', esito: 'aperta', nota: 'ESGE 2026; metoclopramide se manca l’eritromicina; octreotide se rischio ischemico; lattulosio; stabilizzare prima dell’EGDS; intubazione; Oakland score. Da chiarire: sangue o cristalloidi nell’instabile.' },
  ],
  'linee-guida/diverticolite': [
    { sigla: 'EB', data: '2026-11-16', esito: 'aperta', nota: 'Scheda scritta da E. Bosco e integrata (Hinchey, ricovero, terapia a domicilio e in ospedale, colonscopia).' },
  ],
  'linee-guida/cefalea': [
    { sigla: 'EB', data: '2026-12-15', esito: 'aperta', nota: 'Proposta: terapia dell’emicrania secondo AHS 2025 e tabella dei criteri diagnostici (emicrania, tensiva, grappolo).' },
  ],
  'linee-guida/stemi': [
    { sigla: 'CZ', data: '2026-11-17', esito: 'aperta', nota: 'Revisione del PDTA.', impronta: 'a93e6449' },
  ],
  'linee-guida/nste-sca': [
    { sigla: 'CZ', data: '2026-11-17', esito: 'aperta', nota: 'Revisione del PDTA.', impronta: '076b331a' },
  ],
  'linee-guida/sincope': [
    { sigla: 'TA', data: '2026-11-17', esito: 'aperta', nota: 'Revisione del PDTA.', impronta: 'a1b2ac18' },
  ],
  'linee-guida/scompenso-cardiaco': [
    { sigla: 'TA', data: '2026-11-17', esito: 'aperta', nota: 'Revisione del PDTA.', impronta: '2bf45c17' },
  ],
  'linee-guida/sepsi': [
    { sigla: 'MN', data: '2026-11-17', esito: 'aperta', nota: 'Revisione del PDTA.', impronta: 'b20e25e1' },
  ],
  'linee-guida/anafilassi': [
    { sigla: 'CZ', data: '2026-11-17', esito: 'aperta', nota: 'Revisione del PDTA.', impronta: 'a1c525a1' },
  ],
  'linee-guida/embolia-polmonare': [
    { sigla: 'MN', data: '2026-11-17', esito: 'aperta', nota: 'Revisione del PDTA.', impronta: '82edfca6' },
  ],
  'linee-guida/emorragia-cerebrale': [
    { sigla: 'EB', data: '2026-11-17', esito: 'aperta', nota: 'Revisione del PDTA.', impronta: '1c3f5cb5' },
  ],
  'linee-guida/fibrillazione-atriale': [
    { sigla: 'CG', data: '2026-11-17', esito: 'aperta', nota: 'Revisione del PDTA.', impronta: '3028c68c' },
  ],
  'linee-guida/tachicardia': [
    { sigla: 'CG', data: '2026-11-17', esito: 'aperta', nota: 'Revisione del PDTA.', impronta: '39d5b056' },
  ],
  'linee-guida/bradicardia': [
    { sigla: 'CG', data: '2026-11-17', esito: 'aperta', nota: 'Revisione del PDTA.', impronta: '33119209' },
  ],
  'linee-guida/emergenza-ipertensiva': [
    { sigla: 'VR', data: '2026-11-19', esito: 'ok', nota: 'Blocchi iniziali: ansia (diazepam gocce) o dolore (paracetamolo), poi rivalutazione della PA prima di cercare il danno d’organo.', impronta: 'a652842b' },
  ],
  'linee-guida/colica-renale': [
    { sigla: 'VR', data: '2026-11-13', esito: 'ok', nota: 'Tolto il metamizolo; dosi del cortisone (prednisone 25 mg/die per 10 giorni).', impronta: '273acd8f' },
  ],
}

type RifLibero = { titolo: string; codice?: string; data?: string; nota?: string }
type Rif = string | RifLibero

/** Card di impianto aziendale non collegate (o non solo) tramite `usatoIn` dei documenti. */
export const AZIENDALI: Record<string, Rif[]> = {
  'percorsi/isolamento': ['colonizzato', 'tamponi-respiratori'],
  'dimissione/scabbia': ['scabbia', 'scabbia-all3'],
  'procedure/nbcr-vestizione': ['ebola-dpi'],
  'procedure/nbcr-svestizione': ['ebola-dpi'],
  'modulo/trasfusione': [{ titolo: 'Richiesta di sangue e emocomponenti', codice: 'SOC Immunoematologia Prato-Pistoia', data: '2019' }],
  'modulo/trasferimento': [{ titolo: 'Trasferimento di emergenza: Allegato 1', codice: 'PA.A118.01' }],
  'modulo/cartella-dea': [{ titolo: 'Cartella DEA Prato cartacea (blocco applicativi)', codice: 'SOC Medicina d’Urgenza, Ospedale S. Stefano', data: '10/2022' }],
  'modulo/laboratorio': [{ titolo: 'Richiesta esami urgenti laboratorio (Strumento 5, blocco applicativi)', codice: 'PA.DAIO.08', data: '21/05/2024' }],
  'modulo/radiologia': [{ titolo: 'Richiesta prestazione radiologica cartacea (Strumento 7, blocco applicativi)', codice: 'ASL Toscana Centro', data: '01/2024' }],
  'modulo/trasporto-sanitario': [{ titolo: 'Attivazione del trasporto sanitario esterno (Centrale Operativa 118)', codice: '01126MOD04 rev. 1', data: '26/09/2008' }],
  'modulo/notifica': ['notifica-malattie-infettive', 'indirizzi-segnalazione'],
  'modulo/eparina': [{ titolo: 'Schema terapia con eparina (Emergenza e accettazione, OBI, HDU)', codice: '01125MOD16 rev. 0', data: '03/01/2011', nota: 'Rivisto nell’app: calcolo dal peso, mL/h esatti, registro, HIT e protamina' }],
  'modulo/dimissione-contro-parere': ['io-dro-72-all1', 'io-dro-72'],
}

/** '/percorsi?apri=ebola' → 'percorsi/ebola'; '/linee-guida/x' → 'linee-guida/x'. */
/** Nome della pagina nelle chiavi, quando è diverso dalla rotta (es. /dimissioni → «dimissione»). */
const PAGINA: Record<string, string> = { dimissioni: 'dimissione', 'dimissioni/diete': 'dieta' }

export function chiaveDaRotta(to: string): string {
  const [rotta, query = ''] = to.replace(/^\//, '').split('?')
  const modulo = rotta.match(/^modulo-(.+)$/)
  if (modulo) return `modulo/${modulo[1]}`
  const percorso = PAGINA[rotta] ?? rotta
  const apri = new URLSearchParams(query).get('apri')
  return apri ? `${percorso}/${apri}` : percorso
}

export type DocRif = { doc?: DocumentoAsl } & RifLibero

/** Documenti aziendali alla base di una card (vuoto se non è di impianto aziendale). */
export function aziendale(chiave: string): DocRif[] {
  const out: DocRif[] = []
  const visti = new Set<string>()
  const aggiungiDoc = (d: DocumentoAsl) => {
    if (visti.has(d.id)) return
    visti.add(d.id)
    out.push({ doc: d, titolo: d.titolo, codice: d.codice, data: d.data })
  }
  for (const d of DOCUMENTI_ASL) if (d.usatoIn?.some((u) => chiaveDaRotta(u.to) === chiave)) aggiungiDoc(d)
  for (const r of AZIENDALI[chiave] ?? []) {
    if (typeof r === 'string') { const d = DOCUMENTI_ASL.find((x) => x.id === r); if (d) aggiungiDoc(d) }
    else out.push(r)
  }
  return out
}

/** Impronta FNV-1a (8 caratteri esadecimali) del contenuto di una card. */
export function impronta(contenuto: unknown): string {
  const s = JSON.stringify(contenuto) ?? ''
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) }
  return (h >>> 0).toString(16).padStart(8, '0')
}

export type StatoRevisione = 'revisionata' | 'aperta' | 'superata'

/** Stato complessivo: «superata» se il contenuto è cambiato dopo l'ultima revisione conclusa. */
export function statoRevisione(chiave: string, contenuto?: unknown): { stato: StatoRevisione; voci: Revisione[]; attuale: string } | null {
  const voci = REVISIONI[chiave]
  if (!voci?.length) return null
  const attuale = contenuto === undefined ? '' : impronta(contenuto)
  const concluse = voci.filter((v) => v.esito === 'ok')
  const ultima = concluse.sort((a, b) => b.data.localeCompare(a.data))[0]
  const superata = !!ultima && contenuto !== undefined && !!ultima.impronta && ultima.impronta !== attuale
  const stato: StatoRevisione = voci.some((v) => v.esito === 'aperta') ? 'aperta' : superata ? 'superata' : 'revisionata'
  return { stato, voci, attuale }
}

export type Filtro = 'tutte' | 'revisionate' | 'aziendali'
export const passaFiltro = (f: Filtro, chiave: string, contenuto?: unknown) =>
  f === 'tutte' ? true : f === 'aziendali' ? aziendale(chiave).length > 0 : statoRevisione(chiave, contenuto)?.stato === 'revisionata'
