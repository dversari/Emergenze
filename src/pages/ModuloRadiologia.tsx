import { useState } from 'react'
import BarraModulo from '../components/BarraModulo'

/*
 * «Richiesta prestazione radiologica» cartacea (Strumento 7, ASL Toscana Centro, rev. gennaio 2024), da usare
 * in caso di blocco degli applicativi aziendali. Ridisegnata con campi compilabili.
 * L'originale elenca i presidi di Pistoia, Pescia e San Marcello: aggiunto Prato, spuntato di default nella riga PS.
 * I dati del paziente NON vengono salvati.
 */
const oggi = () => new Date().toLocaleDateString('it-IT')

function C({ className = '', ...p }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...p} className={`campo ${className}`} />
}

const PRESIDI = ['Prato', 'Pistoia', 'Pescia', 'San Marcello'] as const

/** Gruppi a scelta singola: toccare una voce spegne le altre dello stesso gruppo. */
const GRUPPI: Record<string, string[]> = {
  sesso: ['sx-f', 'sx-m'],
  mdc: ['mdc-si', 'mdc-no'],
  grav: ['grav-si', 'grav-no'],
  pm: ['pm-si', 'pm-no'],
  priorita: ['p-nonurg', 'p-soll', 'p-prior', 'p-urg'],
  trasporto: ['t-auto', 't-acc', 't-barella', 't-letto', 't-carrozz'],
  provenienza: ['deg', 'ps'],
}
const gruppoDi = (id: string) => Object.values(GRUPPI).find((g) => g.includes(id))

/** Riquadro con l'etichetta colorata a cavallo del bordo, come nel modulo originale. */
function Sezione({ titolo, colore, children, className = '' }: { titolo: string; colore: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative border border-black mt-[5mm] px-[3mm] pt-[4mm] pb-[2.5mm] ${className}`}>
      <span className="absolute -top-[2.6mm] left-[2mm] border border-black px-[2mm] py-[0.4mm] text-[7.5pt] font-bold" style={{ background: colore }}>{titolo}</span>
      {children}
    </div>
  )
}

export default function ModuloRadiologia() {
  const [chiave, setChiave] = useState(0)
  const iniziali = { ps: true, 'ps-Prato': true }
  const [spunte, setSpunte] = useState<Record<string, boolean>>(iniziali)

  const tocca = (id: string) => setSpunte((s) => {
    const n = { ...s, [id]: !s[id] }
    if (!s[id]) gruppoDi(id)?.filter((g) => g !== id).forEach((g) => { n[g] = false })
    // Presidio: uno solo per riga.
    const riga = id.match(/^(deg|ps)-/)?.[1]
    if (riga && !s[id]) { PRESIDI.forEach((p) => { if (`${riga}-${p}` !== id) n[`${riga}-${p}`] = false }); n[riga] = true; n[riga === 'ps' ? 'deg' : 'ps'] = false }
    for (const r of ['deg', 'ps']) if (!n[r]) PRESIDI.forEach((p) => { n[`${r}-${p}`] = false })
    return n
  })
  const K = (id: string, testo: React.ReactNode, cls = '') => (
    <label className={`inline-flex items-start gap-[1.5mm] cursor-pointer ${cls}`} onClick={() => tocca(id)}>
      <span className={`casella shrink-0 mt-[0.6mm] ${spunte[id] ? 'piena' : ''}`} role="checkbox" aria-checked={!!spunte[id]} />
      <span>{testo}</span>
    </label>
  )
  const riga = (id: 'deg' | 'ps', titolo: string, reparto: string) => (
    <div className="border border-black px-[3mm] py-[1.5mm] mt-[1.5mm] flex items-end gap-[3mm]">
      <span className="w-[24mm] font-bold">{K(id, titolo)}</span>
      {PRESIDI.map((p) => <span key={p}>{K(`${id}-${p}`, p)}</span>)}
      <span className="flex-1 flex items-end gap-1">reparto <C className="flex-1" defaultValue={reparto} /></span>
    </div>
  )

  return (
    <div className="flex flex-col gap-3 lg:max-w-4xl lg:mx-auto">
      <BarraModulo nomeFile="richiesta-radiologica.pdf" titolo="Richiesta prestazione radiologica"
        onSvuota={() => { setSpunte(iniziali); setChiave((k) => k + 1) }}
        onDati={(d) => { if (d.sesso) setSpunte((s) => ({ ...s, 'sx-f': d.sesso === 'F', 'sx-m': d.sesso === 'M' })) }}
        nota="Richiesta cartacea da usare solo in caso di blocco degli applicativi aziendali. Nell’originale i presidi sono Pistoia, Pescia e San Marcello: Prato è aggiunto." />
      <div className="overflow-x-auto -mx-3.5 px-3.5 lg:mx-0 lg:px-0">
        <div id="modulo-stampa" key={chiave} className="foglio">
          <div className="flex items-start gap-[4mm]">
            <img src="./logo-asl-toscana-centro.png" alt="Azienda USL Toscana centro" className="w-[24mm] h-auto" />
            <p className="font-bold text-[11pt] mt-[1mm] leading-tight">Azienda USL<br />Toscana Centro</p>
          </div>
          <p className="text-center font-bold text-[12pt] mt-[1mm]">RICHIESTA PRESTAZIONE RADIOLOGICA</p>

          <Sezione titolo="Dati anagrafici" colore="#e6e6e6" className="!mt-[3mm]">
            <div className="flex flex-col gap-[3mm]">
              <p className="flex items-end gap-1">Cognome/Nome <C className="flex-1" data-campo="cognomeNome" />
                <span className="ml-[2mm] mr-[1mm]">sesso</span>{K('sx-f', 'F', 'mr-[2mm]')}{K('sx-m', 'M')}
                <span className="ml-[3mm]">data di nascita</span> <C className="w-[28mm]" placeholder="gg/mm/aaaa" data-campo="nascita" />
              </p>
              <p className="flex items-end gap-1">Com./Prov. di nascita <C className="flex-1" data-campo="luogoNascita" /> Cittadinanza <C className="w-[55mm]" data-campo="cittadinanza" /></p>
              <p className="flex items-end gap-1 whitespace-nowrap">Com./Prov. di residenza <C className="w-[32mm]" data-campo="comune" /> via <C className="flex-1 min-w-0" data-campo="indirizzo via" /> codice fiscale <C className="w-[42mm] uppercase" data-campo="cf" /></p>
            </div>
          </Sezione>

          <Sezione titolo="Provenienza richiesta" colore="#fbe3d6">
            <p className="text-center font-bold -mt-[1.5mm]">Presidio Ospedaliero</p>
            {riga('deg', 'DEGENZE', '')}
            {riga('ps', 'PS', 'Pronto Soccorso')}
          </Sezione>

          <Sezione titolo="Metodica" colore="#dff4ec">
            <div className="grid grid-cols-4 gap-y-[2mm] mt-[1mm]">
              {K('m-rx', 'Radiologia')}{K('m-interv', 'Interventistica')}{K('m-rmn', 'RMN')}{K('m-diretto', 'diretto')}
              {K('m-eco', 'Ecografia')}{K('m-angio', <>Angiografia<br /><span className="text-[7pt]">(emodinamica)</span></>)}{K('m-tc', 'TC')}{K('m-mdc', 'contrasto (MDC)')}
            </div>
            <div className="flex items-start gap-1 mt-[3mm]"><span className="shrink-0">esami richiesti</span><textarea rows={4} className="campo righe flex-1 resize-none" /></div>
          </Sezione>

          <Sezione titolo="Da effettuare in" colore="#dde6f4">
            <p className="flex items-end gap-[5mm] mt-[1mm]">{K('d-rx', 'Radiodiagnostica')}{K('d-rep', 'Reparto di degenza')}{K('d-bo', 'Blocco operatorio')}<span className="flex-1 flex items-end gap-1">nota <C className="flex-1" /></span></p>
          </Sezione>

          <Sezione titolo="Motivazione / inquadramento clinico" colore="#fbf6b4">
            <textarea rows={3} className="campo righe w-full resize-none mt-[1mm]" />
          </Sezione>

          <div className="border border-black mt-[3mm] px-[3mm] py-[1.5mm] flex justify-between">
            <span className="flex gap-[2mm]">allergie al MDC {K('mdc-si', 'sì')}{K('mdc-no', 'no')}</span>
            <span className="flex gap-[2mm]">stato di gravidanza {K('grav-si', 'sì')}{K('grav-no', 'no')}</span>
            <span className="flex gap-[2mm]">portatore di pace maker {K('pm-si', 'sì')}{K('pm-no', 'no')}</span>
          </div>

          <div className="grid grid-cols-[0.85fr_1fr] gap-[2mm] mt-[2mm]">
            <div className="border border-black px-[3mm] py-[1.5mm] grid grid-cols-2 gap-y-[1.5mm]">
              {K('p-nonurg', 'non urgente')}{K('p-soll', 'con sollecitudine')}{K('p-prior', 'prioritaria')}{K('p-urg', <b>urgente</b>)}
            </div>
            <div className="border border-black px-[3mm] py-[1.5mm] grid grid-cols-3 gap-y-[1.5mm]">
              {K('t-auto', 'autosufficiente')}{K('t-acc', 'accompagnato')}{K('t-barella', 'in barella')}{K('t-letto', 'con letto')}{K('t-carrozz', 'in carrozzina')}
            </div>
          </div>

          <Sezione titolo="Inoltro referto" colore="#f4a9b6">
            <p className="flex items-end gap-[4mm] mt-[1mm]">
              <span className="flex items-end gap-1">{K('r-posta', 'posta pneumatica, id stazione')} <C className="w-[18mm]" /></span>
              <span className="flex items-end gap-1">{K('r-fax', 'fax n°')} <C className="w-[30mm]" /></span>
              {K('r-ritiro', <span className="leading-tight inline-block">Ritiro in radiologia<br />personale di reparto</span>)}
            </p>
          </Sezione>

          <div className="mt-[6mm] grid grid-cols-2 text-center">
            <div><p className="font-bold text-[9pt]">Data</p><C className="w-[60mm] text-center" defaultValue={oggi()} /></div>
            <div><p className="font-bold text-[9pt] leading-tight">Firma<br />Medico richiedente</p><p className="mt-[8mm] mx-auto w-[60mm] border-b border-black" /></div>
          </div>
          <p className="mt-[4mm] text-[7.5pt] font-bold">(richiesta cartacea da utilizzare in caso di blocco degli applicativi aziendali)</p>
        </div>
      </div>
    </div>
  )
}
