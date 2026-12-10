// Builds the README screenshots from the skill's own templates.
// Usage: node docs/examples/build.mjs   (needs Google Chrome or Microsoft Edge)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const assets = join(root, 'visual-tutor/assets');
const pagesDir = join(here, 'pages');
const imgDir = join(root, 'docs/images');
mkdirSync(pagesDir, { recursive: true });
mkdirSync(imgDir, { recursive: true });

const shell = readFileSync(join(assets, 'standalone-shell.html'), 'utf8')
  .replace('<title>TITLE</title>', '<title>visual-tutor example</title>')
  .replace(/<body>[\s\S]*<\/body>/, '<body>%%BODY%%</body>')
  .replace('margin:2rem auto', 'margin:1rem auto');

function withData(template, data) {
  const src = readFileSync(join(assets, template), 'utf8');
  if (!data) return src;
  const start = src.indexOf('var DATA = {');
  const end = src.indexOf('\n};', start) + 3;
  return src.slice(0, start) + 'var DATA = ' + data.trim() + ';' + src.slice(end);
}

const examples = [
  {
    name: 'mode-picker', template: 'mode-picker.html',
    data: `{
  recommended: 3, pickLabel: "Выбрать", recommendedLabel: "Рекомендую",
  promptTemplate: "Режим {n}: {title}", fallbackNote: "Напиши номер режима в чат.",
  modes: [
    { n: 1, icon: "ti-books", title: "Теория + разминка + задачи", desc: "Теория по каждой части, разминочные задачи, потом задачи из зестава с подсказками.", steps: "3 части · ~4 ч" },
    { n: 2, icon: "ti-book", title: "Теория + задачи", desc: "Сжатая теория по части, затем задачи из зестава с подсказками.", steps: "3 части · ~3 ч" },
    { n: 3, icon: "ti-bulb", title: "Задачи с помощью", desc: "Сразу нерешённые задачи. Подсказки по ступенькам, теорию подтягиваем по ходу.", steps: "~2,5 ч" },
    { n: 4, icon: "ti-target", title: "Задачи без помощи", desc: "Симуляция коллоквиума: решаешь сам, я проверяю, ставлю баллы и разбираю ошибки.", steps: "~1,5 ч" }
  ]
}`
  },
  {
    name: 'practice-problem', template: 'practice-problem.html',
    data: `{
  id: "W1 · sprawdzenie",
  question: "Z przedziału $[0,1]$ wybieramy losowo dwie liczby $x$ i $y$. Oblicz $P(x + y \\\\geq \\\\tfrac{3}{2})$.",
  answer: 0.125, tolerance: 1e-6, placeholder: "Ответ, например 0.3 или 2/9",
  hints: [
    "Шаг 2–3: нарисуй прямую $x + y = \\\\tfrac32$. Где она пересекает стороны квадрата? С какой стороны лежит событие?",
    "Прямая проходит через $(\\\\tfrac12, 1)$ и $(1, \\\\tfrac12)$. Событие выше прямой: маленький треугольник в правом верхнем углу.",
    "Прямоугольный треугольник с катетами по $\\\\tfrac12$, а pole Ω = 1."
  ],
  solution: [
    { tex: "\\\\Omega = [0,1]^2,\\\\quad |\\\\Omega| = 1", note: "Krok 1" },
    { tex: "P(A) = \\\\frac{\\\\tfrac12\\\\cdot\\\\tfrac12\\\\cdot\\\\tfrac12}{1} = \\\\frac18", note: "Krok 4" }
  ],
  solutionNeedsAttempt: true,
  labels: { check: "Проверить", hint: "Подсказка", noMoreHints: "Подсказок больше нет", solution: "Показать решение",
    correct: "Верно!", wrong: "Пока нет. Попробуй ещё раз или возьми подсказку.", empty: "Сначала введи ответ",
    invalid: "Введи число или дробь, например 1/8", attemptFirst: "Сначала попробуй хотя бы раз", hintN: "Подсказка" }
}`,
    demo: `document.getElementById('pp-in').value='1/4';document.getElementById('pp-check').click();
document.getElementById('pp-hintbtn').click();document.getElementById('pp-hintbtn').click();`
  },
  {
    name: 'quiz', template: 'quiz.html',
    data: `{
  questions: [
    { q: "Pole obszaru (площадь области) między $y = x$ i $y = x^2$ na $[0,1]$ to:", options: ["$\\\\tfrac12$", "$\\\\tfrac13$", "$\\\\tfrac16$", "$1$"], answer: 2,
      explain: "$\\\\int_0^1 (x - x^2)\\\\,dx = \\\\tfrac12 - \\\\tfrac13 = \\\\tfrac16$. Сверху та функция, что больше на отрезке: здесь $x \\\\ge x^2$." },
    { q: "Ile wynosi (сколько равно) $\\\\int_0^2 x\\\\,dx$?", options: ["$1$", "$2$", "$4$", "$\\\\tfrac12$"], answer: 1, explain: "$\\\\tfrac{x^2}{2}$ от 0 до 2 даёт 2." },
    { q: "Która funkcja ma pochodną $2x$?", options: ["$x^2 + 5$", "$2x^2$", "$\\\\ln x$", "$2$"], answer: 0, explain: "$(x^2)' = 2x$." }
  ],
  labels: { question: "Вопрос {i} из {n}", score: "Счёт: {s}", correct: "Верно.", wrong: "Не совсем.",
    next: "Следующий вопрос", finish: "Завершить", done: "Готово: {s} / {n}", again: "Пройти заново" }
}`,
    demo: `document.querySelectorAll('.qz-opt')[1].click();`
  },
  { name: 'function-plot', template: 'function-plot.html' },
  {
    name: 'formula-steps', template: 'formula-steps.html',
    data: `{
  task: "P(\\\\text{,,statystyka''}) = \\\\,?",
  steps: [
    { tex: "|\\\\Omega| = 10!", note: "Все расстановки 10 различимых кубиков (a₁, a₂, k, s₁, s₂, t₁, t₂, t₃, y₁, y₂)" },
    { tex: "|A| = 2!\\\\cdot 1!\\\\cdot 2!\\\\cdot 3!\\\\cdot 2! = 48", note: "Внутри слова одинаковые буквы можно переставлять: a, k, s, t, y" },
    { tex: "P(A) = \\\\frac{48}{10!} = \\\\frac{1}{75\\\\,600}", note: "Типичная ошибка: потерять 48 и написать 4/10!" }
  ],
  labels: { next: "Следующий шаг", all: "Показать всё", restart: "Сначала" }
}`,
    demo: `document.getElementById('fs-all').click();`
  },
  { name: 'animation', template: 'animation.html',
    demo: `var s=document.getElementById('an-scrub');s.value=6;s.dispatchEvent(new Event('input'));` }
];

const chrome = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium'
].find(existsSync);
if (!chrome) throw new Error('Chrome or Edge not found');

for (const ex of examples) {
  let body = withData(ex.template, ex.data);
  body += `\n<script>window.addEventListener('load',function(){setTimeout(function(){${ex.demo || ''}},300);
setTimeout(function(){document.body.setAttribute('data-h',Math.ceil(document.body.getBoundingClientRect().bottom+16));},1500);});</script>`;
  const page = join(pagesDir, ex.name + '.html');
  writeFileSync(page, shell.replace('%%BODY%%', () => body));
  const url = pathToFileURL(page).href;
  const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=6000'];
  const dom = execFileSync(chrome, [...flags, '--window-size=760,800', '--dump-dom', url], { encoding: 'utf8' });
  const height = +(dom.match(/data-h="(\d+)"/) || [0, 600])[1];
  const out = join(imgDir, ex.name + '.png');
  execFileSync(chrome, [...flags, '--force-device-scale-factor=2', `--window-size=760,${height}`, `--screenshot=${out}`, url],
    { stdio: 'ignore' });
  console.log('wrote', out, height + 'px');
}
