# D. SHANMUKHESHWAR - AI Engineer Portfolio

This repository contains the source code for the personal portfolio website of D. SHANMUKHESHWAR, an AI Engineer specializing in Generative AI, NLP, and LLM Applications.

## Project Structure


candidate_portfolio/
│
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   ├── data/
│   │   └── portfolio_data.json
│   └── images/ (currently empty, reserved for future use)
│
└── README.md


## How to View the Portfolio

To view this portfolio website, follow these simple steps:

1.  **Clone the repository:**
    bash
    git clone <repository-url>
    cd candidate_portfolio
    

2.  **Open `index.html`:**
    Locate the `index.html` file in the `candidate_portfolio/` directory and open it with your preferred web browser. You can usually do this by double-clicking the file.

    Alternatively, if you have a local web server set up (e.g., Python's `http.server`, Live Server VS Code extension, XAMPP, WAMP, MAMP):
    *   Navigate to the `candidate_portfolio` directory in your terminal.
    *   Run a simple Python HTTP server:
        bash
        python -m http.server
        
    *   Open your browser and go to `http://localhost:8000` (or the port indicated by your server).

## Features

*   **Modern AI-inspired Design:** Clean, minimalist dark-mode theme with subtle gradients and geometric elements.
*   **Responsive Layout:** Adapts seamlessly to various screen sizes (desktop, tablet, mobile).
*   **Dynamic Content:** Project, skills, experience, education, certifications, and achievements are loaded dynamically from `portfolio_data.json` using JavaScript, making content updates easy.
*   **Smooth Navigation:** Scroll-spy functionality to highlight active navigation links and smooth scrolling for a better user experience.
*   **Key Sections:**
    *   **Hero:** Engaging introduction with a clear call to action.
    *   **About:** Detailed professional summary.
    *   **Skills & Expertise:** Categorized display of technical proficiencies.
    *   **Experience:** A timeline of professional roles and contributions.
    *   **Projects:** In-depth showcases of key AI/ML projects with links.
    *   **Education:** Academic background.
    *   **Certifications:** Professional development achievements.
    *   **Achievements:** Highlighted accomplishments.
    *   **Contact:** Easy access to contact information and social profiles.

## Technologies Used

*   **HTML5:** Structure of the website.
*   **CSS3:** Styling and responsive design (Flexbox, Grid, Media Queries).
*   **JavaScript (ES6+):** Dynamic content loading, interactive elements, smooth scrolling.
*   **Google Fonts:** For modern typography (`Inter`, `Montserrat`).
*   **Font Awesome:** For icons.

## Customization

To customize the content of this portfolio:

1.  Edit `assets/data/portfolio_data.json` to update personal information, projects, skills, etc.
2.  Modify `assets/css/style.css` to change the visual theme (colors, fonts, spacing) or adjust the design style.
3.  Update `index.html` for any structural changes or new sections.
4.  Extend `assets/js/script.js` for additional interactive features or dynamic content management.
