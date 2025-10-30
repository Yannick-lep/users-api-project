const API_BASE = 'http://localhost:4000/api/users';

async function fetchUsers(q = '') {
  const url = new URL(API_BASE);
  url.searchParams.set('limit', 50);
  if (q) url.searchParams.set('q', q);
  const res = await fetch(url);
  if (!res.ok) throw new Error('Fetch error');
  return res.json();
}

function createCard(user) {
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = `
    <img class="avatar" src="${user.avatar || 'https://via.placeholder.com/300x150?text=No+image'}" alt="avatar">
    <div class="name">${user.firstName} ${user.lastName}</div>
    <div class="small">${user.email}</div>
    <div class="small">Âge: ${user.age}</div>
    <div style="margin-top:8px;font-size:0.9rem">
      ${user.address.street}<br>
      ${user.address.city} — ${user.address.country}
    </div>
  `;
  return div;
}

async function render(q = '') {
  const container = document.getElementById('cards');
  const meta = document.getElementById('meta');
  container.innerHTML = 'Chargement...';
  try {
    const payload = await fetchUsers(q);
    container.innerHTML = '';
    payload.data.forEach(u => container.appendChild(createCard(u)));
    meta.textContent = `Affichage ${payload.data.length} utilisateurs — page ${payload.page} — total ${payload.total}`;
  } catch (err) {
    container.innerHTML = 'Erreur de chargement.';
    meta.textContent = err.message;
  }
}

document.getElementById('search').addEventListener('click', () => {
  const q = document.getElementById('q').value.trim();
  render(q);
});

render();
