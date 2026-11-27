'use strict';

const projects = {
  emsync: {
    category: 'WEB APPLICATION / 2026',
    title: 'EMSync: Employee Management System',
    description: 'A role-based employee management application built with PHP MVC. EMSync connects everyday HR tasks in a single system, with separate access for Admins, HR, Managers, and Employees.',
    features: ['Role-based access for four types of users.', 'Attendance management and two-tier leave approvals.', 'Payroll workflows and PDF/CSV reporting.', 'MVC architecture to organize application logic and interfaces.'],
    tech: ['PHP', 'MVC', 'HTML', 'CSS', 'JavaScript', 'RBAC'],
    url: 'https://github.com/zahidul-islam-navil/WebTech_Project_Fall2026-27_GroupNumber_4',
    label: 'View source on GitHub'
  },
  water: {
    category: 'DESKTOP APPLICATION / 2026',
    title: 'Water & Sewage Management System',
    description: 'A C# Windows Forms application for managing utility services. Its modular, object-oriented structure supports distinct workflows for Admins, Service Officers, Engineers, and Customers.',
    features: ['Role-based access for four user groups.', 'Billing and payment management.', 'Dispute reviews and maintenance tracking.', 'A normalized Microsoft SQL Server database for structured records.'],
    tech: ['C#', 'Windows Forms (.NET)', 'MS SQL Server', 'OOP'],
    url: 'https://github.com/afsanabidanik/Water-and-Sewage-Management-System2.0',
    label: 'View source on GitHub'
  },
  atm: {
    category: 'DESKTOP APPLICATION / 2025',
    title: 'ATM Management System',
    description: 'A first-year desktop project built with Java and Swing that simulates an ATM experience. Users can create an account, log in, manage personal information and their PIN, deposit and withdraw cash, and delete their account. The project gave me hands-on practice connecting user-interface events with application logic through object-oriented programming.',
    features: ['Account creation, login, and deletion.', 'Personal information and PIN updates.', 'Cash deposit and withdrawal interactions.', 'An interactive interface built with Java Swing.'],
    tech: ['Java', 'Swing', 'OOP', 'Event-driven Programming'],
    url: 'https://www.linkedin.com/in/md-afsan-abid/',
    label: 'Explore on LinkedIn'
  }
};

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
window.matchMedia('(min-width: 901px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});

const filterButtons = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filterButtons.forEach(filter => {
      filter.classList.toggle('active', filter === button);
      filter.setAttribute('aria-pressed', String(filter === button));
    });
    let count = 0;
    projectCards.forEach(card => {
      card.hidden = selected !== 'all' && card.dataset.category !== selected;
      if (!card.hidden) count++;
    });
    document.querySelector('#filter-status').textContent = `Showing ${count} ${selected === 'all' ? '' : selected + ' '}project${count === 1 ? '' : 's'}.`;
  });
});

const dialog = document.querySelector('#project-dialog');
let lastProjectTrigger;
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    lastProjectTrigger = button;
    document.querySelector('#dialog-category').textContent = project.category;
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-description').textContent = project.description;
    document.querySelector('#dialog-features').replaceChildren(...project.features.map(text => {
      const item = document.createElement('li'); item.textContent = text; return item;
    }));
    document.querySelector('#dialog-tech').replaceChildren(...project.tech.map(text => {
      const item = document.createElement('span'); item.textContent = text; return item;
    }));
    const source = document.querySelector('#dialog-source');
    source.href = project.url;
    source.textContent = project.label;
    document.body.classList.add('dialog-open');
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  lastProjectTrigger?.focus({ preventScroll: true });
});

let toastTimeout;
function toast(message) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => element.classList.remove('visible'), 3500);
}
async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    toast(successMessage);
  } catch {
    toast('Copy isn’t available here. You can select and copy the text directly.');
  }
}
document.querySelector('#copy-email').addEventListener('click', () => copyText('afsanabidanik@gmail.com', 'Email address copied.'));
const citationButton = document.querySelector('#citation-toggle');
const citation = document.querySelector('#citation');
citationButton.addEventListener('click', () => {
  const open = citation.hidden;
  citation.hidden = !open;
  citationButton.setAttribute('aria-expanded', String(open));
  citationButton.firstChild.textContent = open ? 'Hide citation ' : 'View citation ';
  citationButton.querySelector('span').textContent = open ? '−' : '+';
});
document.querySelector('#copy-citation').addEventListener('click', () => copyText(citation.querySelector('p').textContent, 'Citation copied.'));
document.querySelector('#current-year').textContent = new Date().getFullYear();

const sections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll('a').forEach(link => {
        const current = link.getAttribute('href') === '#' + entry.target.id;
        link.classList.toggle('is-current', current);
        if (current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
}

const certificates = {
  "icca": {
    "id": "icca",
    "title": "ICCA 2026 Research Presentation",
    "issuer": "ICCA 2026 · AIUB",
    "date": "16 October 2026",
    "datetime": "2026-10-16",
    "category": "Presentation",
    "description": "Presented research on gestational diabetes prediction using a hybrid machine learning model.",
    "filename": "ICCA-2026-Presentation.pdf",
    "preview": "assets/certificates/ICCA-2026-Presentation-preview.png",
    "width": 1600,
    "height": 1236,
    "url": "assets/certificates/ICCA-2026-Presentation.pdf",
    "format": "PDF"
  },
  "phitron": {
    "id": "phitron",
    "title": "Data Structures & Algorithms",
    "issuer": "Phitron",
    "date": "9 March 2026",
    "datetime": "2026-03-09",
    "category": "Recognition",
    "description": "Recognition for outstanding results in data structures and algorithms.",
    "filename": "Phitron-DSA-Recognition.pdf",
    "preview": "assets/certificates/Phitron-DSA-Recognition-preview.png",
    "width": 1600,
    "height": 1131,
    "url": "assets/certificates/Phitron-DSA-Recognition.pdf",
    "format": "PDF"
  },
  "latex": {
    "id": "latex",
    "title": "Getting Started with LaTeX",
    "issuer": "AIUB Research & Development Club",
    "date": "7 November 2025",
    "datetime": "2025-11-07",
    "category": "Participation",
    "description": "Webinar on writing, formatting, and compiling documents with LaTeX.",
    "filename": "LaTeX-Workshop.pdf",
    "preview": "assets/certificates/LaTeX-Workshop-preview.png",
    "width": 1600,
    "height": 1131,
    "url": "assets/certificates/LaTeX-Workshop.pdf",
    "format": "PDF"
  },
  "research-writing": {
    "id": "research-writing",
    "title": "From Idea to Paper",
    "issuer": "AIUB Research & Development Club · OSA",
    "date": "21 August 2025",
    "datetime": "2025-08-21",
    "category": "Participation",
    "description": "Participation in a guided research writing workshop at AIUB.",
    "filename": "Research-Writing-Workshop.png",
    "preview": "assets/certificates/Research-Writing-Workshop.png",
    "width": 2048,
    "height": 1448,
    "url": "assets/certificates/Research-Writing-Workshop.png",
    "format": "PNG"
  },
  "cisco": {
    "id": "cisco",
    "title": "IT Essentials",
    "issuer": "Cisco Networking Academy",
    "date": "1 October 2024",
    "datetime": "2024-10-01",
    "category": "Course completion",
    "description": "Computer hardware, operating systems, networking, and foundational IT security.",
    "filename": "Cisco-IT-Essentials.pdf",
    "preview": "assets/certificates/Cisco-IT-Essentials-preview.png",
    "width": 1600,
    "height": 1131,
    "url": "assets/certificates/Cisco-IT-Essentials.pdf",
    "format": "PDF"
  }
};

const certificateDialog = document.querySelector('#certificate-dialog');
let lastCertificateTrigger;
document.querySelectorAll('[data-certificate]').forEach(button => {
  button.addEventListener('click', () => {
    const certificate = certificates[button.dataset.certificate];
    if (!certificate) return;
    lastCertificateTrigger = button;
    document.querySelector('#certificate-title').textContent = certificate.title;
    document.querySelector('#certificate-meta').textContent = `${certificate.issuer} · ${certificate.date} · ${certificate.category}`;
    const preview = document.querySelector('#certificate-image');
    preview.src = certificate.preview;
    preview.alt = `${certificate.title} certificate awarded to MD Afsan Abid`;
    preview.width = certificate.width;
    preview.height = certificate.height;
    const original = document.querySelector('#certificate-original');
    original.href = certificate.url;
    original.textContent = `Open original ${certificate.format}`;
    const download = document.querySelector('#certificate-download');
    download.href = certificate.url;
    download.download = certificate.filename;
    document.body.classList.add('dialog-open');
    certificateDialog.showModal();
    certificateDialog.scrollTop = 0;
  });
});
document.querySelector('.certificate-close').addEventListener('click', () => certificateDialog.close());
certificateDialog.addEventListener('click', event => {
  if (event.target !== certificateDialog) return;
  const rect = certificateDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) certificateDialog.close();
});
certificateDialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  lastCertificateTrigger?.focus({ preventScroll: true });
});
