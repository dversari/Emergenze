import Percorsi from './pages/Percorsi'
import Tossicologia from './pages/Tossicologia'
import Micologia from './pages/Micologia'
import Ingestione from './pages/Ingestione'
import Documenti from './pages/Documenti'
import ModuloNotifica from './pages/ModuloNotifica'
import ModuloDimissioneContro from './pages/ModuloDimissioneContro'
import { lazy, Suspense } from 'react'
const VisorePdf = lazy(() => import('./pages/VisorePdf'))
import { useEffect, useRef } from 'react'
import { HashRouter, Link, NavLink, Navigate, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import type { Provenienza } from './lib/ritorno'
import Home from './pages/Home'
import Acr from './pages/Acr'
import Calcolatori from './pages/Calcolatori'
import Farmaci from './pages/Farmaci'
import Antibiotici from './pages/Antibiotici'
import Rubrica from './pages/Rubrica'
import Procedure from './pages/Procedure'
import Formazione, { Programmi } from './pages/Formazione'
import FormazioneRegole from './pages/FormazioneRegole'
import FormazioneCalendario from './pages/FormazioneCalendario'
import Riunioni from './pages/Riunioni'
import Turni from './pages/Turni'
import Moduli from './pages/Moduli'
import ModuloTrasfusione from './pages/ModuloTrasfusione'
import ModuloTrasferimento from './pages/ModuloTrasferimento'
import ModuloTrasportoSanitario from './pages/ModuloTrasportoSanitario'
import ModuloRadiologia from './pages/ModuloRadiologia'
import ModuloLaboratorio from './pages/ModuloLaboratorio'
import ModuloCartellaDea from './pages/ModuloCartellaDea'
import ModuloEparina from './pages/ModuloEparina'
import ModuloCve from './pages/ModuloCve'
import PaginaTesti from './components/PaginaTesti'
import { DIMISSIONI } from './lib/dimissioni'
import { DIETE } from './lib/diete'
import { ANAMNESI } from './lib/anamnesi'
import PaginaSchede from './components/PaginaSchede'
import { SEDAZIONE } from './lib/schede'
import { ElencoLineeGuida, RiassuntoLineaGuida } from './pages/LineeGuida'
import Monogramma from './components/Monogramma'
import { PopupEcg } from './components/EcgEquivalenti'
import { useSessione } from './lib/riservati'

declare const __VERSIONE__: string

const schede = [
  { to: '/rubrica', label: 'Rubrica', icona: '☎\uFE0E' },
  { to: '/linee-guida', label: 'PDTA', icona: '▤︎' },
  { to: '/calcolatori', label: 'Calcolatori', icona: '±' },
  { to: '/farmaci', label: 'Farmaci', icona: '⚗\uFE0E' },
  { to: '/antibiotici', label: 'Antibiotici', icona: '℞' },
  { to: '/procedure', label: 'Procedure', icona: '⌖' },
  { to: '/sedazione', label: 'Sedazione', icona: '☾\uFE0E' },
  { to: '/anamnesi', label: 'Cartella', icona: '☰\uFE0E' },
  { to: '/dimissioni', label: 'Dimissione', icona: '✎\uFE0E' },
  { to: '/moduli', label: 'Moduli', icona: '⎙\uFE0E' },
  { to: '/percorsi', label: 'Percorsi', icona: '⚖\uFE0E' },
  { to: '/turni', label: 'Turni', icona: '▦\uFE0E' },
  { to: '/documenti', label: 'Docs ASL', icona: '❐\uFE0E' },
]

/** Intestazione in alto, schede in basso a portata di pollice. */
function Guscio() {
  const barra = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const sessione = useSessione()
  const visibili = schede.filter((s) => s.to !== '/documenti' || sessione)
  useEffect(() => {
    const el = barra.current?.querySelector('.attiva-si') as HTMLElement | null
    el?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [pathname])
  const testata = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = testata.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--h-testata', `${el.offsetHeight}px`))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div className="min-h-screen bg-fondo text-testo">
      <header ref={testata} className="px-4 pt-[calc(14px+env(safe-area-inset-top))] pb-2 sticky top-0 bg-fondo/95 backdrop-blur z-10 flex items-center gap-2.5 lg:px-8 lg:pt-4 lg:pb-3 lg:border-b lg:border-linea">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Pagina iniziale">
          <img src="./favicon.svg" alt="" className="w-8 h-8" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-bordeaux font-bold leading-none">PS Prato</p>
            <h1 className="font-extrabold text-2xl tracking-tight leading-none">DEA-LIRIO</h1>
          </div>
        </Link>
        <span className="ml-auto text-[9.5px] text-tenue text-right leading-tight">versione<br />{__VERSIONE__}</span>
        <Link to="/acr" className="shrink-0 rounded-full bg-bordeaux text-white text-[12px] font-black px-3 py-2 leading-none shadow-sm active:opacity-80" aria-label="Timer arresto cardiaco">
          ⏱ ACR
        </Link>
      </header>

      <main className="px-3.5 py-3 pb-[calc(104px+env(safe-area-inset-bottom))] max-w-3xl mx-auto lg:ml-56 lg:mr-0 lg:max-w-none lg:px-8 lg:py-5 lg:pb-10">
        <div className="lg:max-w-[1400px] lg:mx-auto">
        <Outlet />
        </div>
        <TornaA />
        <PopupEcg />
      </main>

      <nav className="hidden lg:flex fixed left-0 top-[63px] bottom-0 w-56 z-20 flex-col gap-1 border-r border-linea bg-fondo px-3 py-4">
        {visibili.map((s) => (
          <NavLink key={s.to} to={s.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-bold transition-colors ${
                isActive ? 'bg-verde text-white' : 'text-tenue hover:bg-sabbia hover:text-testo'}`}>
            <span className="w-6 text-center text-lg leading-none">{s.icona}</span>
            {s.label}
          </NavLink>
        ))}
        <div className="mt-auto flex items-center gap-2 px-3 text-[11px] text-tenue"><Monogramma size={28} /> DEA-LIRIO · PS Prato</div>
      </nav>

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-fondo/95 backdrop-blur-md border-t border-linea pt-2 pb-[max(14px,calc(env(safe-area-inset-bottom)+6px))]">
        <div ref={barra} className="flex gap-1 overflow-x-auto snap-x px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {visibili.map((s) => (
            <NavLink key={s.to} to={s.to}
              className={({ isActive }) =>
                `attiva-${isActive ? 'si' : 'no'} snap-start shrink-0 min-w-[68px] flex flex-col items-center justify-center gap-1 rounded-[14px] px-2 py-2 text-[11px] font-bold transition-colors ${
                  isActive ? 'bg-verde text-white' : 'text-tenue'}`}>
              <span className="text-[22px] leading-none">{s.icona}</span>
              {s.label}
            </NavLink>
          ))}
        </div>
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-fondo to-transparent" />
      </nav>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Guscio />}>
          <Route index element={<Home />} />
          <Route path="calcolatori" element={<Calcolatori />} />
          <Route path="farmaci" element={<Farmaci />} />
          <Route path="acr" element={<Acr />} />
          <Route path="antibiotici" element={<Antibiotici />} />
          <Route path="procedure" element={<Procedure />} />
          <Route path="sedazione" element={<PaginaSchede key="s" sezione="sedazione" schede={SEDAZIONE} segnaposto="Cerca uno schema…" />} />
          <Route path="anamnesi" element={<PaginaTesti key="a" voci={ANAMNESI} prefisso="anamnesi" segnaposto="Cerca un sintomo…" nota="Testo da adattare al paziente prima di copiarlo in cartella; cancella la sezione «Da non dimenticare» se non serve." />} />
          <Route path="dimissioni" element={<PaginaTesti key="d" voci={DIMISSIONI} prefisso="dimissione" segnaposto="Cerca una diagnosi…" nota="Dosi per adulto: verificare allergie, funzione renale, gravidanza e terapie in corso." testa={
            <Link to="/dimissioni/diete" className="intero flex items-center gap-3 rounded-2xl border border-[#d9e3c8] bg-[#eef3e4] px-4 py-3.5 text-left shadow-[var(--shadow-card)]">
              <span className="text-3xl leading-none">🥗</span>
              <span className="flex-1"><span className="block text-lg font-black text-[#3f5a1f]">Diete e stili di vita</span><span className="block text-[13px] text-tenue">reflusso, gastrite, colon irritabile, colica biliare, allergie, diverticoli, gotta…</span></span>
              <span className="text-tenue">›</span>
            </Link>} />} />
          <Route path="dimissioni/diete" element={<PaginaTesti key="diete" voci={DIETE} prefisso="dieta" segnaposto="Cerca una dieta…" nota="Testi da consegnare o allegare alla dimissione; adattarli al paziente." testa={
            <Link to="/dimissioni" className="text-sm text-tenue">‹ Dimissione</Link>} />} />
          <Route path="percorsi" element={<Percorsi />} />
          <Route path="documenti" element={<Documenti />} />
          <Route path="modulo-notifica" element={<ModuloNotifica />} />
          <Route path="modulo-dimissione-contro-parere" element={<ModuloDimissioneContro />} />
          <Route path="pdf" element={<Suspense fallback={<p className="text-sm text-tenue">Apro il documento…</p>}><VisorePdf /></Suspense>} />
          <Route path="rubrica" element={<Rubrica />} />
          <Route path="turni" element={<Turni />} />
          <Route path="formazione" element={<Formazione />} />
          <Route path="formazione/regole" element={<FormazioneRegole />} />
          <Route path="formazione/calendario" element={<FormazioneCalendario />} />
          <Route path="formazione/programmi" element={<Programmi />} />
          <Route path="riunioni" element={<Riunioni />} />
          <Route path="moduli" element={<Moduli />} />
          <Route path="modulo-trasfusione" element={<ModuloTrasfusione />} />
          <Route path="modulo-trasferimento" element={<ModuloTrasferimento />} />
          <Route path="modulo-trasporto-sanitario" element={<ModuloTrasportoSanitario />} />
          <Route path="modulo-radiologia" element={<ModuloRadiologia />} />
          <Route path="modulo-laboratorio" element={<ModuloLaboratorio />} />
          <Route path="modulo-cartella-dea" element={<ModuloCartellaDea />} />
          <Route path="modulo-eparina" element={<ModuloEparina />} />
          <Route path="modulo-cve" element={<ModuloCve />} />
          <Route path="linee-guida" element={<ElencoLineeGuida />} />
          <Route path="linee-guida/tossicologia" element={<Tossicologia />} />
          <Route path="linee-guida/micologia" element={<Micologia />} />
          <Route path="linee-guida/ingestione" element={<Ingestione />} />
          <Route path="linee-guida/:id" element={<RiassuntoLineaGuida />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

/** Pulsante «← Torna a …» quando si arriva da un PDTA. */
function TornaA() {
  const loc = useLocation()
  const nav = useNavigate()
  const da = (loc.state as { da?: Provenienza } | null)?.da
  if (!da) return null
  return (
    <button onClick={() => (window.history.length > 1 ? nav(-1) : nav(da.to))}
      className="fixed left-1/2 lg:left-[calc(50%+7rem)] -translate-x-1/2 bottom-[86px] lg:bottom-6 z-30 rounded-full bg-verde-scuro text-white text-[13px] font-extrabold px-4 py-2.5 shadow-lg max-w-[90vw] truncate active:opacity-80">
      ← Torna a {da.etichetta}
    </button>
  )
}
