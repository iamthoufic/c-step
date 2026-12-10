/* Cstep: runs one C program in a background worker, so a loop that never ends
   can't freeze the page. Uses JSCPP (assets/vendor/jscpp.js), a C/C++ interpreter
   written in JavaScript. The page sends { id, code, input } and gets back
   { id, out, chunks, exit, error }: out is everything the program printed, chunks interleaves it
   with the input scanf read (["o", text] or ["i", text]), and error = { line, title, detail, raw }. */
'use strict';
importScripts('vendor/jscpp.js');

const TIME_LIMIT = 5000;     // ms, checked inside the interpreter
const OUTPUT_LIMIT = 100000; // characters

/* ---------- #define, done here because JSCPP's own version swallows the next line ---------- */
// Blank out comments and string/char literals, keeping every newline and the length,
// so positions in the mask match positions in the real source.
function mask(src) {
  return src.replace(/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g,
    m => m.replace(/[^\n]/g, ' '));
}
function splitArgs(s) {
  const args = []; let depth = 0, cur = '', q = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (q) { cur += ch; if (ch === '\\') { cur += s[++i] || ''; } else if (ch === q) q = ''; continue; }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) { args.push(cur.trim()); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim() || args.length) args.push(cur.trim());
  return args;
}
function expand(src, macros, depth = 0) {
  if (!macros.size || depth > 8) return src;
  const m = mask(src);
  let out = '', last = 0, changed = false;
  const re = /[A-Za-z_]\w*/g;
  let t;
  while ((t = re.exec(m))) {
    const def = macros.get(t[0]);
    if (!def) continue;
    let end = re.lastIndex, body = def.body;
    if (def.params) {
      let j = end;
      while (j < src.length && /[ \t]/.test(src[j])) j++;
      if (src[j] !== '(') continue;
      let d = 0, k = j;
      for (; k < src.length; k++) { if (m[k] === '(') d++; else if (m[k] === ')' && --d === 0) break; }
      if (k >= src.length) continue;
      const args = splitArgs(src.slice(j + 1, k));
      body = body.replace(/[A-Za-z_]\w*/g, w => { const p = def.params.indexOf(w); return p >= 0 ? (args[p] ?? '') : w; });
      end = k + 1;
      re.lastIndex = end;
    }
    out += src.slice(last, t.index) + body;
    last = end; changed = true;
  }
  out += src.slice(last);
  return changed ? expand(out, macros, depth + 1) : out;
}
function prepare(code) {
  let src = code.replace(/\r\n?/g, '\n');
  if (!src.endsWith('\n')) src += '\n';
  const m = mask(src);
  const lines = src.split('\n'), mlines = m.split('\n');
  const macros = new Map();
  for (let i = 0; i < lines.length; i++) {
    const d = mlines[i].match(/^\s*#\s*(define|undef)\s+([A-Za-z_]\w*)(\([^)]*\))?/);
    if (!d) continue;
    if (d[1] === 'undef') { macros.delete(d[2]); lines[i] = ''; continue; }
    // the body: rest of the real line (strings intact), joined with "\" continuations, minus comments
    let rest = lines[i].slice(d[0].length), mrest = mlines[i].slice(d[0].length), n = i;
    while (/\\\s*$/.test(mrest) && n + 1 < lines.length) {
      rest = rest.replace(/\\\s*$/, ' ') + lines[n + 1]; mrest = mrest.replace(/\\\s*$/, ' ') + mlines[n + 1];
      lines[++n] = '';
    }
    const body = stripComments(rest).trim();
    const params = d[3] ? d[3].slice(1, -1).split(',').map(s => s.trim()).filter(Boolean) : null;
    macros.set(d[2], { params, body });
    lines[i] = '';
  }
  return { src: expand(lines.join('\n'), macros), hasMain: /\bmain\s*\(/.test(m) };
}
function stripComments(s) {
  return s.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\/\*[\s\S]*?\*\/|\/\/.*$/g, x => (x[0] === '/' ? ' ' : x));
}

/* ---------- turning interpreter errors into plain advice ---------- */
const ADVICE = [
  [/method main with parameters \(\) is already defined/, 'main() is written more than once',
    'A C program can have only one main function. Comment out or delete the extra one (wrap the old version in /* and */).'],
  [/is already defined|redefinition|already declared/i, 'Something is defined twice',
    'The same name is declared twice in one place. Rename it or remove one of them.'],
  [/overflow of NaN|uninitialized value/i, 'A variable is used before it has a value',
    'In C a new variable holds garbage until you give it a value. Start it off, for example int sum = 0;'],
  [/you must return a value/, 'A function ends without return',
    'This function promises a value (it isn\'t void), so every path through it must end with return.'],
  [/scanf has more placeholders/, 'scanf has more placeholders than variables',
    'Every %d, %f, %c or %s in scanf needs its own &variable after the format string.'],
  [/Memory overflow|Not enough memory/i, 'Memory error',
    'Often this means scanf was given a plain variable instead of its address: write scanf("%d", &num), with the &. It can also be a loop that never ends.'],
  [/Time limit exceeded/, 'Stopped after 5 seconds',
    'The program was still running after 5 seconds. Look for a loop whose condition never becomes false.'],
  [/cannot find library: (\S+)/, 'This header isn\'t available here',
    'The in-browser C runner has stdio.h, stdlib.h, string.h, math.h, ctype.h, time.h and stdbool.h.'],
  [/overflow of/, 'A number is too big for its type',
    'The value doesn\'t fit in this type. An int holds about ±2 billion; use a smaller number or a wider type.'],
  [/divided by zero|division by zero/i, 'Division by zero', 'Dividing a whole number by 0 crashes a C program. Check the divisor first.'],
  [/insufficient arguments|got \d+ printf arguments/i, 'printf has fewer values than placeholders',
    'Every %d, %f, %c or %s needs a matching value after the format string.'],
  [/(\w+) is not defined|cannot find function|not defined/i, 'A name isn\'t defined',
    'Check the spelling, and that the variable or function is declared before you use it.'],
  [/Parsing Failure/i, 'Syntax error',
    'This line doesn\'t follow C\'s grammar. Look for a missing ; at the end of the line before, or an unmatched ( or {.'],
];
function explain(err, code, ranOut) {
  const raw = String(err && err.message || err);
  let line = 0;
  const lc = raw.match(/^(\d+):(\d+)\s/) || raw.match(/line (\d+) \(column (\d+)\)/);
  if (lc) line = +lc[1];
  let title = 'Error', detail = '', matched = null;
  for (const [re, t, d] of ADVICE) if (re.test(raw)) { title = t; detail = d; matched = re; break; }
  if (ranOut && /NaN|uninitialized|Time limit/.test(raw)) {
    title = 'The program ran out of input';
    detail = 'scanf wanted another value, but the Input box had nothing left, so a variable never got its value. Type every value the program reads into the Input box, separated by spaces or new lines, then run it again.';
  }
  const short = raw.replace(/^ERROR: (Parsing|Preprocessing) Failure:\n?/, '').split('\n')[0].replace(/^\d+:\d+\s*/, '');
  // The interpreter's own words only help when they name something, such as a missing variable.
  const keepRaw = !matched || /not defined|cannot find/.test(raw);
  return { line, title, detail, raw: keepRaw && !/Parsing Failure|Preprocessing Failure/.test(raw) ? short : '' };
}

self.onmessage = e => {
  const { id, code, input } = e.data;
  let out = '', ranOut = false;
  const chunks = [];
  const push = (k, t) => { const last = chunks[chunks.length - 1]; if (last && last[0] === k) last[1] += t; else chunks.push([k, t]); };
  const t0 = performance.now();
  const stdio = {
    onEOF() { ranOut = true; },
    echo(s) { push('i', s); },
    write(s) {
      out += s;
      push('o', s);
      if (out.length > OUTPUT_LIMIT) throw new Error('Output limit: the program printed more than 100,000 characters.');
    },
  };
  try {
    const { src, hasMain } = prepare(code);
    if (!hasMain) {
      self.postMessage({ id, out: '', ms: 0, error: { line: 0, title: 'There is no main() to run', detail: 'Every C program starts at int main(). Everything in this file is commented out, or main is missing.', raw: '' } });
      return;
    }
    const exit = self.JSCPP.run(src, String(input || '').replace(/\r\n?/g, '\n') + '\n', { stdio, maxTimeout: TIME_LIMIT });
    self.postMessage({ id, out, chunks, ranOut, exit: typeof exit === 'number' ? exit : 0, ms: performance.now() - t0 });
  } catch (err) {
    const raw = String(err && err.message || err);
    const error = /^Output limit/.test(raw)
      ? { line: 0, title: 'Too much output', detail: 'The program printed more than 100,000 characters and was stopped. Is a loop running forever?', raw: '' }
      : explain(err, code, ranOut);
    self.postMessage({ id, out, chunks, ranOut, ms: performance.now() - t0, error });
  }
};
self.postMessage({ ready: true });
