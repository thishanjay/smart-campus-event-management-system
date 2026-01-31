const campusEvents = [
    { id: 1, title: "Geethanjali", date: "2026-03-15", loc: "University Gymnasium" },
    { id: 2, title: "Career Fair", date: "2026-03-20", loc: "SCS Auditorium" },
    { id: 3, title: "Sports Festival", date: "2026-04-05", loc: "University Grounds" },
    { id: 4, title: "Art Exhibition", date: "2026-04-10", loc: "Faculty of Arts" },
    { id: 5, title: "University Games", date: "2026-07-15", loc: "University Gymnasium" },
    { id: 6, title: "Carrier Guidance unit", date: "2026-03-15", loc: "WUS Premises" },
    { id: 7, title: "Drama Week", date: "2026-03-15", loc: "Ediriweera Sarathchandra Open Air Theater" }
];

let registrations = JSON.parse(localStorage.getItem('registrations')) || [];

// Load Events Dynamically
const loadEvents = () => {
    const container = document.getElementById('event-container');
    const select = document.getElementById('event-select');

    campusEvents.forEach(event => {
        const card = document.createElement('article');
        card.className = 'event-card';
        card.innerHTML = `<h3>${event.title}</h3><p>${event.date} | ${event.loc}</p>`;
        container.appendChild(card);

        const option = document.createElement('option');
        option.value = event.title;
        option.textContent = event.title;
        select.appendChild(option);
    });
};

// Form Submission
document.getElementById('registration-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('student-name').value;
    const email = document.getElementById('student-email').value;
    const event = document.getElementById('event-select').value;

    // Prevent Duplicates [cite: 57]
    const exists = registrations.some(reg => reg.email === email && reg.event === event);
    if (exists) {
        alert("You are already registered for this event!");
        return;
    }

    const newReg = { id: Date.now(), name, email, event };
    registrations.push(newReg);
    saveAndRender();
    e.target.reset();
});

// Remove Registration [cite: 60]
const removeReg = (id) => {
    registrations = registrations.filter(reg => reg.id !== id);
    saveAndRender();
};

const saveAndRender = () => {
    localStorage.setItem('registrations', JSON.stringify(registrations)); // [cite: 66]
    renderSummary();
};

const renderSummary = () => {
    const list = document.getElementById('registration-list');
    const count = document.getElementById('total-count');
    
    list.innerHTML = '';
    registrations.forEach(reg => {
        const li = document.createElement('li');
        li.innerHTML = `${reg.name} - ${reg.event} <button onclick="removeReg(${reg.id})">Remove</button>`;
        list.appendChild(li);
    });
    
    count.textContent = registrations.length; // [cite: 61]
};

document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

window.onload = () => {
    loadEvents();
    renderSummary();
};