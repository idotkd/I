/* parse-workbook.mjs — turn the extracted ISSA workbook text into deck JSON.
 *
 * The workbook is a fillable PDF: a unit heading, a prompt, then a run of
 * underscores where you'd write. Stripping the underscores leaves headings,
 * prompts, and page furniture — so the job is telling those three apart.
 *
 *   node tools/parse-workbook.mjs <clean-text-file> > content/questions.json
 */
import fs from 'node:fs';

const src = process.argv[2];
if (!src) {
  console.error('usage: node tools/parse-workbook.mjs <clean-text-file>');
  process.exit(1);
}

const lines = fs.readFileSync(src, 'utf8').split('\n').map((l) => l.trim());

// Page headers/footers and running titles — never study content.
const FURNITURE = [
  /^International Sports Sciences Association$/i,
  /^Corrective Exercise Workbook and Study Guide$/i,
  /^\d+\s*\|/,            // "64 | Unit 13"
  /\|\s*\d+$/,            // "Soft Tissue Assessments and Correctives | 63"
  /^TOPICS COVERED IN THIS UNIT$/i,
  /^UNIT \d+\s*$/i,       // bare unit number; the titled line follows
  /^\.*$/
];

const QUESTION_START =
  /^(List|Explain|Describe|Name|Define|Identify|Discuss|Compare|Fill|True|What|Why|How|Which|When|Where|State|Give|Provide)\b/i;

const units = [];
let current = null;


for (let line of lines) {
  if (!line) continue;
  if (FURNITURE.some((re) => re.test(line))) continue;

  // "UNIT 5: MOVEMENT" or "INTRODUCTION: ."
  const heading = line.match(/^(UNIT\s+(\d+)|INTRODUCTION)\s*:\s*(.*)$/i);
  if (heading) {
    const num = heading[2] ? Number(heading[2]) : 0;
    const title = (heading[3] || '').replace(/\.$/, '').trim();
    current = {
      unit: num,
      id: num === 0 ? 'intro' : `unit-${num}`,
      title: title || (num === 0 ? 'What Is Corrective Exercise?' : `Unit ${num}`),
      questions: []
    };
    units.push(current);
    continue;
  }

  if (!current) continue;

  const isQuestion = line.endsWith('?') || QUESTION_START.test(line);
  if (!isQuestion) continue;
  if (line.split(/\s+/).length < 3) continue;   // stray fragment

  // Section banners are set in caps and repeat the unit title — not prompts.
  if (line === line.toUpperCase()) continue;

  // The PDF hard-wraps mid-word, so extracted text carries the hyphen
  // through: "mili- tary", "com- pensation". Rejoin before anything reads it.
  line = line.replace(/([a-z])-\s+([a-z])/g, '$1$2');

  // A workbook line often bundles follow-ups: "Why X? How will you Y?"
  // Keep them on one card (that's how the workbook groups them) but record
  // the parts so the app can show them as separate things to cover.
  const parts = line.match(/[^?]+\?|[^?]+$/g)
    ?.map((p) => p.trim())
    .filter((p) => p.split(/\s+/).length >= 3) ?? [line];

  current.questions.push({
    id: `${current.id}-q${current.questions.length + 1}`,
    prompt: line,
    parts: parts.length > 1 ? parts : undefined
  });
}

const nonEmpty = units.filter((u) => u.questions.length);
const total = nonEmpty.reduce((n, u) => n + u.questions.length, 0);

process.stderr.write(
  `parsed ${nonEmpty.length} units, ${total} questions\n` +
    nonEmpty.map((u) => `  ${u.id}: ${u.questions.length}`).join('\n') + '\n'
);

process.stdout.write(JSON.stringify({ units: nonEmpty }, null, 2) + '\n');
