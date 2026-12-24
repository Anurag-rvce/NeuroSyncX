from pathlib import Path

app = Path("make-app/src/App.tsx")
if not app.exists():
    raise SystemExit("Run from the NeuroSyncX repository root; make-app/src/App.tsx was not found.")

text = app.read_text(encoding="utf-8")
if "from './LearningLab'" not in text:
    text = "import LearningLab from './LearningLab'\\n" + text

nav_anchor = '<a href="#dashboard" className="inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-sm font-semibold text-[#d3dcef] hover:text-[#94e6ff] sm:px-2">Dashboard <Icon name="diagonal" size={14} /></a>'
nav_add = nav_anchor + '\\n            <a href="#learning" className="inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-sm font-semibold text-[#d3dcef] hover:text-[#94e6ff] sm:px-2">Learning Lab <Icon name="diagonal" size={14} /></a>'
if 'href="#learning"' not in text:
    if nav_anchor not in text:
        raise SystemExit("Could not locate the existing dashboard navigation link.")
    text = text.replace(nav_anchor, nav_add, 1)

render_anchor = '          <div className="grid items-stretch gap-5 lg:grid-cols-2"><FocusZone /><TaskCentre /></div>\\n        </section>\\n      </main>'
render_add = '          <div className="grid items-stretch gap-5 lg:grid-cols-2"><FocusZone /><TaskCentre /></div>\\n        </section>\\n\\n        <LearningLab />\\n      </main>'
if "<LearningLab />" not in text:
    if render_anchor not in text:
        raise SystemExit("Could not locate the dashboard section render point.")
    text = text.replace(render_anchor, render_add, 1)

app.write_text(text, encoding="utf-8")
print("Native Learning Lab imported and rendered in NeuroSync X. No iframe or external app URL is used.")
