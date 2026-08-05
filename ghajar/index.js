// nav toggle menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

function closeMenu() {
    navLinks.classList.remove('active');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
});

document.addEventListener('click', function (e) {
    if (navLinks.classList.contains('active') && !e.target.closest('.header')) {
        closeMenu();
    }
});

// filter content
const searchInput = document.getElementById('search');
const timeSelect = document.getElementById('period');
const materialSelect = document.getElementById('material');
const productCards = document.querySelectorAll('.product-card');
const tableRows = document.querySelectorAll('.table-section tbody tr');

function applyFilters() {
    const term = searchInput.value.trim();
    const time = timeSelect.value.trim();
    const material = materialSelect.value.trim();

    productCards.forEach(card => {
        const title = card.querySelector('.product-title')?.textContent;
        const desc = card.querySelector('.product-desc')?.textContent;
        const number = card.querySelector('.product-number')?.textContent;
        const cTime = card.dataset.period || '';
        const cMaterial = card.dataset.material || '';

        const matchesTerm = !term
            || title.includes(term)
            || desc.includes(term)
            || number.includes(term);
        const matchesTime = time === 'all' || cTime === time;
        const matchesMaterial = material === 'all' || cMaterial === material;

        card.style.display = (matchesTerm && matchesTime && matchesMaterial) ? 'flex' : 'none';
    });

    tableRows.forEach(row => {
        const cells = Array.from(row.querySelectorAll('td')).map(td => td.textContent).join(' ');
        const rTime = row.dataset.period || '';
        const rMaterial = row.dataset.material || '';

        const matchesTerm = !term || cells.includes(term);
        const matchesTime = time === 'all' || rTime === time;
        const matchesMaterial = material === 'all' || rMaterial === material;

        row.style.display = (matchesTerm && matchesTime && matchesMaterial) ? '' : 'none';
    });
}

searchInput.addEventListener('input', applyFilters);
timeSelect.addEventListener('change', applyFilters);
materialSelect.addEventListener('change', applyFilters);


document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', e => e.preventDefault());
});


// new doc
const newDocForm = document.getElementById('newDocForm');
const newTitle = document.getElementById('newTitle');
const newNumber = document.getElementById('newNumber');
const newTime = document.getElementById('newPeriod');
const newMaterial = document.getElementById('newMaterial');
const newCondition = document.getElementById('newCondition');

const defaultImage = './assets/img/Qajar.jpg';

newDocForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const title = newTitle.value.trim();
    const number = newNumber.value.trim();
    const time = newTime.value;
    const material = newMaterial.value;
    const condition = newCondition.value.trim();

    if (!title || !number) {
        alert('لطفاً عنوان و شماره ثبت را وارد کنید');
        return;
    }

    const newCard = document.createElement('div');
    newCard.className = 'product-card';
    newCard.dataset.period = time;
    newCard.dataset.material = material;
    newCard.innerHTML = `
        <img src="${defaultImage}" alt="${title}" class="product-image">
        <div class="product-content">
            <h3 class="product-title">${title}</h3>
            <span class="product-number">شماره ${number}</span>
            <p class="product-desc">${condition || 'توضیحاتی ثبت نشده است'}</p>
            <div class="product-tags">
                <span class="product-tag product-tag-good">ثبت جدید</span>
            </div>
        </div>
    `;

    const productSection = document.querySelector('.product-section');
    productSection.appendChild(newCard);

    const newRow = document.createElement('tr');
    newRow.dataset.period = time;
    newRow.dataset.material = material;
    newRow.innerHTML = `
        <td>شماره ${number}</td>
        <td>${title}</td>
        <td>${time}</td>
        <td>${material}</td>
        <td>${condition || 'نامشخص'}</td>
    `;

    const tableBody = document.querySelector('.table-section tbody');
    tableBody.appendChild(newRow);

    newDocForm.reset();

    if (typeof applyFilters === 'function') {
        applyFilters();
    }
});