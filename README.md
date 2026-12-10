# Study with Claude: `visual-tutor`

**English** · [Русский](README.ru.md)

A skill that turns Claude into a study coach. Tell it what you want to learn (or send
your homework, syllabus or a PDF of past problems). Claude researches the topic, splits
it into parts, lets you choose how you want to study, and teaches with **properly
rendered formulas, step-by-step solutions, interactive plots, animations, practice
problems with hints and quizzes**, right in the chat.

<p align="center"><img src="docs/images/mode-picker.png" width="720" alt="Choosing a study mode"></p>

## Why

Chat answers about math often look like `x^2/3 dx from 0 to 1`: hard to read and easy
to misread. And a tutor that simply hands over the solution teaches little. This skill
fixes both:

- **Formulas look like formulas.** They are rendered with KaTeX in a widget, so this works
  even where the chat itself doesn't render LaTeX.
- **Pictures where a picture helps:** regions for geometric probability, graphs with
  sliders, animated processes.
- **You do the thinking.** Hints come one step at a time, solutions only after you've
  tried, and every part ends with a check.

## How a study session goes

| Phase | What Claude does |
|---|---|
| 1. Intake | Asks at most 3 short questions: topic and scope, goal and deadline, your level, the language of explanations and of the exam. Reads any files you send in full. |
| 2. Research and plan | Checks the standard curriculum, prerequisites, typical problem types and common mistakes (with web search if available). Builds a topic map, decides whether to split the theory into parts, and says why. Reviews your existing solutions and points out errors. |
| 3. Choose a mode | Shows the four study modes and recommends one. You can switch at any time. |
| 4. Study | Runs the chosen mode, with a progress line in every reply (`Part 2/3 · problems 4/7 · weak spot: …`). Each part ends with a summary sheet in the exam language and a mixed mini-quiz. |

### The four modes

1. **Theory + warm-up + guided problems.** Theory in small chunks (why it matters →
   intuition with a picture → formal statement → worked example → typical mistake →
   quick check), then 3-5 warm-up problems, then real problems with hints.
2. **Theory + guided problems.** Compact theory with checks, then real problems with hints.
3. **Guided problems.** Straight to problems. Theory is pulled in only where a gap shows up.
4. **Solo problems.** An exam simulation with no hints. Claude checks your answers,
   scores them and groups your mistakes by type (concept, method, arithmetic, reading
   the task).

**The hint ladder** used in modes 1-3: guiding question → name the method → do the first
step → work through the step you're stuck on → full solution (and then a similar problem
right away, so the method sticks).

Custom problems are modelled on your own materials, and their answers are **verified**
(computed with code when possible) before you see them.

## What it looks like

All the examples below come from a real session: preparing for a probability theory
colloquium held in Polish, with explanations in Russian.

### Step-by-step solution

Each step is revealed with a button and has a one-line reason. Here Claude corrects a
mistake it found in the learner's notes.

<p align="center"><img src="docs/images/formula-steps.png" width="720" alt="Step-by-step solution"></p>

### Practice problem with hints

The answer box accepts numbers and fractions. Hints open one at a time, and the solution
unlocks only after the first attempt.

<p align="center"><img src="docs/images/practice-problem.png" width="720" alt="Practice problem with hints"></p>

### Interactive plot

Sliders change parameters live, the region of interest is shaded, and the formula below
updates as you move them.

<p align="center"><img src="docs/images/function-plot.png" width="720" alt="Interactive plot with slider"></p>

### Animation

Play/pause and a scrubber for processes that change with time or with n, such as Riemann
sums approaching an integral.

<p align="center"><img src="docs/images/animation.png" width="720" alt="Riemann sums animation"></p>

### Quiz

Instant feedback, the correct answer highlighted and a short explanation for each
question. Used at the end of every part.

<p align="center"><img src="docs/images/quiz.png" width="720" alt="Quiz"></p>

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

Both install the skill to `~/.claude/skills/visual-tutor/` and replace an older copy,
so running the command again updates it. Start a new Claude Code session afterwards.

### Claude app / claude.ai

Download [`visual-tutor.skill`](visual-tutor.skill) and upload it where you manage your
skills (or save it from the file card if Claude sends it to you).

### Manually

Copy the `visual-tutor/` folder to `~/.claude/skills/visual-tutor/` (or to
`.claude/skills/` inside a project).

## Usage

You don't need a special command. The skill switches on when you are studying. For example:

- "I have a colloquium on probability theory in a week, here's the PDF with the problem sets"
- "Explain how to compute the area between two curves, I don't get which one is on top"
- "Quiz me on derivatives"
- "Help me with this problem, but don't give me the answer"

## Where the visuals appear

| Environment | How it renders |
|---|---|
| Claude desktop app (Code tab) and others with an inline widget tool | Right in the chat as interactive widgets |
| claude.ai | As artifacts |
| Terminal only | As standalone `.html` files you open in a browser; formulas in the reply use Unicode (x², √x, ∫₀¹) |

## What's inside

```
visual-tutor/
├── SKILL.md                    # workflow: intake → research and plan → modes → session
├── references/study-modes.md   # playbooks: theory chunks, hint ladder, custom problems,
│                               # checking answers, closing a part, the four modes
└── assets/                     # widget templates (HTML + KaTeX); Claude fills in only DATA
    ├── mode-picker.html        # choose a study mode
    ├── formula-steps.html      # step-by-step derivation
    ├── practice-problem.html   # problem with an answer check and hints
    ├── function-plot.html      # plot with sliders and shaded regions
    ├── animation.html          # play/pause animation
    ├── quiz.html               # multiple-choice quiz with explanations
    └── standalone-shell.html   # wrapper to open any template as a standalone page
```

Every template keeps its content and its UI texts in one `DATA` object, so Claude adapts
it to any subject and language without rewriting the rendering code.

### Regenerating the screenshots

```
node docs/examples/build.mjs
```

This builds the example pages from the templates and takes screenshots with a headless
Chrome or Edge into `docs/images/`.
