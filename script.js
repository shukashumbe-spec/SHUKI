const categoryData = {
  coding: [
    { title: 'Algorithm Blitz', desc: 'Solve timed data-structure challenges with live code duels.' },
    { title: 'Full-Stack Sprint', desc: 'Build and deploy a micro-product in 48 hours with mentors.' },
    { title: 'AI Hack Arena', desc: 'Create practical AI tools using modern APIs and model workflows.' }
  ],
  design: [
    { title: 'UX Impact Jam', desc: 'Redesign user journeys and pitch conversion-first prototypes.' },
    { title: 'Brand Identity Clash', desc: 'Craft visual systems, motion snippets, and campaign concepts.' },
    { title: 'Product Design Relay', desc: 'Collaborate with developers to ship polished interface flows.' }
  ],
  finance: [
    { title: 'Trading Strategy Cup', desc: 'Backtest strategies and compete on risk-adjusted returns.' },
    { title: 'Valuation Masters', desc: 'Analyze companies and defend valuation models under pressure.' },
    { title: 'Fintech Innovation Lab', desc: 'Design digital-finance product concepts with growth metrics.' }
  ]
};

const courses = [
  { name: 'Competitive Coding for Interviews', price: '$129', level: 'Intermediate' },
  { name: 'Design Systems at Scale', price: '$149', level: 'Advanced' },
  { name: 'Financial Modeling Deep Dive', price: '$169', level: 'Professional' },
  { name: 'Pitch, Portfolio & Personal Brand', price: '$99', level: 'All levels' }
];

const boards = {
  coding: [
    { name: 'Ava Chen', score: 980 },
    { name: 'Noah Patel', score: 940 },
    { name: 'Liam Brooks', score: 910 }
  ],
  design: [
    { name: 'Mia Carter', score: 965 },
    { name: 'Leo Singh', score: 930 },
    { name: 'Nina Flores', score: 905 }
  ],
  finance: [
    { name: 'Ethan Cole', score: 972 },
    { name: 'Sofia Reed', score: 935 },
    { name: 'Arjun Shah', score: 912 }
  ]
};

const categoryCards = document.querySelector('#categoryCards');
const tabs = document.querySelectorAll('.tab');
const dots = document.querySelectorAll('.dot');
const reveals = document.querySelectorAll('.reveal');

function renderCategory(category) {
  categoryCards.innerHTML = categoryData[category]
    .map(
      (item) => `
      <article class="card">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>
    `
    )
    .join('');
}

function renderCourses() {
  const courseGrid = document.querySelector('#courseGrid');
  courseGrid.innerHTML = courses
    .map(
      (course) => `
      <article class="course">
        <h3>${course.name}</h3>
        <p>${course.level}</p>
        <span>${course.price}</span>
      </article>
    `
    )
    .join('');
}

function renderBoard(listId, data) {
  const list = document.querySelector(listId);
  list.innerHTML = data
    .sort((a, b) => b.score - a.score)
    .map((player, idx) => `<li><span>#${idx + 1} ${player.name}</span><strong>${player.score}</strong></li>`)
    .join('');
}

function updateBoards() {
  Object.values(boards).forEach((group) => {
    group.forEach((player) => {
      player.score += Math.floor(Math.random() * 16);
    });
  });
  renderBoard('#codingBoard', boards.coding);
  renderBoard('#designBoard', boards.design);
  renderBoard('#financeBoard', boards.finance);
}

function wireInteractions() {
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((btn) => btn.classList.remove('active'));
      tab.classList.add('active');
      renderCategory(tab.dataset.category);
    });
  });

  document.querySelectorAll('[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.dataset.scroll);
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      document.querySelector(dot.dataset.target)?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          const panelId = `#${entry.target.closest('.panel').id}`;
          dots.forEach((d) => d.classList.toggle('active', d.dataset.target === panelId));
        }
      });
    },
    { threshold: 0.36 }
  );

  reveals.forEach((item) => observer.observe(item));
}

renderCategory('coding');
renderCourses();
updateBoards();
setInterval(updateBoards, 3500);
wireInteractions();
