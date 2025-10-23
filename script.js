// File: login/script.js

const SUPABASE_URL = 'https://beomccyspdcvkkykapge.supabase.co'; // Replace with your Supabase URL
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJlb21jY3lzcGRjdmtreWthcGdlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExOTAzODQsImV4cCI6MjA3Njc2NjM4NH0.WatCYkwi9Kis-SQO2N0r7cQHFCsyJ6TLJnHf-JsdVlU'; // Replace with your anon key

const supabase = Supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const showRegister = document.getElementById('showRegister');
  const showLogin = document.getElementById('showLogin');

  showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
  });

  showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const passwordHash = await sha256(password);

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .eq('password_hash', passwordHash)
      .single();

    if (error || !data) {
      alert('Invalid username or password');
      return;
    }

    localStorage.setItem('username', username);
    window.location.href = '/app';
  });

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('regUsername').value;
    const password = document.getElementById('regPassword').value;
    const passwordHash = await sha256(password);

    const { error } = await supabase
      .from('users')
      .insert([{ username, password_hash: passwordHash }]);

    if (error) {
      alert('Username already exists or error occurred');
      return;
    }

    alert('Registration successful! Please login.');
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
    registerForm.reset();
  });
});