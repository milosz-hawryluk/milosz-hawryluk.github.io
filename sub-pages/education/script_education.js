let current = items[0].id;

function renderButtons() {

    const container = document.getElementById('edu_items');
    container.innerHTML = '';

    items.forEach(item => {

        const btn = document.createElement('button');
        btn.className = 'edu_button' + (item.id === current ? ' active' : '');
        btn.innerHTML = `
            <div class="edu_btn_left">
                <span class="edu_btn_label">${item.label}</span>
                <span class="edu_btn_dates">${item.dates}</span>
            </div>
            <i class="${item.icon} edu_btn_icon"></i>
        `;

        btn.addEventListener('click', () => {
            current = item.id;
            renderButtons();
            renderText();
        });

        container.appendChild(btn);
    });
}

function renderText() {

    const item = items.find(i => i.id === current);

    document.querySelector('.edu_header').innerHTML = `
        <i class="${item.icon} edu_header_icon"></i>
        <div>
            <h2>${item.header}</h2>
            <span class="edu_header_dates">${item.dates}</span>
        </div>
    `;

    document.querySelector('.edu_text').innerHTML = `
        <p class="edu_desc">${item.text}</p><br>
        <h3 class="edu_skills_header" style="text-align: left;">Gained Skills:</h3>
        <div class="edu_skills">
            ${item.skills.map(s => `<span class="edu_skill">${s}</span>`).join('')}
        </div>
    `;
}

renderButtons();
renderText();