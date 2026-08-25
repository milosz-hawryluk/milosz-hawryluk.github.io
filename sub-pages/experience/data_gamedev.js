// ── DANE GAMEDEV ─────────────────────────────────────────────────────────────────────

const companies = [
    {
        id: 'qloc',
        name: 'QLOC',
        image: '../../images/projects/qloc-full.jpg',
        color: '#58a534',
        tabs: ['Story', 'Career Path', 'Achievements'],
        content: {
            story:
                '<p>I joined QLOC in 2021 as a QA Tester - my first full-time job as an adult. I started as a Junior, but quickly moved up to Regular and then Senior Tester by learning fast, adapting to a very dynamic work environment, and going above and beyond with my duties.</p><br>'+
                '<p>During my time at QLOC, I completed multiple internal trainings, mostly focused on testing specific types of video games, but also covering platforms and good QA practices. I also completed the PS5 Compliance Testing course, as well as training for the Assistant Team Leader role.</p><br>'+
                '<p>I parted ways with QLOC in 2025 to gain experience outside video games.</p>',
            'career path':
            `<div class="career-timeline">

                <div class="career-item major">
                    <span class="career-dot"></span>
                    <span class="career-label">Start of cooperation</span>
                    <span class="career-date">October 2021</span>
                </div>
            
                <div class="career-item">
                    <span class="career-dot"></span>
                    <span class="career-label">First project released</span>
                    <span class="career-date">December 2021</span>
                </div>
            
                <div class="career-item">
                    <span class="career-dot"></span>
                    <span class="career-label">First AAA project released</span>
                    <span class="career-date">February 2022</span>
                </div>
            
                <div class="career-item major">
                    <span class="career-dot"></span>
                    <span class="career-label">Promotion to Regular QA Tester</span>
                    <span class="career-date">March 2022</span>
                </div>
            
                <div class="career-item">
                    <span class="career-dot"></span>
                    <span class="career-label">Jachranka integration trip</span>
                    <span class="career-date">August 2022</span>
                </div>
            
                <div class="career-item major">
                    <span class="career-dot"></span>
                    <span class="career-label">Promotion to Senior QA Tester</span>
                    <span class="career-date">January 2023</span>
                </div>
            
                <div class="career-item">
                    <span class="career-dot"></span>
                    <span class="career-label">PS5 CQA training completed</span>
                    <span class="career-date">April 2023</span>
                </div>
            
                <div class="career-item">
                    <span class="career-dot"></span>
                    <span class="career-label">Transfer to Home Office</span>
                    <span class="career-date">July 2023</span>
                </div>
            
                <div class="career-item">
                    <span class="career-dot"></span>
                    <span class="career-label">Assistant TL trainings completed</span>
                    <span class="career-date">June 2025</span>
                </div>
            
                <div class="career-item major">
                    <span class="career-dot"></span>
                    <span class="career-label">The End</span>
                    <span class="career-date">October 2025</span>
                </div>
            
            </div>`,
            achievements:
            `<div class="achievements-grid">

                <div class="achievement-item">
                    <i class="fa-solid fa-bug"></i>
                    <span class="achievement-text">Reported <span class="highlight">~4000</span> bugs</span>
                </div>
            
                <div class="achievement-item">
                    <i class="fa-solid fa-earth-europe"></i>
                    <span class="achievement-text">Collaborated with clients from <span class="highlight">9</span> countries</span>
                </div>
            
                <div class="achievement-item">
                    <i class="fa-solid fa-gamepad"></i>
                    <span class="achievement-text">Participated in <span class="highlight">14</span> projects</span>
                </div>
            
                <div class="achievement-item">
                    <i class="fa-solid fa-people-group"></i>
                    <span class="achievement-text">Worked with <span class="highlight">19</span> Team Leads</span>
                </div>
            
                <div class="achievement-item">
                    <i class="fa-solid fa-flag"></i>
                    <span class="achievement-text">Contributed to <span class="highlight">5</span> releases</span>
                </div>
            
                <div class="achievement-item">
                    <i class="fa-solid fa-graduation-cap"></i>
                    <span class="achievement-text">Onboarded <span class="highlight">20</span> testers</span>
                </div>
            
                <div class="achievement-item">
                    <i class="fa-solid fa-star"></i>
                    <span class="achievement-text">Worked on <span class="highlight">4</span> AAA titles</span>
                </div>
            
                <div class="achievement-item">
                    <i class="fa-solid fa-book-open"></i>
                    <span class="achievement-text">Completed <span class="highlight">50+</span> trainings</span>
                </div>
            
            </div>`
        },
        projects: [
            {
                id: 'avowed',
                name: 'Avowed',
                image: '../../images/projects/avowed-full.jpeg',
                tabs: ['Story', 'Duties', 'Tools', 'Platforms'],
                content: {
                    story:
                        `<p>A first-person RPG developed by Obsidian Entertainment, set in the fantasy world of Eora, known from the Pillars of Eternity series. Players explore the mysterious Living Lands region as an envoy of the Aedyran Empire.</p><br>

                        <p>I joined the project in 2024, about a year before release, and stayed on a bit past launch. I worked as part of a QLOC team of around 20 testers, cooperating with Obsidian on a daily basis, covering everything from core QA testing to investigating customer support tickets after launch.</p>`,
                    duties:
                        `<div class="tag-list">
                            <span class="tag">Exploratory / ad-hoc testing</span>
                            <span class="tag">Regression testing</span>
                            <span class="tag">Smoke testing</span>
                            <span class="tag">Performance testing</span>
                            <span class="tag">Playthrough testing</span>
                            <span class="tag">Testing with internal development tools</span>
                            <span class="tag">Save file creation for QA playthrough purposes</span>
                            <span class="tag">RPG systems testing</span>
                            <span class="tag">Design &amp; narrative testing</span>
                            <span class="tag">Environment &amp; storytelling testing</span>
                            <span class="tag">Animation testing</span>
                            <span class="tag">Achievements testing</span>
                            <span class="tag">Customer support ticket investigation &amp; reproduction</span>
                        </div>`,
                    tools:
                        `<div class="tag-list">
                            <span class="tag">Internal Obsidian tools</span>
                            <span class="tag">UE5 debug options</span>
                            <span class="tag">P4V</span>
                            <span class="tag">Microsoft Game Development Kit (GDK)</span>
                            <span class="tag">OBS</span>
                            <span class="tag">JIRA</span>
                            <span class="tag">Confluence</span>
                            <span class="tag">TeamCity</span>
                        </div>`,
                    platforms:
                    `<div class="platforms-wrapper">
                        <div class="platform-item">
                            <i class="fa-brands fa-steam"></i>
                            <span>Steam</span>
                        </div>
                        <div class="platform-item">
                            <i class="fa-brands fa-microsoft"></i>
                            <span>MS Store</span>
                        </div>
                        <div class="platform-item">
                            <i class="fa-brands fa-xbox"></i>
                            <span>XSX</span>
                        </div>
                    </div>`
                }
            },
            {
                id: 'ssktjl',
                name: 'Suicide Squad: KTJL',
                image: '../../images/projects/ssktjl-full.jpg',
                tabs: ['Story', 'Duties', 'Tools', 'Platforms'],
                content: {
                    story:
                        `<p>A live-service action shooter developed by Rocksteady Studios, featuring DC's Suicide Squad battling a mind-controlled Justice League in an open-world Metropolis.</p><br>
                        <p>Suicide Squad: Kill the Justice League was one of the biggest projects I worked on at QLOC - and the longest, spanning two years. The team exceeded 100 people, collaborating directly with Rocksteady Studios and Warner Bros. Games.</p><br>
                        <p>I joined the project as a Senior QA Tester, which meant my responsibilities went well beyond standard testing. Alongside a wide range of testing types - from exploratory and regression to multiplayer, performance, and accessibility - I was also involved in build deployment to consoles, daily reporting to the Test Lead, and delivering feature feedback directly to the client.</p><br>
                        <p>I also took on an onboarding and mentoring role for new testers joining the project, as well as contributing to test case creation and management.</p>`,
                    duties:
                        `<div class="tag-list">
                            <span class="tag">Exploratory / ad-hoc testing</span>
                            <span class="tag">Regression testing</span>
                            <span class="tag">Smoke testing</span>
                            <span class="tag">Soak testing</span>
                            <span class="tag">Performance testing</span>
                            <span class="tag">Playthrough testing</span>
                            <span class="tag">Multiplayer &amp; network/connectivity testing</span>
                            <span class="tag">Combat and RPG systems testing</span>
                            <span class="tag">Art &amp; environment testing</span>
                            <span class="tag">In-game transactions testing</span>
                            <span class="tag">Achievements testing</span>
                            <span class="tag">Animation testing</span>
                            <span class="tag">Achievements testing</span>
                            <span class="tag">Accessibility testing</span>
                            <span class="tag">Need More Information (NMI) ticket triage</span>
                        </div><br><br>
                        <div class="tag-list">
                            <span class="tag">Build deployment to consoles</span>
                            <span class="tag">Daily feedback reporting to Test Lead</span>
                            <span class="tag">Feature feedback for client</span>
                            <span class="tag">Onboarding and mentoring new testers</span>
                            <span class="tag">Test case creation and management</span>
                        </div>`,
                    tools:
                        `<div class="tag-list">
                            <span class="tag">Visual Studio Code</span>
                            <span class="tag">UE5 debug options</span>
                            <span class="tag">PIX</span>
                            <span class="tag">Microsoft Game Development Kit (GDK)</span>
                            <span class="tag">PlayStation SDK Manager</span>
                            <span class="tag">OBS</span>
                            <span class="tag">JIRA</span>
                            <span class="tag">Confluence</span>
                            <span class="tag">TeamCity</span>
                        </div>`,
                    platforms:
                        `<div class="platforms-wrapper">
                            <div class="platform-item">
                                <i class="fa-brands fa-steam"></i>
                                <span>Steam</span>
                            </div>
                            <div class="platform-item">
                                <img class="egs" src="../../images/icons/icon-egs.svg" alt="Epic Games">
                                <span>Epic Games</span>
                            </div>
                            <div class="platform-item">
                                <i class="fa-brands fa-xbox"></i>
                                <span>XSX</span>
                            </div>
                            <div class="platform-item">
                                <i class="fa-brands fa-playstation"></i>
                                <span>PS5</span>
                            </div>
                        </div>`,
                }
            },
            {
                id: 'dl2',
                name: 'Dying Light 2',
                image: '../../images/projects/dl2-full.jpg',
                tabs: ['Story', 'Duties', 'Tools', 'Platforms'],
                content: {
                    story:
                        `<p>An open-world action RPG and survival horror game developed by Techland, set in a modern dark age overrun by infected. A sequel to the original Dying Light, featuring parkour traversal and player-driven narrative choices.</p><br>

                        <p>Dying Light 2 was my first AAA project. I joined for a few months as part of a mid-sized QLOC team, working closely with Techland. It was an intense introduction to large-scale game testing, and despite the short time, I got a solid amount of testing done across the board.</p>`,
                    duties:
                        `<div class="tag-list">
                            <span class="tag">Exploratory / ad-hoc testing</span>
                            <span class="tag">Regression testing</span>
                            <span class="tag">Smoke testing</span>
                            <span class="tag">Multiplayer testing</span>
                            <span class="tag">Achievements testing</span>
                            <span class="tag">Playthrough testing</span>
                        </div>`,
                    tools:
                        `<div class="tag-list">
                            <span class="tag">JIRA</span>
                            <span class="tag">Confluence</span>
                            <span class="tag">C-Engine tools</span>
                            <span class="tag">Microsoft Game Development Kit (GDK)</span>
                            <span class="tag">Xbox Game Development Kit (XDK)</span>
                            <span class="tag">PlayStation SDK Manager</span>
                        </div>`,
                    platforms:
                        `<div class="platforms-wrapper">
                            <div class="platform-item">
                                <i class="fa-brands fa-steam"></i>
                                <span>Steam</span>
                            </div>
                            <div class="platform-item">
                                <i class="fa-brands fa-xbox"></i>
                                <span>Xbox One</span>
                            </div>
                            <div class="platform-item">
                                <i class="fa-brands fa-xbox"></i>
                                <span>Xbox Series X</span>
                            </div>
                            <div class="platform-item">
                                <i class="fa-brands fa-playstation"></i>
                                <span>PlayStation 4</span>
                            </div>
                        </div>`

                }
            },
            {
                id: 'se',
                name: 'Second Extinction',
                image: '../../images/projects/se-full.jpg',
                tabs: ['Story', 'Duties', 'Tools', 'Platforms'],
                content: {
                    story:
                        `<p>A cooperative first-person shooter set in a post-apocalyptic Earth overrun by mutated
                         dinosaurs, developed by Systemic Reaction - a studio within the Avalanche Studios Group.</p><br/>

                        <p>This was a smaller project - a team of around 10 people at QLOC, working directly with Systemic Reaction. We tested the game during its Early Access phase, which meant a fast-paced environment where things changed frequently and adaptability was key.</p>`,
                    duties:
                        `<div class="tag-list">
                            <span class="tag">Exploratory / ad-hoc testing</span>
                            <span class="tag">Regression testing</span>
                            <span class="tag">Multiplayer testing</span>
                            <span class="tag">Mission completion / playthrough testing</span>
                        </div>`,
                    tools:
                        `<div class="tag-list">
                            <span class="tag">JIRA</span>
                            <span class="tag">Confluence</span>
                            <span class="tag">Microsoft Game Development Kit (GDK)</span>
                        </div>`,
                    platforms:
                        `<div class="platforms-wrapper">
                            <div class="platform-item">
                                <i class="fa-brands fa-steam"></i>
                                <span>Steam</span>
                            </div>
                            <div class="platform-item">
                                <i class="fa-brands fa-microsoft"></i>
                                <span>Microsoft Store</span>
                            </div>
                        </div>`
                }
                },
            {
                id: 'samnmax',
                name: 'Sam & Max: BT&S',
                image: '../../images/projects/samnmax-full.jpg',
                tabs: ['Story', 'Duties', 'Tools', 'Platforms'],
                content: {
                    story:
                        `<p>Sam & Max Beyond Time and Space is a remastered edition of the classic episodic point-and-click adventure game featuring the comedic detective duo Sam & Max, originally developed by Telltale Games and remastered by Skunkape Games.</p><br>
    
                        <p>This was my very first project at QLOC - a three-person team. It was highly educational experience. With a small crew, every tester's contribution mattered, and it gave me a solid foundation to build on for everything that came after.</p>`,
                    duties:
                        `<div class="tag-list">
                            <span class="tag">Playthrough testing</span>
                            <span class="tag">Exploratory / ad-hoc testing</span>
                            <span class="tag">Regression testing</span>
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
                                <span>PC</span>
                            </div>
                            <div class="platform-item">
                                <i class="fa-brands fa-xbox"></i>
                                <span>Xbox One</span>
                            </div>
                            <div class="platform-item">
                                <i class="fa-solid fa-gamepad"></i>
                                <span>Nintendo Switch</span>
                            </div>
                        </div>`
                }
            }
            ]
    },
    {
        id: 'other',
        name: 'Other',
        image: '../../images/projects/other-full.jpg',
        color: '#4D4D4D',
        tabs: ['Story'],
        content: {
            story:
                `<p>While QLOC gave me my professional foundation in game development and QA, my interest in games goes beyond testing them. In my free time, I've been learning Unreal Engine 5 and Unity, while also getting some hands-on experience with Godot.</p><br>

                <p>One of my biggest goals is to create my own video game. It's something I've wanted to do for a long time, and I try to make progress towards that goal whenever I can. I also occasionally help a friend with testing his game, which lets me combine my QA experience with my interest in game development.</p><br>

                <p>I'm also always keeping an eye on what's happening in the game development industry - from new technologies and tools to upcoming games and industry trends. And when I'm not working on games, I'm usually playing them. I'm a gamer at heart and enjoy exploring all kinds of games and genres.</p>`,
        },
        projects: [
            {
                id: 'wtbe',
                name: 'Witches To Be Expected',
                image: '../../images/projects/wtbe-full.jpg',
                tabs: ['Story'],
                content: {
                    story:
                        '<p>I occasionally assist my friend with testing his game “Witches to Be Expected”, developed using the Godot Engine. As part of this collaboration, I help identify bugs, test gameplay mechanics, and provide feedback on areas that could be improved or refined. This experience allows me to observe the development process through a different perspective.</p>',
                }
            },
            {
                id: 'alighieri',
                name: 'Project Alighieri',
                image: '../../images/projects/alighieri-full.jpg',
                tabs: ['Story'],
                content: {
                    story:
                        `<p>Project Alighieri is a personal game project I work on in my free time. It is a single-player, offline isometric roguelite combining turn-based combat, investigation, exploration, and a branching narrative.</p><br>

                        <p>The game follows an immortal, self-proclaimed exorcist hunting demons, ghosts, and other supernatural creatures. Player choices can influence the story, character relationships, encounters, and the fate of the world around them.</p><br>
                        <p>One of the main gameplay ideas is a dynamic action-queue combat system, where both the player and enemies plan their actions before they are executed in sequence. The game also features investigation mechanics, puzzles, riddles, dialogue choices influenced by character traits, multiple mission types, equipment management, and procedurally generated repeatable missions.</p><br>
                        <p>The project takes inspiration from games such as Hades, Darkest Dungeon, Disco Elysium, and Baldur’s Gate 3, while aiming to develop its own dark supernatural atmosphere and gameplay identity.</p>`,
                }
            }
            ]
    }
    ];