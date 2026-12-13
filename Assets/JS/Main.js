/*=============== MOBILE NAVIGATION ===============*/
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

if (navClose && navMenu) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    if (navMenu) navMenu.classList.remove('show-menu');
  });
});

/*=============== STYLE SWITCHER & THEME PERSISTENCE ===============*/
const styleSwitcher = document.getElementById('style-switcher');
const switcherToggler = document.getElementById('switcher-toggler');
const switcherClose = document.getElementById('switcher-close');
const themeToggler = document.getElementById('theme-toggler');
const themeIcon = document.getElementById('theme-icon');
const colorButtons = document.querySelectorAll('.style-switcher-color');

if (switcherToggler && styleSwitcher) {
  switcherToggler.addEventListener('click', () => {
    styleSwitcher.classList.toggle('show-switcher');
  });
}

if (switcherClose && styleSwitcher) {
  switcherClose.addEventListener('click', () => {
    styleSwitcher.classList.remove('show-switcher');
  });
}

const applyAccentHue = (hue) => {
  if (!hue) return;
  document.documentElement.style.setProperty('--hue', hue);
  colorButtons.forEach((btn) => {
    btn.classList.toggle('active-color', btn.dataset.hue === String(hue));
  });
};

const savedHue = localStorage.getItem('portfolio-hue');
if (savedHue) {
  applyAccentHue(savedHue);
}

colorButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const hue = btn.dataset.hue;
    applyAccentHue(hue);
    localStorage.setItem('portfolio-hue', hue);
  });
});

const applyTheme = (theme) => {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-theme', isDark);
  if (themeIcon) {
    themeIcon.className = isDark ? 'ri-sun-line' : 'ri-moon-line';
  }
};

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) {
  applyTheme(savedTheme);
}

if (themeToggler) {
  themeToggler.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  });
}

/*=============== PORTFOLIO CATEGORY FILTER ===============*/
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.portifolio-card');

if (filterButtons.length && projectCards.length) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active-filter'));
      btn.classList.add('active-filter');

      const selected = btn.dataset.filter;
      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const matches = selected === 'all' || categories.includes(selected);
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });
}

/*=============== PROJECT DETAILS MODAL ===============*/
const PROJECTS_DATA = {
  mifem: {
    title: 'MIFEM — SDA Community Portal & ARTEX Security Suite',
    category: 'Full-Stack Web & Security',
    image: 'Assets/Images/project-mifem-artex.svg',
    description:
      'A full-stack community web platform built for the Seventh-day Adventist (SDA) community and fortified with full ARTEX security integration to detect authentication and authorization vulnerabilities.',
    highlights: [
      'Integrated ARTEX automated scanner for authentication (AuthN) and authorization (AuthZ) vulnerability detection.',
      'Implemented role-based route guards and secure login workflows with responsive mobile navigation.',
      'Built seamless single-page navigation inside authenticated member dashboards (Home & News feeds without reloading the header).',
      'Aligned responsive SDA branding and logos across desktop and mobile viewports.'
    ],
    tech: ['JavaScript', 'React', 'Node.js', 'CSS3', 'ARTEX Security', 'RBAC']
  },
  'java-ecommerce': {
    title: 'Java Swing & Hibernate E-Commerce System',
    category: 'Desktop Client-Server Application',
    image: 'Assets/Images/project-java-ecommerce.svg',
    description:
      'A full client-server desktop e-commerce system built with Java Swing and Hibernate ORM, providing end-to-end customer authentication, product browsing, and automated shopping cart calculation.',
    highlights: [
      'Customer registration and login authentication enforced before accessing storefront features.',
      'Category-based product catalog browsing with dynamic item selection.',
      'Interactive shopping cart that automatically calculates item subtotals and overall order totals.',
      'Hibernate ORM persistence layer synchronizing client requests with the relational database server.'
    ],
    tech: ['Java', 'Swing GUI', 'Hibernate ORM', 'Client-Server', 'SQL']
  },
  'moisture-compiler': {
    title: 'Smart Moisture Sensor Compiler (Lexer, AST & Codegen)',
    category: 'C Systems & Compiler Design',
    image: 'Assets/Images/project-moisture-compiler.svg',
    description:
      'A desktop GUI compiler written in C for soil-moisture control logic, taking domain expressions through lexical analysis, Abstract Syntax Tree (AST) construction, and target code generation.',
    highlights: [
      'Custom lexical analyzer (lexer.c) tokenizing moisture sensor conditions, thresholds, and control keywords.',
      'Recursive Abstract Syntax Tree builder (ast.c) for structured expression validation and traversal.',
      'Target code generator (codegen.c) producing executable control instructions from the parsed AST.',
      'Native desktop GUI (main_gui.c) visualizing tokens, AST structure, and generated output.'
    ],
    tech: ['C Language', 'Lexer', 'AST', 'Code Generation', 'Win32 GUI']
  },
  'infix-converter': {
    title: 'Infix-to-Postfix & Prefix Expression Converter',
    category: 'C Data Structures & Desktop GUI',
    image: 'Assets/Images/project-infix-converter.svg',
    description:
      'A C desktop GUI application built around a custom Stack Abstract Data Type (ADT) to convert algebraic infix expressions into Postfix (Reverse Polish) and Prefix (Polish) notations.',
    highlights: [
      'Custom LIFO stack implementation (stack.c / stack.h) handling operator precedence and associativity.',
      'Converts complex parenthesized infix expressions accurately into both Postfix and Prefix forms (converter.c).',
      'Interactive native desktop GUI (main_gui.c) for testing expressions and inspecting conversion steps.',
      'Engineered with strict input validation and clean modular C architecture.'
    ],
    tech: ['C Language', 'Stack ADT', 'Algorithms', 'Win32 GUI']
  },
  'shoe-store': {
    title: 'Online Observation System for Shoe Sales',
    category: 'Full-Stack PHP & MySQL Web App',
    image: 'Assets/Images/project-shoe-store.svg',
    description:
      'A multi-role e-commerce and customer behavior tracking platform for footwear retail featuring dedicated Customer, Manager, and Admin dashboards, live cart tracking, payment processing, and downloadable PDF reports.',
    highlights: [
      'Customer portal with product catalog, live cart counter, order placement/cancellation, payment workflow, and order history.',
      'Manager dashboard for product inventory, customer behavior observations, and order fulfillment.',
      'Admin control panel for user management, CRUD operations, sales analytics, and automated PDF report exports via TCPDF.',
      'Backed by a normalized MySQL database schema with secure PHP session authentication.'
    ],
    tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'TCPDF']
  },
  'order-management': {
    title: 'Database-Driven Order Management System',
    category: 'PHP & MySQL CRUD Application',
    image: 'Assets/Images/project-order-management.svg',
    description:
      'A structured PHP & MySQL web application built to streamline product inventory and order tracking through full Create, Read, Update, and Delete (CRUD) operations.',
    highlights: [
      'Complete CRUD operations for managing product records, stock quantities, and customer orders.',
      'Normalized MySQL relational schema ensuring reliable data integrity and fast queries.',
      'Clean server-side PHP architecture with form validation and responsive status views.'
    ],
    tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'CRUD']
  },
  'dsa-quiz': {
    title: 'DSA Exam Prep Interactive Quiz Platform',
    category: 'Interactive Web Application',
    image: 'Assets/Images/project-dsa-quiz.svg',
    description:
      'An interactive web-based study and self-assessment quiz platform designed to help computer science students master Data Structures & Algorithms concepts before exams.',
    highlights: [
      'Covers core DSA topics including Stacks, Queues, Trees, ASTs, Complexity Analysis, and Expression Parsing.',
      'Instant answer feedback with real-time score calculation and visual progress tracking.',
      'Clean, distraction-free responsive interface built with semantic HTML, modern CSS, and vanilla JavaScript.'
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'DOM API']
  }
};

const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('project-modal-close');
const modalImg = document.getElementById('modal-img');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-description');
const modalHighlights = document.getElementById('modal-highlights');
const modalTech = document.getElementById('modal-tech');

const openProjectModal = (projectId) => {
  const data = PROJECTS_DATA[projectId];
  if (!data || !modal) return;

  modalImg.src = data.image;
  modalImg.alt = data.title;
  modalCategory.textContent = data.category;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.description;

  modalHighlights.innerHTML = data.highlights
    .map((item) => `<li><i class="ri-checkbox-circle-line"></i><span>${item}</span></li>`)
    .join('');

  modalTech.innerHTML = data.tech
    .map((tag) => `<span class="portifolio-skill-tag">${tag}</span>`)
    .join('');

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
};

const closeProjectModal = () => {
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
};

document.querySelectorAll('[data-project]').forEach((trigger) => {
  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    openProjectModal(trigger.dataset.project);
  });
});

if (modalClose) {
  modalClose.addEventListener('click', closeProjectModal);
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
    if (navMenu) navMenu.classList.remove('show-menu');
    if (styleSwitcher) styleSwitcher.classList.remove('show-switcher');
  }
});
