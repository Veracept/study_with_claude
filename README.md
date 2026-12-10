# Study with Claude: `visual-tutor` skill

A Claude skill that turns "I want to learn X" into a real study session:

1. **Intake.** Topic, goal, deadline, level, and the exam language.
2. **Research and plan.** Curriculum, prerequisites, typical problems, common mistakes;
   theory is split into parts when it's too big for one sitting.
3. **A choice of four modes:**
   1. Theory + warm-up problems + guided problems
   2. Theory + guided problems
   3. Guided problems (hints step by step, no spoilers)
   4. Solo problems: checking, scoring and error analysis
4. **Visual, interactive material** right in the chat: rendered formulas (KaTeX),
   step-by-step derivations, plots with sliders, animations, practice problems with
   hints, and quizzes.

## Install

### Claude Code, one command

**Windows** (cmd or PowerShell):

```
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/Veracept/study_with_claude/main/install.ps1 | iex"
```

**macOS / Linux:**

```
curl -fsSL https://raw.githubusercontent.com/Veracept/study_with_claude/main/install.sh | bash
```

Both install the skill to `~/.claude/skills/visual-tutor/` and replace an older copy
there, so running the command again updates it. Then start a new Claude Code session.

### Claude app / claude.ai

Download [`visual-tutor.skill`](visual-tutor.skill) and upload it where you manage your
skills (or save it from the file card).

### Manually

Copy the `visual-tutor/` folder to `~/.claude/skills/visual-tutor/` (or to
`.claude/skills/` inside a project).

## What's inside

```
visual-tutor/
├── SKILL.md                   # workflow: intake → research → modes → session
├── references/study-modes.md  # playbooks for the four modes, hint ladder, checking
└── assets/                    # widget templates (HTML + KaTeX)
    ├── mode-picker.html       # choose a study mode
    ├── formula-steps.html     # step-by-step derivation
    ├── practice-problem.html  # problem with answer check and hints
    ├── function-plot.html     # plot with sliders and shaded regions
    ├── animation.html         # play/pause animation (e.g. Riemann sums)
    ├── quiz.html              # multiple-choice quiz with explanations
    └── standalone-shell.html  # wrapper to open any template as a standalone page
```

Widgets render inline where the chat has a widget tool. Otherwise they work as
artifacts or standalone HTML files.
