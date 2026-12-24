# NeuroSync X — Native Edu AI Learning Lab

This package replaces the iframe-style integration with a native React component using NeuroSync X's React 19 and Tailwind CSS v4 stack.

## Files
- `make-app/src/LearningLab.tsx` — native Learning Lab UI and local study workflows.
- `scripts/integrate_native_learning_lab.py` — adds the import, navigation link and component mount to `make-app/src/App.tsx`.

## Apply
Copy/extract these files into the root of your NeuroSyncX checkout, then run:

```bash
python scripts/integrate_native_learning_lab.py
cd make-app
pnpm install
pnpm build
pnpm dev
```

The script is idempotent: it checks for existing imports, navigation and component mount before adding them.

## Native features implemented
- NeuroSync X visual styling, responsive sidebar navigation and cards.
- Workspace with pasted notes, TXT/Markdown/CSV upload and sample lessons.
- Extractive smart summary with high-yield sentences, formula scan and key terminology.
- Local quiz generation from source sentences, 5/10 question controls, difficulty setting, answer review and score.
- Super Notes / cram sheet assembled from the source material.
- Clickable concept-term map with source sentence context.
- Learner profile and education-level preferences.
- Browser-native read-aloud, clipboard copy and print-to-PDF.

## Important capability boundaries
The component labels its summarization and quiz generation as local/extractive; it does not pretend a heuristic is Gemini. The uploaded HTML describes PDF, DOCX and camera/OCR ingestion, Gemini integration and rich graph export. Those features are not faked here: this native pass supports text, Markdown and CSV uploads. PDF/DOCX/OCR and secure server-side Gemini need dedicated parsers/API routes and testing. No Gemini key is collected or stored in this component.

## Test and publish
After reviewing the diff and testing:

```bash
git status
git diff -- make-app/src/App.tsx
git add make-app/src/App.tsx make-app/src/LearningLab.tsx
git commit -m "Build native NeuroSync X Edu AI Learning Lab"
git push origin main
```
