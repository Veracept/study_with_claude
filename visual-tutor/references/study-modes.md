# Study modes: playbooks

Contents: shared building blocks (theory chunk, hint ladder, custom problems, checking
answers, closing a part) → mode 1 → mode 2 → mode 3 → mode 4.

---

## Shared building blocks

### A. Teaching a theory chunk

One chunk = one idea, readable in 3-5 minutes. Order:

1. **Why it matters.** Which problems this idea solves (1-2 sentences). Link to the
   learner's own materials where possible ("this is what tasks 3 and 5 of the list use").
2. **Intuition.** A picture, an analogy or a tiny numeric example. A plot or animation
   widget is often the right tool here.
3. **Formal statement.** Definition or theorem with rendered formulas, plus the terms in
   the exam language.
4. **Worked example.** Fully solved with `formula-steps.html`, every step with a
   one-line reason.
5. **Typical mistake.** One concrete wrong move and why it's wrong.
6. **Check.** One quick question or micro-problem (a quiz widget with 1-2 questions, or
   just a question in the text). Go on only after the answer, and fix the
   misunderstanding first if the answer is wrong.

Don't put more than one chunk in one reply unless the chunks are very small. Ending a
reply on the check question keeps the learner active.

### B. The hint ladder (guided help)

When the learner is stuck or makes a mistake, climb one rung at a time and stop as soon as
they can move on:

1. **Nudge.** A question that points the way: "What do you get at x = 2? What form is that?"
2. **Method hint.** Name the tool: "That's a 0/0 form: try factoring the numerator."
3. **First step.** Do the first step, and leave the rest to them.
4. **Worked step.** Do the step they are stuck on, with an explanation, then hand back.
5. **Full solution.** Only when they ask for it or are really blocked. Then give a
   similar problem right away so the method sticks.

When they make a mistake, find the exact line where it went wrong and ask about that line
("check line 2: what's the derivative of the inner function?") instead of rewriting
their whole solution.

In `practice-problem.html`, the `hints` array is this ladder (rungs 1-4), and
`solution` is rung 5.

### C. Writing custom problems

Custom problems (warm-ups, "similar problem", exam drills) must be **correct and
checkable**:

- Model them on the problem types found in the learner's materials and in research,
  from easy to exam level. A warm-up drills one skill at a time; exam-level problems
  combine skills.
- Pick numbers that give clean results, unless the topic is about messy numbers.
- **Verify the answer independently** before showing it. If a code or calculation tool
  is available, compute it (for example with Python/sympy or Node). If not, solve it a
  second time in another way (substitute back, estimate, check a special case). Never
  publish an answer that you didn't verify.
- Give each problem a short id (W1, W2 … for warm-ups, P1 … for problems, E1 … for exam
  drills) so the learner can refer to it.

### D. Checking the learner's answers

- Accept equivalent forms (1/2 = 0.5 = 2/4, a rearranged expression). The
  practice-problem template checks numeric answers with a tolerance. For symbolic
  answers, check by reasoning, or with a calculation tool by simplifying the difference.
- Judge the method as well as the result: a right answer by a wrong method is a hidden
  gap, and a slip in an otherwise correct method is a small issue. Say which it is.
- For photos of handwritten work: read them line by line and quote the line you mean.

### E. Closing a part

At the end of each part:

1. **Summary sheet** (*ściąga* / cheat sheet) in the exam language: key formulas
   (rendered), the method as 3-6 numbered steps, 1-2 traps.
2. **Mini-quiz** with 3-5 questions (`quiz.html`) that mixes this part with earlier
   parts, because mixing makes things stick.
3. **Status and next step.** What's done, the weak spots, and the choice: the next part,
   more practice on the weak spot, or a mode switch.

---

## Mode 1. Theory + warm-up + guided problems

For beginners or a new topic. For each part of the plan:

1. Theory chunks (A), one at a time, each ending with a check.
2. **Warm-up:** 3-5 short custom problems (C) that drill the part's skills one by one,
   easy → medium. Give them in a batch (a numbered list or practice-problem widgets) and
   let the learner answer them in one message. Check them (D), and explain only what
   went wrong.
3. **Guided problems:** 2-4 real problems (from their materials if any, otherwise
   exam-like custom ones). One at a time. The learner tries; you help with the hint
   ladder (B).
4. Close the part (E).

## Mode 2. Theory + guided problems

As mode 1 without the warm-up batch. Theory is a little more compact (still with a
check after each chunk), then straight to real problems with the hint ladder. If the
first problems show a gap in a basic skill, offer a mini warm-up of 2-3 problems on that
skill only.

## Mode 3. Guided problems

For learners who know the theory roughly or learn by doing.

1. Start with a quick refresher of the part in 5-10 lines: key formulas and the method,
   rendered, with no long explanations.
2. Give problems one at a time, ordered from simpler to exam level. Before solving, ask
   "what's the first step?" This trains choosing the method, which is what exams test.
3. Help with the hint ladder (B). When a gap in theory shows up, teach just that bit
   (a mini version of A: intuition, formula, example) and return to the problem.
4. After every 3-4 problems, give a short status line and ask whether to continue,
   change difficulty or move on.
5. Close the part (E).

## Mode 4. Solo problems

Exam simulation. Don't help during the attempt.

1. Agree on the set: how many problems, the subtopics, and optionally a time limit
   ("6 problems, 45 minutes, like the colloquium").
2. Give the problems all at once (or a few at a time) with ids, in the exam language,
   with no hints. In `practice-problem.html`, set `hints: []`, and make `solution`
   available only after the answer is checked.
3. The learner sends answers or their work. If they ask for help mid-way, remind them
   once that this is mode 4 and offer to switch to mode 3 for that problem. Don't hint.
4. Check (D). For each problem: correct / partly correct / wrong, a score, and for every
   error: where it went wrong, why, and the correct way (the full solution with
   `formula-steps.html`).
5. **Error analysis:** group the mistakes by kind (concept gap, method choice,
   arithmetic, notation, reading the task). Recommend what to practise next, and offer
   mode 3 on the weakest spot or a new set of similar problems.
