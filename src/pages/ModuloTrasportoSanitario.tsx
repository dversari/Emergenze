import { useState } from 'react'
import BarraModulo from '../components/BarraModulo'

/*
 * «Attivazione del trasporto sanitario esterno» (Centrale Operativa 118, cod. az. 01126MOD04 rev. 1 del 26/09/2008,
 * ex Azienda USL 4 Prato), ridisegnato con campi compilabili. L'unità operativa è precompilata ma modificabile.
 * Le quattro voci (1–3 gestione del 118, dimissione a domicilio gestione diretta AA.VV.) sono alternative;
 * dentro ciascuna il mezzo è a scelta singola. I dati del paziente NON vengono salvati.
 */
const oggi = () => new Date().toLocaleDateString('it-IT')

function C({ className = '', ...p }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...p} className={`campo ${className}`} />
}

const VOCI = [
  { id: 't1', testo: '1. Trasferito temporaneamente (andata e ritorno) ad altra struttura pubblica o privata accreditata di seguito indicata', mezzi: ['ambulanza ordinaria', 'ambulanza con medico'] },
  { id: 't2', testo: '2. Trasferito ad altra struttura pubblica o privata accreditata di seguito indicata', mezzi: ['ambulanza ordinaria', 'ambulanza con medico'] },
  { id: 't3', testo: '3. Trasporto ad altra struttura pubblica del seguente materiale biologico/esame', mezzi: ['ambulanza ordinaria', 'auto'] },
] as const
const DOMICILIO = { id: 'dom', testo: '1. Dimesso per decisione sanitaria e trasportato al domicilio di seguito indicato', mezzi: ['ambulanza ordinaria', 'mezzo attrezzato per carrozzine'] } as const
const NECESSITA = [['monitor', 'monitor'], ['asp', 'aspirazione oro-tracheale'], ['tavola', 'tavola spinale'], ['o2', 'ossigeno terapia'], ['resp', 'assistenza respiratoria'], ['inf', 'infusioni']] as const

export default function ModuloTrasportoSanitario() {
  const [chiave, setChiave] = useState(0)
  const [voce, setVoce] = useState('')
  const [mezzo, setMezzo] = useState<Record<string, string>>({})
  const [spunte, setSpunte] = useState<Record<string, boolean>>({})

  const Box = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) => (
    <label className="inline-flex items-start gap-[1.5mm] cursor-pointer" onClick={onClick}>
      <span className={`casella shrink-0 mt-[0.4mm] ${on ? 'piena' : ''}`} role="checkbox" aria-checked={on} />
      <span>{children}</span>
    </label>
  )
  const scegliVoce = (id: string) => setVoce((v) => (v === id ? '' : id))
  const scegliMezzo = (id: string, m: string) => {
    setMezzo((s) => ({ ...s, [id]: s[id] === m ? '' : m }))
    setVoce(id)
  }
  const spunta = (id: string) => setSpunte((s) => ({ ...s, [id]: !s[id] }))

  /** Funzione, non componente: un componente definito qui si rimonterebbe a ogni tocco e svuoterebbe i campi. */
  const voceJsx = (v: { id: string; testo: string; mezzi: readonly string[] }, sottolineata = false) => (
    <div key={v.id} className="mt-[2.5mm] first:mt-0">
      <Box on={voce === v.id} onClick={() => scegliVoce(v.id)}><span className={sottolineata ? 'underline' : ''}>{v.testo}</span></Box>
      <C className="w-full mt-[2mm]" />
      <p className="flex items-center gap-[5mm] mt-[2mm]">con:
        {v.mezzi.map((m) => <Box key={m} on={mezzo[v.id] === m} onClick={() => scegliMezzo(v.id, m)}>{m}</Box>)}
      </p>
    </div>
  )

  return (
    <div className="flex flex-col gap-3 lg:max-w-4xl lg:mx-auto">
      <BarraModulo nomeFile="attivazione-trasporto-sanitario.pdf" titolo="Attivazione del trasporto sanitario esterno"
        onSvuota={() => { setVoce(''); setMezzo({}); setSpunte({}); setChiave((k) => k + 1) }}
        nota="Per trasferimenti, andata e ritorno, invio di materiale biologico tramite 118 e dimissione in ambulanza decisa dal medico. I trasporti chiesti dal paziente sono a suo carico e non si richiedono con questo modulo; per i non toscani il trasporto è a carico dell’assistito." />
      <div className="overflow-x-auto -mx-3.5 px-3.5 lg:mx-0 lg:px-0">
        <div id="modulo-stampa" key={chiave} className="foglio" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
          <div className="flex items-start justify-between">
            <img src="./logo-asl-toscana-centro.png" alt="Azienda USL Toscana centro" className="w-[24mm] h-auto" />
            <p className="font-bold text-[11pt] mt-[2mm]">C<span className="text-[9pt]">ENTRALE</span> O<span className="text-[9pt]">PERATIVA</span> 118</p>
          </div>
          <p className="text-center font-bold text-[11pt] mt-[3mm]">ATTIVAZIONE DEL TRASPORTO SANITARIO ESTERNO</p>

          <div className="mt-[5mm] flex flex-col gap-[2.5mm]">
            <p className="flex items-end gap-1">L’UNITÀ OPERATIVA <C className="flex-1" defaultValue="Pronto Soccorso – DEA, PO S. Stefano – Prato" /> CERTIFICA CHE:</p>
            <p className="flex items-end gap-1">Il paziente <C className="flex-1" data-campo="cognomeNome" /> nato a <C className="w-[40mm]" data-campo="luogoNascita" /> il <C className="w-[24mm]" placeholder="gg/mm/aaaa" data-campo="nascita" /></p>
            <p className="flex items-end gap-1">Domicilio sanitario a <C className="w-[45mm]" data-campo="comune" /> via/piazza <C className="flex-1" data-campo="via indirizzo" /> n <C className="w-[12mm]" data-campo="civico" /></p>
            <p className="flex items-end gap-1">Tessera sanitaria n <C className="w-[45mm]" data-campo="tessera" /> oppure Codice Fiscale <C className="flex-1 uppercase" data-campo="cf" /></p>
            <p className="flex items-end gap-1">Appartenente alla ASL <C className="flex-1" data-campo="asl" /> ricoverato presso questa Unità Operativa, viene:</p>
          </div>

          <div className="mt-[3mm] flex">
            <div className="w-[9mm] shrink-0 flex items-center justify-center font-bold text-[10pt]" style={{ writingMode: 'vertical-rl' }}>GESTIONE DEL 118</div>
            <div className="flex-1 min-w-0">
              <div className="border-[1.5px] border-black">
                <div className="p-[2mm] border-b border-black">
                  {VOCI.map((v) => voceJsx(v, v.id === 't3'))}
                </div>
                <div className="p-[2mm] pl-[22mm] border-b border-black flex flex-col gap-[2mm]">
                  <Box on={!!spunte.urgente} onClick={() => spunta('urgente')}>Trasferimento Urgente</Box>
                  <p className="flex items-end gap-1">
                    <Box on={!!spunte.orario} onClick={() => spunta('orario')}>Il paziente dovrà trovarsi a destinazione alle ore</Box>
                    <C className="w-[18mm] text-center" onInput={() => setSpunte((s) => ({ ...s, orario: true }))} /> del giorno <C className="w-[30mm]" />
                  </p>
                </div>
                <div className="p-[2mm]">
                  <p>Diagnosi e motivo del trasferimento</p>
                  <textarea rows={2} className="campo w-full resize-none leading-[1.6] mt-[1mm]" />
                  <div className="grid grid-cols-[40mm_0.8fr_1.2fr_0.9fr] gap-y-[2mm] gap-x-[3mm] mt-[3mm]">
                    <span className="row-span-2">Il paziente necessita di:</span>
                    {NECESSITA.map(([id, t]) => <Box key={id} on={!!spunte[id]} onClick={() => spunta(id)}>{t}</Box>)}
                  </div>
                  <p className="flex items-end gap-1 mt-[3mm]"><Box on={!!spunte.altro} onClick={() => spunta('altro')}>altro</Box> <C className="flex-1" onInput={() => setSpunte((s) => ({ ...s, altro: true }))} /></p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex">
            <div className="w-[9mm] shrink-0 flex items-center justify-center font-bold text-[6.5pt] leading-tight text-center" style={{ writingMode: 'vertical-rl' }}>GESTIONE<br />DIRETTA AA.VV.</div>
            <div className="flex-1 min-w-0 border border-black border-t-0 p-[2mm]">
              {voceJsx(DOMICILIO)}
            </div>
          </div>

          <p className="mt-[4mm] border border-black p-[1.5mm] text-[8pt] leading-snug">Il medico certificatore dichiara di avere provveduto a fornire al paziente informativa ai sensi dell’art. 13, comma 1 del D.Lgs 196/2003 relativamente al trattamento dei dati necessari all’effettuazione del servizio di trasporto e ad acquisire dall’interessato il consenso al trattamento dei dati suddetti.</p>

          <div className="mt-[5mm] flex items-start justify-between">
            <p className="flex items-end gap-1">Data <C className="w-[35mm]" defaultValue={oggi()} /></p>
            <div className="text-center w-[75mm]">
              <p>Timbro e firma del Medico richiedente</p>
              <p className="mt-[16mm] border-b border-dotted border-black" />
            </div>
          </div>

          <p className="mt-[5mm] text-[7.5pt] leading-snug">N.B. I trasporti sopra indicati per i cittadini toscani sono a carico dell’azienda di residenza/domicilio sanitario, <span className="underline">per i cittadini non toscani sono a carico dell’assistito</span>, che potrà eventualmente rivalersi nei confronti della propria azienda sanitaria.<br />Si precisa che i trasporti per dimissione e trasferimento richiesti dall’interessato sono a carico dell’assistito e pertanto non richiesti tramite questo modulo.</p>
          <p className="text-right text-[7pt] mt-[2mm]">cod. az. 01126MOD04 rev1 26/09/2008</p>
        </div>
      </div>
    </div>
  )
}
