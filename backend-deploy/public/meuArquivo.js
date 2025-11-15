// configuração: altere BACKEND_BASE para o IP do backend (ex: http://192.168.1.100:3000)
const BACKEND_BASE = 'http://localhost:3000';

const uidEl = document.getElementById('uid');
const nameEl = document.getElementById('name');
const roomEl = document.getElementById('room');
const timeEl = document.getElementById('time');
const historyEl = document.getElementById('history');
const refreshBtn = document.getElementById('refresh');
const historyBtn = document.getElementById('historyBtn');

// mapa simples de UID -> pessoa/sala (você pode mudar)
const USERS = {
    'E9 AB 70 0D': { name: 'Marcos', room: '005' },
    '64 CF 93 FC': { name: 'João', room: '---' }
};

async function fetchLast() {
    try {
        const res = await fetch(`${BACKEND_BASE}/api/last`);
        const json = await res.json();
        const last = json.last;
        if (!last) return;
        applyRecord(last);
    } catch (err) {
        console.error('Erro ao buscar ultima leitura', err);
    }
}

function applyRecord(record) {
    const uid = record.uid || '—';
    uidEl.textContent = uid;

    const user = USERS[uid] || { name: 'Desconhecido', room: '—' };
    nameEl.textContent = user.name;
    roomEl.textContent = user.room;

    timeEl.textContent = record.timestamp || new Date(record.receivedAt).toLocaleString('pt-BR');
}

async function fetchHistory() {
    try {
        const res = await fetch(`${BACKEND_BASE}/api/history`);
        const json = await res.json();
        renderHistory(json.history || []);
    } catch (err) {
        console.error(err);
    }
}

function renderHistory(list) {
    historyEl.innerHTML = '';
    if (!list.length) { 
        historyEl.textContent = 'Histórico vazio'; 
        return; 
    }

    list.slice(0, 50).forEach(item => {
        const d = document.createElement('div');
        d.textContent = `${item.uid} — ${item.timestamp || item.receivedAt}`;
        historyEl.appendChild(d);
    });
}

refreshBtn.addEventListener('click', fetchLast);
historyBtn.addEventListener('click', fetchHistory);

// Carrega automaticamente a última leitura ao abrir a página
fetchLast();
