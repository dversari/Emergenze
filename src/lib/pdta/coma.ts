/*
 * PDTA coma indifferenziato (richiesto da EB).
 * Struttura: ENLS 6.0 «Approach to the Patient With Coma» (Neurocritical Care Society, 2024)
 * e «Intracranial Hypertension and Herniation» (ENLS 6.0, 2024).
 * Integrati: gli schemi salvati da EB (tabella delle cause metaboliche e tossiche con terapia,
 * algoritmo con biforcazione «segni di tronco» → TC + angio-TC), NICO (JAMA 2023) per le vie aeree
 * nelle intossicazioni, ESO-ESMINT 2024 per l'occlusione basilare, EFNS 2010 per Wernicke,
 * AHA 2023 avvelenamenti (flumazenil). Dosi per adulto di 70 kg con i formati del PS di Prato.
 */
import type { LineaGuida } from '../lineeGuida'
import type { Nodo } from '../algoritmi'

type Alg = Record<string, { titolo: string; nota?: string; nodi: Nodo[] }>
const OGGI = '2026-12-05'

export const LG_COMA: LineaGuida[] = [
  {
    id: 'coma',
    titolo: 'Coma indifferenziato',
    ente: 'ENLS 6.0 (Neurocritical Care Society)',
    anno: 2024,
    area: 'Neurologia · Emergenze',
    fonte: { etichetta: 'Halstead, Kandiah. ENLS 6.0, Approach to the Patient With Coma (2024)', url: 'https://www.neurocriticalcare.org/Portals/0/ENLS%205.0/ENLS%206.0/Protocol%20V6_0_Approach%20to%20the%20Patient%20With%20Coma.pdf' },
    controllata: OGGI,
    calcolatori: [{ id: 'gcs', nome: 'GCS' }, { id: 'nihss', nome: 'NIHSS' }],
    vediAnche: [
      { etichetta: 'Sindromi tossiche', to: '/linee-guida/tossicologia' },
      { etichetta: 'Ictus (basilare)', to: '/linee-guida/ictus' },
      { etichetta: 'Emorragia cerebrale', to: '/linee-guida/emorragia-cerebrale' },
      { etichetta: 'ESA', to: '/linee-guida/esa' },
      { etichetta: 'Trauma cranico', to: '/linee-guida/trauma-cranico' },
      { etichetta: 'Stato di male', to: '/linee-guida/stato-di-male' },
      { etichetta: 'Meningite', to: '/linee-guida/meningite' },
      { etichetta: 'Ipoglicemia', to: '/linee-guida/ipoglicemia' },
      { etichetta: 'Iponatriemia', to: '/linee-guida/iponatriemia' },
      { etichetta: 'Oppioidi e benzodiazepine', to: '/linee-guida/oppioidi-benzodiazepine' },
      { etichetta: 'Monossido', to: '/linee-guida/monossido' },
      { etichetta: 'Post-ROSC', to: '/linee-guida/post-rosc' },
      { etichetta: 'Sedazione: intubazione', to: '/sedazione?apri=intubazione' },
      { etichetta: 'Rachicentesi', to: '/procedure?apri=rachicentesi' },
      { etichetta: 'Cartella: alterazione della coscienza', to: '/anamnesi?apri=confusione' },
      { etichetta: 'Rubrica: Neurologia', to: '/rubrica?cerca=neurolog' },
    ],
    approfondimenti: [
      { etichetta: 'ENLS 6.0, Intracranial Hypertension and Herniation (2024)', url: 'https://neurocriticalcare.org/Portals/0/ENLS%205.0/ENLS%206.0/Protocol%20V6_0_Intracranial%20Hypertension%20and%20Herniation.pdf', nota: 'Livelli 0–3: testa > 30°, osmoterapia, PaCO₂ 35–38, ipocapnia lieve (32–35) solo al secondo livello.' },
      { etichetta: 'Freund et al., JAMA 2023 (NICO)', url: 'https://doi.org/10.1001/jama.2023.24391', nota: 'Intossicati con GCS < 9: non intubare di routine ha ridotto ricoveri e degenza in terapia intensiva, senza più eventi avversi.' },
      { etichetta: 'Strbian et al., Eur Stroke J 2024 (ESO-ESMINT, occlusione basilare)', url: 'https://doi.org/10.1177/23969873241257223', nota: 'Trombectomia entro 24 h se NIHSS ≥ 10; trombolisi fino a 24 h per consenso; nessuna riperfusione se ischemia estesa del tronco.' },
      { etichetta: 'Galvin et al., Eur J Neurol 2010 (EFNS, Wernicke)', url: 'https://doi.org/10.1111/j.1468-1331.2010.03153.x', nota: 'Tiamina 200 mg ev 3 volte al giorno prima di qualunque carboidrato nel sospetto.' },
      { etichetta: 'Towne et al., Neurology 2000', url: 'https://pubmed.ncbi.nlm.nih.gov/10668693/', nota: 'Stato di male non convulsivo nell’8% dei comatosi senza segni clinici di crisi.' },
      { etichetta: 'Lavonas et al., Circulation 2023 (AHA, avvelenamenti)', url: 'https://doi.org/10.1161/CIR.0000000000001161', nota: 'Flumazenil sconsigliato nel coma indifferenziato.' },
    ],
    inBreve: [
      'Coma = nessun risveglio né risposta finalizzata, anche allo stimolo doloroso. Prima stabilizzare (circolo, vie aeree, respiro, rachide se trauma possibile), poi capire.',
      'In tutti, subito: glicemia capillare, temperatura centrale, EGA con lattati, COHb e MetHb, ECG. Glicemia < 70 mg/dL: glucosio ev; tiamina prima se alcolista o malnutrito, senza ritardare il glucosio.',
      'Miosi + bradipnea: naloxone a piccole dosi fino a FR ≥ 10. Flumazenil no.',
      'Febbre, rigidità o petecchie: emocolture e antibiotico subito, prima della TC.',
      'GCS ≤ 8 non basta a decidere l’intubazione: intubare per ipossia o ipercapnia, vomito o inalazione, convulsioni, shock, erniazione, trauma cranico. Nell’intossicato senza questi problemi: posizione laterale e osservazione (trial NICO).',
      'Esame mirato in 2 minuti: pupille, riflessi del tronco, risposta motoria (simmetrica o no), tipo di respiro, segni meningei. Asimmetrie = causa strutturale finché non si dimostra il contrario.',
      'Anisocoria nuova con midriasi e peggioramento = erniazione: testa a 30°, mannitolo, TC subito, neurochirurgo di Careggi.',
      'TC encefalo senza contrasto in ogni coma senza causa evidente. Esordio improvviso o segni di tronco: anche angio-TC (occlusione basilare, trombectomia a Careggi).',
      'TC negativa: cause tossiche, metaboliche, endocrine, infettive, stato di male non convulsivo (EEG), PRES, Wernicke. La TC non esclude ischemia del tronco precoce né crisi.',
    ],
    sezioni: [
      {
        titolo: 'Primi minuti',
        punti: [
          'Definizione (ENLS): assenza di risveglio e di coscienza di sé e dell’ambiente da più di un’ora. Graduare lo stimolo: voce, tatto, poi dolore (pressione sul letto ungueale, sul sopracciglio o sull’angolo della mandibola, sfregamento sternale) senza ledere i tessuti.',
          'Circolo, vie aeree, respiro valutati e trattati insieme; rachide cervicale immobilizzato se un trauma non si può escludere.',
          'O₂ per SpO₂ 94–98%; evitare l’iperossia. Saturimetro falsamente normale nell’intossicazione da CO; SpO₂ ferma intorno all’85% con sangue scuro = metaemoglobinemia.',
          'Monitor, ECG a 12 derivazioni (QRS largo, QT, aritmie, ipo/iperkaliemia), due accessi venosi con prelievo completo, RX torace al letto.',
          'Glicemia capillare e temperatura centrale (ipotermia e ipertermia sono cause e complicanze).',
          'Ispezione rapida: segni di trauma, punture, cerotti di fentanil (anche sotto i vestiti), ittero, porpora, morso di lingua, incontinenza, alito (alcol, acetone, fetor epatico).',
          'Anamnesi da 118, familiari, testimoni: ora dell’ultima volta visto bene, esordio improvviso (ictus, crisi, evento cardiaco) o graduale (tossico, metabolico, infettivo), farmaci e confezioni trovate, alcol e sostanze, diabete, epatopatia, dialisi, epilessia, tumori, immunodepressione, gravidanza, altre persone colpite nello stesso ambiente.',
        ],
      },
      {
        titolo: 'Cause da correggere subito',
        punti: [
          'Glicemia < 70 mg/dL: glucosio 33% 50 mL ev (5 fiale da 10 mL), ripetibile; poi glucosio 10% in infusione e controlli ravvicinati. Da sulfaniluree: octreotide 50 µg sc (½ fiala da 0,1 mg/1 mL).',
          'Rischio di carenza di tiamina (alcol, malnutrizione, vomito protratto, chirurgia bariatrica, malassorbimento): tiamina (Benerva) 100–200 mg ev prima del glucosio, senza ritardarlo.',
          'Sospetta encefalopatia di Wernicke (confusione o coma con oftalmoplegia, nistagmo, atassia): tiamina 500 mg ev (5 fiale da 100 mg) 3 volte al giorno; la EFNS indica 200 mg ev 3 volte al giorno prima di qualunque carboidrato.',
          'Sospetto oppioide (miosi, FR < 10 o apnea, siringhe, cerotti): naloxone (Narcan 0,4 mg/1 mL) 0,04–0,1 mg ev ripetuti ogni 2–3 min fino a FR ≥ 10; in apnea 0,4 mg ev o im; ENLS: fino a 4 mg. Obiettivo: far respirare, non svegliare del tutto.',
          'Flumazenil: no nel coma indifferenziato (convulsioni con co-ingestioni pro-convulsivanti o uso cronico di benzodiazepine).',
          'Febbre, rigidità nucale, petecchie, immunodepressione: emocolture, poi ceftriaxone (Rocefin) 2 g ev + desametasone (Soldesam) 10 mg ev; + ampicillina (Amplital) 2 g se > 50 anni, alcolista, immunodepresso; + aciclovir (Zovirax) 700 mg ev se encefalite. Non aspettare TC né rachicentesi.',
          'Convulsioni in atto: diazepam (Valium) 10 mg ev = 1 fiala da 10 mg/2 mL (PDTA stato di male).',
          'Ipotensione: liquidi e noradrenalina (perfusione cerebrale). Ipertensione molto alta: prima chiedersi se è la causa (PRES, encefalopatia ipertensiva) o la conseguenza (ictus, emorragia, ipertensione endocranica con riflesso di Cushing).',
          'Temperatura < 32 °C o > 40 °C con encefalopatia: riscaldare o raffreddare subito (PDTA ipotermia e colpo di calore).',
          'Sospetta crisi surrenalica (ipotensione refrattaria, cortisone cronico, iponatriemia e iperkaliemia) o apoplessia ipofisaria (cefalea improvvisa, disturbi visivi): idrocortisone (Flebocortid) 100 mg ev, dopo il prelievo per cortisolo se non ritarda.',
          'Più persone colpite nello stesso ambiente, stufa, braciere, incendio: CO → O₂ 100% con reservoir; incendio con lattati alti o coma: anche cianuro → idrossocobalamina (Cyanokit) 5 g ev in 15 min (70 mg/kg).',
        ],
      },
      {
        titolo: 'Vie aeree',
        punti: [
          'Nessun valore di GCS da solo impone l’intubazione: la GCS non è stata costruita per predire l’inalazione.',
          'Intubare se: SpO₂ < 90% nonostante O₂, ipercapnia con acidosi o respiro inefficace, vomito con riflessi assenti o inalazione, convulsioni che non si fermano, shock, segni di erniazione o lesione cerebrale acuta, trauma cranico grave, agitazione che impedisce cure e imaging.',
          'NICO (20 PS francesi, 225 intossicati con GCS < 9, soprattutto alcol, benzodiazepine, neurolettici, GHB): non intubare di routine ha ridotto il ricorso alla terapia intensiva e la degenza; polmoniti a 48 h 6,9% contro 14,7%; nessun decesso in nessun gruppo.',
          'NICO non vale per: lesione cerebrale sospetta, convulsioni, shock, distress respiratorio, intossicazione da farmaci cardiotropi (beta-bloccanti, calcioantagonisti), gravidanza. Nel gruppo conservativo si intubava per convulsioni, vomito, SpO₂ < 90% in O₂ o PAS < 90 dopo 1 L di cristalloidi.',
          'Senza intubazione: posizione laterale di sicurezza, aspiratore pronto, monitor e SpO₂ continua, rivalutazione frequente (in PS, letto monitorato). Cannula oro- o nasofaringea se serve.',
          'In sequenza rapida: evitare ipotensione e ipossia; normocapnia (PaCO₂ 35–40) dopo l’intubazione salvo erniazione. Annotare pupille, riflessi del tronco e motilità prima di sedare e curarizzare.',
        ],
      },
      {
        titolo: 'Esame neurologico del coma',
        punti: [
          'Livello di coscienza: GCS (riportare E, V, M separati: la M è la più informativa) o FOUR (occhi, motilità, riflessi del tronco, respiro, 0–4 ciascuno: utile negli intubati). Cercare fissazione e inseguimento visivo e resistenza all’apertura delle palpebre.',
          'Pupille puntiformi: oppioidi, colinergici (organofosfati), lesione pontina.',
          'Pupille dilatate reattive: lesione pretettale, simpaticomimetici (cocaina, amfetamine), allucinogeni.',
          'Anisocoria: compressione del III nell’erniazione uncale (midriasi dal lato della lesione); oppure farmaco locale (aerosol di ipratropio, collirio midriatico).',
          'Pupille dilatate fisse bilaterali: anossia globale, compressione bilaterale del III, morte encefalica; ma anche barbiturici, atropina e anticolinergici, ipotermia. Pupille intermedie fisse: lesione mesencefalica.',
          'Pupille reattive con riflessi del tronco conservati in coma profondo: causa metabolica o tossica più probabile.',
          'Riflessi del tronco: corneale, minaccia visiva, oculocefalico (non se rachide non sicuro), tosse e deglutizione. Deviazione coniugata dello sguardo: verso la lesione emisferica (o lontano da un focus critico); deviazione sghemba (skew) o sguardo non coniugato: tronco.',
          'Motilità: distinguere risposte finalizzate (localizza, allontana la mano, cerca il tubo) da riflesse (retrazione, flessione anomala, estensione). Asimmetria = lesione focale. Mioclonie multifocali: metabolico, anossico, tossico (anche serotoninergico, litio).',
          'Respiro: Cheyne-Stokes = encefalopatia metabolica o lesione emisferica/diencefalica bilaterale; iperpnea profonda (Kussmaul) = acidosi metabolica (chetoacidosi, alcoli tossici, salicilati, uremia); apneusi = ponte; respiro atassico a grappoli = giunzione ponto-bulbare; apnea = bulbo.',
          'Segni meningei (assenti nel coma profondo), fundus o ecografia della guaina del nervo ottico (> 5,5–6 mm: ipertensione endocranica), asterixis e mioclono nei comi metabolici.',
        ],
      },
      {
        titolo: 'Erniazione',
        punti: [
          'Segni: peggioramento della coscienza con midriasi omolaterale e emiparesi controlaterale (uncale), postura in estensione, triade di Cushing (ipertensione, bradicardia, respiro irregolare: tardiva e spesso incompleta).',
          'Subito (livello 0): testa a 30–45° e in asse, collare non stretto, SpO₂ > 94%, normotermia, analgesia e sedazione, correggere l’iponatriemia; TC appena possibile.',
          'Osmoterapia (livello 1): mannitolo 18% 0,5–1 g/kg = 200–400 mL ev in 5–15 min, anche da vena periferica, ripetibile ogni 4–6 h; oppure soluzione ipertonica in bolo (efficacia equivalente): con le fiale del PS, SF 100 mL + 3 fiale da 10 mL di NaCl 2 mEq/mL (≈ 130 mL al 3,4%). Sodio da tenere < 160.',
          'CO₂: PaCO₂ 35–38 al livello 1; ipocapnia lieve (PaCO₂ 32–35) solo come ponte se l’erniazione persiste; evitare iperventilazioni più profonde (ischemia).',
          'Pressione di perfusione cerebrale 60–70: niente ipotensione.',
          'Steroide (desametasone) solo per edema vasogenico: tumori, ascessi, meningite batterica o tubercolare, malattie infiammatorie; non nell’ictus, nell’emorragia o nel trauma.',
          'Idrocefalo acuto o ematoma chirurgico: neurochirurgo di Careggi subito (derivazione ventricolare, evacuazione).',
        ],
      },
      {
        titolo: 'Imaging',
        punti: [
          'TC encefalo senza contrasto in urgenza in ogni coma con sospetta causa strutturale o con causa non chiara, appena stabilizzato.',
          'Esordio improvviso, segni di tronco (pupille, sguardo, riflessi asimmetrici, skew, postura), vertigine o diplopia prima del coma: angio-TC dei vasi intra- ed extracranici subito. Basilare iperdensa alla TC diretta = sospetta occlusione.',
          'Occlusione basilare (ESO-ESMINT 2024): trombectomia entro 24 h dall’ultima volta visto bene se NIHSS ≥ 10; trombolisi anche oltre 4,5 h e fino a 24 h (consenso di esperti) se non controindicata; nessuna riperfusione se l’ischemia del tronco è già estesa. Neurologo e Careggi senza aspettare.',
          'La TC può essere normale nell’ischemia precoce, nell’ischemia del tronco, nell’infarto talamico bilaterale (arteria di Percheron), nelle encefaliti e in tutti i comi tossico-metabolici.',
          'Sospetta infezione del SNC: TC anche con contrasto (ascesso, empiema, idrocefalo, infarti da vasculite).',
          'RM encefalo (diffusione) se la causa resta incerta: ischemia del tronco, encefalite, Wernicke, PRES, mielinolisi osmotica, encefalopatia anossica.',
        ],
      },
      {
        titolo: 'Esami',
        punti: [
          'Glicemia, EGA (pH, PaCO₂, lattati, COHb, MetHb, gap anionico dato dall’emogas), Na, K, Ca, Mg, P, creatinina, urea, transaminasi, bilirubina, ammonio, emocromo, PT/INR, aPTT, fibrinogeno, CK.',
          'Tossicologia: etanolemia, paracetamolo e salicilati, tossicologico urinario. Molti tossici non compaiono (fentanili, GHB, gran parte dei farmaci): un tossicologico negativo non esclude. Livelli di antiepilettici, litio, digossina se assunti.',
          'Acidosi con gap anionico alto e lattati non sufficienti a spiegarla: osmolalità misurata e gap osmolare (alcoli tossici), chetoni.',
          'TSH e fT4, cortisolo (prima dell’idrocortisone se non ritarda), test di gravidanza nelle donne in età fertile.',
          'Infezione: emocolture, urine, PCR, procalcitonina; RX torace.',
          'ECG: QRS > 100 ms e R in aVR (bloccanti dei canali del sodio, triciclici), QT lungo, bradicardie, segni di iperkaliemia.',
        ],
      },
      {
        titolo: 'TC negativa: cause tossiche',
        punti: [
          'Sindrome tossica dall’esame: pupille, FC, PA, temperatura, cute (secca o sudata), peristalsi, tono e riflessi (scheda Sindromi tossiche). CAV di Firenze per ogni sospetto.',
          'Oppioidi: miosi, bradipnea → naloxone; controllare i cerotti; durata del naloxone inferiore a quella di metadone e rilascio prolungato.',
          'Sedativo-ipnotici, alcol, GHB: coma con parametri conservati, risveglio spesso brusco (GHB). Alcol: non attribuire il coma all’etanolo senza aver escluso trauma, ipoglicemia, altre sostanze; se non migliora come atteso, TC.',
          'Antidepressivi triciclici: QRS largo, midriasi, convulsioni, ipotensione → bicarbonato.',
          'Ipoglicemizzanti: recidive per ore (sulfaniluree, insuline lente) → octreotide, osservazione lunga.',
          'Monossido: O₂ 100%, COHb; iperbarica da valutare. Cianuro e idrogeno solforato (odore di uova marce): idrossocobalamina. Asfissianti semplici (CO₂, azoto, elio in ambiente chiuso): O₂ 100%.',
          'Metaemoglobinemia (dapsone, anestetici locali topici, nitriti): SpO₂ ≈ 85%, MetHb all’emogas → blu di metilene 1–2 mg/kg ev tramite CAV.',
          'Alcoli tossici (metanolo, glicole etilenico): acidosi con gap anionico alto e gap osmolare → fomepizolo tramite CAV, nefrologo per dialisi.',
          'Salicilati: iperpnea, acidosi mista, ipertermia, edema polmonare; litio, valproato (iperammoniemia), antipsicotici e serotoninergici (ipertermia, rigidità, clono): PDTA dedicati.',
        ],
      },
      {
        titolo: 'TC negativa: cause metaboliche ed endocrine',
        punti: [
          'Ipoglicemia (anche dopo correzione il risveglio può tardare) e iperglicemia grave: chetoacidosi o stato iperosmolare → liquidi e insulina (PDTA chetoacidosi).',
          'Iponatriemia con vomito, convulsioni o coma: NaCl 3% 150 mL in 20 min, ripetibile 2 volte, fino a +5 mmol/L (PDTA iponatriemia). Ipernatriemia grave: acqua libera lentamente.',
          'Ipercalcemia (poliuria, stipsi, insufficienza renale; pensare a neoplasia): liquidi isotonici, bisfosfonato, calcitonina.',
          'Uremia: trattare l’iperkaliemia, emodialisi. Encefalopatia epatica (asterixis, ittero, ascite): lattulosio o rifaximina, cercare sepsi, sanguinamento digestivo, peritonite batterica spontanea.',
          'Iperammoniemia senza cirrosi: valproato, chirurgia bariatrica, difetti del ciclo dell’urea, shunt porto-sistemici → ammonio, L-carnitina (Carnitene) se valproato, emodialisi se molto alta.',
          'Ipercapnia (BPCO, obesità-ipoventilazione, oppioidi, malattie neuromuscolari): PaCO₂ alta con acidosi → ventilazione.',
          'Crisi tireotossica (febbre, tachicardia, FA, diarrea): propranololo, tionamide, idrocortisone. Coma mixedematoso (ipotermia, bradicardia, iponatriemia, edemi): levotiroxina ev + idrocortisone 100 mg ev.',
          'Insufficienza surrenalica: ipotensione, ipoglicemia, iponatriemia, iperkaliemia → idrocortisone 100 mg ev.',
          'Sepsi: l’encefalopatia può essere il primo segno, soprattutto nell’anziano → lattati, colture, antibiotico entro 1 h.',
          'Colpo di calore (ipertermia con encefalopatia, dopo sforzo o in anziano esposto): raffreddamento immediato. Ipotermia: riscaldamento, attenzione alle aritmie.',
        ],
      },
      {
        titolo: 'TC negativa: cause neurologiche',
        punti: [
          'Stato di male non convulsivo: 8% dei comatosi senza segni clinici di crisi (Towne 2000); 5% dei pazienti di PS con alterazione della coscienza (Zehtabchi 2013).',
          'Sospettarlo se: crisi all’esordio senza ripresa progressiva della coscienza, epilessia nota, lesione cerebrale acuta o neurochirurgia recente, sepsi, coma non spiegato; mioclonie sottili di palpebre, viso o dita, nistagmo, deviazione dello sguardo, automatismi, coscienza fluttuante.',
          'EEG urgente (neurologo). Se l’EEG non è disponibile in tempi brevi e il sospetto è alto, decidere con il neurologo il trattamento come stato di male; il miglioramento dopo benzodiazepina sostiene la diagnosi, l’assenza di miglioramento non la esclude.',
          'Stato post-critico: deficit focali transitori (paralisi di Todd); un post-critico che non migliora è uno stato di male fino a EEG.',
          'Encefaliti (infettive o autoimmuni): febbre o esordio subacuto con disturbi psichiatrici, crisi, discinesie orofacciali → aciclovir, rachicentesi, RM, EEG.',
          'PRES: ipertensione grave, eclampsia o puerperio, immunosoppressori, chemioterapia, insufficienza renale; cefalea, disturbi visivi, crisi → RM, riduzione della PA (PDTA emergenza ipertensiva), magnesio in gravidanza.',
          'Ischemia del tronco con TC negativa: non esclusa senza angio-TC o RM; discinesie orofacciali e posture del tronco possono sembrare crisi.',
          'Mielinolisi osmotica (correzione rapida di iponatriemia, alcol, malnutrizione) e encefalopatia anossica (arresto, asfissia, impiccamento): anamnesi e RM.',
        ],
      },
      {
        titolo: 'Rachicentesi',
        punti: [
          'Quando: sospetta infezione del SNC, encefalite, malattia infiammatoria o neoplastica meningea; sospetta ESA oltre le 24 h con TC negativa (ENLS).',
          'Prima: TC che escluda effetto massa e segni di ipertensione endocranica; piastrine e coagulazione adeguate. L’antibiotico non si ritarda per la puntura.',
          'Misurare la pressione di apertura; liquor per cellule, proteine, glucosio con glicemia contemporanea, Gram e colture, PCR multiplex (HSV, VZV, enterovirus), xantocromia se ESA.',
        ],
      },
      {
        titolo: 'Falsi comi',
        punti: [
          'Locked-in (occlusione basilare, lesione ventrale del ponte): paziente sveglio e cosciente, tetraplegico e anartrico; conservati ammiccamento e movimenti verticali degli occhi. Chiedere sempre: «guardi in alto», «chiuda gli occhi due volte».',
          'Non responsività psicogena (diagnosi solo dopo aver escluso cause organiche): resistenza attiva all’apertura delle palpebre, occhi che ruotano verso l’alto o evitano l’esaminatore, braccio lasciato cadere sul viso che lo evita, tono e riflessi normali, nistagmo conservato al test calorico.',
          'Catatonia (mutismo, rigidità, flessibilità cerea, fissità dello sguardo, parametri spesso normali): lorazepam 2 mg ev (½ fiala da 4 mg/1 mL) come test, psichiatra; escludere sindrome maligna da neurolettici ed encefalite autoimmune.',
          'Abulia e mutismo acinetico (lesioni frontali bilaterali, idrocefalo): occhi aperti, segue con lo sguardo, non avvia movimenti né parola.',
        ],
      },
      {
        titolo: 'Destinazione e consegna',
        punti: [
          'Causa strutturale: neurologo, neurochirurgo o neuroradiologo interventista; trasferimento a Careggi per neurochirurgia e trombectomia.',
          'Intubato, instabile o con causa non trattabile in PS: rianimazione.',
          'Intossicazione con coma in risoluzione, vie aeree protette e parametri stabili: osservazione monitorata in PS o OBI secondo la durata d’azione della sostanza; poi valutazione psichiatrica se intenzionale.',
          'Causa metabolica corretta con ripresa completa: ricovero in area medica secondo la causa.',
          'Da riferire nella consegna (ENLS): presentazione e ora dell’ultima volta visto bene; anamnesi, farmaci e sostanze; esame neurologico peggiore, migliore e attuale (GCS per componenti, FOUR, pupille); glicemia, emogas, funzione renale ed epatica e esami in attesa (livelli di farmaci, colture); imaging, EEG e liquor; terapie fatte e risposta; familiare o persona di riferimento per le decisioni.',
        ],
      },
    ],
    aggiornamenti: [
      { data: OGGI, testo: 'Creato su richiesta di EB. Struttura ENLS 6.0 (coma e ipertensione endocranica, 2024), integrata con gli schemi del manuale salvati da EB: tabella delle cause metaboliche e tossiche con terapia, e algoritmo con biforcazione «segni di tronco» → TC + angio-TC. Aggiunti NICO (vie aeree), ESO-ESMINT 2024 (basilare), EFNS (Wernicke).' },
      { data: '2024-08-01', testo: 'ENLS 6.0: angio-TC nel sospetto di ictus o trombosi basilare; RM, EEG e rachicentesi se l’incertezza persiste; PaCO₂ 35–38 nel primo livello dell’ipertensione endocranica, ipocapnia lieve solo dopo.' },
      { data: '2024-05-01', testo: 'ESO-ESMINT, occlusione basilare: trombectomia entro 24 h con NIHSS ≥ 10; trombolisi fino a 24 h per consenso di esperti.', link: { etichetta: 'PubMed 38752743', url: 'https://pubmed.ncbi.nlm.nih.gov/38752743/' } },
      { data: '2023-11-29', testo: 'NICO (JAMA): negli intossicati con GCS < 9 senza indicazioni immediate, la strategia senza intubazione di routine migliora gli esiti; la regola «GCS 8, intuba» non vale per questi pazienti.' },
    ],
  },
]

export const ALG_COMA: Alg = {
  coma: {
    titolo: 'Algoritmo coma indifferenziato',
    nota: 'ENLS 6.0 2024 + schemi salvati da EB. Adulto 70 kg, PS di Prato.',
    nodi: [
      { tipo: 'avvio', titolo: 'Non risponde, non si risveglia', righe: ['Voce → tatto → dolore (letto ungueale, sopracciglio, angolo della mandibola).', 'Ora dell’ultima volta visto bene.'] },
      {
        tipo: 'checklist', titolo: 'Primi 5 minuti, insieme', tempo: '0–5 min', vedi: 'Primi minuti',
        righe: ['Circolo, vie aeree, respiro; rachide se trauma possibile', 'O₂ per SpO₂ 94–98%, monitor, ECG', '2 accessi venosi + prelievo completo', 'Glicemia capillare', 'Temperatura centrale', 'EGA: lattati, COHb, MetHb, PaCO₂', 'Cerotti, punture, traumi, alito, porpora'],
      },
      {
        tipo: 'terapia', titolo: 'Correggere subito', vedi: 'Cause da correggere subito',
        righe: [
          'Glicemia < 70: glucosio 33% 50 mL ev (5 fiale).',
          'Alcol o malnutrizione: tiamina (Benerva) 100–200 mg ev prima, senza ritardare il glucosio; Wernicke: 500 mg ev.',
          'Miosi + bradipnea: naloxone 0,04–0,1 mg ev a boli fino a FR ≥ 10. Flumazenil no.',
          'Febbre, rigidità, petecchie: emocolture → ceftriaxone 2 g + desametasone 10 mg ev subito.',
          'Convulsioni: diazepam 10 mg ev.',
          'CO o incendio: O₂ 100% (± idrossocobalamina 5 g).',
          'T < 32 o > 40 °C: riscaldare o raffreddare.',
        ],
        vai: [{ etichetta: 'Ipoglicemia', to: '/linee-guida/ipoglicemia' }, { etichetta: 'Oppioidi', to: '/linee-guida/oppioidi-benzodiazepine' }, { etichetta: 'Antibiotici: meningite', to: '/antibiotici?apri=meningite' }],
      },
      { tipo: 'decisione', titolo: 'Si sveglia?' },
      {
        tipo: 'rami', rami: [
          { etichetta: 'Sì', tono: 'si', nodi: [{ tipo: 'esito', titolo: 'Trattare la causa e osservare', righe: ['Naloxone: recidive (dura meno di molti oppioidi).', 'Ipoglicemia da sulfaniluree: recidive per ore.', 'Cercare comunque trauma e co-ingestioni.'] }], fine: 'osservazione' },
          { etichetta: 'No', tono: 'no', nodi: [] },
        ],
      },
      { tipo: 'decisione', titolo: 'Vie aeree: serve intubare?', vedi: 'Vie aeree', righe: ['GCS ≤ 8 da solo non basta.'] },
      {
        tipo: 'rami', rami: [
          {
            etichetta: 'Sì', tono: 'no', nodi: [{
              tipo: 'allarme', titolo: 'Sequenza rapida',
              righe: ['SpO₂ < 90% in O₂, ipercapnia, vomito/inalazione, convulsioni, shock, erniazione, trauma cranico, lesione cerebrale.', 'Prima: annotare pupille, tronco, motilità.', 'Evitare ipotensione e ipossia; poi PaCO₂ 35–40.'],
              vai: [{ etichetta: 'Sedazione: intubazione', to: '/sedazione?apri=intubazione' }],
            }],
          },
          { etichetta: 'No (es. intossicazione, respiro valido)', tono: 'si', nodi: [{ tipo: 'passo', titolo: 'Posizione laterale e osservazione', righe: ['Aspiratore pronto, SpO₂ continua, rivalutazione frequente (NICO).', 'Non vale con farmaci cardiotropi, convulsioni, lesione cerebrale.'] }] },
        ],
      },
      {
        tipo: 'checklist', titolo: 'Esame neurologico in 2 minuti', vedi: 'Esame neurologico del coma',
        righe: ['GCS per componenti (M) o FOUR', 'Pupille: diametro, reattività, simmetria', 'Corneale, oculocefalico, tosse', 'Sguardo: deviato, sghembo', 'Motilità: finalizzata, riflessa, asimmetrica', 'Respiro: Kussmaul, Cheyne-Stokes, atassico', 'Segni meningei, asterixis, mioclonie', 'Ordini semplici: «guardi in alto» (locked-in)'],
        vai: [{ etichetta: 'GCS', to: '/calcolatori?apri=gcs' }, { etichetta: 'Sindromi tossiche', to: '/linee-guida/tossicologia' }],
      },
      { tipo: 'decisione', titolo: 'Segni di erniazione?', righe: ['Midriasi monolaterale nuova, estensione, Cushing, rapido peggioramento.'], vedi: 'Erniazione' },
      {
        tipo: 'rami', rami: [
          {
            etichetta: 'Sì', tono: 'no', nodi: [{
              tipo: 'allarme', titolo: 'Codice cervello', tempo: 'subito',
              righe: ['Testa 30–45° in asse, SpO₂ > 94%, niente ipotensione.', 'Mannitolo 18% 200–400 mL ev in 5–15 min (0,5–1 g/kg) o NaCl ipertonica in bolo.', 'PaCO₂ 32–35 solo come ponte.', 'TC subito; neurochirurgo di Careggi.'],
            }],
          },
          { etichetta: 'No', tono: 'si', nodi: [] },
        ],
      },
      { tipo: 'decisione', titolo: 'Esordio improvviso o segni di tronco?', righe: ['Pupille o sguardo anomali, riflessi asimmetrici, skew, postura; vertigine o diplopia prima.'], vedi: 'Imaging' },
      {
        tipo: 'rami', rami: [
          {
            etichetta: 'Sì', tono: 'no', nodi: [{
              tipo: 'allarme', titolo: 'TC + angio-TC subito', righe: ['Occlusione basilare: trombectomia entro 24 h se NIHSS ≥ 10; trombolisi se non controindicata.', 'Neurologo; trasferimento a Careggi.'],
              vai: [{ etichetta: 'Codice ictus', to: '/linee-guida/ictus' }, { etichetta: 'NIHSS', to: '/calcolatori?apri=nihss' }],
            }],
          },
          { etichetta: 'No', tono: 'neutro', nodi: [{ tipo: 'passo', titolo: 'TC encefalo senza contrasto', righe: ['In ogni coma senza causa evidente.', 'Trauma: anche rachide cervicale.', 'Sospetta infezione: anche con contrasto.'] }] },
        ],
      },
      { tipo: 'decisione', titolo: 'Causa strutturale alla TC?' },
      {
        tipo: 'rami', rami: [
          {
            etichetta: 'Sì', tono: 'no', nodi: [{
              tipo: 'allarme', titolo: 'Specialista e cura della causa', righe: ['Emorragia, ESA, ischemia, ematoma, idrocefalo, ascesso, tumore.', 'Protezione cerebrale: SpO₂, PA, glicemia, Na, temperatura.', 'Neurochirurgia a Careggi; rianimazione.'],
              vai: [{ etichetta: 'Emorragia cerebrale', to: '/linee-guida/emorragia-cerebrale' }, { etichetta: 'ESA', to: '/linee-guida/esa' }, { etichetta: 'Trauma cranico', to: '/linee-guida/trauma-cranico' }],
            }],
            fine: 'specialista e rianimazione',
          },
          {
            etichetta: 'No', tono: 'si', nodi: [{
              tipo: 'checklist', titolo: 'Cercare tra le cause non strutturali',
              righe: ['Tossici: sindrome tossica, ECG, CAV', 'Metabolici: Na, Ca, NH₃, urea, PaCO₂, glicemia', 'Endocrini: TSH, cortisolo → idrocortisone', 'Infezione: colture, rachicentesi, aciclovir', 'Stato di male non convulsivo: EEG', 'PRES: PA, RM', 'Wernicke: tiamina 500 mg ev', 'Temperatura: colpo di calore, ipotermia'],
              vai: [{ etichetta: 'Stato di male', to: '/linee-guida/stato-di-male' }, { etichetta: 'Iponatriemia', to: '/linee-guida/iponatriemia' }, { etichetta: 'Meningite', to: '/linee-guida/meningite' }, { etichetta: 'Emergenza ipertensiva', to: '/linee-guida/emergenza-ipertensiva' }],
            }],
          },
        ],
      },
      { tipo: 'decisione', titolo: 'Causa ancora incerta?', righe: ['La TC non esclude ischemia del tronco, encefalite, crisi, tossici.'], vedi: 'TC negativa: cause neurologiche' },
      { tipo: 'passo', titolo: 'Secondo livello', righe: ['Angio-TC (se non fatta) o RM con diffusione.', 'EEG urgente.', 'Rachicentesi dopo TC, se non controindicata.', 'Escludere falsi comi: locked-in, psicogeno, catatonia.'], vedi: 'Falsi comi' },
      { tipo: 'esito', titolo: 'Destinazione', righe: ['Rianimazione se intubato o instabile.', 'Osservazione monitorata se tossico in risoluzione.', 'Consegna: ultima volta visto bene, esame peggiore e attuale, terapie, familiare di riferimento.'], vedi: 'Destinazione e consegna' },
    ],
  },
}
