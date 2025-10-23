// File: app/script.js

document.addEventListener('DOMContentLoaded', () => {
  const username = localStorage.getItem('username');
  if (!username) {
    window.location.href = '/login';
    return;
  }

  document.getElementById('username-display').textContent = username;
});

function logout() {
  localStorage.removeItem('username');
  window.location.href = '/login';
}