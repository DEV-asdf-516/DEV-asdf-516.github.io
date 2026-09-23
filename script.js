// ── LANGUAGE COLORS (shared by the language cloud and project card badges/tags) ──
const LANG_COLORS = {
  Java: '#ff6b6b',
  Python: '#c084fc',
  TypeScript: '#6b9bff',
  JavaScript: '#ffd166',
  Dart: '#4ef0c0',
  Shell: '#89e051',
};

// ── SKILLS DATA ──
const skills = [
  {
    name: 'Server', pct: 90, color: '#ffd166',
    tags: [
      'Spring Boot',
      'JPA',
      'MyBatis',
      'QueryDSL',
      'JDBC',
      'jOOQ',
      'FastAPI'
    ]
  },
  {
    name: 'DB', pct: 82, color: '#fb923c',
    tags: ['MySQL', 'MariaDB', 'Aurora RDS', 'SQLite', 'Redis', 'MongoDB']
  },
  {
    name: 'LLM/Agent Automation', pct: 81, color: '#faf031ff',
    tags: [
      'Claude Code',
      'Codex',
      'Ollama',
      'Spring AI',
      'LLM API',
      'Prompt Engineering'
    ]
  },
  {
    name: 'Infrastructure', pct: 70, color: '#4ef0c0',
    tags: [
      'AWS EC2', 'AWS Lambda', 'AWS CloudFront',
      'AWS S3', 'AWS ECR', 'AWS GuardDuty',
      'AWS SQS','Prometheus', 'Grafana', 
      'Algolia', 'Meilisearch'
    ]
  },
  {
    name: 'DevOps', pct: 66, color: '#ff6b6b',
    tags: ['Docker', 'Docker Compose', 'GitLab CI/CD', 'Github Actions', 'AWS CodeDeploy']
  },
  {
    name: 'Client', pct: 61, color: '#6b9bff',
    tags: ['Flutter', 'tkinter(Python GUI)', 'Electron','Chrome Extension']
  },
];

const grid = document.getElementById('skillGrid');
skills.forEach(s => {
  grid.innerHTML += `
  <div class="skill-card" style="--c:${s.color}">
    <div class="skill-header">
      <span class="skill-name">${s.name}</span>
    </div>
    <div class="bar-track"><div class="bar-fill" data-pct="${s.pct}" style="background:${s.color};box-shadow:0 0 6px ${s.color}"></div></div>
    <div class="skill-tags">${s.tags.map(t => `<span class="stag">${t}</span>`).join('')}</div>
  </div>`;
});

// animate bars
setTimeout(() => {
  document.querySelectorAll('.bar-fill').forEach(el => {
    el.style.width = el.dataset.pct + '%';
  });
}, 200);

// ── RADAR ──
const dims = [
  { label: 'Learning Agility', val: 92, color: '#ff6b6b' },
  { label: 'System Design', val: 76, color: '#ffd166' },
  { label: 'Automation', val: 88, color: '#c084fc' },
  { label: 'Problem Solving', val: 90, color: '#6b9bff' },
  { label: 'Communication', val: 47, color: '#4ef0c0' },
  { label: 'Team Work', val: 71, color: '#fb923c' },
];

const cx = 100, cy = 100, r = 72, n = dims.length;
const svg = document.getElementById('radarSvg');

// grid circles
[0.25, 0.5, 0.75, 1].forEach(t => {
  const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  c.setAttribute('cx', cx); c.setAttribute('cy', cy);
  c.setAttribute('r', r * t);
  c.setAttribute('fill', 'none');
  c.setAttribute('stroke', '#1e2330');
  c.setAttribute('stroke-width', '1');
  svg.appendChild(c);
});

// axis lines & labels
dims.forEach((d, i) => {
  const angle = (Math.PI * 2 / n) * i - Math.PI / 2;
  const x2 = cx + r * Math.cos(angle);
  const y2 = cy + r * Math.sin(angle);
  const lx = cx + (r + 18) * Math.cos(angle);
  const ly = cy + (r + 18) * Math.sin(angle);

  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', cx); line.setAttribute('y1', cy);
  line.setAttribute('x2', x2); line.setAttribute('y2', y2);
  line.setAttribute('stroke', '#1e2330'); line.setAttribute('stroke-width', '1');
  svg.appendChild(line);

  const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  text.setAttribute('x', lx); text.setAttribute('y', ly + 4);
  text.setAttribute('text-anchor', 'middle');
  text.setAttribute('fill', '#4a5568');
  text.setAttribute('font-size', '9');
  text.setAttribute('font-family', 'Space Mono,monospace');
  text.textContent = d.label;
  svg.appendChild(text);
});

// data polygon
function makePolygon(vals, opacity) {
  const pts = vals.map((v, i) => {
    const angle = (Math.PI * 2 / n) * i - Math.PI / 2;
    const rr = r * (v / 100);
    return [cx + rr * Math.cos(angle), cy + rr * Math.sin(angle)];
  });
  const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
  poly.setAttribute('points', pts.map(p => p.join(',')).join(' '));
  return poly;
}

// baseline polygon (100%)
const baseline = makePolygon(dims.map(() => 100));
baseline.setAttribute('fill', 'rgba(160,140,200,0.09)');
baseline.setAttribute('stroke', 'none');
svg.appendChild(baseline);

const fill = makePolygon(dims.map(d => d.val));
fill.setAttribute('fill', 'rgba(78,240,192,0.08)');
fill.setAttribute('stroke', '#4ef0c0');
fill.setAttribute('stroke-width', '1.5');
svg.appendChild(fill);

// dots
dims.forEach((d, i) => {
  const angle = (Math.PI * 2 / n) * i - Math.PI / 2;
  const rr = r * (d.val / 100);
  const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  dot.setAttribute('cx', cx + rr * Math.cos(angle));
  dot.setAttribute('cy', cy + rr * Math.sin(angle));
  dot.setAttribute('r', '4');
  dot.setAttribute('fill', d.color);
  dot.setAttribute('filter', `drop-shadow(0 0 4px ${d.color})`);
  svg.appendChild(dot);
});

// legend
const legend = document.getElementById('radarLegend');
dims.forEach(d => {
  legend.innerHTML += `
    <div class="legend-item">
      <div class="legend-dot" style="background:${d.color};box-shadow:0 0 6px ${d.color}"></div>
      <span style="font-size:11px;font-family:'Space Mono',monospace;color:#c8d0e0;width:110px">${d.label}</span>
      <div class="legend-bar-wrap">
        <div class="legend-bar" data-pct="${d.val}" style="background:${d.color}"></div>
      </div>
      <span class="legend-pct">${d.val}%</span>
    </div>`;
});
setTimeout(() => {
  document.querySelectorAll('.legend-bar').forEach(el => {
    el.style.width = el.dataset.pct + '%';
  });
}, 300);

// ── TIMELINE ──
const events = [
  {
    date: '2025.10-now', title: '빅웨이브로보틱스(주)', desc: [
      '빅웨이브로보틱스 US 사이트 백엔드 개발 및 운영',
      '내부망 전용 서버 모니터링 대시보드 구축',
      '마로솔 플랫폼 백엔드 개발 및 운영',
    ],
    color: '#4ef0c0'
  },
  {
    date: '2022.11-2025.10', title: '오큐브(주)', desc: [
      '이카플러그 전기차 급속 충전기 GUI 2종 개발',
      '2025 제조데이터 표준화 사업 참여 - 참조모델 지원 도구 GUI 2종 개발',
      'StageFive 청구수납 BackOffice 백엔드 개발',
      '자사 금융 데이터 솔루션 개발',
    ], color: '#d3d3d3ff'
  },
];

const tl = document.getElementById('timeline');
events.forEach(e => {
  tl.innerHTML += `
  <div class="tl-item" style="--c:${e.color}">
    <div class="tl-date">${e.date}</div>
    <div class="tl-title">${e.title}</div>
    <div class="tl-desc">${Array.isArray(e.desc) ? `<ul>${e.desc.map(d => `<li>${d}</li>`).join('')}</ul>` : e.desc}</div>
  </div>`;
});

// ── PROJECTS ──
const projects = [
  {
    name: 'feature-skill',
    desc: '설계·구현 문서가 검증자와 합의될 때까지 구현을 시작하지 않는 Claude Code 다중 에이전트 합의 파이프라인 스킬',
    lang: 'Shell', langColor: LANG_COLORS.Shell,
    tags: ['Claude Code', 'Codex', 'AI Agent'],
    url: 'https://github.com/DEV-asdf-516/feature-skill'
  },
  {
    name: 'Pin ball chat',
    desc: 'Zeta에서 영감을 받아 처음부터 만들어보는 1인용 캐릭터 챗봇 시스템',
    lang: 'Python', langColor: LANG_COLORS.Python,
    tags: ['FastAPI', 'JavaScript', 'LLM'],
    url: 'https://github.com/DEV-asdf-516/Pin-ball-chat'
  },
  {
    name: '잡코리아 2025 AI Challenge Back-End 개발 과제',
    desc: '[특별상 수상] 극한의 가성비 추구로 그럴싸한 커리어 코치 챗봇 API 만들기',
    lang: 'Java', langColor: LANG_COLORS.Java,
    tags: ['Spring Boot', 'Ollama'],
    url: 'https://github.com/DEV-asdf-516/AI-Challenge-Career-Coach-API'
  },
  {
    name: '두근두근 하룻치 생일 대작전!',
    desc: "Ren'Py 비주얼 노벨 게임 외주 개발",
    lang: 'Python', langColor: LANG_COLORS.Python,
    tags: ['RenPy', 'Game', 'Visual Novel'],
    url: 'https://github.com/DEV-asdf-516/game-happy-birth-day-haruchi'
  },
];

const pg = document.getElementById('projectsGrid');
projects.forEach(p => {
  pg.innerHTML += `
    <a class="project-card" href="${p.url}" target="_blank" rel="noopener">
      <div class="project-name">${p.name}</div>
      <div class="project-desc">${p.desc}</div>
      <div class="project-footer">
        <span class="project-lang" style="background:${p.langColor}18;border:1px solid ${p.langColor}40;color:${p.langColor}">${p.lang}</span>
        ${p.tags.map(t => {
    const c = LANG_COLORS[t];
    return c
      ? `<span class="project-tag" style="background:${c}18;border:1px solid ${c}40;color:${c}">${t}</span>`
      : `<span class="project-tag">${t}</span>`;
  }).join('')}
      </div>
    </a>`;
});

// ── TRAITS ──
const traits = [
  { icon: '🔧', name: '실용주의자', desc: '이론보다 동작하는 코드 선호' },
  { icon: '🦥', name: '생산적 게으름', desc: '반복 작업은 자동화' },
  { icon: '🔄', name: '점진적 개선', desc: '동작 먼저, 이후 지속적 개선' },
  { icon: '🚀', name: '빠른 실행력', desc: '일단 해봄' },
];

const tg = document.getElementById('traitGrid');
traits.forEach(t => {
  tg.innerHTML += `
    <div class="trait-card">
      <div class="trait-icon">${t.icon}</div>
      <div class="trait-name">${t.name}</div>
      <div class="trait-desc">${t.desc}</div>
    </div>`;
});

// ── LANGUAGES ──
const languages = ['Java', 'Python', 'Dart', 'JavaScript'];

const kc = document.getElementById('languageCloud');
languages.forEach(name => {
  const c = LANG_COLORS[name];
  kc.innerHTML += `<span class="language" style="
background:${c}18;
border:1px solid ${c}40;
color:${c}
">${name}</span>`;
});

// ── VISITOR COUNTERS (today + all-time, deduped per browser via localStorage) ──
(function () {
  const namespace = 'dev-asdf-516-github-io';

  function trackCounter(counterKey, storageKey, countEl) {
    const alreadyCounted = localStorage.getItem(storageKey) === '1';
    const endpoint = alreadyCounted
      ? `https://abacus.jasoncameron.dev/get/${namespace}/${counterKey}`
      : `https://abacus.jasoncameron.dev/hit/${namespace}/${counterKey}`;

    fetch(endpoint)
      .then(res => res.json())
      .then(data => {
        if (!alreadyCounted) localStorage.setItem(storageKey, '1');
        if (countEl) countEl.textContent = data.value;
      })
      .catch(() => {
        if (countEl) countEl.textContent = '-';
      });
  }

  const todayKey = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  trackCounter(`visits-${todayKey}`, `visited-${todayKey}`, document.getElementById('visitorCount'));
  trackCounter('visits-total', 'visited-ever', document.getElementById('totalVisitorCount'));
})();
