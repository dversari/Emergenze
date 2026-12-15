import { Fragment } from 'react'
import { Testo } from './Algoritmo'
import { CEFALEE, CRITERI_CEFALEE, NOTE_CEFALEE } from '../lib/cefalee'

/** Confronto dei criteri diagnostici ICHD-3: emicrania, tensiva, grappolo. */
export default function TabellaCefalee() {
  return (
    <section className="card flex flex-col gap-2.5">
      <p className="etichetta">Criteri diagnostici · ICHD-3</p>
      <p className="text-[13px] leading-snug">Solo dopo aver escluso i segni d’allarme: una cefalea secondaria può imitare tutte e tre.</p>
      <table className="w-full table-fixed border-separate border-spacing-x-1 border-spacing-y-0 -mx-1">
        <thead>
          <tr>
            {CEFALEE.map((c) => (
              <th key={c.nome} scope="col" className={`rounded-lg px-1 py-1.5 text-[13px] font-extrabold leading-tight text-white ${c.colore}`}>{c.nome}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {CRITERI_CEFALEE.map((r) => (
            <Fragment key={r.voce}>
              <tr><th colSpan={3} scope="rowgroup" className="pt-2 pb-0.5 text-left text-[11px] font-bold uppercase tracking-wide text-tenue">{r.voce}</th></tr>
              <tr>
                {r.celle.map((t, i) => (
                  <td key={i} className="align-top rounded-lg bg-sabbia px-1.5 py-1.5 text-[12.5px] leading-snug break-words">{t}</td>
                ))}
              </tr>
            </Fragment>
          ))}
        </tbody>
      </table>
      <ul className="flex flex-col gap-1.5">
        {NOTE_CEFALEE.map((n) => <li key={n} className="text-[13px] leading-snug"><Testo t={n} /></li>)}
      </ul>
    </section>
  )
}
