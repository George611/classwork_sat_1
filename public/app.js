// Detect environment
const getBaseUrl = () => {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        return 'http://localhost:3000';
    }
    return window.location.origin;
};

const API_BASE = getBaseUrl();
const logEl = document.getElementById('console-log');
const tokenDisplay = document.getElementById('token-display');
const tokenInputSection = document.getElementById('token-input-section');
const activeTokenText = document.getElementById('active-token-text');

// Utility for logging
function log(message, type = 'info') {
    const p = document.createElement('p');
    p.className = type;
    p.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    logEl.prepend(p);
}

function clearLogs() {
    logEl.innerHTML = '';
}

// Token Management
function saveToken(token) {
    localStorage.setItem('auth_token', token);
    updateUI();
    log('Token saved and applied to headers.', 'success');
}

function clearToken() {
    localStorage.removeItem('auth_token');
    updateUI();
    log('Token cleared.', 'info');
}

function updateUI() {
    const token = localStorage.getItem('auth_token');
    if (token) {
        tokenDisplay.style.display = 'block';
        tokenInputSection.style.display = 'none';
        activeTokenText.textContent = token.substring(0, 15) + '...';
    } else {
        tokenDisplay.style.display = 'none';
        tokenInputSection.style.display = 'block';
        activeTokenText.textContent = '';
    }
}

// API Calls
async function apiCall(endpoint) {
    const token = localStorage.getItem('auth_token');
    const headers = { 'Content-Type': 'application/json' };

    // Support two ways: Header and Query Param
    const url = new URL(`${API_BASE}${endpoint}`);
    if (token) {
        headers['Authorization'] = `Bearer ${token}`; // standard method
    }

    log(`Calling: ${endpoint}...`);

    try {
        const response = await fetch(url, { headers });
        const data = await response.text();

        if (response.status === 200) {
            log(`Success: ${data}`, 'success');
        } else if (response.status === 401 || response.status === 403 || response.redirected) {
            log(`Auth Error (Status ${response.status}): Token invalid or missing.`, 'error');
            if (response.redirected) log(`Redirected to: ${response.url}`, 'system');
        } else {
            log(`Error: Status ${response.status}`, 'error');
        }
    } catch (err) {
        log(`Network/Server Error: ${err.message}`, 'error');
    }
}

// Event Listeners
document.getElementById('generate-token-btn').addEventListener('click', async () => {
    log('Requesting new test token...');
    try {
        const res = await fetch(`${API_BASE}/api/auth/generate-token`);
        const data = await res.json();
        if (data.token) {
            saveToken(data.token);
        }
    } catch (err) {
        log('Failed to generate token: ' + err.message, 'error');
    }
});

document.getElementById('use-manual-token').addEventListener('click', () => {
    const token = document.getElementById('manual-token').value.trim();
    if (token) {
        saveToken(token);
    } else {
        log('Error: Please paste a valid token first.', 'error');
    }
});

document.getElementById('call-public').addEventListener('click', () => apiCall('/api/demo/public'));
document.getElementById('call-private').addEventListener('click', () => apiCall('/api/demo/private'));

// Initialize
updateUI();
log('Portal connected to ' + API_BASE, 'system');
