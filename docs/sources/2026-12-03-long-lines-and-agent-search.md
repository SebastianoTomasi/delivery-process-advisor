# Long lines and agent search: the facts behind ADR-0052

Gathered on 2026-12-03 from tool documentation, public issues, the Codex source, and probes run that day.
Labels: [doc] documented; [code] read in the source; [probe] tried on 2026-12-03; [issue] reported in a public issue, not reproduced.

## Claude Code

- [probe] On Windows, the Grep tool returns a matching line of 500 characters whole, and replaces a matching line of 501 characters with `[Omitted long matching line]` and its line number.
  The limit counts characters, not bytes: a 500-character line of 998 bytes is shown.
- [issue] [anthropics/claude-code#78827](https://github.com/anthropics/claude-code/issues/78827) reports the same behavior; a maintainer writes there that Grep caps lines at 500 columns.
  [#109408](https://github.com/anthropics/claude-code/issues/109408) describes an agent that could not see a table row Grep had left out, and wrote new entries in another format.
- [doc] On macOS, Linux, and WSL, Claude Code searches with `grep` from the shell, a bundled ugrep, since v2.1.117 ([changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md)).
- [issue] [#56751](https://github.com/anthropics/claude-code/issues/56751), on v2.1.131 on macOS, reports that `grep -n` printed nothing for matches on lines longer than about 250 columns, without a warning, while `grep -c` counted them.
  It was closed as inactive and probably, not certainly, concerns ugrep: on those hosts a limit lower than 500 characters may apply.
- [probe] On Windows, `grep` from the shell (GNU grep 3.0) printed a 3,049-character line whole, so a search there returns the whole paragraph.

## Codex CLI

Read at commit `09219a1a28d5d4514cbe09f97d9f41594f6014e4` of `openai/codex`.

- [code] `apply_patch` works on whole lines.
  Its grammar, `codex-rs/core/assets/tools/apply_patch.lark`, has only whole context, removed, and added lines, and `codex-rs/apply-patch/src/seek_sequence.rs` matches whole lines.
  Changing one word in a paragraph written on one line rewrites the paragraph twice, once removed and once added.
- [code] Codex adds no per-line limit to what a search returns, and ripgrep has none by default.

## Markdown and git

- [doc] In CommonMark a line ending inside a paragraph is a soft line break, which renders as a space ([spec 0.31.2](https://spec.commonmark.org/0.31.2/), "Soft line breaks"), so a paragraph written one sentence per line renders as the same paragraph.
- [doc] `git diff` and `git blame` work by line: a one-word change shows, and is attributed to, the whole line.

## Measurements

- [probe] In ten repositories that follow the advisor, the share of Markdown text in lines over 500 characters ranged from 0% to 24%, and was over 8% in seven of them.
  Of those long lines, about 130 were table rows and about 2,060 other lines.
  The advisor's own documentation, wrapped near 80 columns, had no line over 500 characters.
- [probe] In a Markdown knowledge base by the same author, the median sentence was 116 characters long and 99% of sentences were under 454, so one sentence per line keeps nearly every line within 500 characters.
