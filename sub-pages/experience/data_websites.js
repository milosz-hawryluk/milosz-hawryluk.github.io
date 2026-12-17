// ── DANE STRONY ─────────────────────────────────────────────────────────────────────

const companies = [
    {
        id: 'pg',
        name: 'Gdańsk University of Technology',
        image: '../../images/projects/pg-full.jpg',
        color: '#013668',
        tabs: ['Story'],
        content: {
            story:
                `<p>After several years in game testing, I made a conscious decision to move into a different sector - joining Gdańsk University of Technology as a Software Tester in October 2025 to broaden my QA skill set beyond games.</p><br>
                <p>I work as part of a team of six testers, collaborating closely with developers on a range of university systems - from student-facing platforms to internal administrative tools. The work covers everything from manual and API testing to test automation and accessibility testing, depending on the project.</p>`,
        },
        projects: [
            {
                id: 'pgeduplus',
                name: 'PGEDU+',
                image: '../../images/projects/pgedu-full.jpg',
                tabs: ['Story', 'Duties', 'Tools', 'Platforms'],
                content: {
                    story: `
                        <p>A platform aimed at helping adults adapt their qualifications and skills to the needs of the labor market, offering courses, training sessions, and workshops - with support for micro-credentials and e-learning modules.</p><br>

                        <p>The platform is used by adult learners looking to reskill or upskill outside a traditional academic path, so a lot of the testing focus is on making sure the course enrollment flow, e-learning modules, and micro-credential tracking all work reliably for people who aren't necessarily tech-savvy.</p>`,
                    duties: `
                        <div class="tag-list">
                            <span class="tag">Exploratory / ad-hoc testing</span>
                            <span class="tag">Manual testing</span>
                            <span class="tag">API testing</span>
                            <span class="tag">Regression testing</span>
                            <span class="tag">Cross-browser testing</span>
                            <span class="tag">Browser DevTools testing (console &amp; network errors)</span>
                            <span class="tag">Bug tracking</span>
                            <span class="tag">Technical and end-user documentation</span>
                        </div>`,
                    tools: `
                        <div class="tag-list">
                            <span class="tag">Postman</span>
                            <span class="tag">Swagger</span>
                            <span class="tag">YouTrack</span>
                            <span class="tag">Jira</span>
                        </div>`,
                    platforms: `
                        <div class="platforms-wrapper">
                            <div class="platform-item">
                                <i class="fa-brands fa-windows"></i>
                                <span>PC (Windows 11)</span>
                            </div>
                        </div>`
                }
            },
            {
                id: 'erekrutacja',
                name: 'eRekrutacja',
                image: '../../images/projects/erekru-full.jpg',
                tabs: ['Story', 'Duties', 'Tools', 'Platforms'],
                content: {
                    story:
                        `<p>An online admissions system for prospective students, handling the full application and enrollment process - from candidate registration and document submission to recruitment results.</p><br>
                    
                        <p>It's one of the university's highest-traffic systems, especially during recruitment periods, so testing here means covering everything from account registration and document uploads to result publication - across desktop and mobile, since a lot of applicants use their phones to apply.</p>`,
                    duties:
                        `<div class="tag-list">
                            <span class="tag">Manual testing</span>
                            <span class="tag">Mobile testing</span>
                            <span class="tag">Cross-browser testing</span>
                            <span class="tag">Regression testing</span>
                            <span class="tag">Browser DevTools testing (console &amp; network errors)</span>
                            <span class="tag">Test automation</span>
                            <span class="tag">JavaScript-based click automation scripts</span>
                            <span class="tag">AI-assisted testing</span>
                            <span class="tag">Accessibility testing (WCAG)</span>
                            <span class="tag">Test case creation and management</span>
                            <span class="tag">Bug tracking</span>
                            <span class="tag">Technical and end-user documentation</span>
                        </div>`,
                    tools:
                        `<div class="tag-list">
                            <span class="tag">Claude</span>
                            <span class="tag">ChatGPT</span>
                            <span class="tag">YouTrack</span>
                            <span class="tag">Jira</span>
                            <span class="tag">JavaScript</span>
                        </div>`,
                    platforms:
                        `<div class="platforms-wrapper">
                            <div class="platform-item">
                                <i class="fa-brands fa-windows"></i>
                                <span>PC (Windows 11)</span>
                            </div>
                            <div class="platform-item">
                                <i class="fa-brands fa-android"></i>
                                <span>Android</span>
                            </div>
                            <div class="platform-item">
                                <i class="fa-brands fa-apple"></i>
                                <span>iOS</span>
                            </div>
                        </div>`
                }
            },
            {
                id: 'mojapg',
                name: 'mojaPG',
                image: '../../images/projects/mojapg-full.jpg',
                tabs: ['Story', 'Duties', 'Tools', 'Platforms'],
                content: {
                    story:
                        `<p>A university portal for students and staff, designed to give personalized access to wide-ranging university resources and services in a single location - including schedules, grades, internal messaging, and administrative tools.</p><br>

                        <p>Many of these areas are interconnected, with processes spanning the entire university workflow - from recruitment and administrative offices to lecturers, students, and staff. Testing therefore focuses not only on individual features, but also on ensuring that data and processes flow reliably between the different roles and areas of the university.</p>`,
                    duties:
                        `<div class="tag-list">
                            <span class="tag">Exploratory / ad-hoc testing</span>
                            <span class="tag">Manual testing</span>
                            <span class="tag">API testing</span>
                            <span class="tag">Regression testing</span>
                            <span class="tag">Cross-browser testing</span>
                            <span class="tag">Browser DevTools testing (console &amp; network errors)</span>
                            <span class="tag">Test case creation and management</span>
                            <span class="tag">Bug tracking</span>
                            <span class="tag">Test documentation and end-user documentation</span>
                        </div>`,
                    tools:
                        `<div class="tag-list">
                            <span class="tag">Postman</span>
                            <span class="tag">Swagger</span>
                            <span class="tag">YouTrack</span>
                            <span class="tag">Jira</span>
                            <span class="tag">CookieEditor</span>
                            <span class="tag">FoxyProxy</span>
                        </div>`,
                    platforms:
                        `<div class="platforms-wrapper">
                            <div class="platform-item">
                                <i class="fa-brands fa-windows"></i>
                                <span>PC (Windows 11)</span>
                            </div>
                        </div>`
                }
            },
            {
                id: 'euczelnia',
                name: 'eUczelnia',
                image: '../../images/projects/euczelnia-full.jpg',
                tabs: ['Story', 'Duties', 'Tools', 'Platforms'],
                content: {
                    story:
                        `<p>An integrated university management system developed by Gdańsk University of Technology and made available to its partner university, the University of Gdańsk. It streamlines academic and administrative processes for students, faculty offices, and central administration - covering areas such as electronic student records, course enrollment, and digital document handling.</p><br>

                        <p>As the backbone system connecting academic and administrative processes across the university, its modules and data are closely interconnected. Testing therefore focuses heavily on data accuracy and integration, ensuring that information remains consistent across course enrollment, student records, document workflows, and the different roles using the system.</p>`,
                    duties:
                        `<div class="tag-list">
                            <span class="tag">Exploratory / ad-hoc testing</span>
                            <span class="tag">Manual testing</span>
                            <span class="tag">API testing</span>
                            <span class="tag">Regression testing</span>
                            <span class="tag">Cross-browser testing</span>
                            <span class="tag">Browser DevTools testing (console &amp; network errors)</span>
                            <span class="tag">Test case creation and management</span>
                            <span class="tag">Bug tracking</span>
                            <span class="tag">Test documentation and end-user documentation</span>
                        </div>`,
                    tools:
                        `<div class="tag-list">
                            <span class="tag">Postman</span>
                            <span class="tag">Swagger</span>
                            <span class="tag">YouTrack</span>
                            <span class="tag">Jira</span>
                        </div>`,
                    platforms:
                        `<div class="platforms-wrapper">
                            <div class="platform-item">
                                <i class="fa-brands fa-windows"></i>
                                <span>PC (Windows 11)</span>
                            </div>
                        </div>`
                }
            },
            {
                id: 'grywalizacja',
                name: 'Grywalizacja na PG',
                image: '../../images/projects/grywalizacja-full.jpg',
                tabs: ['Story', 'Duties', 'Tools', 'Platforms'],
                content: {
                    story:
                        `<p>Grywalizacja na Politechnice Gdańskiej is a gamification platform designed to boost student motivation through engaging experiences that spark emotion and enjoyment - featuring game-based academic courses where students earn points and unlock achievements instead of receiving traditional grades.</p><br>

                        <p>It's a smaller-scale, more experimental project compared to the university's core systems - built around specific courses that use a points-and-achievements structure instead of grades, so testing focuses on making sure the gamification mechanics themselves work as intended.</p>`,
                    duties:
                        `<div class="tag-list">
                            <span class="tag">Exploratory / ad-hoc testing</span>
                            <span class="tag">Manual testing</span>
                            <span class="tag">Browser DevTools testing (console &amp; network errors)</span>
                        </div>`,
                    tools:
                        `<div class="tag-list">
                            <span class="tag">JIRA</span>
                            <span class="tag">Confluence</span>
                        </div>`,
                    platforms:
                        `<div class="platforms-wrapper">
                            <div class="platform-item">
                                <i class="fa-brands fa-windows"></i>
                                <span>PC (Windows 11)</span>
                            </div>
                        </div>`
                }
            }
        ]
    },
    {
        id: 'other',
        name: 'Other',
        image: '../../images/tiles/websites-img.jpg',
        color: '#4D4D4D',
        tabs: ['Story'],
        content: {
            story:
                `<p>Building small web projects from scratch - including this portfolio - is mostly driven by curiosity and a genuine enjoyment of creating things. I like having a space where I can experiment with code, build something useful from the ground up, and see immediate results.</p><br>

                <p>At the same time, it’s a great way for me to keep growing professionally. Getting my hands dirty with HTML, CSS, and JavaScript helps me better understand how websites are actually put together behind the scenes, which naturally makes me a more aware and effective tester.</p>`,
        },
        projects: [
            {
                id: 'portfolio',
                name: 'Portfolio',
                image: '../../images/projects/portfolio-full.jpg',
                tabs: ['Story', 'Tools'],
                content: {
                    story:
                        `<p>A personal portfolio website created to present my skills, education, and experience in greater detail than a traditional CV allows. It serves as a place to showcase selected projects, describe my background, and provide a broader view of my technical abilities and development.</p><br>

                        <p>The website was also an opportunity to explore modern development workflows and make practical use of AI tools. I primarily used AI to assist with JavaScript, which is still an area I am developing my skills in, while reviewing, adapting, and integrating the generated solutions myself. Although I try not to rely on AI in my day-to-day work, I believe that understanding how to use these tools effectively is becoming an important part of modern software development.</p>`,
                    tools:
                        `<div class="tag-list">
                            <span class="tag">Taiga</span>
                            <span class="tag">WebStorm</span>
                            <span class="tag">Gimp</span>
                            <span class="tag">Claude</span>
                            <span class="tag">ChatGPT</span>
                            <span class="tag">Git</span>
                            <span class="tag">GitHub</span>
                        </div>`,
                }
            },
            {
                id: 'eisenhower',
                name: "Eisenhower's Matrix",
                image: '../../images/projects/eisenhower-full.jpg',
                tabs: ['Story', 'Tools'],
                content: {
                    story:
                        `<p>A personal productivity tool built to help organize and prioritize everyday work using the Eisenhower Matrix. The project was created primarily for my own workflow, while also serving as a practical experiment in exploring the capabilities of Claude as a development tool.</p><br>

                         <p>The entire application was developed with the assistance of Claude, including its JavaScript logic and interactive features such as drag-and-drop task management, labels, deadlines, notes, project organization, and XLSX import. The project gave me an opportunity to explore how far AI-assisted development can be taken in building a functional application from scratch, while also gaining a better understanding of the generated code and the development process itself.</p><br>
                         <p><a href="eisenhower-portfolio.html" target="_blank">Click here to view the site <i class="fa-solid fa-arrow-right"></i></a></p>`,
                    tools:
                        `<div class="tag-list">
                            <span class="tag">Claude Code</span>
                        </div>`,
                }
            },
            {
                id: 'conor',
                name: "Synonym for Commerce",
                image: '../../images/projects/conor-full.jpg',
                tabs: ['Story', 'Tools'],
                content: {
                    story:
                        `<p>I helped my friend test and refine his personal portfolio website, with a strong focus on showcasing his skills in SVG, animations, and 3D models. My role involved exploring the website from a user’s perspective, testing its interactive elements, and identifying issues or areas that could be improved as well as managing the project in Taiga.</p><br>

                         <p><a href="https://synonym-for-commerce.github.io" target="_blank">Click here to view the site <i class="fa-solid fa-arrow-right"></i></a></p>

                        <p><a href="https://tree.taiga.io/project/mhawryluk-conors-website/timeline" target="_blank">Our Taiga project <i class="fa-solid fa-arrow-right"></i></a></p>`,
                    tools:
                        `<div class="tag-list">
                            <span class="tag">Taiga</span>
                            <span class="tag">OBS</span>
                        </div>`,
                }
            }
        ]
    }
];