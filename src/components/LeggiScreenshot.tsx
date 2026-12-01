import { useEffect, useRef, useState } from 'react'
import { ETICHETTE, estraiDati, riempiModulo, type Campo, type DatiPaziente } from '../lib/datiPaziente'

/**
 * «Leggi da screenshot»: si incolla (Ctrl/Cmd+V, anche senza aprire il pannello), si trascina o si sceglie
 * un'immagine della schermata con i dati del paziente; l'OCR (Tesseract) gira nel browser, con i file serviti
 * dall'app stessa: l'immagine non lascia il dispositivo. Si controllano i dati letti e si inseriscono nei campi
 * con data-campo. Immagine e testo restano solo in memoria e si cancellano chiudendo il pannello.
 */
const ORDINE: Campo[] = ['cognomeNome', 'cognome', 'nome', 'sesso', 'nascita', 'luogoNascita', 'cf', 'tessera', 'via', 'civico', 'comune', 'prov', 'cittadinanza', 'asl', 'telefono', 'nosologico']

/** Ingrandisce e porta in scala di grigi: il testo piccolo dello schermo si legge molto meglio. */
async function prepara(file: Blob): Promise<HTMLCanvasElement> {
  const bmp = await createImageBitmap(file)
  const k = bmp.width < 1600 ? 2 : 1
  const c = document.createElement('canvas'); c.width = bmp.width * k; c.height = bmp.height * k
  const g = c.getContext('2d')!
  g.filter = 'grayscale(1) contrast(1.2)'; g.imageSmoothingQuality = 'high'
  g.drawImage(bmp, 0, 0, c.width, c.height); bmp.close()
  return c
}

async function leggi(file: Blob, avanzamento: (p: number) => void): Promise<string> {
  const { createWorker } = await import('tesseract.js')
  const base = (p: string) => new URL(p, document.baseURI).href
  const w = await createWorker('ita', 1, {
    workerPath: base('ocr/worker.min.js'), corePath: base('ocr/core'), langPath: base('ocr/lang'), workerBlobURL: false,
    logger: (m) => { if (m.status === 'recognizing text') avanzamento(m.progress) },
  })
  try {
    await w.setParameters({ preserve_interword_spaces: '1' })
    const { data } = await w.recognize(await prepara(file))
    return data.text
  } finally { await w.terminate() }
}

export default function LeggiScreenshot({ onDati }: { onDati?: (d: DatiPaziente) => void }) {
  const [aperto, setAperto] = useState(false)
  const [stato, setStato] = useState<'' | 'leggo' | 'fatto' | 'errore'>('')
  const [prog, setProg] = useState(0)
  const [testo, setTesto] = useState('')
  const [dati, setDati] = useState<DatiPaziente>({})
  const [usa, setUsa] = useState<Partial<Record<Campo, boolean>>>({})
  const [esito, setEsito] = useState('')
  const input = useRef<HTMLInputElement>(null)

  const chiudi = () => { setAperto(false); setStato(''); setTesto(''); setDati({}); setUsa({}); setEsito('') }

  const elabora = async (file: Blob) => {
    setAperto(true); setStato('leggo'); setProg(0); setEsito(''); setDati({})
    try {
      const t = await leggi(file, setProg)
      const d = estraiDati(t)
      setTesto(t); setDati(d); setUsa(Object.fromEntries(Object.keys(d).map((k) => [k, true]))); setStato('fatto')
    } catch (e) { setStato('errore'); setEsito((e as Error).message) }
  }

  // Incolla ovunque nella pagina, ma solo se negli appunti c'è un'immagine (il testo incollato nei campi resta normale).
  useEffect(() => {
    const suIncolla = (e: ClipboardEvent) => {
      const img = [...(e.clipboardData?.items ?? [])].find((i) => i.type.startsWith('image/'))?.getAsFile()
      if (img) { e.preventDefault(); elabora(img) }
    }
    document.addEventListener('paste', suIncolla)
    return () => document.removeEventListener('paste', suIncolla)
  }, [])

  const incollaDaAppunti = async () => {
    try {
      for (const it of await navigator.clipboard.read()) {
        const tipo = it.types.find((t) => t.startsWith('image/'))
        if (tipo) { elabora(await it.getType(tipo)); return }
      }
      alert('Negli appunti non c’è un’immagine. Fai lo screenshot (Win+Shift+S, oppure Cmd+Ctrl+Shift+4 su Mac) e riprova.')
    } catch { input.current?.click() }
  }

  const inserisci = () => {
    const scelti = Object.fromEntries(Object.entries(dati).filter(([k]) => usa[k as Campo])) as DatiPaziente
    const n = riempiModulo(scelti)
    onDati?.(scelti)
    setEsito(n ? `Inseriti ${n} campi. Controllali sul modulo.` : 'Nessun campo del modulo corrisponde ai dati letti.')
  }

  const campi = ORDINE.filter((c) => dati[c] !== undefined && !(c === 'cognomeNome' && dati.cognome && dati.nome))

  return (
    <div className="no-print">
      {!aperto ? (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-dashed border-linea-forte bg-white/60 px-3 py-2 text-[13px] text-tenue"
          onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f?.type.startsWith('image/')) elabora(f) }}>
          <span className="flex-1 min-w-[180px]">📋 <b className="text-testo">Dati da screenshot</b>: incolla qui (Ctrl+V) la schermata con l’anagrafica, o trascinala. Letta sul dispositivo, non salvata.</span>
          <button onClick={incollaDaAppunti} className="rounded-full border border-verde px-3 py-1.5 font-bold text-verde">Incolla</button>
          <button onClick={() => input.current?.click()} className="rounded-full border border-linea-forte px-3 py-1.5 font-bold">Scegli immagine</button>
        </div>
      ) : (
        <div className="rounded-2xl border border-linea bg-white p-3 shadow-[var(--shadow-card)] text-sm">
          <div className="flex items-center gap-2">
            <b className="flex-1">Dati letti dallo screenshot</b>
            <button onClick={chiudi} className="text-tenue text-[13px]">Chiudi e cancella ✕</button>
          </div>
          {stato === 'leggo' && (
            <div className="mt-2">
              <p className="text-tenue text-[13px]">Leggo l’immagine… {prog > 0 ? `${Math.round(prog * 100)}%` : '(la prima volta scarica il lettore, ~6 MB)'}</p>
              <div className="mt-1 h-1.5 rounded bg-linea"><div className="h-full rounded bg-verde transition-all" style={{ width: `${Math.round(prog * 100)}%` }} /></div>
            </div>
          )}
          {stato === 'errore' && <p className="mt-2 text-bordeaux text-[13px]">Lettura non riuscita: {esito}</p>}
          {stato === 'fatto' && (
            <>
              {campi.length === 0 ? <p className="mt-2 text-[13px] text-tenue">Non ho riconosciuto dati anagrafici. Prova con uno screenshot più grande e nitido della sola anagrafica, oppure copia dal testo letto qui sotto.</p> : (
                <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {campi.map((c) => (
                    <label key={c} className="flex items-center gap-2">
                      <input type="checkbox" checked={!!usa[c]} onChange={(e) => setUsa((u) => ({ ...u, [c]: e.target.checked }))} />
                      <span className="w-[115px] shrink-0 text-[12px] text-tenue">{ETICHETTE[c]}</span>
                      <input value={dati[c]} onChange={(e) => setDati((d) => ({ ...d, [c]: e.target.value }))} className="min-w-0 flex-1 rounded-lg border border-linea px-2 py-1" />
                    </label>
                  ))}
                </div>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {campi.length > 0 && <button onClick={inserisci} className="rounded-full bg-verde px-4 py-1.5 font-extrabold text-white">Inserisci nel modulo</button>}
                <button onClick={() => input.current?.click()} className="rounded-full border border-linea-forte px-3 py-1.5 font-bold text-tenue">Altra immagine</button>
                {esito && <span className="text-[13px] text-tenue">{esito}</span>}
              </div>
              <details className="mt-2 text-[12px] text-tenue">
                <summary className="cursor-pointer">Testo letto (per copiare a mano quello che manca)</summary>
                <pre className="mt-1 max-h-48 overflow-auto whitespace-pre-wrap rounded-lg bg-black/[0.03] p-2 font-mono">{testo}</pre>
              </details>
            </>
          )}
        </div>
      )}
      <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) elabora(f) }} />
    </div>
  )
}
