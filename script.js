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
    name: 'Server', color: '#ffd166',
    tags: [
      'Spring Boot',
      'JPA',
      'MyBatis',
      'QueryDSL',
      'JDBC',
      'jOOQ',
      'FastAPI',
      'PocketBase'
    ]
  },
  {
    name: 'DB', color: '#fb923c',
    tags: ['MySQL', 'MariaDB', 'Aurora RDS', 'SQLite', 'Redis', 'MongoDB', 'Flyway']
  },
  {
    name: 'Infrastructure', color: '#4ef0c0',
    tags: [
      'AWS EC2', 'AWS Lambda', 'AWS CloudFront',
      'AWS S3', 'AWS ECR', 'AWS GuardDuty',
      'AWS SQS','Prometheus', 'Grafana', 
      'Algolia', 'Meilisearch'
    ]
  },
  {
    name: 'DevOps', color: '#ff6b6b',
    tags: ['Docker','GitLab CI/CD', 'Github Actions', 'AWS CodeDeploy']
  },
  {
    name: 'Client', color: '#6b9bff',
    tags: ['Flutter', 'tkinter(Python GUI)', 'Electron', 'Chrome Extension']
  },
  {
    name: 'Game', color: '#c084fc',
    tags: ['Phaser', "Ren'Py"]
  },
];

const grid = document.getElementById('skillGrid');
skills.forEach(s => {
  grid.innerHTML += `
  <div class="skill-card" style="--c:${s.color}">
    <div class="skill-header">
      <span class="skill-name">${s.name}</span>
    </div>
    <div class="skill-tags">${s.tags.map(t => `<span class="stag">${t}</span>`).join('')}</div>
  </div>`;
});

// ── GITHUB (public repos only, unauthenticated API: 60 req/h per IP) ──
(async function () {
  const user = 'DEV-asdf-516';
  try {
    const repos = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`).then(res => res.json());
    const ownRepos = repos.filter(repo => !repo.fork);
    document.getElementById('ghRecent').innerHTML = ownRepos.slice(0, 4).map(repo => `
      <a class="gh-item" href="${repo.html_url}" target="_blank" rel="noopener">
        <span class="gh-left">
          <span class="gh-meta">${repo.pushed_at.slice(0, 10)}</span>
          <span class="gh-name">${repo.name}</span>
        </span>
        <span class="gh-star${repo.stargazers_count ? '' : ' gh-star--zero'}">★ ${repo.stargazers_count}</span>
      </a>`).join('');
  } catch {
    document.getElementById('ghRecent').innerHTML = '<div class="gh-meta">GitHub 정보를 불러오지 못했습니다.</div>';
  }
})();

// ── TIMELINE ──
const events = [
  {
    date: '2025.10-now', title: '빅웨이브로보틱스(주)', desc: [
      '자사 CRM 백엔드 개발 및 인프라 구축',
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
    desc: 'SSOT으로 설계, 구현, 리뷰를 묶는 Contract-driven Agent Orchestration Engine',
    lang: 'Shell', langColor: LANG_COLORS.Shell,
    tags: ['Claude Code', 'Codex', 'Multi-Agent'],
    url: 'https://github.com/DEV-asdf-516/feature-skill'
  },
  {
    name: 'DAZBEAT',
    desc: '다즈비 팬 리듬게임',
    lang: 'TypeScript', langColor: LANG_COLORS.TypeScript,
    tags: ['Phaser', 'PocketBase', 'Game'],
    url: 'https://github.com/DEV-asdf-516/dazbeat'
  },
  {
    name: 'talk-like-akane',
    desc: '코딩 에이전트를 아카네로 탈바꿈 해보세요',
    lang: 'JavaScript', langColor: LANG_COLORS.JavaScript,
    tags: ['Claude Code', 'Codex', 'Antigravity', 'npm'],
    url: 'https://github.com/DEV-asdf-516/talk-like-akane'
  },
  {
    name: '잡코리아 2025 AI Challenge Back-End 개발 과제',
    desc: '[특별상 수상] 극한의 가성비 추구로 그럴싸한 커리어 코치 챗봇 API 만들기',
    lang: 'Java', langColor: LANG_COLORS.Java,
    tags: ['Spring Boot', 'Ollama'],
    url: 'https://github.com/DEV-asdf-516/AI-Challenge-Career-Coach-API'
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
const languages = ['Java', 'Python', 'Dart', 'TypeScript', 'JavaScript'];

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
