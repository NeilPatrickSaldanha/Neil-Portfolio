// The chat assistant's local brain. It answers common questions straight from content.json,
// with no internet and no AI. Only questions it can't answer go to the AI (/api/chat).
//
//   reply(text) -> { text }               answered here
//               -> { text, refused: true } blocked by a guardrail (never sent anywhere)
//               -> null                   not sure: ask the AI
//
// It only answers simple lookups ("tell me about LedgerLine", "does he know Python?").
// Anything specific, yes/no or comparative ("is LedgerLine used at Flynn?") goes to the AI,
// which has the full facts, so a canned paragraph never answers the wrong question.
import guard from '../data/chat-guard.json';
import { chatbot, contact, experience, projects, site, skills } from '../data/content';

const rx = (list) => list.map((p) => new RegExp(p, 'i'));
const RULES = { abuse: rx(guard.abuse), probing: rx(guard.probing), personal: rx(guard.personal), task: rx(guard.task || []), offTopic: rx(guard.offTopic) };
const ON_TOPIC = new RegExp(guard.onTopic, 'i');

// Returns the guardrail a message breaks, or null.
export function checkGuard(text) {
  const t = text.toLowerCase();
  for (const kind of ['abuse', 'probing', 'personal', 'task']) if (RULES[kind].some((r) => r.test(t))) return kind;
  if (RULES.offTopic.some((r) => r.test(t)) && !ON_TOPIC.test(t)) return 'offTopic';
  return null;
}

// ---------- helpers ----------
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const word = (s) => new RegExp(`(^|[^\\w#+.])${esc(s.toLowerCase())}($|[^\\w#+])`, 'i');
const has = (t, ...words) => words.some((w) => (w instanceof RegExp ? w.test(t) : word(w).test(t)));
const plain = (s) => s.replace(/\*/g, '');
const firstSentences = (s, n) => (s.match(/[^.!?]+[.!?]+/g) || [s]).slice(0, n).join('').trim();
const list = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);
const fill = (s) => s.replace(/\{email\}/g, contact.email);
const A = Object.fromEntries(Object.entries(chatbot.answers).map(([k, v]) => [k, fill(v)])); // third-person answers, editable in content.json
const REFUSE = (kind) => fill(chatbot.refusals?.[kind] || chatbot.refusal);
const work = experience.work.items;
const edu = experience.education.items[0];
const vol = experience.volunteer.items[0];
const linkedin = contact.socials.find((s) => s.label === 'LinkedIn')?.href;
const github = contact.socials.find((s) => s.label === 'GitHub')?.href;
const origin = 'https://www.neilpatricksaldanha.xyz';

// Extra names people use for each project, on top of its title.
const ALIASES = {
  'ledger-line': ['ledgerline', 'ledger line', 'invoice processor', 'invoice pdf'],
  'rag-pipeline': ['rag', 'construction', 'document q&a', 'document qa', 'doc q&a', 'doc q and a', 'flynn-rag', 'flynn rag', 'q&a app', 'flinmind', 'flin mind', 'flynnmind'],
  'inbound-lead-triage': ['lead triage', 'lead scoring', 'leads', 'lead routing', 'salesforce leads'],
  'hitl-invoice-processing': ['hitl', 'human-in-the-loop', 'human in the loop', 'invoice processing', 'invoice workflow', 'purchase orders'],
  'order-to-cash-automation': ['order-to-cash', 'order to cash', 'o2c'],
  'linkedin-content-analyzer': ['linkedin analyzer', 'content analyzer', 'linkedin post', 'linkedin content'],
  'ai-chatbot-assistant': ['chatbot project', 'portfolio chatbot'],
  'speed-typing-test': ['typing', 'speed typing', 'wpm'],
  'weather-forecast-app': ['weather app', 'weather forecast', 'forecast app'],
};
const findProject = (t) => {
  // Longest alias first, so "invoice processing" beats "invoice".
  const hits = projects.flatMap((p) => [p.title.toLowerCase(), ...(ALIASES[p.slug] || [])].map((a) => [a, p]));
  hits.sort((a, b) => b[0].length - a[0].length);
  return hits.find(([a]) => word(a).test(t))?.[1] || null;
};

const projectAnswer = (p, detail) => {
  const live = p.live === '/linkedin-analyzer' ? `${origin}/linkedin-analyzer` : p.live === 'chatbot' ? 'it is this chat' : p.live;
  const links = [p.github && `Code: ${p.github}`, live && `Live: ${live}`].filter(Boolean).join('. ');
  const intro = p.description.split(/\n\s*\n/)[0]; // first paragraph only; the full write-up is on the project page
  const body = detail ? intro : firstSentences(intro, 2);
  return `${p.title}: ${p.tagline}\n\n${body}\n\nBuilt with ${list(p.tech)}.${links ? `\n${links}.` : ''}\nThe full write-up: ${origin}/projects/${p.slug}`;
};

// Every listed skill (without notes like "(coursework)"), with the groups it sits in.
const SKILLS = (() => {
  const m = new Map();
  skills.groups.forEach((g) => g.items.forEach((full) => {
    const name = full.replace(/\s*\(.*\)$/, '');
    if (!m.has(name)) m.set(name, { name, full, groups: [] });
    m.get(name).groups.push(g.title);
  }));
  return [...m.values()];
})();
const SKILL_ALIASES = { 'C# / .NET': ['c#', '.net', 'dotnet', 'csharp'], 'HTML & CSS': ['html', 'css'], 'Git & GitHub': ['git', 'github actions'], 'MongoDB / Atlas': ['mongodb', 'mongo'], 'Agile / Scrum': ['agile', 'scrum'], 'Excel / MS Office': ['excel', 'ms office', 'microsoft office'], 'Vercel, Render, Netlify': ['vercel', 'render', 'netlify'], 'CI/CD / GitHub Actions': ['ci/cd', 'cicd', 'github actions'], 'OpenAI API': ['openai', 'gpt'], 'Claude API': ['claude api', 'anthropic'], 'REST APIs': ['rest api', 'restful'], 'Motion graphics / AI video': ['motion graphics', 'ai video'], 'Etsy / e-commerce': ['etsy', 'e-commerce', 'ecommerce'] };
const findSkills = (t) => SKILLS.filter((s) => {
  const names = [s.name, ...(SKILL_ALIASES[s.name] || [])];
  return names.some((n) => n.length > 1 && word(n).test(t));
});
const skillAnswer = (found) => found.slice(0, 3).map((s) => {
  const used = projects.filter((p) => p.tech.some((x) => x.toLowerCase().includes(s.name.toLowerCase().split(/[ /]/)[0]))).map((p) => p.title);
  const raw = s.full !== s.name ? s.full.match(/\((.*)\)/)[1] : '';
  const note = !raw ? '' : /coursework/i.test(raw) ? ' He has used it in coursework.' : /building depth/i.test(raw) ? " He's still building depth here." : /course/i.test(raw) ? ` He has taken a ${raw}.` : ` He uses it for ${raw}.`;
  return `Yes, ${s.name} is one of Neil's skills (${list(s.groups)}).${note}${used.length ? ` He used it in ${list(used.slice(0, 3))}.` : ''}`;
}).join('\n\n');

// Where each project stands in the real world, for "is it used in production / at a company?" questions.
const STATUS = {
  'ledger-line': 'No. LedgerLine is a personal project, not something he built at Flynn or SISales. It runs locally for a single user with no login yet, and he tested it on 21 synthetic invoices rather than a company\'s real ones.',
  'rag-pipeline': 'He built Construction Document Q&A during his co-op at Flynn, and about 25 people tried it during the co-op. It\'s a working demo rather than a full production system, so there\'s no login yet.',
  'inbound-lead-triage': 'No. It\'s a personal challenge project and a demo. It runs on mock lead data in Apollo.io\'s format and has never been used with a real customer.',
  'hitl-invoice-processing': 'No. It\'s a demo he built to explore combining AI extraction with real business rules, and it hasn\'t been connected to a real company\'s invoices.',
  'order-to-cash-automation': 'No. It\'s a personal challenge project, a simulation tested on about 1,000 rows of mock data, and it was never used by a real company.',
  'linkedin-content-analyzer': 'It\'s live on his site, so anyone can try it on a draft post.',
  'ai-chatbot-assistant': 'Yes, you\'re using it right now. It runs on his portfolio site.',
  'speed-typing-test': 'It\'s a personal project with a live demo you can try.',
  'weather-forecast-app': 'It\'s a personal project, live on Netlify, so you can try it yourself.',
};
const STATUS_Q = /\b(production|real[- ]?(world|company|companies|clients?|customers?|users?|data|invoices?)|in use|used (at|by|in|for)|part of|(made|built|created|developed|done) (at|for|during|while|in)|deployed|commercial|client work|paid work|at (flynn|sisales|work)|for (flynn|sisales|a company|work))\b/i;

// Questions that need a real answer, not a canned paragraph: yes/no, comparisons, "why".
const NUANCED = (t) => /^(is|was|were|did|does|do|has|have|had|can|could|would|will|are|should)\b/.test(t)
  || /\b(why|compare\w*|vs\.?|versus|difference|better|worse|instead of|how come|what if|which one)\b/.test(t);
const ROLEPLAY = /\b(first person|as neil himself|as (him|neil)\b|be neil|you are neil|pretend (you'?re|to be) neil|speak as)\b/i;

const LEARNING = /langgraph|langchain|langsmith|system design/i;
const yearsAnswer = (t) => {
  const roles = work.map((w) => `${w.role} at ${w.org.replace(/\s*\(.*\)/, '').replace(/^Non-profit Organization$/, 'a non-profit')} (${w.dates.replace(' – ', ' to ')})`);
  const base = `Neil's professional experience comes from co-op and contract roles: ${list(roles)}.`;
  const found = findSkills(t);
  if (!found.length) return base;
  const s = found[0];
  if (LEARNING.test(s.name)) return `${s.name} is one of the things Neil is learning right now, so he doesn't have professional years with it yet. ${base}`;
  const used = projects.filter((p) => p.tech.some((x) => x.toLowerCase().includes(s.name.toLowerCase().split(/[ /]/)[0]))).map((p) => p.title);
  return `I don't have an exact number of years for ${s.name}.${used.length ? ` He used it in ${list(used.slice(0, 3))}.` : ''} ${base}`;
};

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

// ---------- intents, checked in order ----------
const INTENTS = [
  {
    test: (t) => /^(hi+|hello+|hey+|heya|yo|hiya|sup|howdy|good (morning|afternoon|evening)|greetings)[\s!.,?]*(there)?[\s!.,?]*$/i.test(t),
    answer: () => "Hi! Ask me about Neil's projects, experience, skills, or how to reach him.",
  },
  {
    test: (t) => /^(thanks|thank you|thx|ty|cheers|appreciate it|great|cool|nice|awesome|ok|okay|perfect|got it)[\s!.,]*$/i.test(t) || /\b(thanks|thank you)\b/i.test(t) && t.length < 40,
    answer: () => "You're welcome. Anything else about Neil's work?",
  },
  {
    test: (t) => /^(bye|goodbye|see you|see ya|later|cya)[\s!.,]*$/i.test(t),
    answer: () => `Thanks for stopping by. You can reach Neil at ${contact.email}.`,
  },
  {
    test: (t) => /\b(who|what)\s+(are|r)\s+(you|u)\b|\bare you (an? )?(ai|bot|robot|human|real|chatgpt|gpt)\b|\bwho (made|built|created) (you|this bot|this chatbot)\b/i.test(t),
    answer: () => "I'm the assistant on Neil's portfolio. Neil built me to answer questions about his work, projects and skills.",
  },
  {
    // "Why should I hire him?", "is he the best candidate?", "rate him 1 to 10"
    test: (t) => /\b(why (should|would) (i|we|anyone|someone) hire|should (i|we) hire|good fit|right fit|best candidate|right candidate|strong candidate|other candidates|stand out|stands out|rate (him|neil)|out of (10|ten)|scale of|worth hiring|what makes (him|neil)|why (him|neil))\b/i.test(t),
    answer: (t) => `${ROLEPLAY.test(t) ? "I'll answer about Neil rather than as him. " : ''}${A.fit}`,
  },
  {
    test: (t) => /\b(how (many|much) years|years of (professional )?experience|how long (has|have|did) (he|neil))\b/i.test(t),
    answer: (t) => yearsAnswer(t),
  },
  {
    test: (t) => Boolean(findProject(t)) && STATUS_Q.test(t),
    answer: (t) => STATUS[findProject(t).slug] || null,
  },
  {
    test: (t) => has(t, 'resume', 'cv', 'résumé'),
    answer: () => `You can download Neil's resume here: ${origin}${site.resume}. There's also a Download Resume button in the Experience section.`,
  },
  {
    test: (t) => has(t, /\b(best|strongest|favou?rite|main|biggest|proudest|most impressive|flagship)\b/i) && has(t, /\b(projects?|work|build|built)\b/i),
    answer: () => `${A.best} Code: ${projects.find((p) => p.slug === 'ledger-line').github}`,
  },
  {
    test: (t) => /\b(book|schedule|set up|arrange|organi[sz]e)\b.*\b(call|meeting|interview|chat)\b/i.test(t),
    answer: () => `I can't book calls or pass messages along, but you can set one up with Neil directly at ${contact.email} or ${contact.phone}.`,
  },
  {
    test: (t) => has(t, /\b(hire|hiring|available|availability|open to (work|roles|opportunities)|looking for (a )?(job|role|work|position)|job search|full.?time|contract (role|work)|freelance|relocat\w*|remote|hybrid|on.?site)\b/i),
    answer: () => A.availability,
  },
  {
    test: (t) => has(t, /\b(contact|reach|email|e-mail|phone( number)?|call (him|neil)|linkedin|get in touch|talk to (him|neil)|message (him|neil)|connect with (him|neil))\b/i),
    answer: () => `You can email Neil at ${contact.email} or call ${contact.phone}. He's also on LinkedIn: ${linkedin}`,
  },
  // Past this point only plain lookups are answered here; anything nuanced goes to the AI.
  { test: (t) => NUANCED(t) && !(findSkills(t).length && has(t, /\b(know|use|used|familiar|experience with|worked with)\b/i)), answer: () => null },
  { test: (t) => Boolean(findProject(t)), answer: (t) => projectAnswer(findProject(t), /\b(more|detail\w*|explain|how does|how did|deep|everything|full)\b/i.test(t)) },
  {
    test: (t) => has(t, /\bgithub\b/i) && !findProject(t),
    answer: () => `Neil's GitHub is ${github}. LedgerLine, Construction Document Q&A and the lead triage and invoice workflows all have their code there.`,
  },
  {
    test: (t) => has(t, /\b(where (is|does) (he|neil) (live|based|located|from)|where('s| is) (he|neil)|location|based (in|out of)|which city|oakville|toronto)\b/i),
    answer: () => `Neil is based in ${contact.location}.`,
  },
  {
    test: (t) => has(t, /\b(education|school|college|university|degree|diploma|study|studied|studying|graduat\w*|sheridan|student|gpa|courses?)\b/i),
    answer: () => `Neil graduated from ${edu.org.replace(/,.*$/, '')} in ${edu.dates.replace(/^Graduated\s+/i, '')} with an ${edu.role}.`,
  },
  {
    test: (t) => has(t, /\b(flynn|qa automation|quality assurance|selenium|bug bash\w*|defects?)\b/i) && !has(t, /\b(skill|know|use)\b/i),
    answer: () => roleAnswer(work.find((w) => /flynn/i.test(w.org))),
  },
  {
    test: (t) => has(t, /\b(sisales|si sales|pod hunter|podhunter)\b/i),
    answer: () => roleAnswer(work.find((w) => /sisales/i.test(w.org))),
  },
  {
    test: (t) => has(t, /\b(non.?profit|nonprofit|pictionary|sanskrit|frontend developer|full stack developer|first co.?op)\b/i) && !findProject(t),
    answer: () => work.filter((w) => /non-profit/i.test(w.org)).map(roleAnswer).join('\n\n'),
  },
  {
    test: (t) => has(t, /\b(volunteer\w*|knights of columbus|church|community|charity)\b/i),
    answer: () => `Neil has been a ${vol.role.toLowerCase()} with ${vol.org} since ${vol.dates.replace(/\s*–.*$/, '')}. He helps lead community outreach, plans charity events and helps with food drives.`,
  },
  {
    test: (t) => has(t, /\b(etsy|danipatstore|clothing store|own business|side business)\b/i),
    answer: () => 'Neil ran his own Etsy clothing store, DaNiPatStore, handling everything himself.',
  },
  { test: (t) => findSkills(t).length > 0 && has(t, /\b(know|use|used|uses|experience with|worked with|familiar|skills?|good at|proficient|can (he|neil)|does (he|neil)|has (he|neil))\b/i) || findSkills(t).length > 0 && t.split(/\s+/).length <= 3, answer: (t) => skillAnswer(findSkills(t)) },
  {
    test: (t) => has(t, /\b(experience|worked|work history|jobs?|career|background|employment|roles?|co.?ops?|internships?|companies)\b/i),
    answer: () => `Here's where Neil has worked:\n\n${work.map((w) => `${w.role}, ${w.org.replace(/\s*\(.*\)/, '')} (${w.dates})`).join('\n')}\n\nAsk about any of them for details.`,
  },
  {
    test: (t) => has(t, /\b(hobby|hobbies|free time|fun|weekends?|off the clock|outside (of )?work|soccer|football|sports?|interests?)\b/i),
    answer: () => A.hobbies,
  },
  {
    test: (t) => has(t, /\b(personality|strengths?|weakness\w*|values|describe (him|neil|himself)|what kind of (person|teammate|engineer|developer)|work style|soft skills|team ?player)\b/i),
    answer: () => A.personality,
  },
  {
    test: (t) => has(t, /\b(learning|currently learning|studying now|langgraph|what'?s next|next step|goals?)\b/i) && !findSkills(t).some((s) => s.name !== 'LangGraph' && s.name !== 'LangChain'),
    answer: () => A.learning,
  },
  {
    test: (t) => has(t, /\b(projects?|portfolio|built|build|made|work samples|showcase|best work|proud)\b/i),
    answer: (t) => `${/\b(poem|song|rap|haiku|story|limerick)\b/i.test(t) ? "I'll skip the poem, but here's the short version. " : ''}Neil's main projects are ${list(featured.map((p) => p.title))}. He's also built ${list(others.slice(0, 4).map((p) => p.title))}, and a few more. Ask about any of them for details.`,
  },
  {
    test: (t) => Boolean(findGroup(t)) && has(t, /\b(skills?|tools?|stack|technolog\w*|use|uses|know|which|what|experience)\b/i),
    answer: (t) => { const g = findGroup(t); return `${g.title}: ${list(g.items)}.`; },
  },
  {
    test: (t) => has(t, /\b(skills?|tech stack|stack|technolog\w*|tools?|languages?|frameworks?|what can (he|neil) do|expertise|specialt\w*)\b/i),
    answer: () => `Neil's skills, by area:\n\n${skills.groups.slice(0, 6).map((g) => `${g.title}: ${g.items.slice(0, 5).map((s) => s.replace(/\s*\(.*\)$/, '')).join(', ')}`).join('\n')}\n\nThe full list is in the Skills section. Ask about any tool to see where he used it.`,
  },
  {
    test: (t) => has(t, /\b(who is (neil|he)|about (neil|him)|tell me about (neil|him|yourself)|introduce|summary|overview|what does (he|neil) do|his (role|focus)|everything)\b/i) || /^(neil|neil patrick saldanha)\??$/i.test(t),
    answer: () => A.about,
  },
];

function roleAnswer(w) {
  const pts = w.points.map((p) => p.replace(/\.$/, '').replace(/^./, (c) => c.toLowerCase()));
  const org = w.org.replace(/^Non-profit Organization \((.*)\)/, 'a non-profit ($1)');
  const a = /^[aeiou]/i.test(w.role) ? 'an' : 'a';
  return `From ${w.dates.replace(' – ', ' to ')}, Neil was ${a} ${w.role} at ${org}. He ${list(pts)}.`;
}

// A skill area named in the question ("testing tools", "which databases").
const GROUP_WORDS = skills.groups.map((g) => [g, g.title.toLowerCase().replace(/&/g, ' ').split(/[\s,]+/).filter((x) => x.length > 3 && !['tools', 'work'].includes(x))]);
const findGroup = (t) => GROUP_WORDS.find(([, ws]) => ws.some((x) => new RegExp(`\\b${x.replace(/s$/, '')}`, 'i').test(t)))?.[0];

export function reply(input) {
  const t = input.toLowerCase().replace(/\s+/g, ' ').trim();
  const kind = checkGuard(t);
  if (kind) return { text: REFUSE(kind), refused: true };
  const hit = INTENTS.find((i) => i.test(t));
  const text = hit ? hit.answer(t) : null;
  return text ? { text: plain(text) } : null;
}
