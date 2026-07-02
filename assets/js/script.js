document.addEventListener('DOMContentLoaded', () => {
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');
    const hamburger = document.querySelector('.hamburger');
    const header = document.querySelector('header');

    // Smooth scroll for navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - header.offsetHeight; // Adjust for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                // Close hamburger menu on click
                navLinksContainer.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    // Highlight active section in navigation
    const highlightNavLink = () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - header.offsetHeight; // Adjust for fixed header
            if (scrollY >= sectionTop - 50) { // Add some buffer
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', highlightNavLink);
    highlightNavLink(); // Initial call to set active link on load

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking outside (optional, but good UX)
    document.addEventListener('click', (e) => {
        if (!navLinksContainer.contains(e.target) && !hamburger.contains(e.target) && navLinksContainer.classList.contains('active')) {
            navLinksContainer.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });


    // Dynamic content loading
    fetch('assets/data/portfolio_data.json')
        .then(response => response.json())
        .then(data => {
            // Skills Section
            const skillsGrid = document.querySelector('.skills-grid');
            for (const category in data.skill_categories) {
                if (data.skill_categories[category].length > 0) {
                    const skillCard = document.createElement('div');
                    skillCard.classList.add('skill-category-card');
                    skillCard.innerHTML = `
                        <h3>${category.replace(/_/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}</h3>
                        <ul class="skill-list">
                            ${data.skill_categories[category].map(skill => `<li>${skill}</li>`).join('')}
                        </ul>
                    `;
                    skillsGrid.appendChild(skillCard);
                }
            }

            // Experience Section
            const experienceTimeline = document.querySelector('.experience-timeline');
            data.experience.forEach((exp, index) => {
                const timelineItem = document.createElement('div');
                timelineItem.classList.add('timeline-item');
                timelineItem.innerHTML = `
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <h3>${exp.company}</h3>
                        <h4>${exp.role}</h4>
                        <p class="duration">${exp.duration}</p>
                        <p><strong>Responsibilities:</strong></p>
                        <ul>
                            ${exp.responsibilities.map(res => `<li>${res}</li>`).join('')}
                        </ul>
                        ${exp.key_contributions && exp.key_contributions.length > 0 ? `
                            <div class="key-contributions">
                                <strong>Key Contributions:</strong>
                                <ul>
                                    ${exp.key_contributions.map(kc => `<li>${kc}</li>`).join('')}
                                </ul>
                            </div>
                        ` : ''}
                    </div>
                `;
                experienceTimeline.appendChild(timelineItem);
            });

            // Projects Section
            const projectsGrid = document.querySelector('.projects-grid');
            data.projects.forEach(project => {
                const projectCard = document.createElement('div');
                projectCard.classList.add('project-card');
                projectCard.innerHTML = `
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <ul class="technologies-list">
                        ${project.technologies.map(tech => `<li>${tech}</li>`).join('')}
                    </ul>
                    <div class="project-details">
                        ${project.key_features && project.key_features.length > 0 ? `
                            <strong>Key Features:</strong>
                            <ul>
                                ${project.key_features.map(feature => `<li>${feature}</li>`).join('')}
                            </ul>
                        ` : ''}
                        ${project.business_impact ? `
                            <strong>Business Impact:</strong>
                            <ul><li>${project.business_impact}</li></ul>
                        ` : ''}
                        ${project.technical_highlights && project.technical_highlights.length > 0 ? `
                            <strong>Technical Highlights:</strong>
                            <ul>
                                ${project.technical_highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                            </ul>
                        ` : ''}
                    </div>
                    <div class="project-links">
                        ${project.github_link ? `<a href="https://${project.github_link}" target="_blank" rel="noopener noreferrer" class="github-link"><i class="fab fa-github"></i> GitHub</a>` : ''}
                    </div>
                `;
                projectsGrid.appendChild(projectCard);
            });

            // Education Section
            const educationList = document.querySelector('.education-list');
            data.education.forEach(edu => {
                const educationItem = document.createElement('div');
                educationItem.classList.add('education-item');
                educationItem.innerHTML = `
                    <h3>${edu.institution}</h3>
                    <p class="degree">${edu.degree}</p>
                    <p>${edu.field_of_study}</p>
                    <p class="year">${edu.graduation_year}</p>
                `;
                educationList.appendChild(educationItem);
            });

            // Certifications Section
            const certificationsList = document.querySelector('.certifications-list');
            data.certifications.forEach(cert => {
                const listItem = document.createElement('li');
                listItem.textContent = cert;
                certificationsList.appendChild(listItem);
            });

            // Achievements Section
            const achievementsList = document.querySelector('.achievements-list');
            data.achievements.forEach(achieve => {
                const listItem = document.createElement('li');
                listItem.textContent = achieve;
                achievementsList.appendChild(listItem);
            });

            // Update contact info in the footer if necessary (already static in HTML but good for consistency)
            // No dynamic update needed for footer social links as they are hardcoded from blueprint
        })
        .catch(error => console.error('Error loading portfolio data:', error));
});
