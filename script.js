/*
 * Client-side logic for the Notion‑style resume builder. This script
 * creates new input groups for education, experience and skills; collects
 * the values from the inputs; and renders a formatted preview of the
 * assembled resume. The preview appears below the builder and adopts
 * similar styling to mimic a Notion page.
 */

// Utility function to create an input element with classes and placeholder
function createInput(cls, placeholder, type = 'text') {
  const input = document.createElement(type === 'textarea' ? 'textarea' : 'input');
  input.className = `input-field ${cls}`;
  input.placeholder = placeholder;
  if (type === 'textarea') {
    input.rows = 3;
  }
  return input;
}

// Add a new education entry
function addEducation() {
  const container = document.createElement('div');
  container.className = 'entry';
  container.appendChild(createInput('school', 'School / Institution'));
  container.appendChild(createInput('degree', 'Degree / Program'));
  container.appendChild(createInput('period', 'Period (e.g., 2021 – 2024)'));
  const desc = createInput('desc', 'Description', 'textarea');
  container.appendChild(desc);
  document.getElementById('education-list').appendChild(container);
}

// Add a new experience entry
function addExperience() {
  const container = document.createElement('div');
  container.className = 'entry';
  container.appendChild(createInput('company', 'Company / Organization'));
  container.appendChild(createInput('role', 'Role / Position'));
  container.appendChild(createInput('period', 'Period (e.g., 2019 – 2021)'));
  const desc = createInput('desc', 'Description', 'textarea');
  container.appendChild(desc);
  document.getElementById('experience-list').appendChild(container);
}

// Add a new skill entry
function addSkill() {
  const container = document.createElement('div');
  container.className = 'entry';
  container.appendChild(createInput('skill-name', 'Skill (e.g., JavaScript)'));
  container.appendChild(createInput('skill-level', 'Level (e.g., Expert)'));
  document.getElementById('skills-list').appendChild(container);
}

// Gather values from a list of entries for a given selector
function gatherEntries(selector, fields) {
  const entries = [];
  const nodes = document.querySelectorAll(selector);
  nodes.forEach(node => {
    const entry = {};
    fields.forEach(f => {
      const el = node.querySelector(`.${f}`);
      entry[f] = el ? el.value.trim() : '';
    });
    entries.push(entry);
  });
  return entries;
}

// Generate the resume preview from form data
function generateResume() {
  const name = document.getElementById('name').value.trim();
  const title = document.getElementById('title').value.trim();
  const contact = document.getElementById('contact').value.trim();

  const educations = gatherEntries('#education-list .entry', ['school', 'degree', 'period', 'desc']);
  const experiences = gatherEntries('#experience-list .entry', ['company', 'role', 'period', 'desc']);
  const skills = gatherEntries('#skills-list .entry', ['skill-name', 'skill-level']);

  const preview = document.getElementById('preview');
  preview.innerHTML = ''; // clear previous content

  // Build resume HTML
  const resumeContainer = document.createElement('div');
  resumeContainer.className = 'resume';

  // Header
  if (name) {
    const h1 = document.createElement('h1');
    h1.textContent = name;
    resumeContainer.appendChild(h1);
  }
  if (title) {
    const h3 = document.createElement('h3');
    h3.textContent = title;
    resumeContainer.appendChild(h3);
  }
  if (contact) {
    const p = document.createElement('p');
    p.className = 'contact';
    p.textContent = contact;
    resumeContainer.appendChild(p);
  }

  // Education section
  if (educations.length > 0 && educations.some(e => e.school || e.degree || e.period || e.desc)) {
    const h2 = document.createElement('h2');
    h2.textContent = 'Education';
    resumeContainer.appendChild(h2);
    educations.forEach(edu => {
      if (!edu.school && !edu.degree && !edu.period && !edu.desc) return;
      const entryDiv = document.createElement('div');
      entryDiv.className = 'entry';
      const heading = document.createElement('h3');
      heading.textContent = `${edu.school}${edu.degree ? ' – ' + edu.degree : ''}`;
      entryDiv.appendChild(heading);
      if (edu.period) {
        const period = document.createElement('p');
        period.className = 'period';
        period.textContent = edu.period;
        entryDiv.appendChild(period);
      }
      if (edu.desc) {
        const desc = document.createElement('p');
        desc.className = 'desc';
        desc.textContent = edu.desc;
        entryDiv.appendChild(desc);
      }
      resumeContainer.appendChild(entryDiv);
    });
  }

  // Experience section
  if (experiences.length > 0 && experiences.some(e => e.company || e.role || e.period || e.desc)) {
    const h2 = document.createElement('h2');
    h2.textContent = 'Experience';
    resumeContainer.appendChild(h2);
    experiences.forEach(exp => {
      if (!exp.company && !exp.role && !exp.period && !exp.desc) return;
      const entryDiv = document.createElement('div');
      entryDiv.className = 'entry';
      const heading = document.createElement('h3');
      heading.textContent = `${exp.company}${exp.role ? ' – ' + exp.role : ''}`;
      entryDiv.appendChild(heading);
      if (exp.period) {
        const period = document.createElement('p');
        period.className = 'period';
        period.textContent = exp.period;
        entryDiv.appendChild(period);
      }
      if (exp.desc) {
        const desc = document.createElement('p');
        desc.className = 'desc';
        desc.textContent = exp.desc;
        entryDiv.appendChild(desc);
      }
      resumeContainer.appendChild(entryDiv);
    });
  }

  // Skills section
  if (skills.length > 0 && skills.some(s => s['skill-name'])) {
    const h2 = document.createElement('h2');
    h2.textContent = 'Skills';
    resumeContainer.appendChild(h2);
    const list = document.createElement('ul');
    list.className = 'skills-list';
    skills.forEach(skill => {
      if (!skill['skill-name']) return;
      const li = document.createElement('li');
      li.textContent = `${skill['skill-name']}${skill['skill-level'] ? ' – ' + skill['skill-level'] : ''}`;
      list.appendChild(li);
    });
    resumeContainer.appendChild(list);
  }

  preview.appendChild(resumeContainer);
  preview.hidden = false;
  // Scroll to the preview for convenience
  preview.scrollIntoView({ behavior: 'smooth' });
}