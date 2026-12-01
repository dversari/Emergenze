/**
 * Estrazione dei dati anagrafici dal testo OCR di uno screenshot (FirstAid o altro gestionale).
 * Tutto avviene sul dispositivo; niente viene salvato. Le regole sono generiche (etichetta → valore,
 * codice fiscale con carattere di controllo) perché la schermata può cambiare.
 *
 * Nei moduli i campi da riempire hanno l'attributo data-campo con una delle chiavi di `Campo`.
 */
export type Campo =
  | 'cognomeNome' | 'cognome' | 'nome' | 'sesso' | 'nascita' | 'luogoNascita' | 'cf' | 'tessera'
  | 'indirizzo' | 'via' | 'civico' | 'comune' | 'prov' | 'cittadinanza' | 'asl' | 'telefono' | 'nosologico'

export type DatiPaziente = Partial<Record<Campo, string>>

export const ETICHETTE: Record<Campo, string> = {
  cognomeNome: 'Cognome e nome', cognome: 'Cognome', nome: 'Nome', sesso: 'Sesso', nascita: 'Data di nascita',
  luogoNascita: 'Luogo di nascita', cf: 'Codice fiscale', tessera: 'Tessera sanitaria', indirizzo: 'Indirizzo',
  via: 'Via/piazza', civico: 'N. civico', comune: 'Comune', prov: 'Provincia', cittadinanza: 'Cittadinanza', asl: 'ASL', telefono: 'Telefono', nosologico: 'Nosologico / n. accesso',
}

/* ---------- codice fiscale ---------- */
const DISPARI: Record<string, number> = {
  0: 1, 1: 0, 2: 5, 3: 7, 4: 9, 5: 13, 6: 15, 7: 17, 8: 19, 9: 21, A: 1, B: 0, C: 5, D: 7, E: 9, F: 13, G: 15, H: 17, I: 19, J: 21, K: 2, L: 4, M: 18,
  N: 20, O: 11, P: 3, Q: 6, R: 8, S: 12, T: 14, U: 16, V: 10, W: 22, X: 25, Y: 24, Z: 23,
}
const valPari = (c: string) => (/\d/.test(c) ? Number(c) : c.charCodeAt(0) - 65)
export function cfValido(cf: string) {
  if (!/^[A-Z]{6}[0-9LMNPQRSTUV]{2}[ABCDEHLMPRST][0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{3}[A-Z]$/.test(cf)) return false
  let s = 0
  for (let i = 0; i < 15; i++) s += i % 2 === 0 ? DISPARI[cf[i]] : valPari(cf[i])
  return String.fromCharCode(65 + (s % 26)) === cf[15]
}
// Errori tipici dell'OCR, corretti secondo la posizione (lettera o cifra).
const A_LETTERA: Record<string, string> = { 0: 'O', 1: 'I', 2: 'Z', 5: 'S', 8: 'B', 6: 'G', 4: 'A', 7: 'T' }
const A_CIFRA: Record<string, string> = { O: '0', D: '0', Q: '0', I: '1', L: '1', Z: '2', S: '5', B: '8', G: '6', T: '7', A: '4' }
const MASCHERA = 'LLLLLLDDLDDLDDDL'
function correggiCf(s: string) {
  return [...s].map((c, i) => (MASCHERA[i] === 'L' ? A_LETTERA[c] ?? c : A_CIFRA[c] ?? c)).join('')
}
const OMOCODIA: Record<string, string> = { L: '0', M: '1', N: '2', P: '3', Q: '4', R: '5', S: '6', T: '7', U: '8', V: '9' }
const MESI = 'ABCDEHLMPRST'
/** Sesso e data di nascita ricavati dal codice fiscale. */
export function daCf(cf: string): { sesso: string; nascita: string } {
  const n = (s: string) => Number([...s].map((c) => OMOCODIA[c] ?? c).join(''))
  const aa = n(cf.slice(6, 8)), mm = MESI.indexOf(cf[8]) + 1
  let gg = n(cf.slice(9, 11)); const sesso = gg > 40 ? 'F' : 'M'; if (gg > 40) gg -= 40
  const oggi = new Date().getFullYear() % 100
  const anno = aa > oggi ? 1900 + aa : 2000 + aa
  return { sesso, nascita: `${String(gg).padStart(2, '0')}/${String(mm).padStart(2, '0')}/${anno}` }
}
/**
 * Cerca un codice fiscale valido. Prima le parole intere di 16 caratteri, poi le finestre nel testo senza spazi;
 * vince il candidato con meno correzioni OCR e meno cifre «omocodiche» (evita falsi positivi a cavallo delle etichette).
 */
function trovaCf(testo: string): string | undefined {
  let migliore: { cf: string; costo: number } | undefined
  const prova = (grezzo: string, extra: number) => {
    const c = correggiCf(grezzo)
    if (!cfValido(c)) return
    const costo = extra + [...grezzo].filter((x, i) => x !== c[i]).length * 2 + [...c.slice(6, 15)].filter((x) => /[A-Z]/.test(x)).length - 2
    if (costo <= 6 && (!migliore || costo < migliore.costo)) migliore = { cf: c, costo }
  }
  for (const parola of testo.toUpperCase().split(/[^A-Z0-9]+/)) if (parola.length === 16) prova(parola, 0)
  for (const riga of testo.split('\n')) {
    const s = riga.toUpperCase().replace(/[^A-Z0-9]/g, '')
    for (let i = 0; i + 16 <= s.length; i++) prova(s.slice(i, i + 16), 3)
  }
  return migliore?.cf
}

/* ---------- etichette ---------- */
const REGOLE: [Campo, RegExp][] = [
  ['cognomeNome', /\b(cognome\s*(e|\/|,)?\s*nome|nominativo|paziente|assistito)\b/i],
  ['cognome', /\bcognome\b/i],
  ['nome', /\bnome\b/i],
  ['nascita', /\b(data\s*(di\s*)?nascita|nat[oa]\/?[ao]?\s*il|d\.\s*nascita)\b/i],
  ['luogoNascita', /\b((luogo|comune)\s*(di\s*)?nascita|nat[oa]\/?[ao]?\s*a)\b/i],
  ['cf', /\b(codice\s*fiscale|cod\.?\s*fisc\.?|c\.\s*f\.)/i],
  ['tessera', /\b(tessera(\s*sanitaria)?|tess\.?\s*san\.?|t\.?\s*s\.?\s*n\.?|n\.?\s*team)\b/i],
  ['indirizzo', /\b(indirizzo|residenza|domicilio(\s*sanitario)?|recapito)\b/i],
  ['civico', /\b(n(umero)?\.?\s*civico|civico|n\.?\s*civ\.?)(?=\W|$)/i],
  ['cittadinanza', /\bcittadinanza\b/i],
  ['statoNascita' as Campo, /\b(stato|nazione|paese)\s*(di\s*)?nascita\b/i],
  ['comune', /\b(comune(\s*(di\s*)?(residenza|domicilio))?|citt[aà]|localit[aà])\b/i],
  ['prov', /\b(provincia|prov\.?)\b/i],
  ['sesso', /\bsesso\b/i],
  ['telefono', /\b(telefono|tel\.?|cellulare|cell\.?)\b/i],
  ['nosologico', /\b(nosologico|n\.?\s*accesso|n\.?\s*pratica|episodio|n\.?\s*ricovero)\b/i],
  ['asl', /\b(a\.?s\.?l\.?|u\.?s\.?l\.?|azienda\s*sanitaria)\b(\s*di\s*(appartenenza|residenza))?/i],
]

type Trovato = { campo: Campo; da: number; a: number }
function etichetteNellaRiga(riga: string): Trovato[] {
  const out: Trovato[] = []
  for (const [campo, re] of REGOLE) {
    const g = new RegExp(re.source, 'gi')
    for (let m; (m = g.exec(riga)); ) {
      // «cognome» e «nome» non valgono se fanno parte di «cognome e nome» già trovato
      if (out.some((o) => m!.index < o.a && m!.index + m![0].length > o.da)) continue
      out.push({ campo, da: m.index, a: m.index + m[0].length })
    }
  }
  return out.sort((x, y) => x.da - y.da)
}
const pulisci = (v: string) => v.replace(/^[\s:.\-–|=]+/, '').replace(/[\s:|]+$/, '').replace(/\s{2,}/g, ' ').trim()

const DATA = /\b(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{4}|\d{2})\b/
function normData(v: string) {
  const m = v.match(DATA); if (!m) return
  let a = Number(m[3]); if (m[3].length === 2) a = a > new Date().getFullYear() % 100 ? 1900 + a : 2000 + a
  return `${m[1].padStart(2, '0')}/${m[2].padStart(2, '0')}/${a}`
}

/** Dal testo OCR ai campi. Le etichette valgono sulla stessa riga («Nome: MARIO») o sulla riga sotto. */
export function estraiDati(testo: string): DatiPaziente {
  const righe = testo.split('\n').map((r) => r.trim()).filter(Boolean)
  const d: DatiPaziente = {}
  const metti = (c: Campo, v: string) => { const p = pulisci(v); if (p && !d[c]) d[c] = p }

  righe.forEach((riga, i) => {
    const et = etichetteNellaRiga(riga)
    et.forEach((e, j) => {
      const fine = j + 1 < et.length ? et[j + 1].da : riga.length
      let v = riga.slice(e.a, fine)
      // Etichetta sola in fondo alla riga: il valore è la riga sotto, fino alla prima etichetta che contiene.
      if (!pulisci(v) && j === et.length - 1 && righe[i + 1]) { const sotto = etichetteNellaRiga(righe[i + 1]); v = sotto.length ? righe[i + 1].slice(0, sotto[0].da) : righe[i + 1] }
      metti(e.campo, v)
    })
  })

  // Valori riconoscibili anche senza etichetta.
  const cf = trovaCf(testo)
  if (cf) d.cf = cf
  else if (d.cf) { const c = correggiCf(d.cf.toUpperCase().replace(/[^A-Z0-9]/g, '')); d.cf = cfValido(c) ? c : d.cf.toUpperCase() }
  const ts = testo.replace(/\s/g, '').match(/80380\d{15}/)
  if (ts) d.tessera = ts[0]
  if (d.nascita) d.nascita = normData(d.nascita) ?? d.nascita
  if (cf) {
    const x = daCf(cf)
    if (!d.nascita || !DATA.test(d.nascita)) d.nascita = x.nascita
    if (!d.sesso) d.sesso = x.sesso
  }
  if (d.sesso) { const s = d.sesso.trim().toUpperCase()[0]; if (s === 'F' || s === 'M') d.sesso = s; else delete d.sesso }
  if (!d.telefono) { const t = testo.match(/\b3\d{2}[\s.]?\d{6,7}\b/); if (t) d.telefono = t[0] }
  if (d.telefono) d.telefono = d.telefono.replace(/[^\d+ ]/g, '').trim()
  if (d.prov) { const p = d.prov.match(/\b[A-Z]{2}\b/i); d.prov = p ? p[0].toUpperCase() : d.prov }

  // Indirizzo: «Via Roma 12, 59100 Prato (PO)» → via, civico, comune, provincia.
  if (d.indirizzo) {
    const m = d.indirizzo.match(/^(.*?\D)\s*(\d+\s*[a-z]?(\/\w+)?)\b\s*[,-]?\s*(\d{5})?\s*([^,(]*?)?\s*(\(([A-Z]{2})\))?$/i)
    if (m) {
      if (!d.via) d.via = m[1].replace(/[,\s]+$/, '')
      if (!d.civico) d.civico = m[2]
      if (m[5]?.trim() && !d.comune) d.comune = m[5].trim()
      if (m[7] && !d.prov) d.prov = m[7].toUpperCase()
    } else if (!d.via) d.via = d.indirizzo
  }
  if (d.comune) { const p = d.comune.match(/\(([A-Z]{2})\)/i); if (p && !d.prov) d.prov = p[1].toUpperCase(); d.comune = d.comune.replace(/\(.*?\)|\b\d{5}\b/g, '').trim() }
  // FirstAid: dopo il luogo di nascita segue lo Stato («EMPOLI Italia»), poi la cittadinanza.
  const senzaItalia = (v: string) => v.replace(/[\s,(-]*\bitalia\b\)?\s*$/i, '').trim()
  if (d.luogoNascita) d.luogoNascita = senzaItalia(d.luogoNascita.replace(DATA, '').replace(/\bil\b\s*$/i, '').trim())
  if (d.comune) d.comune = senzaItalia(d.comune)
  delete (d as Record<string, string>).statoNascita
  if (d.cittadinanza) d.cittadinanza = d.cittadinanza.replace(/\s+/g, ' ').trim()
  // Indirizzo senza numero ma civico in un campo a parte: si ricompone per i moduli con un solo campo.
  for (const k of ['via', 'indirizzo'] as const) if (d[k]) d[k] = d[k]!.replace(/[\s,]*\b(n(umero)?\.?\s*)?civico\b.*$/i, '').trim()
  if (d.civico) d.civico = d.civico.replace(/^n\.?\s*/i, '').trim()
  if (d.civico && d.indirizzo && !/\d/.test(d.indirizzo)) d.indirizzo = `${d.indirizzo} ${d.civico}`

  if (!d.cognomeNome && d.cognome && d.nome) d.cognomeNome = `${d.cognome} ${d.nome}`
  for (const k of Object.keys(d) as Campo[]) if (!d[k]) delete d[k]
  return d
}

/** Scrive i dati nei campi del modulo marcati con data-campo (anche quelli controllati da React). */
export function riempiModulo(d: DatiPaziente, radice: HTMLElement | null = document.getElementById('modulo-stampa')) {
  if (!radice) return 0
  const setter = (el: HTMLInputElement | HTMLTextAreaElement) =>
    Object.getOwnPropertyDescriptor(el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, 'value')!.set!
  let n = 0
  radice.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-campo]').forEach((el) => {
    const chiavi = el.dataset.campo!.split(' ') as Campo[]
    const v = chiavi.map((c) => d[c]).find(Boolean)
    if (!v) return
    setter(el).call(el, v)
    el.dispatchEvent(new Event('input', { bubbles: true }))
    n++
  })
  return n
}
