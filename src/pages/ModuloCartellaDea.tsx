import { useState } from 'react'
import BarraModulo from '../components/BarraModulo'

/*
 * «Cartella DEA Prato» cartacea (S.O.C. Medicina d'Urgenza, Ospedale Santo Stefano, 2022), 9 pagine per il blocco
 * degli applicativi: triage, anamnesi ed esame obiettivo, diario clinico, diario infermieristico, terapia,
 * prestazioni/attività, consulenza, parametri vitali, esito. Ridisegnata con campi compilabili.
 * L'anagrafica si scrive una volta (o da screenshot) e compare su tutte le pagine. Si stampano tutte o solo
 * quelle scelte. I dati del paziente NON vengono salvati.
 */
const oggi = () => new Date().toLocaleDateString('it-IT')
const ora = () => new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })

const PAGINE = ['Triage', 'Anamnesi e EO', 'Diario clinico', 'Diario infermieristico', 'Terapia', 'Prestazioni', 'Consulenza', 'Parametri vitali', 'Esito'] as const
type Pagina = (typeof PAGINE)[number]

type Ana = { nome: string; sesso: string; nascita: string; luogo: string; prov: string; cf: string; doc: string; residenza: string; via: string; cell: string; parente: string }
const ANA_VUOTA: Ana = { nome: '', sesso: '', nascita: '', luogo: '', prov: '', cf: '', doc: '', residenza: '', via: '', cell: '', parente: '' }

function C({ className = '', ...p }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...p} className={`campo ${className}`} />
}

function Intestazione() {
  return (
    <div className="flex items-start">
      <img src="./logo-asl-toscana-centro.png" alt="Azienda USL Toscana centro" className="w-[22mm] h-auto" />
      <div className="ml-[8mm] font-bold text-[8.5pt] leading-tight">
        <p>AZIENDA USL TOSCANA CENTRO</p><p>Ospedale SANTO STEFANO</p><p>S.O.C. Medicina D’Urgenza</p><p>Direttore Dr. Simone Magazzini</p>
      </div>
    </div>
  )
}

const PARAMETRI = ['F.C. + ritmo', 'PA', 'Fr', 'TC', 'SpO₂ + FiO₂', 'NRS', 'GLICEMIA']

export default function ModuloCartellaDea() {
  const [chiave, setChiave] = useState(0)
  const [ana, setAna] = useState<Ana>(ANA_VUOTA)
  const [sp, setSp] = useState<Record<string, boolean>>({})
  const [stampa, setStampa] = useState<Record<Pagina, boolean>>(() => Object.fromEntries(PAGINE.map((p) => [p, true])) as Record<Pagina, boolean>)

  const tocca = (id: string, gruppo?: string[]) => setSp((s) => {
    const n = { ...s, [id]: !s[id] }
    if (!s[id] && gruppo) gruppo.filter((g) => g !== id).forEach((g) => { n[g] = false })
    return n
  })
  const K = (id: string, testo?: React.ReactNode, gruppo?: string[], cls = '') => (
    <label className={`inline-flex items-center gap-[1.5mm] cursor-pointer ${cls}`} onClick={() => tocca(id, gruppo)}>
      <span className={`casella shrink-0 ${sp[id] ? 'piena' : ''}`} role="checkbox" aria-checked={!!sp[id]} />
      {testo !== undefined && <span>{testo}</span>}
    </label>
  )
  /** Campo dell'anagrafica condivisa: lo stesso valore su tutte le pagine. */
  const A = (k: keyof Ana, cls: string, campo?: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <C className={cls} value={ana[k]} onChange={(e) => { const v = e.target.value; setAna((a) => ({ ...a, [k]: v })) }} data-campo={campo} {...extra} />
  )
  const sesso = (s: string) => (
    <span onClick={() => setAna((a) => ({ ...a, sesso: a.sesso === s ? '' : s }))} className="inline-flex items-center justify-center w-[5.5mm] h-[5.5mm] border border-black cursor-pointer font-bold text-[9pt] relative">
      {s}{ana.sesso === s && <span className="absolute inset-0 flex items-center justify-center text-[13pt]">✕</span>}
    </span>
  )
  const nomeTesta = <p className="flex items-end gap-1 w-[95mm] mt-[3mm]">Cognome Nome {A('nome', 'flex-1', 'cognomeNome')}</p>
  const titolo = (t: string) => <p className="text-center text-[12pt] mt-[3mm] mb-[2mm]">{t}</p>
  const anagrafica = (
    <div className="flex flex-col gap-[2.2mm]">
      <p className="flex items-end gap-1">Nome Cognome: {A('nome', 'flex-1', 'cognomeNome')} <span className="ml-[8mm] mr-[2mm]">Sesso</span>{sesso('F')}<span className="w-[3mm]" />{sesso('M')}</p>
      <p className="flex items-end gap-1">Nato il: {A('nascita', 'w-[28mm]', 'nascita', { placeholder: 'gg/mm/aaaa' })} a {A('luogo', 'flex-1', 'luogoNascita')} prov {A('prov', 'w-[14mm]')}</p>
      <p className="flex items-end gap-1">C.F.: {A('cf', 'w-[62mm] uppercase', 'cf')} Documento: {A('doc', 'flex-1')}</p>
      <p className="flex items-end gap-1">Residente a: {A('residenza', 'w-[62mm]', 'comune')} Via: {A('via', 'flex-1', 'indirizzo via')}</p>
      <p className="flex items-end gap-1">Cellulare: {A('cell', 'w-[55mm]', 'telefono')} Parente/tutore: {A('parente', 'flex-1')}</p>
    </div>
  )
  const righeTabella = (n: number, conData = true) => (
    <div className="border-l border-black ml-0">
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="flex border-b border-black h-[7.2mm] items-end">
          {conData && <><input className="campo !border-0 w-[16mm] text-center border-r !border-r-black" style={{ borderRight: '1px solid #000' }} /><input className="campo !border-0 w-[11mm] text-center" style={{ borderRight: '1px solid #000' }} /></>}
          <input className="campo !border-0 flex-1 min-w-0" />
        </div>
      ))}
    </div>
  )
  const parametri = (id: string) => (
    <div className="mb-[3mm]">
      <p className="flex items-end gap-1">Data <C className="w-[28mm]" /> Ora <C className="w-[14mm]" /></p>
      <table className="riquadro mt-[1mm] text-[8.5pt]"><tbody>
        {PARAMETRI.map((p) => <tr key={p}><td className="w-[24mm] !py-[0.6mm]">{p}</td><td className="!p-0"><input className="campo !border-0 w-full h-[5mm]" aria-label={`${p} ${id}`} /></td></tr>)}
      </tbody></table>
      <p className="flex items-end gap-1 mt-[1.5mm]">Firma: <C className="flex-1" /></p>
    </div>
  )
  const pagina = (p: Pagina, contenuto: React.ReactNode) => (
    <div key={p} className={`foglio !min-h-[297mm] ${stampa[p] ? '' : 'nascosta'}`} style={{ fontFamily: 'Helvetica, Arial, sans-serif', fontSize: '9pt' }}>
      <Intestazione />
      {contenuto}
    </div>
  )

  const svuota = () => { setAna(ANA_VUOTA); setSp({}); setChiave((k) => k + 1) }

  return (
    <div className="flex flex-col gap-3 lg:max-w-4xl lg:mx-auto">
      <BarraModulo nomeFile="cartella-dea-prato.pdf" titolo="Cartella DEA Prato" onSvuota={svuota}
        onDati={(d) => { if (d.sesso) setAna((a) => ({ ...a, sesso: d.sesso! })) }}
        nota="Cartella cartacea per il blocco degli applicativi. L’anagrafica si scrive una volta (o da screenshot) e compare su tutte le pagine." />
      <div className="no-print rounded-2xl border border-linea bg-white px-3 py-2 text-[13px]">
        <span className="font-bold mr-2">Pagine da stampare:</span>
        {PAGINE.map((p) => (
          <label key={p} className="mr-3 inline-flex items-center gap-1 whitespace-nowrap">
            <input type="checkbox" checked={stampa[p]} onChange={(e) => setStampa((s) => ({ ...s, [p]: e.target.checked }))} />{p}
          </label>
        ))}
        <button className="text-verde font-bold mr-3" onClick={() => setStampa(Object.fromEntries(PAGINE.map((p) => [p, true])) as Record<Pagina, boolean>)}>tutte</button>
        <button className="text-tenue font-bold" onClick={() => setStampa(Object.fromEntries(PAGINE.map((p) => [p, p === 'Triage'])) as Record<Pagina, boolean>)}>solo triage</button>
      </div>

      <div className="overflow-x-auto -mx-3.5 px-3.5 lg:mx-0 lg:px-0">
        <div id="modulo-stampa" key={chiave} className="multipagina flex flex-col gap-4">

          {pagina('Triage', <>
            <p className="text-center mt-[2mm]">Scheda <span className="text-[14pt]">TRIAGE</span></p>
            <p className="flex items-end gap-1 mt-[3mm]">N° Scheda <C className="w-[30mm]" /> <span className="ml-[8mm]">Data</span> <C className="w-[30mm]" defaultValue={oggi()} /> <span className="ml-[8mm]">h.</span> <C className="w-[18mm]" defaultValue={ora()} /></p>
            <div className="mt-[3mm]">{anagrafica}</div>
            <p className="mx-auto my-[4mm] w-[40mm] border-b border-black" />
            <p className="flex items-end gap-1">Inviato da: <C className="flex-1" /> Modalità accesso: <C className="flex-1" /></p>
            <p className="flex items-end gap-1 mt-[2mm]">Codice missione: <C className="w-[45mm]" /></p>
            <p className="flex items-center gap-[6mm] mt-[3mm]">Unità: {['Bassa', 'Media', 'Alta', 'Covid'].map((u, _, t) => <span key={u}>{K(`u-${u}`, u, t.map((x) => `u-${x}`))}</span>)}</p>
            <p className="flex items-end gap-1 mt-[2mm]">Posizione: <C className="flex-1" /></p>
            <p className="mx-auto my-[4mm] w-[40mm] border-b border-black" />
            <p className="flex items-center gap-[7mm]">Codice accesso:
              {[1, 2, 3, 4, 5].map((n) => {
                const id = `cod-${n}`, on = !!sp[id]
                return <span key={n} onClick={() => tocca(id, [1, 2, 3, 4, 5].map((x) => `cod-${x}`))} className={`inline-flex items-center justify-center w-[6.5mm] h-[6.5mm] border border-black cursor-pointer font-bold ${on ? 'bg-black text-white' : ''}`}>{n}</span>
              })}
            </p>
            <p className="flex items-center gap-[5mm] mt-[2.5mm] ml-[12mm]">Casi tempo controllo: {K('t-ima', 'IMA')}{K('t-ictus', 'ICTUS')}{K('t-abcd', 'ALTERAZIONE ABCD')}</p>
            <p className="flex items-end gap-1 mt-[3mm]">Problema principale: <C className="flex-1" /></p>
            <div className="flex items-start gap-1 mt-[2mm]"><span className="mt-[1mm]">Note:</span><textarea rows={3} className="campo righe flex-1 resize-none" /></div>
            <div className="grid grid-cols-[1fr_62mm] gap-[6mm] mt-[5mm]">
              <div className="flex items-start gap-1"><span className="mt-[1mm]">Allergie:</span><textarea rows={4} className="campo righe flex-1 resize-none" /></div>
              <table className="riquadro text-[8.5pt]"><tbody>
                <tr><td colSpan={2} className="!py-[0.6mm]">Parametri vitali</td></tr>
                {PARAMETRI.map((p) => <tr key={p}><td className="w-[26mm] !py-[0.6mm]">{p}</td><td className="!p-0"><input className="campo !border-0 w-full h-[5mm]" /></td></tr>)}
              </tbody></table>
            </div>
            <p className="flex items-end gap-1 mt-[2mm] w-[85mm]">Firma triagista: <C className="flex-1" /></p>
          </>)}

          {pagina('Anamnesi e EO', <>
            {nomeTesta}
            {titolo('ANAMNESI')}
            <div className="border border-black px-[2mm] py-[1mm]"><textarea rows={14} className="campo righe w-full resize-none" /></div>
            {titolo('ESAME OBIETTIVO')}
            <div className="border border-black px-[2mm] py-[1mm]"><textarea rows={14} className="campo righe w-full resize-none" /></div>
          </>)}

          {(['Diario clinico', 'Diario infermieristico'] as const).map((p) => pagina(p, <>
            {nomeTesta}
            {titolo(p.toUpperCase())}
            <div className="flex text-[8pt] font-bold"><span className="w-[16mm] text-center">DATA</span><span className="w-[11mm] text-center">ORA</span></div>
            {righeTabella(31)}
          </>))}

          {pagina('Terapia', <>
            {nomeTesta}
            {titolo('TERAPIA')}
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="grid grid-cols-[17mm_1fr_14mm_28mm_14mm] border border-black mb-[2.5mm] text-[8pt]">
                <div className="border-r border-black p-[1mm]"><p className="text-[7pt]">DATA ORA</p><input className="campo !border-0 w-full mt-[2mm]" /><input className="campo !border-0 w-full mt-[1mm]" /></div>
                <div className="border-r border-black px-[2mm] py-[1mm] flex flex-col gap-[1.6mm]">
                  <p className="text-center font-bold text-[8.5pt]">PRESCRIZIONE</p>
                  {['Nome farmaco', 'Via di somministrazione', 'Dosaggio', 'Diluizione'].map((f) => <p key={f} className="flex items-end gap-1">{f}: <C className="flex-1 !text-[8.5pt]" /></p>)}
                </div>
                <div className="border-r border-black p-[1mm] text-center text-[7pt]">FIRMA</div>
                <div className="border-r border-black p-[1mm]"><p className="text-center font-bold text-[7.5pt] -mx-[3mm] leading-tight">SOMMINISTRAZIONE</p><p className="text-center text-[7pt]">DATA ORA</p><textarea rows={3} className="campo !border-0 w-full resize-none !text-[8pt]" /></div>
                <div className="p-[1mm] text-center text-[7pt]"><p className="mt-[3.5mm]">FIRMA</p></div>
              </div>
            ))}
          </>)}

          {pagina('Prestazioni', <>
            {nomeTesta}
            {titolo('PRESTAZIONI / ATTIVITA’')}
            {['E.E.', 'ECG', 'EGA'].map((t) => (
              <div key={t} className="flex items-center border border-black mb-[3mm] h-[16mm]">
                <span className="w-[16mm] pl-[2mm] text-[13pt] font-bold">{t}</span>
                <div className="flex-1 grid grid-cols-5 gap-[2mm] pr-[2mm]">
                  {Array.from({ length: 5 }, (_, j) => (
                    <div key={j} className="flex flex-col items-center">{K(`${t}-${j}`)}<span className="text-[6.5pt]">DATA ORA</span><input className="campo w-full text-center !text-[8pt]" /></div>
                  ))}
                </div>
              </div>
            ))}
            <p className="mx-auto my-[5mm] w-[40mm] border-b border-black" />
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="grid grid-cols-[22mm_1fr] border border-black mb-[3mm] h-[24mm] text-[7pt]">
                <div className="border-r border-black p-[1mm]"><p>Prestazione / attività</p><textarea rows={3} className="campo !border-0 w-full resize-none !text-[8.5pt]" /></div>
                <div className="p-[1mm]"><p className="text-center">NOTE</p><textarea rows={3} className="campo !border-0 w-full resize-none !text-[8.5pt]" /></div>
              </div>
            ))}
          </>)}

          {pagina('Consulenza', <>
            {titolo('MODULO PER CONSULENZA')}
            {anagrafica}
            <p className="mx-auto my-[5mm] w-[40mm] border-b border-black" />
            <div className="border border-black p-[2mm] flex flex-col gap-[2.5mm]">
              <p className="flex items-end gap-1 font-bold">Si richiede consulenza <C className="w-[70mm] font-normal" /></p>
              <p className="flex items-end gap-1 font-bold">Motivo: <C className="flex-1 font-normal" /></p>
              <p className="flex items-end gap-1 font-bold">Medico richiedente <C className="flex-1 font-normal" /> Data ora <C className="w-[32mm] font-normal" defaultValue={`${oggi()} ${ora()}`} /></p>
            </div>
            <div className="border border-black p-[2mm] mt-[5mm]">
              <p className="font-bold">CONSULENZA</p>
              <textarea rows={16} className="campo righe w-full resize-none" />
              <p className="flex items-end gap-1 mt-[2mm] px-[10mm]">Medico <C className="flex-1" /> Data ora <C className="w-[32mm]" /></p>
            </div>
          </>)}

          {pagina('Parametri vitali', <>
            {nomeTesta}
            {titolo('PARAMETRI VITALI')}
            <div className="grid grid-cols-2 gap-x-[8mm]">
              {Array.from({ length: 6 }, (_, i) => <div key={i}>{parametri(String(i))}</div>)}
            </div>
          </>)}

          {pagina('Esito', <>
            {nomeTesta}
            {titolo('ESITO')}
            <div className="flex flex-col gap-[2mm] ml-[2mm]">
              {['DIMESSO', 'RICOVERATO', 'TRASFERITO'].map((e) => <span key={e}>{K(`e-${e}`, e, ['DIMESSO', 'RICOVERATO', 'TRASFERITO', 'altro'].map((x) => `e-${x}`))}</span>)}
              <span className="flex items-end gap-1">{K('e-altro', undefined, ['DIMESSO', 'RICOVERATO', 'TRASFERITO', 'altro'].map((x) => `e-${x}`))}<C className="w-[40mm]" /></span>
            </div>
            <p className="flex items-end gap-1 mt-[5mm]">Data ora: <C className="w-[45mm]" defaultValue={`${oggi()} ${ora()}`} /> <span className="ml-[6mm]">Codice in uscita:</span> <C className="w-[45mm]" /></p>
            <div className="border border-black p-[2mm] mt-[4mm]"><p className="font-bold">DIAGNOSI:</p><textarea rows={6} className="campo righe w-full resize-none" /></div>
            <div className="border border-black p-[2mm] mt-[4mm]"><p className="font-bold">NOTE E PRESCRIZIONI:</p><textarea rows={11} className="campo righe w-full resize-none" /></div>
            <p className="flex items-end gap-1 mt-[10mm] ml-auto w-[100mm]">Firma e timbro del medico: <C className="flex-1" /></p>
          </>)}
        </div>
      </div>
    </div>
  )
}
