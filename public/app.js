// detect if we're running locally or on Railway
const API_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:3000/api'
    : 'https://backendauthentication-production.up.railway.app/api';

const loginSection = document.getElementById('login-section');
const actionsSection = document.getElementById('actions-section');
const output = document.getElementById('response-output');
const userDisplay = document.getElementById('user-display');

let token = localStorage.getItem('jwt_token');

// Initial UI State
if (token) {
    showActions();
}

function log(msg, isError = false) {
    const time = new Date().toLocaleTimeString();
    const line = document.createElement('div');
    line.style.color = isError ? '#ef4444' : '#10b981';
    line.textContent = `[${time}] ${msg}`;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
}

document.getElementById('clear-console').onclick = () => {
    output.innerHTML = '';
};

// --- Actions ---

document.getElementById('login-btn').onclick = async () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    log(`Attempting login for ${email}...`);

    try {
        const res = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (data.token) {
            token = data.token;
            localStorage.setItem('jwt_token', token);
            log('Login successful! Token acquired.');
            showActions(email);
        } else {
            log(`Login failed: ${data.message || 'Unknown error'}`, true);
        }
    } catch (err) {
        log(`Network error: ${err.message}`, true);
    }
};

document.getElementById('public-btn').onclick = async () => {
    log('Calling Public API (/demo/public)...');
    try {
        const res = await fetch(`${API_BASE}/demo/public`);
        const text = await res.text();
        log(`Response: "${text}"`);
    } catch (err) {
        log(`Error: ${err.message}`, true);
    }
};

document.getElementById('private-btn').onclick = async () => {
    log('Calling Private API (/demo/private)...');
    try {
        const res = await fetch(`${API_BASE}/demo/private`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        // Check for redirect (the backend sends a redirect if unauthorized)
        if (res.redirected) {
            log('Private access denied! Redirected to login.', true);
            logout();
            return;
        }

        const text = await res.text();
        log(`Response: "${text}"`);
    } catch (err) {
        log(`Error: ${err.message}`, true);
    }
};

document.getElementById('logout-btn').onclick = logout;

function logout() {
    localStorage.removeItem('jwt_token');
    token = null;
    loginSection.classList.remove('hidden');
    actionsSection.classList.add('hidden');
    log('Logged out. Token cleared.');
}

function showActions(email = 'User') {
    loginSection.classList.add('hidden');
    actionsSection.classList.remove('hidden');
    userDisplay.textContent = email;
}
