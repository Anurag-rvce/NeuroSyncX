import { useMemo, useRef, useState, type ChangeEvent } from "react";

type Tab = "overview" | "summary" | "quiz" | "notes" | "map" | "settings";
type QuizQuestion = { prompt: string; answer: string; choices: string[]; explanation: string };

const samples = {
  "Photosynthesis": `Photosynthesis converts light energy into chemical energy in plants, algae and some bacteria. Chlorophyll in the thylakoid membranes absorbs mainly red and blue light. During the light-dependent reactions, water is split by photolysis, releasing oxygen, protons and electrons. The electron transport chain helps create a proton gradient that drives ATP synthase. NADP+ is reduced to NADPH. In the Calvin cycle, carbon dioxide is fixed by RuBisCO and reduced using ATP and NADPH to form triose phosphate. Some triose phosphate is used to regenerate RuBP, while the remainder contributes to carbohydrate synthesis.`,
  "Mechanics & Gravity": `Newton's first law states that an object remains at rest or in uniform motion unless acted on by a net external force. Newton's second law relates net force, mass and acceleration: F = ma. Newton's third law states that forces occur in equal and opposite pairs acting on different bodies. Universal gravitation gives F = Gm1m2/r². Near Earth's surface, weight is W = mg. Gravitational potential energy near the surface is U = mgh. Momentum is p = mv and impulse equals the change in momentum.`,
  "Database & ACID": `A database transaction is a logical unit of work. Atomicity means all operations in a transaction happen or none do. Consistency means a transaction preserves database rules and constraints. Isolation means concurrent transactions behave as though executed in a controlled serial order. Durability means committed changes survive failures. A primary key uniquely identifies a row. A foreign key references a candidate key in another table. Normalization reduces redundancy and update anomalies.`
} as const;

const stopWords = new Set("the a an and or but of to in on for with by from is are was were be been being this that these those it its as at into during using mainly some while remainder their they them which".split(" "));
const words = (text: string) => text.toLowerCase().match(/[a-z][a-z0-9+-]*/g) ?? [];
const titleCase = (s: string) => s.replace(/\b[a-z]/g, (m) => m.toUpperCase());

function deriveSummary(source: string) {
  const sentences = source.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s.length > 35);
  const ranked = sentences.map((sentence, index) => {
    const tokens = words(sentence).filter((w) => !stopWords.has(w));
    const score = tokens.length + (/\b(is|means|states|defined|converts|occurs|gives|requires)\b/i.test(sentence) ? 5 : 0);
    return { sentence, index, score };
  }).sort((a, b) => b.score - a.score);
  const keyPoints = ranked.slice(0, Math.min(5, ranked.length)).sort((a, b) => a.index - b.index).map((x) => x.sentence);
  const formulaMatches = source.match(/[^.!?\n]*(?:[=≈≤≥→↔]|\\frac|\\sqrt)[^.!?\n]*/g) ?? [];
  const frequency = new Map<string, number>();
  words(source).filter((w) => w.length > 4 && !stopWords.has(w)).forEach((w) => frequency.set(w, (frequency.get(w) ?? 0) + 1));
  const terms = [...frequency.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([term]) => term);
  return { brief: keyPoints[0] ?? "Add a few paragraphs of course material to generate a structured revision brief.", keyPoints, formulas: [...new Set(formulaMatches.map((x) => x.trim()))].slice(0, 8), terms };
}

function makeQuestions(source: string): QuizQuestion[] {
  const sentences = source.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s.length > 45);
  const candidates = sentences.map((sentence) => {
    const tokens = words(sentence).filter((w) => w.length > 5 && !stopWords.has(w));
    const answer = [...tokens].sort((a, b) => b.length - a.length)[0];
    return answer ? { sentence, answer } : null;
  }).filter((x): x is { sentence: string; answer: string } => Boolean(x));
  return candidates.slice(0, 10).map(({ sentence, answer }, i, all) => {
    const prompt = sentence.replace(new RegExp(`\\b${answer}\\b`, "i"), "________");
    const distractors = all.map((x) => x.answer).filter((x) => x !== answer).slice(0, 3);
    const choices = [answer, ...distractors].sort((a, b) => (a.length + i) % 7 - (b.length + i) % 7);
    return { prompt, answer, choices: [...new Set(choices)].slice(0, 4), explanation: sentence };
  });
}

function readFile(file: File): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase();
  if (["txt", "md", "csv"].includes(ext ?? "") || file.type.startsWith("text/")) return file.text();
  return Promise.reject(new Error("This native Learning Lab currently reads TXT, Markdown and CSV. PDF/DOCX/OCR parsing needs the document-processing service; the original Edu AI HTML prototype used browser-loaded PDF.js and Mammoth libraries."));
}

export default function LearningLab() {
  const [tab, setTab] = useState<Tab>("overview");
  const [level, setLevel] = useState("Undergraduate");
  const [course, setCourse] = useState("Computer Science & Engineering");
  const [materialTitle, setMaterialTitle] = useState("Untitled study material");
  const [source, setSource] = useState("");
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState("");
  const [profileName, setProfileName] = useState(() => localStorage.getItem("nsx-learning-name") ?? "Learner");
  const [difficulty, setDifficulty] = useState("Medium");
  const [questionCount, setQuestionCount] = useState(5);
  const fileInput = useRef<HTMLInputElement>(null);

  const summary = useMemo(() => deriveSummary(source), [source]);
  const questions = useMemo(() => makeQuestions(source).slice(0, questionCount), [source, questionCount]);
  const score = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
  const mastery = questions.length ? Math.round((score / questions.length) * 100) : 0;
  const concepts = summary.terms.slice(0, 8);

  const loadText = (text: string, title: string) => {
    setSource(text);
    setMaterialTitle(title);
    setAnswers({});
    setQuizIndex(0);
    setShowResult(false);
    setError("");
    setTab("overview");
  };

  const onFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;
    try {
      const texts = await Promise.all(files.map(readFile));
      loadText(texts.join("\n\n"), files.map((f) => f.name).join(", "));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not read this file.");
    } finally {
      event.target.value = "";
    }
  };

  const startQuiz = () => {
    setAnswers({});
    setQuizIndex(0);
    setShowResult(false);
    setTab("quiz");
  };

  const nav: { id: Tab; label: string; icon: string }[] = [
    { id: "overview", label: "Workspace", icon: "⌂" },
    { id: "summary", label: "Smart summary", icon: "▤" },
    { id: "quiz", label: "Adaptive quiz", icon: "◎" },
    { id: "notes", label: "Super Notes", icon: "✦" },
    { id: "map", label: "Concept map", icon: "⌘" },
    { id: "settings", label: "Profile", icon: "⚙" },
  ];

  const card = "rounded-2xl border border-[#293654] bg-[#10182a] p-5 shadow-[0_16px_45px_#03071238]";
  const button = "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#405174] bg-[#18243b] px-4 py-2 text-sm font-semibold text-[#dce8ff] transition hover:border-[#7bdfff] hover:bg-[#1d2c49]";
  const primary = "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-[#9deaff]/70 bg-gradient-to-r from-[#6ee7f9] to-[#b8a7ff] px-4 py-2 text-sm font-bold text-[#081326] transition hover:brightness-110 disabled:opacity-40";

  return (
    <section id="learning" aria-labelledby="learning-title" className="border-y border-[#303858] bg-[#090e1c] text-[#e8efff]">
      <div className="mx-auto max-w-[1280px] px-4 py-9 sm:px-8 sm:py-11 xl:px-12">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold tracking-[.16em] text-[#b8a8ff]"><span className="h-px w-5 bg-[#b8a8ff]" /> NEUROSYNC / LEARNING SYSTEM</p>
            <h2 id="learning-title" className="font-display text-4xl font-bold tracking-[-.045em] text-[#f0f3ff] sm:text-[46px]">Learning <span className="text-[#9de9ff]">Lab</span></h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#b7c4df] sm:text-base">A native NeuroSync workspace for turning course material into focused revision and retrieval practice.</p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-[#33415f] bg-[#111a2e] px-3 py-2 text-xs text-[#b9c8e4]"><span className="size-2 rounded-full bg-[#72e6c2] shadow-[0_0_12px_#72e6c2]" /> LOCAL STUDY ENGINE</div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-[#293654] bg-[#0d1424] p-3">
            <div className="mb-3 px-3 pt-2"><p className="font-mono text-[10px] tracking-[.16em] text-[#8394b5]">LEARNING CONSOLE</p><p className="mt-1 text-sm font-semibold text-white">{profileName}</p></div>
            <nav aria-label="Learning Lab sections" className="grid grid-cols-2 gap-1 lg:grid-cols-1">
              {nav.map((item) => <button key={item.id} onClick={() => setTab(item.id)} aria-current={tab === item.id ? "page" : undefined} className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-left text-sm font-medium transition ${tab === item.id ? "border border-[#526a9b] bg-[#1a2945] text-[#9cecff]" : "text-[#aab8d2] hover:bg-[#172238] hover:text-white"}`}><span className="w-5 text-center text-base">{item.icon}</span>{item.label}</button>)}
            </nav>
            <div className="mt-4 border-t border-[#283653] px-3 pt-4">
              <p className="font-mono text-[10px] tracking-[.14em] text-[#8292b1]">STUDY PROFILE</p>
              <p className="mt-2 text-xs text-[#c4d0e7]">{level}</p><p className="mt-1 text-xs leading-relaxed text-[#8fa0c0]">{course}</p>
            </div>
          </aside>

          <div className="min-w-0">
            {error && <div role="alert" className="mb-4 rounded-xl border border-[#a75d78] bg-[#3a1d32] p-3 text-sm text-[#ffd8e5]">{error}</div>}

            {tab === "overview" && <div className="space-y-5">
              <div className="grid gap-3 sm:grid-cols-3">
                {[["01", "Study material", source ? "Loaded" : "Waiting for input"], ["02", "Key concepts", String(concepts.length)], ["03", "Quiz questions", String(questions.length)]].map(([n, label, value]) => <div key={label} className={card}><p className="font-mono text-xs text-[#8292b1]">{n} / {label}</p><p className="mt-3 text-xl font-bold text-white">{value}</p></div>)}
              </div>
              <div className={card}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><p className="font-mono text-[10px] tracking-[.15em] text-[#91a4c8]">MULTI-MODAL INGESTION</p><h3 className="mt-1 text-xl font-bold text-white">Bring your course material</h3><p className="mt-1 text-sm text-[#9eacc9]">Paste lecture notes or import text-based files. Your content stays in this browser session.</p></div><span className="rounded-lg border border-[#3c4c70] px-3 py-2 text-xs text-[#9eeaff]">LOCAL-FIRST</span></div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button className={`${button} justify-start`} onClick={() => fileInput.current?.click()}>＋ Upload TXT / MD / CSV</button>
                  <button className={`${button} justify-start`} onClick={() => { const sample = Object.entries(samples)[0]; loadText(sample[1], sample[0]); }}>✦ Load a sample lesson</button>
                  <input ref={fileInput} type="file" accept=".txt,.md,.csv,text/*" multiple className="hidden" onChange={onFiles} />
                </div>
                <label className="mt-5 block text-xs font-semibold uppercase tracking-[.12em] text-[#9baccb]" htmlFor="learning-material-title">Material title</label>
                <input id="learning-material-title" value={materialTitle} onChange={(e) => setMaterialTitle(e.target.value)} className="mt-2 min-h-10 w-full rounded-lg border border-[#354362] bg-[#0b1220] px-3 text-sm text-white outline-none focus:border-[#82dfff]" />
                <label className="mt-4 block text-xs font-semibold uppercase tracking-[.12em] text-[#9baccb]" htmlFor="learning-source">Paste lecture notes or syllabus text</label>
                <textarea id="learning-source" value={source} onChange={(e) => setSource(e.target.value)} placeholder="Paste your notes here… or load one of the sample lessons below." rows={9} className="mt-2 w-full resize-y rounded-xl border border-[#354362] bg-[#0b1220] p-4 text-sm leading-6 text-[#e1eaff] outline-none placeholder:text-[#647493] focus:border-[#82dfff]" />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-[#8292b1]">{words(source).length} words · {source.length} characters</p><button className={primary} disabled={!source.trim()} onClick={() => setTab("summary")}>Analyze material →</button></div>
                <div className="mt-4 flex flex-wrap gap-2">{Object.entries(samples).map(([name, text]) => <button key={name} className={button} onClick={() => loadText(text, name)}>{name}</button>)}</div>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {[["Smart Summary", "Extract the highest-signal statements and formulas.", "summary"], ["Adaptive Quiz", "Turn key terms into quick recall questions.", "quiz"], ["Super Notes", "Build a compact exam revision sheet.", "notes"]].map(([name, desc, target]) => <button key={name} onClick={() => setTab(target as Tab)} className={`${card} text-left transition hover:border-[#78dfff]/70`}><p className="text-lg font-bold text-white">{name}</p><p className="mt-2 text-sm leading-relaxed text-[#9eacc9]">{desc}</p><p className="mt-4 text-xs font-semibold text-[#9eeaff]">OPEN MODULE →</p></button>)}
              </div>
            </div>}

            {tab === "summary" && <div className="space-y-4">
              <div className={card}><p className="font-mono text-[10px] tracking-[.15em] text-[#91a4c8]">01 / SMART SYNTHESIS</p><h3 className="mt-2 text-2xl font-bold text-white">Executive summary</h3><p className="mt-3 leading-7 text-[#c2cde2]">{source ? summary.brief : "Load or paste study material in Workspace to create your summary."}</p></div>
              <div className={card}><h4 className="font-semibold text-white">High-yield takeaways</h4><ol className="mt-3 space-y-3">{summary.keyPoints.map((point, i) => <li key={point} className="flex gap-3 text-sm leading-6 text-[#c2cde2]"><span className="font-mono text-[#91e8ff]">{String(i + 1).padStart(2, "0")}</span>{point}</li>)}</ol></div>
              <div className="grid gap-4 md:grid-cols-2"><div className={card}><h4 className="font-semibold text-white">Formula & equation scan</h4>{summary.formulas.length ? summary.formulas.map((f) => <p key={f} className="mt-3 rounded-lg bg-[#0b1220] p-3 font-mono text-sm text-[#a9eaff]">{f}</p>) : <p className="mt-3 text-sm text-[#8fa0c0]">No explicit equations detected in this text.</p>}</div><div className={card}><h4 className="font-semibold text-white">Key terminology</h4><div className="mt-3 flex flex-wrap gap-2">{summary.terms.map((term) => <span key={term} className="rounded-full border border-[#46547b] bg-[#1a2440] px-3 py-1 text-xs text-[#c8d5f3]">{term}</span>)}</div></div></div>
              <div className="flex flex-wrap gap-2"><button className={button} onClick={() => window.speechSynthesis?.speak(new SpeechSynthesisUtterance([summary.brief, ...summary.keyPoints].join(". ")))}>🔊 Read aloud</button><button className={button} onClick={() => navigator.clipboard?.writeText([summary.brief, ...summary.keyPoints].join("\n\n"))}>Copy summary</button><button className={button} onClick={() => window.print()}>Print / Save PDF</button></div>
              <p className="text-xs leading-relaxed text-[#8393b1]">This is an extractive, local summary based on the supplied text. It does not claim generative-AI reasoning or independently verify facts.</p>
            </div>}

            {tab === "quiz" && <div className="space-y-4">
              <div className={card}><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-mono text-[10px] tracking-[.15em] text-[#91a4c8]">02 / RETRIEVAL PRACTICE</p><h3 className="mt-1 text-2xl font-bold text-white">Adaptive diagnostic quiz</h3></div><div className="text-right text-xs text-[#9eacc9]">{questions.length} questions · {difficulty}</div></div>
                <div className="mt-4 flex flex-wrap items-center gap-3"><label className="text-xs text-[#aab8d2]">Questions <select value={questionCount} onChange={(e) => setQuestionCount(Number(e.target.value))} className="ml-2 rounded-md border border-[#405174] bg-[#0b1220] p-2 text-white"><option value={5}>5</option><option value={10}>10</option></select></label><label className="text-xs text-[#aab8d2]">Difficulty <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="ml-2 rounded-md border border-[#405174] bg-[#0b1220] p-2 text-white"><option>Easy</option><option>Medium</option><option>Hard</option></select></label></div>
              </div>
              {!source.trim() ? <div className={card}><p className="text-sm text-[#b7c4df]">Add study material first. Questions are derived from the sentences in your notes.</p><button className={`${button} mt-3`} onClick={() => setTab("overview")}>Go to Workspace</button></div> : !questions.length ? <div className={card}><p className="text-sm text-[#b7c4df]">Add a few more complete sentences to create quiz questions.</p></div> : showResult ? <div className={card}><p className="font-mono text-xs text-[#91a4c8]">SESSION COMPLETE</p><h3 className="mt-2 text-3xl font-bold text-white">{score} / {questions.length}</h3><p className="mt-1 text-[#9deaff]">{mastery}% score</p><div className="mt-5 space-y-3">{questions.map((q, i) => <div key={i} className="rounded-lg border border-[#33415f] p-3"><p className="text-sm font-semibold text-white">{i + 1}. {q.answer} — {answers[i] === q.answer ? "Correct" : "Review this concept"}</p><p className="mt-1 text-xs leading-relaxed text-[#a9b8d2]">{q.explanation}</p></div>)}</div><button className={`${primary} mt-5`} onClick={startQuiz}>Retake quiz</button></div> : <div className={card}><div className="flex justify-between text-xs text-[#9eacc9]"><span>QUESTION {quizIndex + 1} / {questions.length}</span><span>Answered {Object.keys(answers).length}</span></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#26334f]"><div className="h-full rounded-full bg-gradient-to-r from-[#69e3f5] to-[#a99cff]" style={{ width: `${((quizIndex + 1) / questions.length) * 100}%` }} /></div><h4 className="mt-6 text-lg font-semibold leading-7 text-white">{questions[quizIndex]?.prompt}</h4><div className="mt-5 grid gap-2">{questions[quizIndex]?.choices.map((choice, i) => <button key={choice} onClick={() => setAnswers((prev) => ({ ...prev, [quizIndex]: choice }))} className={`flex min-h-12 items-center gap-3 rounded-lg border px-4 text-left text-sm ${answers[quizIndex] === choice ? "border-[#83e5ff] bg-[#1b3650] text-white" : "border-[#354362] bg-[#0c1424] text-[#c5d1e8] hover:border-[#6682b3]"}`}><span className="font-mono text-xs text-[#8fa0c0]">{String.fromCharCode(65 + i)}</span>{choice}</button>)}</div><div className="mt-6 flex justify-between gap-2"><button className={button} disabled={quizIndex === 0} onClick={() => setQuizIndex((n) => n - 1)}>Previous</button><button className={primary} disabled={!answers[quizIndex]} onClick={() => quizIndex === questions.length - 1 ? setShowResult(true) : setQuizIndex((n) => n + 1)}>{quizIndex === questions.length - 1 ? "Finish quiz" : "Next question →"}</button></div></div>}
            </div>}

            {tab === "notes" && <div className="space-y-4">
              <div className={card}><p className="font-mono text-[10px] tracking-[.15em] text-[#91a4c8]">03 / EXAM REVISION</p><h3 className="mt-2 text-2xl font-bold text-white">Super Notes</h3><p className="mt-1 text-sm text-[#9eacc9]">A compact, printable revision sheet from your material.</p></div>
              <div className="grid gap-4 md:grid-cols-2">{[["⚡ 60-second cram", summary.keyPoints.slice(0, 3)], ["💡 Memory hooks", summary.terms.slice(0, 6).map((t) => titleCase(t))], ["⚠️ Concepts to revisit", summary.terms.slice(-4).map((t) => `Review ${t}`)], ["📐 Formula bank", summary.formulas]].map(([heading, items]) => <div key={String(heading)} className={card}><h4 className="font-semibold text-white">{heading as string}</h4><ul className="mt-3 space-y-2 text-sm leading-6 text-[#c2cde2]">{(items as string[]).length ? (items as string[]).map((x) => <li key={x}>• {x}</li>) : <li className="text-[#8292b1]">No content detected yet.</li>}</ul></div>)}</div>
              <button className={button} onClick={() => window.print()}>⬇ Export printable cheat sheet</button>
            </div>}

            {tab === "map" && <div className="space-y-4">
              <div className={card}><p className="font-mono text-[10px] tracking-[.15em] text-[#91a4c8]">04 / KNOWLEDGE TOPOLOGY</p><h3 className="mt-2 text-2xl font-bold text-white">Concept map</h3><p className="mt-1 text-sm text-[#9eacc9]">Select a concept to inspect its context in the source material.</p></div>
              <div className={`${card} relative overflow-hidden`}><div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(#637ba8 1px,transparent 1px)", backgroundSize: "22px 22px" }} /><div className="relative flex min-h-[300px] flex-wrap items-center justify-center gap-3">{concepts.map((term, i) => <button key={term} onClick={() => { const sentence = source.split(/(?<=[.!?])\s+/).find((s) => s.toLowerCase().includes(term)); setMaterialTitle(titleCase(term)); setError(sentence ? `Context: ${sentence}` : "No sentence context found."); }} className={`rounded-full border px-4 py-3 text-sm font-semibold shadow-[0_0_22px_#63d5ff22] ${i === 0 ? "border-[#a9a0ff] bg-[#302958] text-[#e2d8ff]" : i % 2 ? "border-[#61cce5] bg-[#123346] text-[#c8f7ff]" : "border-[#6577a7] bg-[#1b2848] text-[#d9e4ff]"}`}>{titleCase(term)}</button>)}</div><p className="relative mt-5 text-center text-xs text-[#8292b1]">Concepts are ranked from repeated terms in your material; links are not inferred.</p></div>
            </div>}

            {tab === "settings" && <div className={card}><p className="font-mono text-[10px] tracking-[.15em] text-[#91a4c8]">05 / LEARNER PROFILE</p><h3 className="mt-2 text-2xl font-bold text-white">Learning preferences</h3><label className="mt-5 block text-xs font-semibold uppercase tracking-[.12em] text-[#9baccb]">Display name</label><input value={profileName} onChange={(e) => { setProfileName(e.target.value); localStorage.setItem("nsx-learning-name", e.target.value); }} className="mt-2 min-h-10 w-full rounded-lg border border-[#354362] bg-[#0b1220] px-3 text-sm text-white outline-none focus:border-[#82dfff]" /><label className="mt-4 block text-xs font-semibold uppercase tracking-[.12em] text-[#9baccb]">Education level</label><select value={level} onChange={(e) => setLevel(e.target.value)} className="mt-2 min-h-10 w-full rounded-lg border border-[#354362] bg-[#0b1220] px-3 text-sm text-white"><option>Undergraduate</option><option>Postgraduate</option><option>School / K-12</option></select><label className="mt-4 block text-xs font-semibold uppercase tracking-[.12em] text-[#9baccb]">Course / stream</label><input value={course} onChange={(e) => setCourse(e.target.value)} className="mt-2 min-h-10 w-full rounded-lg border border-[#354362] bg-[#0b1220] px-3 text-sm text-white outline-none focus:border-[#82dfff]" /><p className="mt-5 text-xs leading-relaxed text-[#8292b1]">Preferences are stored locally. No external AI key is collected or stored by this module.</p></div>}
          </div>
        </div>
      </div>
    </section>
  );
}
