// ── STATE ─────────────────────────────────────────────────────────────────────

let selected     = null;   // { type: 'company'|'project', company, project? }
let currentTab   = null;

// ── INIT ──────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

    bindDropdowns();
    bindProjectButtons();
    renderDefault();

});

// ── DROPDOWN (firma) ──────────────────────────────────────────────────────────

function bindDropdowns() {

    var dropdowns = document.getElementsByClassName('dropdown_button');

    for (var i = 0; i < dropdowns.length; i++) {

        dropdowns[i].addEventListener('click', function () {

            var projList = this.nextElementSibling;
            var companyId = this.dataset.id;
            var company = companies.find(c => c.id === companyId);

            // Zwiń wszystkie inne
            Array.from(dropdowns).forEach(function(other) {
                if (other !== this) {
                    other.classList.remove('open');
                    other.nextElementSibling.style.maxHeight = null;
                    other.nextElementSibling.classList.remove('open');
                }
            }.bind(this));

            // Toggle klikniętego
            this.classList.toggle('open');

            if (projList.classList.contains('open')) {
                projList.style.maxHeight = null;
                projList.classList.remove('open');
            } else {
                projList.classList.add('open');
                projList.style.maxHeight = projList.scrollHeight + 'px';
            }

            // Pokaż content firmy, jeśli istnieje w danych
            if (company) {
                selected   = { type: 'company', company: company };
                currentTab = company.tabs[0];
                render();
            }
        });
    }
}

// ── PRZYCISKI PROJEKTÓW ───────────────────────────────────────────────────────

function bindProjectButtons() {

    var btns = document.getElementsByClassName('project_button');

    for (var i = 0; i < btns.length; i++) {

        btns[i].addEventListener('click', function () {

            var companyId = this.dataset.company;
            var projectId = this.dataset.id;
            var company   = companies.find(c => c.id === companyId);
            var project   = company?.projects.find(p => p.id === projectId);
            if (!company || !project) return;

            selected   = { type: 'project', company: company, project: project };
            currentTab = project.tabs[0];
            render();
        });
    }
}

// ── RENDER ────────────────────────────────────────────────────────────────────

function renderDefault() {

    document.querySelector('.project_name').innerHTML =
        '<i class="fa-solid fa-arrow-left"></i> Choose a project to view content';

    document.querySelector('.project_menu').innerHTML = '';

    document.querySelector('.project_text').innerHTML = '';

    var image = document.querySelector('.project_image img');
    image.removeAttribute('src');
    image.alt = '';
}

function render() {

    if (!selected) return;

    var item = selected.type === 'company'
        ? selected.company
        : selected.project;

    var color = selected.company.color;

    // ── Nagłówek ─────────────────────────────────────────────

    document.querySelector('.project_name').textContent = item.name;


    // ── Menu zakładek ────────────────────────────────────────

    var menuEl = document.querySelector('.project_menu');
    menuEl.innerHTML = '';

    item.tabs.forEach(function (tab, index) {

        if (index > 0) {
            var sep = document.createElement('li');
            sep.textContent = '|';
            menuEl.appendChild(sep);
        }

        var li = document.createElement('li');
        li.className = 'project_link';

        var a = document.createElement('a');
        a.textContent = tab;
        a.style.cursor = 'pointer';

        if (tab === currentTab) {
            a.classList.add('active');
            a.style.color = color;
            a.style.textShadow = '0 0 1px ' + color;
        }

        a.addEventListener('click', function () {
            currentTab = tab;
            render();
        });

        li.appendChild(a);
        menuEl.appendChild(li);
    });


    // ── Treść ────────────────────────────────────────────────

    var key = currentTab.toLowerCase();

    var content = item.content[key] || '<p>Brak treści.</p>';

    document.querySelector('.project_text').innerHTML = content;


    // ── Full art ─────────────────────────────────────────────

    var image = document.querySelector('.project_image img');

    if (item.image) {
        image.src = item.image;
        image.alt = item.name;
    } else {
        image.removeAttribute('src');
        image.alt = '';
    }
}