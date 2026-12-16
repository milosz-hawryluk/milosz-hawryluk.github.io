setTimeout(function () {
    if (localStorage.getItem('devNoticeSeen')) return;

    var overlay = document.getElementById('dev_overlay');
    overlay.style.display = 'flex';
    setTimeout(function () { overlay.classList.add('visible'); }, 10);

    document.getElementById('dev_close').addEventListener('click', function () {
        localStorage.setItem('devNoticeSeen', 'true');
        overlay.style.opacity = '0';
        setTimeout(function () { overlay.style.display = 'none'; }, 400);
    });
}, 1000);

document.addEventListener('DOMContentLoaded', () => {
    fetch('./package.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const versionElement = document.getElementById('app-version');
            if (versionElement) {
                versionElement.textContent = `v${data.version}`;
            } else {
                console.warn('Nie znaleziono elementu #app-version w HTML');
            }
        })
        .catch(error => console.error("Couldn't load version:", error));
});

// Scrolling the pages and highlighting the navbar

const container = document.querySelector('.container');
const sections = [...document.querySelectorAll('.slides')];
const navLinks = document.querySelectorAll('.nav_link a');
const scrollBtn = document.getElementById('scrollBtn');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');

            entry.target.classList.add('active');

            history.replaceState(null, null, `#${id}`);

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, {
    root: container,
    threshold: 0.6
});

sections.forEach(section => observer.observe(section));

scrollBtn.addEventListener('click', () => {
    const scrollTop = container.scrollTop;
    const vh = window.innerHeight;

    const currentIndex = Math.round(scrollTop / vh);
    let nextIndex = currentIndex + 1;

    if (nextIndex >= sections.length) {
        nextIndex = 0;
    }

    sections[nextIndex].scrollIntoView({
        behavior: 'smooth'
    });
});

// Changing the pages on skills slide — jedna funkcja obsługuje wszystkie skills_container

function initSlider(container) {

    const pagesContainer = container.querySelector(".pages");
    const prevBtn = container.querySelector(".prev");
    const nextBtn = container.querySelector(".next");

    if (!pagesContainer || !prevBtn || !nextBtn) return;

    let currentIndex = 0;

    function getPages() {
        return pagesContainer.querySelectorAll(".page");
    }

    function updateButtons() {
        const pages = getPages();
        prevBtn.style.display = currentIndex === 0 ? "none" : "inline-block";
        nextBtn.style.display = currentIndex >= pages.length - 1 ? "none" : "inline-block";
    }

    function slide(direction) {
        const pages = getPages();
        if (direction === "next" && currentIndex < pages.length - 1) currentIndex++;
        if (direction === "prev" && currentIndex > 0) currentIndex--;

        pagesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
        updateButtons();
    }

    nextBtn.addEventListener("click", () => slide("next"));
    prevBtn.addEventListener("click", () => slide("prev"));

    updateButtons();
}

document.querySelectorAll(".skills_container").forEach(container => {
    // Other Skills inicjalizujemy osobno, po dynamicznym dodaniu stron
    if (container.querySelector('#other_skills')) return;
    initSlider(container);
});

// Programming skills bars + animations

const programmingLanguages = [
    { name: "HTML", percentage: 50 },
    { name: "CSS", percentage: 50 },
    { name: "JavaScript", percentage: 18},
    { name: "Python", percentage: 30 },
    { name: "C++", percentage: 10 },
    { name: "Java", percentage: 10 },
    { name: "SQL", percentage: 40 },
    { name: "PHP", percentage: 10 }
];

programmingLanguages.sort((a, b) => b.percentage - a.percentage);

for (let i = 0; i < programmingLanguages.length; i++) {

    if (i < 5) {
        $('<div class="results"/>')
            .text(programmingLanguages[i].name)
            .appendTo('#bars');

        let bar = $('<div class="bar"/>')
            .appendTo('#bars');

        animateBar(bar[0], programmingLanguages[i].percentage);
    }

    else if (i >= 5) {

        $('<div class="results"/>')
            .text(programmingLanguages[i].name)
            .appendTo('#bars_two');

        let bar = $('<div class="bar"/>')
            .appendTo('#bars_two');

        animateBar(bar[0], programmingLanguages[i].percentage);
    }
}

function animateBar(elem, targetWidth) {
    let width = 0;
    let id = setInterval(frame, 10);

    function frame() {
        if (width >= targetWidth) {
            clearInterval(id);
        } else {
            width++;
            elem.style.width = (width * 0.8) + "%";
            if (width <= 20) {
                elem.innerText = "Novice";
            }

            else if (width > 20 && width <= 40) {
                elem.innerText = "Advanced Beginner";
            }

            else if (width > 40 && width <= 60) {
                elem.innerText = "Competent";
            }

            else if (width > 60 && width <= 79) {
                elem.innerText = "Proficient";
            }

            else if (width >= 80 && width <= 100) {
                elem.innerText = "Expert";
            }
        }
    }
}

// QA skills divs

const qaTools = {

    "issue-track": [
        {
            name: 'Jira',
            icon: './images/icons/icon-jira.png',
            experience: '5 years of experience'
        },
        {
            name: 'YouTrack',
            icon: './images/icons/icon-YT.png',
            experience: '1 year of experience'
        },
        {
            name: 'Asana',
            icon: './images/icons/icon-asana.png',
            experience: '<1 year of experience'
        },
        {
            name: 'ClickUp',
            icon: './images/icons/icon-clickup.png',
            experience: '<1 year of experience'
        },
        {
            name: 'Taiga',
            icon: './images/icons/icon-taiga.png',
            experience: '2 years of experience'
        }
    ],

    "test-cases": [
        {
            name: 'TestRail',
            icon: './images/icons/icon-TR.png',
            experience: '2 years of experience'
        },
        {
            name: 'Microsoft Excel',
            icon: './images/icons/icon-MSexcel.png',
            experience: 'General experience'
        },
        {
            name: 'Confluence',
            icon: './images/icons/icon-confluence.png',
            experience: '5 years of experience'
        }
    ],

    "documentation": [
        {
            name: 'Confluence',
            icon: './images/icons/icon-confluence.png',
            experience: '5 years of experience'
        },
        {
            name: 'Microsoft Word',
            icon: './images/icons/icon-MSword.png',
            experience: 'General experience'
        }
    ],

    "api": [
        {
            name: 'Postman',
            icon: './images/icons/icon-postman.png',
            experience: '1 year of experience'
        },
        {
            name: 'Swagger',
            icon: './images/icons/icon-swagger.png',
            experience: '1 year of experience'
        }
    ],

    "automation": [
        {
            name: 'REST API',
            icon: './images/icons/icon-rest-api.png',
            experience: 'Learning'
        },
        {
            name: 'Cypress',
            icon: './images/icons/icon-cypress.png',
            experience: 'Learning'
        },
        {
            name: 'JavaScript',
            icon: './images/icons/icon-js.png',
            experience: 'Learning'
        }
    ]
};

for (const pageId in qaTools) {

    const toolsContainer = document.querySelector(`#${pageId} .tools`);

    qaTools[pageId].forEach(tool => {

        const toolBox = document.createElement('div');
        toolBox.className = 'tool-box';

        const img = document.createElement('img');
        img.src = tool.icon;

        const text = document.createElement('p');
        text.textContent = tool.name;

        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = tool.experience;

        toolBox.appendChild(img);
        toolBox.appendChild(text);
        toolBox.appendChild(tooltip);

        toolsContainer.appendChild(toolBox);
    });
}

const otherSkillsContainer =
    document.querySelector('#other_skills').closest('.skills_container');

const otherSkillsPagesContainer =
    document.querySelector('#other_skills .pages');

// Każdy element tablicy to jedna strona slidera.
// Każda strona zawiera listę kategorii z separatorami.
const otherToolsSlides = [

    // --- STRONA 1 - Office / Communication ---
    [
        {
            title: "Office Tools",
            tools: ["Excel", "Word", "PowerPoint", "SharePoint", "Microsoft Forms"]
        },
        {
            title: "Communication",
            tools: ["Slack", "Teams", "RocketChat", "Discord", "Zoom"]
        },
        {
            title: "Operating Systems",
            tools: ["Windows", "Linux", "Android"]
        }
    ],

    // --- STRONA 2 - Dev stack ---
    [
        {
            title: "AI",
            tools: ["Claude", "ChatGPT", "DeepSeek", "Gemini"]
        },
        {
            title: "Databases",
            tools: ["Microsoft Access", "mySQL", "PostgreSQL"]
        },
        {
            title: "Version Control",
            tools: ["Git", "GitHub", "GitLab", "Jenkins", "P4V", "TeamCity"]
        }
    ],

    // --- STRONA 3 - QA context ---
    [
        {
            title: "Testing",
            tools: ["Black-Box", "White-Box", "Performance", "Smoke", "Soak", "Regression", "Compliance"]
        },
        {
            title: "Methodologies",
            tools: ["Agile", "Scrum", "Kanban", "Waterfall"]
        },
        {
            title: "Languages",
            tools: ["English - C2", "Polish - Native"]
        }
    ],

    // --- STRONA 4 - Gamedev / Hardware ---
    [
        {
            title: "Platforms",
            tools: ["PC", "PlayStation", "Xbox", "Nintendo Switch"]
        },
        {
            title: "Hardware",
            tools: ["Soldering", "PC Building", "Network Configuration", "Peripherals Setup & Troubleshooting"]
        },
        {
            title: "Miscellaneous",
            tools: ["UE5", "Driving License"]
        }
    ],

    // --- STRONA 5 - Inne ---
    [
        {
            title: "Productivity",
            tools: ["Priority Assessment", "Time Management", "Constructive Feedback"]
        },
        {
            title: "Image & Video Editing",
            tools: ["Gimp", "InkScape", "DaVinci Resolve", "Movie Maker"]
        }
    ]
];

otherToolsSlides.forEach(slideCategories => {

    const page = document.createElement('div');
    page.className = 'page';

    slideCategories.forEach((categoryData, index) => {

        const separator = document.createElement('hr');
        separator.className = 'other-separator';

        const title = document.createElement('h4');
        title.textContent = categoryData.title;

        const toolList = document.createElement('div');
        toolList.className = 'tool-list';

        categoryData.tools.forEach(tool => {

            const pill = document.createElement('div');
            pill.className = 'tool-pill';
            pill.textContent = tool;

            toolList.appendChild(pill);
        });

        page.appendChild(separator);
        page.appendChild(title);
        page.appendChild(toolList);
    });

    otherSkillsPagesContainer.appendChild(page);
});

// Inicjalizuj slider dla Other Skills po dynamicznym dodaniu stron
initSlider(otherSkillsContainer);

// Soft skills — pokazywanie opisu CliftonStrengths po najechaniu

const cliftonDescription = document.getElementById('clifton_description');

if (cliftonDescription) {

    const defaultText = cliftonDescription.innerHTML;

    document.querySelectorAll('.soft_skill').forEach(item => {

        item.addEventListener('mouseenter', () => {
            cliftonDescription.innerHTML = `<p>${item.dataset.description}</p>`;
        });

        item.addEventListener('mouseleave', () => {
            cliftonDescription.innerHTML = defaultText;
        });
    });
}

//Contact - kopiowanie maila do schowka
const emailCard = document.getElementById('emailCard');
const emailLabel = document.getElementById('emailLabel');
const originalEmail = emailCard.dataset.email;

emailCard.addEventListener('click', () => {
    navigator.clipboard.writeText(originalEmail).then(() => {
        emailLabel.textContent = 'Copied!';
        setTimeout(() => {
            emailLabel.textContent = originalEmail;
        }, 1500);
    });
});