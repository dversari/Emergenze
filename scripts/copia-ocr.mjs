// Copia in public/ocr i file dell'OCR (Tesseract) così l'app li serve da sé: nessuna richiesta a CDN esterni
// e nessun dato del paziente che esce dal dispositivo. Eseguito prima di dev e build.
import { cpSync, mkdirSync } from 'node:fs'
const dst = 'public/ocr'
mkdirSync(`${dst}/core`, { recursive: true }); mkdirSync(`${dst}/lang`, { recursive: true })
cpSync('node_modules/tesseract.js/dist/worker.min.js', `${dst}/worker.min.js`)
for (const v of ['lstm', 'simd-lstm', 'relaxedsimd-lstm']) cpSync(`node_modules/tesseract.js-core/tesseract-core-${v}.wasm.js`, `${dst}/core/tesseract-core-${v}.wasm.js`)
cpSync('node_modules/@tesseract.js-data/ita/4.0.0_best_int/ita.traineddata.gz', `${dst}/lang/ita.traineddata.gz`)
