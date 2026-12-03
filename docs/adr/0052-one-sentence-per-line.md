---
status: accepted
---

# One sentence per line

Markdown written in a guided project holds one sentence per line, in lines within 500 characters.
A table row, or a sentence that cannot be shortened without spoiling it, may stay longer.
Material copied from elsewhere keeps its form, and a document already wrapped at a fixed width keeps its wrapping.

The user chose this on 2026-12-03, the day they adopted the same rule in a knowledge base of their own.
A guided project finds what it decided by searching inside the folders that hold it ([ADR-0046](0046-finding-goes-through-folders-the-map-serves-placement.md)), and a search returns whole lines.
Claude Code's search tool leaves out matching lines over 500 characters, the shell search it uses on macOS may leave out shorter ones, and a shell search elsewhere returns the whole paragraph.
Codex rewrites a whole line to change one word in it.
Agents write a paragraph on one line unless told otherwise: in ten repositories that follow the advisor, up to 24% of Markdown text sat in lines over 500 characters, and table rows were a small part of those lines ([facts and measurements](../sources/2026-12-03-long-lines-and-agent-search.md)).

Four choices shape the rule:

- **One sentence per line, not a fixed width.**
  Wrapping near 80 columns keeps lines short too, and this repository's documentation is written that way.
  It was not chosen for new documents because a phrase can fall across two lines, where a search for it fails, and an edit rewraps the lines after it.
  A sentence is the unit a search should return, and its median length stays far below the limit.
- **500 characters, where Claude Code's search tool stops showing a line.**
  A lower limit on macOS rests on one unreproduced report; if it is confirmed, the number changes.
  A sentence that would run longer breaks after a semicolon or a colon.
- **The rule bends where it must.**
  A table row often cannot be shortened without losing the table, and some sentences, such as a list of links, cannot be split.
  They stay long rather than being spoiled.
- **No reformatting and no check.**
  The advisor delivers instructions, not scripts.
  Existing long lines change only when a session rewrites them, and a project that wants to split them all, or to check new ones before a commit, adds its own tool.

## Consequences

- The root file states the rule in full, because every session writes Markdown, including the ones separately installed skills run.
- The root names no host and gives the reason as search behavior in general, because the payload serves two skill hosts ([ADR-0007](0007-the-payload-serves-two-skill-hosts.md)); this record and its source name them.
- Rendered Markdown does not change: a line ending inside a paragraph renders as a space.
- A diff or a blame of a document written this way shows the sentence that changed, not its paragraph.
- This repository's own documents keep their 80-column wrapping; a new document, such as this record, is written one sentence per line.
