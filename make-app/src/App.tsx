import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths = {
  bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  diagonal: <path d="M6 18 18 6M8 6h10v10" />,
  focus: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" /></>,
  tasks: <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="m8 12 2 2 5-5" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  play: <path d="m8 5 12 7-12 7Z" />,
  pause: <path d="M9 5v14m6-14v14" />,
  reset: <path d="M3 12a9 9 0 1 1 2.6 6.4M3 5v7h7" />,
  trash: <><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v6m4-6v6" /></>,
}

function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

function Wordmark() {
  return <span className="inline-flex items-center gap-2.5"><span className="grid size-8 place-items-center rounded-[9px] border border-[#78c5ff]/65 bg-[#101e38] text-cyan-200 shadow-[0_0_16px_#497fff38]"><Icon name="bolt" size={17} /></span><span className="font-display text-[16px] font-bold tracking-tight text-[#edf4ff]">NeuroSync <span className="text-[#b5a3ff]">X</span></span></span>
}

const meta = 'font-mono text-xs font-semibold tracking-[.15em] uppercase'
const primary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-[#a4e8ff]/60 bg-linear-to-r from-[#70e8ff] via-[#85baff] to-[#bd9dff] px-5 text-sm font-bold text-[#09132b] shadow-[0_0_25px_#6795ff48] transition hover:brightness-110 active:scale-[.98] disabled:cursor-wait'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#364061] bg-[#11182c] px-3 text-sm font-semibold text-[#d9e3f8] transition hover:border-[#8ba9e3] hover:bg-[#19243d] disabled:cursor-not-allowed disabled:text-[#a1aec8]'

function DeviceArt() {
  return (
    <div className="relative mx-auto w-full max-w-[650px]">
      <svg viewBox="0 0 640 488" role="img" aria-label="Chrome NeuroSync X gadget with a glowing cyan and violet focus dial" className="block w-full overflow-visible">
        <defs>
          <linearGradient id="chrome" x1="0" y1="0" x2=".85" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#f0faff" /><stop offset=".14" stopColor="#8994bd" /><stop offset=".3" stopColor="#344064" /><stop offset=".48" stopColor="#d7e9ff" /><stop offset=".61" stopColor="#776eb3" /><stop offset=".79" stopColor="#242b52" /><stop offset=".91" stopColor="#b9c4f6" /><stop offset="1" stopColor="#554a9a" />
          </linearGradient>
          <linearGradient id="edge" x1="0" y1="0" x2="1" y2=".6" gradientUnits="objectBoundingBox">
            <stop stopColor="#49577d" /><stop offset=".47" stopColor="#121630" /><stop offset=".72" stopColor="#6b55ba" /><stop offset=".9" stopColor="#b4a7ff" /><stop offset="1" stopColor="#30245f" />
          </linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#283354" /><stop offset=".31" stopColor="#10182e" /><stop offset=".69" stopColor="#090e22" /><stop offset="1" stopColor="#211745" />
          </linearGradient>
          <linearGradient id="spectral" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
            <stop stopColor="#9ff8ff" /><stop offset=".34" stopColor="#58d8ff" /><stop offset=".65" stopColor="#777aff" /><stop offset="1" stopColor="#cf87ff" />
          </linearGradient>
          <radialGradient id="aura"><stop stopColor="#5458ed" stopOpacity=".32" /><stop offset=".55" stopColor="#5337c7" stopOpacity=".18" /><stop offset="1" stopColor="#312b9b" stopOpacity="0" /></radialGradient>
          <radialGradient id="dial-bg"><stop stopColor="#283762" /><stop offset="1" stopColor="#0a1026" /></radialGradient>
          <filter id="dial-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5" /></filter>
          <filter id="device-shadow" x="-60%" y="-50%" width="230%" height="230%"><feDropShadow dx="6" dy="23" stdDeviation="25" floodColor="#050518" floodOpacity=".84" /><feDropShadow dx="0" dy="0" stdDeviation="17" floodColor="#7665ff" floodOpacity=".32" /></filter>
          <pattern id="svg-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#6c78b9" strokeOpacity=".13" /></pattern>
          <pattern id="screen-lines" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 .5h4" stroke="#b3d2ff" strokeOpacity=".07" /></pattern>
          <radialGradient id="grid-fade"><stop offset=".42" stopColor="white" /><stop offset="1" stopColor="black" /></radialGradient>
          <mask id="grid-mask"><ellipse cx="322" cy="242" rx="314" ry="241" fill="url(#grid-fade)" /></mask>
        </defs>
        <ellipse cx="328" cy="245" rx="311" ry="229" fill="url(#aura)" />
        <rect x="8" y="0" width="628" height="488" fill="url(#svg-grid)" mask="url(#grid-mask)" />
        <g transform="rotate(-16 322 254)" fill="none" className="motion-safe:animate-hologram">
          <ellipse cx="322" cy="254" rx="288" ry="128" stroke="#8175ff" strokeOpacity=".33" />
          <ellipse cx="322" cy="254" rx="248" ry="107" stroke="#7bcfff" strokeOpacity=".25" strokeDasharray="3 7" />
          <ellipse cx="322" cy="254" rx="212" ry="82" stroke="#8d96ff" strokeOpacity=".2" />
          <path d="M58 303c47 47 177 77 264 79m173-230c55 14 94 36 108 65" stroke="url(#spectral)" strokeOpacity=".66" />
          <circle cx="118" cy="344" r="3.3" fill="#a0eaff" /><circle cx="529" cy="166" r="3.5" fill="#b59dff" />
        </g>
        <g stroke="#a3a8ed" strokeOpacity=".48" fill="none">
          <path d="M81 125h55l23 23h29m269 184h32l24 24h53" />
          <path d="M102 337v17m-8-8h16m438-224v20m-10-10h20M479 67v12m-6-6h12M183 404v14m-7-7h14" />
        </g>
        <g fill="#a5badf" fontSize="12" fontFamily="IBM Plex Mono, monospace" letterSpacing="2">
          <text x="81" y="114">FIG. 01</text><text x="471" y="375">MIND­SYNC CORE</text>
        </g>
        <g transform="translate(323 233) rotate(-13) skewX(6)" filter="url(#device-shadow)">
          <path d="M-146-114 89-137q24-2 38 12l19 22q10 11 10 28v161q0 24-22 34l-29 15q-9 4-22 4h-191q-25 0-38-20l-10-16q-7-12-7-26V-86q0-18 17-28Z" fill="url(#edge)" stroke="#9c9dca" strokeWidth="1.3" />
          <path d="M-128-132H86q16 0 27 12l19 19q8 9 8 23V80q0 16-12 27l-18 15q-9 8-25 8h-209q-29 0-29-27V-101q0-31 25-31Z" fill="url(#chrome)" stroke="#e1e5ff" strokeWidth="1.2" />
          <path d="M-119-121H82q16 0 25 11l18 19q5 6 5 20V76q0 13-10 22l-15 13q-8 8-22 8h-199q-25 0-25-24V-97q0-24 22-24Z" fill="url(#glass)" stroke="#121930" strokeWidth="2" />
          <path d="M-107-102H73q13 0 21 9l15 16v144q0 15-10 23l-15 12h-193q-13 0-13-14V-87q0-15 15-15Z" fill="#0b1328" stroke="#768fc6" strokeOpacity=".67" />
          <path d="M-107-102H73q13 0 21 9l15 16v144q0 15-10 23l-15 12h-193q-13 0-13-14V-87q0-15 15-15Z" fill="url(#screen-lines)" />
          <path d="M-120-49v-39q0-12 13-12h46M65 99h17l19-15" fill="none" stroke="url(#spectral)" strokeWidth="1.5" />
          <g transform="translate(-7 1)">
            <circle r="75" fill="url(#dial-bg)" stroke="#50659d" strokeWidth="1" />
            <circle r="67" fill="none" stroke="#879cd2" strokeOpacity=".7" strokeWidth="2" strokeDasharray="1 5" />
            <circle r="57" fill="none" stroke="#343858" strokeWidth="4" />
            <circle r="57" fill="none" stroke="url(#spectral)" strokeWidth="8" strokeDasharray="290 69" transform="rotate(-90)" filter="url(#dial-glow)" />
            <circle r="57" fill="none" stroke="url(#spectral)" strokeWidth="4" strokeLinecap="round" strokeDasharray="290 69" transform="rotate(-90)" />
            <text y="-21" fill="#a3e9ff" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="10" letterSpacing="2">FOCUS</text>
            <text y="13" fill="#eef7ff" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="31">25:00</text>
            <path d="M-14 28h28" stroke="#b69bff" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g fill="#aabfe5"><circle cx="-133" cy="-113" r="2" /><circle cx="108" cy="-108" r="2" /><circle cx="-133" cy="104" r="2" /><circle cx="115" cy="104" r="2" /></g>
          <path d="M141-41h6v26h-6m0 8h6v17h-6" fill="#b6acfc" stroke="#272349" />
          <path d="M-46 113h71" stroke="#79dcff" strokeOpacity=".77" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  )
}

function Panel({ id, icon, title, subtitle, tone, children }: { id: string; icon: keyof typeof paths; title: string; subtitle: string; tone: 'cyan' | 'purple'; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="min-w-0 scroll-mt-6 overflow-hidden rounded-2xl border border-[#303858] bg-linear-to-br from-[#151c33] via-[#10162a] to-[#101325] shadow-[0_16px_50px_#03050f70]">
      <div className={`h-px bg-linear-to-r from-transparent to-transparent ${tone === 'cyan' ? 'via-[#83dcfa]' : 'via-[#b79aff]'}`} />
      <div className="p-4 sm:p-6">
        <div className="mb-5 flex items-center gap-3 border-b border-[#2a3451] pb-4">
          <div className={`grid size-11 shrink-0 place-items-center rounded-xl border ${tone === 'cyan' ? 'border-[#3e7191] bg-[#162e45] text-[#8ee7ff]' : 'border-[#615187] bg-[#2b2248] text-[#cab3ff]'}`}><Icon name={icon} size={22} /></div>
          <div><h3 id={`${id}-title`} className="font-display text-xl leading-tight font-bold text-[#f1f4ff] sm:text-[23px]">{title}</h3><p className="mt-1 text-sm text-[#b3bed8]">{subtitle}</p></div>
        </div>
        {children}
      </div>
    </section>
  )
}

function useStoredState<T>(key: string, initial: T, isValid: (value: unknown) => value is T) {
  const storageKey = `neurosync-x:v1:${key}`
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(storageKey)
      if (stored !== null) {
        const parsed: unknown = JSON.parse(stored)
        if (isValid(parsed)) return parsed
      }
    } catch {
      // Fall back to the initial value if storage is blocked or unreadable.
    }
    return initial
  })
  const lastSaved = useRef(value)

  useEffect(() => {
    if (Object.is(lastSaved.current, value)) return
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(value))
      lastSaved.current = value
    } catch {
      // Keep the dashboard working in memory if storage is unavailable or full.
    }
  }, [storageKey, value])

  return [value, setValue] as const
}

const durations = [15, 25, 45, 60]
const isDuration = (value: unknown): value is number => typeof value === 'number' && durations.includes(value)
const isCycleCount = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
type Phase = 'ready' | 'running' | 'paused' | 'complete'

function FocusZone() {
  const [minutes, setMinutes] = useStoredState('duration', 25, isDuration)
  const [remaining, setRemaining] = useState(() => minutes * 60)
  const [phase, setPhase] = useState<Phase>('ready')
  const [cycles, setCycles] = useStoredState('cycles', 0, isCycleCount)
  const deadline = useRef(0)

  useEffect(() => {
    if (phase !== 'running') return
    function tick() {
      const next = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000))
      setRemaining(next)
      if (next === 0) {
        window.clearInterval(interval)
        setCycles(value => value + 1)
        setPhase('complete')
      }
    }
    const interval = window.setInterval(tick, 200)
    return () => window.clearInterval(interval)
  }, [phase, setCycles])

  function reset(value = minutes) {
    setRemaining(value * 60)
    setPhase('ready')
  }

  function start() {
    const seconds = remaining || minutes * 60
    setRemaining(seconds)
    deadline.current = Date.now() + seconds * 1000
    setPhase('running')
  }

  function pause() {
    const seconds = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000))
    setRemaining(seconds)
    if (seconds === 0) {
      setCycles(value => value + 1)
      setPhase('complete')
    } else {
      setPhase('paused')
    }
  }

  const formatted = `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`
  const fraction = remaining / (minutes * 60)
  const status = { ready: 'Ready to focus', running: 'Focus in progress', paused: 'Session paused', complete: 'Focus cycle complete' }[phase]

  return (
    <Panel id="focus" icon="focus" title="Focus Zone" subtitle="MindSync · Deep work timer" tone="cyan">
      <div className="relative mx-auto mb-5 grid aspect-square w-full max-w-[250px] place-items-center rounded-full bg-[radial-gradient(circle,#273b6640,transparent_69%)]">
        <svg aria-hidden="true" viewBox="0 0 240 240" className="absolute inset-0 size-full">
          <defs><linearGradient id="timer-gradient"><stop stopColor="#73edff" /><stop offset=".52" stopColor="#7a9bff" /><stop offset="1" stopColor="#c296ff" /></linearGradient></defs>
          <circle cx="120" cy="120" r="116" fill="none" stroke="#3d5075" strokeDasharray="1 6" />
          <circle cx="120" cy="120" r="102" fill="none" stroke="#2c3859" strokeWidth="7" />
          <circle cx="120" cy="120" r="102" pathLength="100" fill="none" stroke="url(#timer-gradient)" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${fraction * 100} 100`} transform="rotate(-90 120 120)" className={`drop-shadow-[0_0_6px_#778dff] transition-[stroke-dasharray] duration-500 ${fraction === 0 ? 'opacity-0' : ''}`} />
          <circle cx="120" cy="120" r="87" fill="none" stroke="#303c5c" />
        </svg>
        <div className="relative text-center">
          <div className={`${meta} tracking-[.12em] text-[#93ddfb]`}>MindSync</div>
          <div role="timer" aria-label={`${Math.floor(remaining / 60)} minutes and ${remaining % 60} seconds remaining`} className="font-display text-5xl leading-tight font-bold tracking-[-.06em] text-[#f0f5ff] tabular-nums sm:text-[58px]">{formatted}</div>
          <div aria-live="polite" className={`text-sm ${phase === 'complete' ? 'text-[#8df5d7]' : 'text-[#bac6dd]'}`}>{status}</div>
        </div>
      </div>
      <div role="group" aria-label="Session duration" className="mb-4 grid grid-cols-4 gap-2">
        {durations.map(value => <button type="button" key={value} disabled={phase === 'running'} aria-pressed={minutes === value} onClick={() => { setMinutes(value); reset(value) }} className={`min-h-11 rounded-lg border px-1 text-sm font-semibold transition disabled:cursor-not-allowed ${minutes === value ? 'border-[#73c5f3] bg-[#203a56] text-[#b1efff]' : 'border-[#364061] bg-[#11182c] text-[#c3cde4] hover:border-[#8096c3]'}`}>{value} min</button>)}
      </div>
      <div className="grid grid-cols-2 gap-2 min-[420px]:grid-cols-[1.7fr_1fr_1fr]">
        <button type="button" onClick={start} disabled={phase === 'running'} className={`${primary} col-span-2 px-2 disabled:cursor-not-allowed min-[420px]:col-span-1`}><Icon name="play" size={16} />{phase === 'paused' ? 'Resume Focus' : phase === 'running' ? 'Focusing' : 'Start Focus'}</button>
        <button type="button" onClick={pause} disabled={phase !== 'running'} className={secondary}><Icon name="pause" size={16} />Pause</button>
        <button type="button" onClick={() => reset()} className={secondary}><Icon name="reset" size={16} />Reset</button>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#2a3451] pt-4 text-sm text-[#c5d0e8]"><span className="flex items-center gap-2"><span className="text-[#90e5ff]"><Icon name="bolt" size={15} /></span>Completed focus cycles</span><span aria-live="polite" className="rounded-md border border-[#385372] bg-[#172842] px-2.5 py-1 font-mono font-bold text-[#a6eaff]">{String(cycles).padStart(2, '0')}</span></div>
    </Panel>
  )
}

type Task = { id: number; title: string; done: boolean }
function isTaskList(value: unknown): value is Task[] {
  if (!Array.isArray(value)) return false
  const ids = new Set<number>()
  return value.every((item: unknown) => {
    if (typeof item !== 'object' || item === null) return false
    const { id, title, done } = item as Partial<Task>
    if (typeof id !== 'number' || !Number.isSafeInteger(id) || id < 1 || ids.has(id)) return false
    if (typeof title !== 'string' || !title.trim() || typeof done !== 'boolean') return false
    ids.add(id)
    return true
  })
}

const initialTasks: Task[] = [
  { id: 1, title: 'Review lecture notes', done: false },
  { id: 2, title: 'Outline research assignment', done: false },
  { id: 3, title: 'Plan the week ahead', done: true },
]
const filters = ['All', 'Pending', 'Completed'] as const
type Filter = typeof filters[number]
const emptyMessages: Record<Filter, string> = { All: 'Add a task above to get started.', Pending: 'New and reopened tasks will appear here.', Completed: 'Check off a task to see it here.' }

function TaskCentre() {
  const [tasks, setTasks] = useStoredState('tasks', initialTasks, isTaskList)
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState<Filter>('All')
  const [feedback, setFeedback] = useState({ text: '', error: false })
  const nextId = useRef(4)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const filterGroup = useRef<HTMLDivElement>(null)
  const complete = tasks.filter(task => task.done).length
  const percent = tasks.length ? Math.round(complete / tasks.length * 100) : 0
  const visible = tasks.filter(task => filter === 'All' || task.done === (filter === 'Completed'))

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = draft.trim()
    if (!title) {
      setFeedback({ text: 'Enter a task before adding it.', error: true })
      input.current?.focus()
      return
    }
    if (tasks.some(task => task.title.toLowerCase() === title.toLowerCase())) {
      setFeedback({ text: 'A task with that name already exists.', error: true })
      input.current?.focus()
      return
    }
    const existingIds = new Set(tasks.map(task => task.id))
    while (existingIds.has(nextId.current)) nextId.current++
    const id = nextId.current++
    setTasks(current => [...current, { id, title, done: false }])
    setDraft('')
    if (filter === 'Completed') setFilter('All')
    setFeedback({ text: 'Task added.', error: false })
    input.current?.focus()
  }

  function moveFocus(task: Task, control: 'delete' | 'toggle') {
    const index = visible.findIndex(item => item.id === task.id)
    const neighbor = visible[index + 1] ?? visible[index - 1]
    const target = neighbor && list.current?.querySelector<HTMLButtonElement>(`[data-control="${control}-${neighbor.id}"]`)
    if (target) target.focus()
    else filterGroup.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus()
  }

  return (
    <Panel id="tasks" icon="tasks" title="Task Command Centre" subtitle="Organise your day, one task at a time" tone="purple">
      <form className="flex flex-wrap items-start gap-2" onSubmit={addTask}>
        <label htmlFor="task-input" className="sr-only">New task</label>
        <input ref={input} id="task-input" autoComplete="off" maxLength={100} placeholder="Enter a new task…" value={draft} aria-invalid={feedback.error} aria-describedby="task-feedback" onChange={event => { setDraft(event.target.value); if (feedback.text) setFeedback({ text: '', error: false }) }} className="min-h-12 min-w-0 flex-[1_1_130px] rounded-lg border border-[#41486c] bg-[#0b1123] px-3 text-sm text-white placeholder:text-[#a6b1cc] aria-invalid:border-[#ff9cad]" />
        <button type="submit" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#9e84ef] bg-[#33265c] px-3 text-sm font-bold text-[#eee5ff] transition hover:bg-[#45347b]"><Icon name="plus" size={17} />Add Task</button>
      </form>
      <div id="task-feedback" role="status" className={`mt-1.5 min-h-5 text-sm ${feedback.error ? 'text-[#ffadbd]' : 'text-[#9aefdb]'}`}>{feedback.text}</div>
      <div ref={filterGroup} role="group" aria-label="Filter tasks" className="mt-2 mb-4 flex flex-wrap gap-1.5 rounded-lg border border-[#303858] bg-[#0c1121] p-1">
        {filters.map(value => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className={`min-h-11 flex-1 rounded-md px-2 text-sm font-semibold transition ${filter === value ? 'bg-[#302652] text-[#ebdfff]' : 'text-[#b9c5df] hover:bg-[#182037]'}`}>{value}</button>)}
      </div>
      {visible.length ? <ul ref={list} className="space-y-2">
        {visible.map(task => <li key={task.id} className="flex min-h-14 items-center gap-0.5 rounded-lg border border-[#303858] bg-[#11182a] pr-1">
          <button type="button" data-control={`toggle-${task.id}`} aria-label={`Mark ${task.title} ${task.done ? 'pending' : 'complete'}`} aria-pressed={task.done} onClick={() => {
            if (filter !== 'All') moveFocus(task, 'toggle')
            setTasks(current => current.map(item => item.id === task.id ? { ...item, done: !item.done } : item))
            setFeedback({ text: task.done ? 'Task moved to pending.' : 'Task completed.', error: false })
          }} className="grid min-h-11 min-w-11 place-items-center rounded-lg text-[#a6f3dd] hover:bg-[#202c44]"><span className={`grid size-5 place-items-center rounded-md border ${task.done ? 'border-[#66bdac] bg-[#214137]' : 'border-[#7884a6] bg-[#0d1427]'}`}>{task.done && <Icon name="check" size={15} />}</span></button>
          <span className={`min-w-0 flex-1 py-2 text-sm wrap-anywhere ${task.done ? 'text-[#abb6cf] line-through' : 'text-[#e3e9f9]'}`}>{task.title}</span>
          <button type="button" data-control={`delete-${task.id}`} aria-label={`Delete ${task.title}`} onClick={() => {
            moveFocus(task, 'delete')
            setTasks(current => current.filter(item => item.id !== task.id))
            setFeedback({ text: 'Task deleted.', error: false })
          }} className="grid min-h-11 min-w-11 place-items-center rounded-lg text-[#aebad6] transition hover:bg-[#42243b] hover:text-[#ffb8cd]"><Icon name="trash" size={16} /></button>
        </li>)}
      </ul> : <div className="grid min-h-40 place-content-center gap-1 rounded-lg border border-dashed border-[#4b5275] bg-[#11182a] px-4 text-center"><span className="font-display text-base font-bold text-[#e2e8fa]">{filter === 'All' ? 'No tasks yet' : `No ${filter.toLowerCase()} tasks`}</span><p className="text-sm text-[#b7c2db]">{emptyMessages[filter]}</p></div>}
      <div className="mt-5 rounded-xl border border-[#373354] bg-[#15172d] p-3.5">
        <div className="flex items-center justify-between gap-3 text-sm font-semibold"><span id="task-progress-label" className="text-[#e9e6f7]">Task progress</span><span className="font-mono text-[#c9b3ff]">{percent}%</span></div>
        <div role="progressbar" aria-labelledby="task-progress-label" aria-valuenow={percent} aria-valuetext={`${complete} of ${tasks.length} tasks complete`} className="mt-2.5 h-2 overflow-hidden rounded-full bg-[#2a2c49]"><div style={{ width: `${percent}%` }} className="h-full rounded-full bg-linear-to-r from-[#7be1fb] via-[#869cff] to-[#c094ff] transition-[width] duration-300" /></div>
        <p className="mt-2 text-sm text-[#b8c3dd]">{complete} of {tasks.length} tasks complete</p>
      </div>
    </Panel>
  )
}

export default function App() {
  const [launching, setLaunching] = useState(false)
  const launchTimeout = useRef<number | undefined>(undefined)
  const dashboard = useRef<HTMLHeadingElement>(null)

  useEffect(() => () => window.clearTimeout(launchTimeout.current), [])

  function launch() {
    setLaunching(true)
    launchTimeout.current = window.setTimeout(() => {
      setLaunching(false)
      if (window.location.hash !== '#dashboard') window.history.pushState(null, '', '#dashboard')
      dashboard.current?.focus({ preventScroll: true })
      dashboard.current?.scrollIntoView({ block: 'start' })
    }, 320)
  }

  return (
    <div id="home" className="min-h-screen bg-[#080b16] text-[#edf2ff]">
      <header className="relative z-10 border-b border-[#252b46] bg-[#0b0e1b]">
        <div className="mx-auto flex min-h-[68px] max-w-[1280px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-8 xl:px-12">
          <a href="#home" aria-label="NeuroSync X home" className="inline-flex min-h-11 items-center rounded-md"><Wordmark /></a>
          <nav aria-label="Main navigation" className="flex items-center gap-2 sm:gap-6">
            <a href="#dashboard" className="inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-sm font-semibold text-[#d3dcef] hover:text-[#94e6ff] sm:px-2">Dashboard <Icon name="diagonal" size={14} /></a>
            <span className={`${meta} hidden items-center gap-2 rounded-full border border-[#314c56] bg-[#131f28] px-3 py-1.5 text-[#a5eedc] md:inline-flex`}><span className="size-1.5 rounded-full bg-[#75ebc5] shadow-[0_0_9px_#75ebc5]" />System online</span>
          </nav>
        </div>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-[#2c3450] bg-[#0b1020]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_77%_46%,#212254_0%,transparent_56%),radial-gradient(ellipse_at_14%_30%,#131f3b_0%,transparent_60%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(#8097d212_1px,transparent_1px),linear-gradient(90deg,#8097d212_1px,transparent_1px)] bg-size-[44px_44px] mask-[linear-gradient(to_bottom,#0008,transparent)]" />
          <div className="mx-auto grid max-w-[1280px] items-center px-4 pt-12 sm:px-8 sm:pt-14 lg:min-h-[510px] lg:grid-cols-[1fr_1.04fr] lg:py-4 xl:px-12">
            <div className="relative z-10 lg:pb-5">
              <div className={`${meta} mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#485889] bg-[#152442] px-3 py-1.5 text-[#a9e5ff]`}><span className="size-1.5 shrink-0 rounded-full bg-[#8ee8ff] shadow-[0_0_8px_#8ee8ff]" />Your AI productivity companion</div>
              <h1 id="hero-title" className="font-display text-[clamp(2.55rem,7.8vw,5.1rem)] leading-[1.02] font-bold tracking-[-.075em] text-[#edf4ff]"><span className="bg-linear-to-b from-white via-[#ebf3ff] to-[#9eadd2] bg-clip-text text-transparent">NeuroSync</span> <span className="bg-linear-to-br from-[#b4f4ff] via-[#9eabff] to-[#c29aff] bg-clip-text text-transparent drop-shadow-[0_0_17px_#8b7aff76]">X</span></h1>
              <p className="mt-3 font-display text-[clamp(1.25rem,3vw,1.78rem)] font-medium tracking-tight text-[#c1b8ff]">Your Future. Your Control.</p>
              <p className="mt-4 max-w-[470px] text-base leading-7 text-[#c0cbe3]">NeuroSync X is a futuristic AI-powered gadget that helps people stay focused, manage tasks and boost productivity.</p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button type="button" onClick={launch} disabled={launching} aria-busy={launching} className={`${primary} min-h-[52px]`}><Icon name="bolt" size={18} />{launching ? 'Launching…' : 'Launch NeuroSync X'}<Icon name="arrow" size={17} /></button>
                <span className={`${meta} text-[#a6b4d5]`}>// Web console</span>
              </div>
              <span role="status" className="sr-only">{launching ? 'Opening the dashboard' : ''}</span>
            </div>
            <DeviceArt />
          </div>
          <div className="border-t border-[#2c3450] bg-[#0b1022]/85">
            <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-8 xl:px-12">
              <span className={`${meta} flex items-center gap-2 text-[#a9bbd9]`}><span className="text-[#8ee7ff]">✦</span> NeuroSync systems / NS–X</span>
              <span className={`${meta} text-[#b6a9ea]`}>MindSync <span className="px-1 text-[#91a1c4]">/</span> Focus interface</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="dashboard" className="mx-auto max-w-[1280px] px-4 pt-9 pb-12 sm:px-8 sm:pt-11 xl:px-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
            <div>
              <p className={`${meta} mb-2 flex items-center gap-2 text-[#9bdefa]`}><span className="inline-block h-px w-5 bg-[#8ee7ff]" /> Your workspace</p>
              <h2 ref={dashboard} id="dashboard" tabIndex={-1} className="scroll-mt-8 rounded-sm font-display text-4xl leading-none font-bold tracking-[-.045em] text-[#f0f3ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#95dffe] sm:text-[46px]">Command Dashboard</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#b7c4df] sm:text-base">Set a focus session and keep track of what needs to get done.</p>
            </div>
            <nav aria-label="Dashboard shortcuts" className="flex flex-wrap gap-2">
              <a href="#focus" className={secondary}><Icon name="focus" size={16} />Focus Zone</a>
              <a href="#tasks" className={secondary}><Icon name="tasks" size={16} />Tasks</a>
            </nav>
          </div>
          <div className="grid items-stretch gap-5 lg:grid-cols-2"><FocusZone /><TaskCentre /></div>
        </section>
      </main>

      <footer className="border-t border-[#252b46] bg-[#0b0e1b]">
        <div className="mx-auto flex min-h-20 max-w-[1280px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-4 sm:px-8 xl:px-12">
          <a href="#home" aria-label="NeuroSync X home" className="inline-flex min-h-11 items-center rounded-md"><Wordmark /></a>
          <p className="text-sm text-[#b7c4df]">Progress is saved in this browser when storage is available.</p>
        </div>
      </footer>
    </div>
  )
}
