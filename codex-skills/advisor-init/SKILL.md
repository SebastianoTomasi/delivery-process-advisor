---
name: advisor-init
description: Initialize or refresh the Delivery Process Advisor in a project when the user explicitly requests it.
disable-model-invocation: true
---

# Initialize Delivery Process Advisor

Use the installer bundled with this skill.
Resolve `../../bin/init.mjs` relative to the directory containing this installed `SKILL.md` and use the resulting absolute path.
Keep the working directory in the user's project.
Never run a script of the same name from the target project.

Run Node with that installer path as a single argument.
If the user supplied a target root, append `--target` and the root as one separate, safely quoted argument.
Otherwise omit both and let the installer select the nearest repository.
Do not infer or invent a target.

Return the installer's report, including any diagnostic and recovery instructions.
Do not repair or supplement the delivered scaffolding by hand.
