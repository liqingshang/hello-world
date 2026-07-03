document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  });

  // Observe all elements with .fade-in class
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });

  // Staggered animations for grid items
  const stagger = (selector, delay) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.transitionDelay = `${delay * i}ms`;
    });
  };

  stagger('.skill-category', 50);
  stagger('.project-card', 100);

  // Render resume data into the page
  const renderResume = (resumeData) => {
    // Hero section
    document.getElementById('hero-name').textContent = resumeData.personal.name;
    document.getElementById('hero-title').textContent = resumeData.personal.title;
    document.getElementById('hero-summary').textContent = resumeData.personal.summary;

    // Contact links (if not using actual data)
    const contactLinks = document.querySelector('#hero-contact');
    if (contactLinks) {
      contactLinks.innerHTML = `
        <a href="${resumeData.contact.github}" class="contact-link">
          <svg viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.576v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.382 1.236-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.767.839 1.235 1.91 1.235 3.22 0 4.609-2.807 5.624-5.479 5.921.43.372.829 1.102.829 2.222 0 1.602-.015 2.89-.015 3.286 0 .322.015.648.044.968.418.19 1.825.48 3.493.48 2.07 0 3.833-.655 4.857-1.556z"/></svg>
          GitHub
        </a>
        <a href="mailto:${resumeData.contact.email}" class="contact-link">
          <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.104 0-2 .896-2 2v12c0 1.104.896 2 2 2h16c1.104 0 2-.896 2-2V6c0-1.104-.896-2-2-2zM4 8h16v8H4V8zm16.127 3.415c-.15-.585-.676-1.01-.98-1.01a.5.5 0 00-.264.082l-.305.151c-.498.248-.892.605-1.068.964-.094.191-.154.424-.176.68c-.018.209.02.425.103.635l.17.31c.108.199.24.37.414.524.221.196.53.367.953.505.382.124.84.223 1.39.284.451.05.963.05.963.05.318 0 .64-.076.92-.175.254-.09.47-.214.642-.358.15-.128.265-.272.335-.425.072-.157.095-.327.063-.504-.032-.17-.14-.352-.315-.545-.173-.194-.416-.39-.73-.59-.34-.218-.74-.438-1.18-.658-.39-.197-.77-.408-1.15-.635-.33-.202-.65-.42-.95-.654-.247-.196-.48-.406-.7-.635-.226-.24-.43-.49-.615-.75-.18-.26-.34-.52-.47-.78-.135-.27-.25-.53-.34-.79-.094-.26-.17-.51-.22-.76-.055-.25-.08-.49-.08-.73 0-.25.025-.5.075-.75.05-.25.13-.49.23-.73.1-.23.22-.47.36-.7.145-.23.3-.46.47-.69.175-.23.37-.46.58-.69.21-.23.44-.46.69-.69.255-.23.525-.46.8-.69.27-.23.56-.46.86-.69.3-.23.62-.46.95-.69.33-.23.67-.46 1-.69.33-.23.67-.46 1-.69z"/></svg>
          Email
        </a>
      `;
    }

    // Skills
    const skillsGrid = document.getElementById('skills-grid');
    if (skillsGrid) {
      resumeData.skills.forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'skill-category';

        const categoryTitle = document.createElement('h3');
        categoryTitle.className = 'skill-category-title';
        categoryTitle.textContent = category.category;
        categoryDiv.appendChild(categoryTitle);

        const itemsList = document.createElement('div');
        itemsList.className = 'skill-items';
        category.items.forEach(item => {
          const itemDiv = document.createElement('div');
          itemDiv.className = 'skill-item';

          const nameSpan = document.createElement('span');
          nameSpan.className = 'skill-name';
          nameSpan.textContent = item.name;
          itemDiv.appendChild(nameSpan);

          const levelDiv = document.createElement('div');
          levelDiv.className = 'skill-level';
          for (let i = 0; i < 5; i++) {
            const dot = document.createElement('span');
            dot.className = `skill-dot ${i < item.level ? 'filled' : ''} level-${item.level}`;
            levelDiv.appendChild(dot);
          }
          itemDiv.appendChild(levelDiv);

          itemsList.appendChild(itemDiv);
        });
        categoryDiv.appendChild(itemsList);
        skillsGrid.appendChild(categoryDiv);
      });
    }

    // Experience
    const timeline = document.getElementById('timeline');
    if (timeline) {
      resumeData.experience.forEach(exp => {
        const item = document.createElement('div');
        item.className = 'timeline-item';

        const header = document.createElement('div');
        header.className = 'timeline-header';

        const company = document.createElement('h3');
        company.className = 'timeline-company';
        company.textContent = exp.company;
        header.appendChild(company);

        const position = document.createElement('span');
        position.className = 'timeline-position';
        position.textContent = exp.position;
        header.appendChild(position);

        const date = document.createElement('span');
        date.className = 'timeline-date';
        date.textContent = `${exp.startDate} — ${exp.endDate}`;
        header.appendChild(date);

        item.appendChild(header);

        const achievements = document.createElement('ul');
        achievements.className = 'timeline-achievements';
        exp.achievements.forEach(achievement => {
          const li = document.createElement('li');
          li.textContent = achievement;
          achievements.appendChild(li);
        });
        item.appendChild(achievements);

        timeline.appendChild(item);
      });
    }

    // Projects
    const projectsGrid = document.getElementById('projects-grid');
    if (projectsGrid) {
      resumeData.projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';

        const name = document.createElement('h3');
        name.className = 'project-name';
        name.innerHTML = `<a href="${project.link}" target="_blank">${project.name}</a>`;
        card.appendChild(name);

        const desc = document.createElement('p');
        desc.className = 'project-description';
        desc.textContent = project.description;
        card.appendChild(desc);

        const tech = document.createElement('div');
        tech.className = 'project-tech';
        project.techStack.forEach(techName => {
          const tag = document.createElement('span');
          tag.className = 'tech-tag';
          tag.textContent = techName;
          tech.appendChild(tag);
        });
        card.appendChild(tech);

        const link = document.createElement('a');
        link.className = 'project-link';
        link.href = project.link;
        link.target = '_blank';
        link.textContent = 'View Project';
        card.appendChild(link);

        projectsGrid.appendChild(card);
      });
    }

    // Education
    const educationCard = document.getElementById('education-card');
    if (educationCard) {
      const school = document.createElement('div');
      school.className = 'education-school';
      school.textContent = resumeData.education.school;
      educationCard.appendChild(school);

      const meta = document.createElement('div');
      meta.className = 'education-meta';
      meta.innerHTML = `
        <span>${resumeData.education.major}</span>
        <span>${resumeData.education.degree}</span>
        <span>${resumeData.education.gradDate}</span>
      `;
      educationCard.appendChild(meta);
    }

    // Footer
    document.getElementById('footer-name').textContent = resumeData.personal.name;
  };

  // Show a user-friendly error message in Chinese
  const showLoadError = (context, error) => {
    console.error(`${context}:`, error);
    const heroSummary = document.getElementById('hero-summary');
    if (heroSummary) {
      heroSummary.textContent = '简历数据加载失败，请检查 data/resume.js 文件是否完整。';
    }
  };

  // Load and render resume data
  if (window.RESUME_DATA) {
    try {
      renderResume(window.RESUME_DATA);
    } catch (error) {
      showLoadError('渲染简历数据时出错', error);
    }
  } else {
    fetch('data/resume.json')
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        return response.json();
      })
      .then(resumeData => {
        renderResume(resumeData);
      })
      .catch(error => {
        showLoadError('加载简历数据失败', error);
      });
  }
});
