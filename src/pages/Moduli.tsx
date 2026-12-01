import { useState } from 'react'
import { Link } from 'react-router-dom'
import Riconoscimenti from '../components/Riconoscimenti'

/** blocco: modulo cartaceo da usare quando gli applicativi aziendali sono fermi (raccolti nella cartella apposita). */
type Modulo = { to: string; titolo: string; descr: string; pdta?: { to: string; etichetta: string }; blocco?: true }

const MODULI: Modulo[] = [
  {
    to: '/modulo-trasfusione',
    titolo: 'Richiesta di sangue e emocomponenti',
    descr: 'Modulo aziendale 2019 (SOC Immunoematologia Prato-Pistoia). Struttura DEA, centro di costo 8981C. Compilabile e stampabile.',
    pdta: { to: '/linee-guida/anemia-acuta', etichetta: 'PDTA anemia acuta' },
  },
  {
    to: '/modulo-trasferimento',
    titolo: 'Trasferimento di emergenza (118)',
    descr: 'Allegato 1 alla PA.A118.01: sintesi clinica, GCS e classe di Ehrenwerth per il trasporto. Compilabile e stampabile.',
  },
  {
    to: '/modulo-trasporto-sanitario',
    titolo: 'Attivazione del trasporto sanitario esterno (118)',
    descr: 'Mod. 01126MOD04 rev. 1: trasferimento (anche andata e ritorno), invio di materiale biologico o dimissione in ambulanza decisa dal medico; mezzo, urgenza e presìdi necessari. Compilabile e stampabile.',
  },
  {
    to: '/modulo-cartella-dea',
    blocco: true,
    titolo: 'Cartella DEA Prato',
    descr: 'Cartella cartacea completa (9 pagine): triage, anamnesi ed EO, diari clinico e infermieristico, terapia, prestazioni, consulenza, parametri vitali, esito. Anagrafica scritta una volta su tutte le pagine; si stampano tutte o solo alcune.',
  },
  {
    to: '/modulo-laboratorio',
    blocco: true,
    titolo: 'Richiesta esami urgenti di laboratorio (cartacea)',
    descr: 'Strumento 5 della PA.DAIO.08 (2024), da usare se gli applicativi aziendali sono bloccati: esami per colore del tappo, profili liquor e malaria, inoltro campione e ritiro referto. Compilabile e stampabile.',
  },
  {
    to: '/modulo-radiologia',
    blocco: true,
    titolo: 'Richiesta prestazione radiologica (cartacea)',
    descr: 'Strumento 7 ASL Toscana Centro, da usare se gli applicativi aziendali sono bloccati: metodica, esami, inquadramento clinico, MDC/gravidanza/PM, priorità e trasporto. Compilabile e stampabile.',
  },
  {
    to: '/modulo-eparina',
    titolo: 'Schema terapia con eparina sodica ev',
    descr: 'Modulo DEA/OBI 2011 rivisto: dal peso calcola bolo (UI e mL della fiala) e velocità in mL/h; tabella di aggiustamento per aPTT, registro delle variazioni, HIT e protamina. Stampabile.',
    pdta: { to: '/linee-guida/embolia-polmonare', etichetta: 'PDTA embolia polmonare' },
  },
  {
    to: '/modulo-cve',
    titolo: 'Check-list cardioversione elettrica',
    descr: 'Check-list del PS di Prato (prima, ABCD, farmaci, durante, dopo) con spunte e dosi della sedazione calcolate dal peso. Stampabile in una pagina.',
    pdta: { to: '/linee-guida/fibrillazione-atriale', etichetta: 'PDTA fibrillazione atriale' },
  },
  {
    to: '/modulo-notifica',
    titolo: 'Notifica di malattia infettiva',
    descr: 'Scheda unica regionale (DM 7/3/2022): spunta la malattia (☎ 12 h, ✉ 48 h), compila, crea il PDF e invialo per mail all’Igiene pubblica di Prato.',
    pdta: { to: '/percorsi?apri=notifica-infettive', etichetta: 'Percorso notifica' },
  },
  {
    to: '/modulo-dimissione-contro-parere',
    titolo: 'Dimissione contro parere medico',
    descr: 'Allegato I alla IO.DRO.72 rev. 2: motivazioni, dichiarazione e firme. Compilabile e stampabile.',
    pdta: { to: '/percorsi?apri=rifiuto-cure', etichetta: 'Percorso rifiuto cure' },
  },
]

function Card({ m }: { m: Modulo }) {
  return (
    <div className="rounded-2xl border border-linea bg-white p-4 shadow-[var(--shadow-card)]">
      <Link to={m.to} className="block">
        <div className="text-[17px] font-bold text-testo flex items-center gap-2"><span className="flex-1">🖨︎ {m.titolo}</span><Riconoscimenti chiave={`modulo/${m.to.replace('/modulo-', '')}`} /></div>
        <div className="mt-1 text-sm text-tenue">{m.descr}</div>
      </Link>
      <div className="mt-3 flex gap-2 text-sm">
        <Link to={m.to} className="rounded-xl bg-verde px-3 py-1.5 font-bold text-white">Apri il modulo</Link>
        {m.pdta && <Link to={m.pdta.to} className="rounded-xl border border-linea px-3 py-1.5 font-bold text-tenue">{m.pdta.etichetta}</Link>}
      </div>
    </div>
  )
}

const CHIAVE_CARTELLA = 'emergenze.moduli.bloccoAperto'

export default function Moduli() {
  const [aperta, setAperta] = useState(() => { try { return localStorage.getItem(CHIAVE_CARTELLA) === '1' } catch { return false } })
  const apri = (v: boolean) => { setAperta(v); try { localStorage.setItem(CHIAVE_CARTELLA, v ? '1' : '0') } catch { /* privata */ } }
  const blocco = MODULI.filter((m) => m.blocco)
  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl font-extrabold">Moduli</h1>
      <p className="text-sm text-tenue">Si compilano qui e si stampano. L’anagrafica si può prendere da uno screenshot di FirstAid (Ctrl+V nel modulo): la lettura avviene sul dispositivo. I dati del paziente non vengono salvati.</p>
      <div className="rounded-2xl border border-bordeaux2 bg-bordeaux3/40">
        <button onClick={() => apri(!aperta)} className="flex w-full items-center gap-3 p-4 text-left">
          <span className="text-2xl">{aperta ? '📂' : '📁'}</span>
          <span className="flex-1">
            <span className="block text-[17px] font-bold text-testo">Moduli cartacei per blocco informatico</span>
            <span className="block text-sm text-tenue">Da usare solo quando gli applicativi aziendali (FirstAid, richieste) sono fermi · {blocco.length} moduli</span>
          </span>
          <span className="text-tenue">{aperta ? '▴' : '▾'}</span>
        </button>
        {aperta && <div className="grid gap-3 px-3 pb-3 lg:grid-cols-2">{blocco.map((m) => <Card key={m.to} m={m} />)}</div>}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {MODULI.filter((m) => !m.blocco).map((m) => <Card key={m.to} m={m} />)}
      </div>
    </div>
  )
}
