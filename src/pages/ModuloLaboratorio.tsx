import { useState } from 'react'
import BarraModulo from '../components/BarraModulo'

/*
 * «Richiesta esami URGENTI laboratorio» (Strumento 5 della PA.DAIO.08 rev. 0 del 21/05/2024, ASL Toscana Centro,
 * Dip. Assistenza Infermieristica ed Ostetrica), richiesta cartacea per il blocco degli applicativi.
 * Ridisegnata con caselle cliccabili; presidio precompilato ma modificabile. I dati del paziente NON vengono salvati.
 */
const oggi = () => new Date().toLocaleDateString('it-IT')
const ora = () => new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })

function C({ className = '', ...p }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...p} className={`campo ${className}`} />
}

type Voce = string | { id: string; testo: React.ReactNode }
type Gruppo = { tappo: string; voci: Voce[] }

const SINISTRA: Gruppo[] = [
  {
    tappo: 'TAPPO VERDE',
    voci: ['Glucosio', 'Urea', 'Creatinina', 'Bilirubina', 'Sodio', 'Potassio', 'Cloro', 'Calcio', 'Magnesio', 'Albumina', 'AST', 'ALT',
      'Amilasi Pancreatica', 'CK', 'LDH', 'Lipasi', 'Fenobarbital', 'Alcol Etilico', 'PCR',
      { id: 'Ammonio', testo: <>Ammonio <span className="text-[7.5pt] font-normal">ATTENZIONE: prelievi da inviare in ghiaccio</span></> },
      'TROPONINA I', 'Beta HCG', 'Procalcitonina', 'Liquido di drenaggio'],
  },
  { tappo: 'TAPPO GRIGIO', voci: ['Acido lattico'] },
]
const DESTRA: Gruppo[] = [
  { tappo: 'TAPPO GIALLO OCRA', voci: ['Digossina'] },
  { tappo: 'TAPPO LILLA', voci: ['Emocromo con formula'] },
  { tappo: 'TAPPO AZZURRO', voci: ['Attività Protrombinica', 'aPTT', 'Fibrinogeno', 'Antitrombina III', 'D-Dimero'] },
  { tappo: 'TAPPO MADREPERLA', voci: ['BNP'] },
  { tappo: 'TAPPO BIANCO URINE', voci: ['Urine es. chimico fisico', 'Screening tossicologico', 'Legionella pneumophila', 'Streptococco pneumoniae', 'Gravindex'] },
]
const idDi = (v: Voce) => (typeof v === 'string' ? v : v.id)
const testoDi = (v: Voce) => (typeof v === 'string' ? v : v.testo)

export default function ModuloLaboratorio() {
  const [chiave, setChiave] = useState(0)
  const [sp, setSp] = useState<Record<string, boolean>>({})
  const tocca = (id: string, gruppo?: string[]) => setSp((s) => {
    const n = { ...s, [id]: !s[id] }
    if (!s[id] && gruppo) gruppo.filter((g) => g !== id).forEach((g) => { n[g] = false })
    return n
  })
  const K = (id: string, testo: React.ReactNode, gruppo?: string[], cls = '') => (
    <label className={`flex items-start gap-[2.5mm] cursor-pointer ${cls}`} onClick={() => tocca(id, gruppo)}>
      <span className={`casella shrink-0 mt-[0.5mm] ${sp[id] ? 'piena' : ''}`} role="checkbox" aria-checked={!!sp[id]} />
      <span>{testo}</span>
    </label>
  )
  const Tappo = ({ t }: { t: string }) => <p className="text-center mt-[1.2mm]"><span className="bg-[#fff200] px-[1mm] font-bold">{t}</span></p>
  const colonna = (gruppi: Gruppo[]) => gruppi.map((g) => (
    <div key={g.tappo}>
      <Tappo t={g.tappo} />
      <div className="flex flex-col gap-[1.3mm] mt-[0.8mm]">{g.voci.map((v) => <span key={idDi(v)} className="font-semibold">{K(idDi(v), testoDi(v))}</span>)}</div>
    </div>
  ))
  const nSpunte = Object.entries(sp).filter(([k, v]) => v && !/^(sx|inoltro|ritiro)-/.test(k)).length

  return (
    <div className="flex flex-col gap-3 lg:max-w-4xl lg:mx-auto">
      <BarraModulo nomeFile="richiesta-esami-urgenti.pdf" titolo="Richiesta esami urgenti laboratorio"
        onSvuota={() => { setSp({}); setChiave((k) => k + 1) }}
        onDati={(d) => { if (d.sesso) setSp((s) => ({ ...s, 'sx-f': d.sesso === 'F', 'sx-m': d.sesso === 'M' })) }}
        extra={nSpunte > 0 && <span className="text-sm text-tenue">{nSpunte} esami</span>}
        nota="Richiesta cartacea da usare in caso di blocco degli applicativi aziendali (PA.DAIO.08). Ammonio: prelievo da inviare in ghiaccio." />
      <div className="overflow-x-auto -mx-3.5 px-3.5 lg:mx-0 lg:px-0">
        <div id="modulo-stampa" key={chiave} className="foglio" style={{ fontFamily: 'Calibri, Carlito, Arial, Helvetica, sans-serif', fontSize: '9.5pt' }}>
          <div className="flex items-start">
            <img src="./logo-asl-toscana-centro.png" alt="Azienda USL Toscana centro" className="w-[24mm] h-auto" />
            <div className="flex-1 text-center pr-[24mm] leading-tight">
              <p className="font-bold text-[10.5pt]">Dip. Ass.za Infermieristica ed Ostetrica – Rete Sanitaria Territoriale</p>
              <p>PA.DAIO.08</p>
              <p>Strumento 5</p>
            </div>
          </div>

          <div className="flex items-start justify-between mt-[4mm]">
            <p className="text-[12pt] mt-[2mm]">Richiesta Esami <b>URGENTI</b> Laboratorio</p>
            <div className="border border-black w-[52mm] h-[16mm] flex items-center justify-center text-center text-[11pt] leading-snug">Barcode<br />Accettazione</div>
          </div>
          <p className="flex items-end gap-1 justify-end mt-[1mm]">DATA <C className="w-[40mm]" defaultValue={oggi()} /> <span className="ml-[6mm]">ORA</span> <C className="w-[20mm]" defaultValue={ora()} /></p>

          <p className="font-bold mt-[1mm]">DATI ANAGRAFICI</p>
          <div className="grid grid-cols-[1fr_1fr_auto] gap-x-[5mm] gap-y-[1.5mm] items-end">
            <p className="flex items-end gap-1 font-bold">COGNOME <C className="flex-1 font-normal" data-campo="cognome" /></p>
            <p className="flex items-end gap-1 font-bold">NOME <C className="flex-1 font-normal" data-campo="nome" /></p>
            <p className="row-span-2 flex items-center gap-[4mm] text-[11pt]">{K('sx-f', 'F', ['sx-f', 'sx-m'])}{K('sx-m', 'M', ['sx-f', 'sx-m'])}</p>
            <p className="flex items-end gap-1 font-bold">Cod.Fiscale <C className="flex-1 font-normal uppercase" data-campo="cf" /></p>
            <p className="flex items-end gap-1 font-bold">Data di Nascita <C className="flex-1 font-normal" placeholder="gg/mm/aaaa" data-campo="nascita" /></p>
          </div>

          <p className="mt-[2mm]">PROVENIENZA RICHIESTA</p>
          <p className="flex items-end gap-1 font-bold border border-black px-[1.5mm] py-[0.5mm]">PRESIDIO OSPEDALIERO: <C className="flex-1 font-normal" defaultValue="PO S. Stefano – Prato · Pronto Soccorso" /></p>

          <div className="grid grid-cols-2 border border-black border-t-0">
            <div className="border-r border-black px-[3mm] pb-[2mm]">{colonna(SINISTRA)}</div>
            <div className="px-[3mm] pb-[2mm]">
              {colonna(DESTRA)}
              <div className="mt-[3mm]">
                <p className="text-center"><span className="bg-[#fff200] px-[1mm] font-bold inline-flex">{K('liquor', 'Profilo Liquor urgente:')}</span></p>
                <p className="text-[8.5pt] leading-snug mt-[0.8mm]"><b>T.Verde (Sangue)</b> Glicemia<br /><b>T.Viola (Sangue)</b> Emocromo<br /><b>4-5 provette sterili Liquor</b> numerate in sequenza<br />Esame Chimico Fisico-Liquor, Batterioscopico,<br />Esame Colturale, eventuale Test Multiplex FilmArray</p>
              </div>
              <div className="mt-[2.5mm]">
                <p><span className="bg-[#fff200] px-[1mm] font-bold inline-flex">{K('malaria', 'Profilo Malaria urgente:')}</span> <b>(Pistoia-Prato-Empoli)</b></p>
                <p className="text-[8.5pt] leading-snug mt-[0.8mm] text-justify"><b>T Blu-Edta</b> Plasmodium DNA-PCR QUALI/QUANT met LAMP, test immunocromatografico (solo per Prato-Pistoia-Empoli)</p>
              </div>
              <div className="mt-[3mm] font-semibold">{K('ega', 'Emogasanalisi')}</div>
            </div>
          </div>

          <div className="mt-[2mm] text-[8.5pt]">
            <p>INOLTRO CAMPIONE</p>
            <div className="grid grid-cols-2 font-semibold mt-[0.5mm] pl-[4mm]">{K('inoltro-posta', 'Posta Pneumatica', ['inoltro-posta', 'inoltro-pers'])}{K('inoltro-pers', 'Consegna da Persona di Reparto', ['inoltro-posta', 'inoltro-pers'])}</div>
            <p className="mt-[1mm]">RITIRO REFERTO</p>
            <div className="grid grid-cols-2 font-semibold mt-[0.5mm] pl-[4mm]">{K('ritiro-posta', 'Posta Pneumatica', ['ritiro-posta', 'ritiro-pers'])}{K('ritiro-pers', 'Consegna da Persona di Reparto', ['ritiro-posta', 'ritiro-pers'])}</div>
            <p className="text-[9.5pt]">(Allegare Copia)</p>
          </div>
          <div className="flex justify-end mt-[1mm]">
            <div className="text-center w-[65mm]"><p>Firma Medico Richiedente</p><p className="mt-[10mm] border-b border-black" /></div>
          </div>
          <p className="flex justify-between text-[7.5pt] mt-[5mm] border-t border-black pt-[0.5mm]"><span>Strumento 5 della PA.DAIO.08</span><span>Pag. 1 di 1</span><span>Rev. 0 del 21/05/2024</span></p>
        </div>
      </div>
    </div>
  )
}
