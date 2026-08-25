# Node Description Batch 6 of 6

Graphify is running in assistant/skill mode (no API key). You are the host
assistant (Claude Code / Codex / Gemini CLI). Read the prompt below and write
your JSON answer to the answer file.

## Prompt

You are documenting nodes in a knowledge graph.
For each entry below, write ONE concise factual plain-language sentence
describing what it is or does. Use only the provided context.
For a code symbol (kind=code-symbol — a function, class, or constant),
describe what the function/symbol does based on its name, source location
and neighbors — e.g. "Resolves the configured ontology profile from graphify.yaml.".
Write every description in English (en). Do not switch languages.
No marketing language.
Respond ONLY with a JSON object mapping each node id (as a string) to its
one-sentence description — no prose, no markdown fences.

- "ui_dialog_dialogcontent": "DialogContent" | kind=code-symbol | source=components/ui/dialog.tsx:L32 | neighbors=[dialog.tsx]
- "ui_dialog_dialogdescription": "DialogDescription" | kind=code-symbol | source=components/ui/dialog.tsx:L99 | neighbors=[dialog.tsx]
- "ui_dialog_dialogfooter": "DialogFooter()" | kind=code-symbol | source=components/ui/dialog.tsx:L70 | neighbors=[dialog.tsx]
- "ui_dialog_dialogheader": "DialogHeader()" | kind=code-symbol | source=components/ui/dialog.tsx:L56 | neighbors=[dialog.tsx]
- "ui_dialog_dialogoverlay": "DialogOverlay" | kind=code-symbol | source=components/ui/dialog.tsx:L17 | neighbors=[dialog.tsx]
- "ui_dialog_dialogtitle": "DialogTitle" | kind=code-symbol | source=components/ui/dialog.tsx:L84 | neighbors=[dialog.tsx]
- "ui_separator_separator": "Separator" | kind=code-symbol | source=components/ui/separator.tsx:L8 | neighbors=[separator.tsx]
- "ui_toast_toastaction": "ToastAction" | kind=code-symbol | source=components/ui/toast.tsx:L58 | neighbors=[toast.tsx]
- "ui_toast_toastvariants": "toastVariants" | kind=code-symbol | source=components/ui/toast.tsx:L27 | neighbors=[toast.tsx]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: /home/ghost/workspace/merapf-hackathon/.graphify/description-instructions/batch-005.json

Keep each description factual and concise (one sentence). No markdown, no prose
outside the JSON object. It is acceptable to omit a node if context is
insufficient — but include every node you can ground confidently.

Example answer format:
```json
{
  "node_id_1": "Resolves the configured ontology profile from graphify.yaml.",
  "node_id_2": "Colonel James Barclay, an antagonist in The Crooked Man."
}
```
