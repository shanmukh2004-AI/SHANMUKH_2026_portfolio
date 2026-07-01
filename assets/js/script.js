document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile navigation
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile nav on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                const offset = document.querySelector('header').offsetHeight; // Account for fixed header
                window.scrollTo({
                    top: targetSection.offsetTop - offset,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Highlight active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        const headerHeight = document.querySelector('header').offsetHeight;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight;
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Dynamic Content Loading
    fetch('assets/data/portfolio_data.json')
        .then(response => response.json())
        .then(data => {
            populateSkills(data.skill_categories);
            populateExperience(data.experience);
            populateProjects(data.projects);
            populateEducation(data.education);
            populateCertifications(data.certifications);
            populateAchievements(data.achievements);
        })
        .catch(error => console.error('Error loading portfolio data:', error));

    function populateSkills(skillCategories) {
        const container = document.getElementById('skills-container');
        if (!container) return;
        for (const category in skillCategories) {
            if (skillCategories[category].length > 0) {
                const categoryCard = document.createElement('div');
                categoryCard.classList.add('skill-category-card');
                categoryCard.innerHTML = `
                    <h3>${formatCategoryName(category)}</h3>
                    <div class="skill-list">
                        ${skillCategories[category].map(skill => `<span class="skill-item">${skill}</span>`).join('')}
                    </div>
                `;
                container.appendChild(categoryCard);
            }
        }
    }

    function formatCategoryName(name) {
        return name.replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
    }

    function populateExperience(experience) {
        const container = document.getElementById('experience-container');
        if (!container) return;
        experience.forEach((job, index) => {
            const item = document.createElement('div');
            item.classList.add('experience-item');
            item.innerHTML = `
                <div class="experience-item-dot"></div>
                <div class="experience-item-content">
                    <h3>${job.role}</h3>
                    <h4>${job.company}</h4>
                    <span class="duration">${job.duration}</span>
                    ${job.responsibilities && job.responsibilities.length > 0 ? `
                        <p><strong>Responsibilities:</strong></p>
                        <ul>
                            ${job.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
                        </ul>
                    ` : ''}
                    ${job.key_contributions && job.key_contributions.length > 0 ? `
                        <p><strong>Key Contributions:</strong></p>
                        <ul>
                            ${job.key_contributions.map(contrib => `<li>${contrib}</li>`).join('')}
                        </ul>
                    ` : ''}
                </div>
            `;
            container.appendChild(item);
        });
    }

    function populateProjects(projects) {
        const container = document.getElementById('projects-container');
        if (!container) return;
        projects.forEach(project => {
            const card = document.createElement('div');
            card.classList.add('project-card');
            card.innerHTML = `
                <div class="project-card-content">
                    <h3>${project.title}</h3>
                    <p class="description">${project.description}</p>
                    ${project.technologies && project.technologies.length > 0 ? `
                        <h4>Technologies Used:</h4>
                        <div class="tech-list">
                            ${project.technologies.map(tech => `<span class="tech-item">${tech}</span>`).join('')}
                        </div>
                    ` : ''}
                    ${project.key_features && project.key_features.length > 0 ? `
                        <div class="key-features">
                            <h4>Key Features:</h4>
                            <ul>
                                ${project.key_features.map(feature => `<li>${feature}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                    ${project.technical_highlights && project.technical_highlights.length > 0 ? `
                        <div class="technical-highlights">
                            <h4>Technical Highlights:</h4>
                            <ul>
                                ${project.technical_highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                    ${project.business_impact ? `
                        <div class="business-impact">
                            <h4>Business Impact:</h4>
                            <p>${project.business_impact}</p>
                        </div>
                    ` : ''}
                    <div class="project-links">
                        ${project.repository_link ? `<a href="${project.repository_link}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Repository <i class="fab fa-github"></i></a>` : ''}
                        ${project.live_demo_link ? `<a href="${project.live_demo_link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Live Demo <i class="fas fa-external-link-alt"></i></a>` : ''}
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    }

    function populateEducation(education) {
        const container = document.getElementById('education-container');
        if (!container) return;
        education.forEach(edu => {
            const item = document.createElement('div');
            item.classList.add('education-item');
            item.innerHTML = `
                <h3>${edu.institution}</h3>
                <p class="degree">${edu.degree} ${edu.field_of_study ? `(${edu.field_of_study})` : ''}</p>
                <p class="details">Graduation Year: ${edu.graduation_year}</p>
            `;
            container.appendChild(item);
        });
    }

    function populateCertifications(certifications) {
        const container = document.getElementById('certifications-container');
        if (!container) return;
        certifications.forEach(cert => {
            const card = document.createElement('div');
            card.classList.add('certification-card');
            card.innerHTML = `
                <h3>${cert.title}</h3>
                <p class="issuer">Issued by: ${cert.issuer}</p>
                <p class="date">${cert.date}</p>
            `;
            container.appendChild(card);
        });
    }

    function populateAchievements(achievements) {
        const container = document.getElementById('achievements-container');
        if (!container) return;
        achievements.forEach(achievement => {
            const listItem = document.createElement('li');
            listItem.textContent = achievement;
            container.appendChild(listItem);
        });
    }
});
