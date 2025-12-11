// js/todos.js
import navbar from './components/navbar.js';
import footer from './components/footer.js';
import { getAuth, clearAuth } from './utils/auth.js';
import { displayTodos } from './displayTodos.js';


window.addEventListener('DOMContentLoaded', async () => {
// Mount layout
document.querySelector('#navbar').innerHTML = navbar();
document.querySelector('#footer').innerHTML = footer();


// Protect route
const auth = getAuth();
if (!auth) {
alert('Please login to access Todos.');
window.location.href = '/login.html';
return;
}


// Logout handler (nav renders conditionally)
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
logoutBtn.addEventListener('click', () => {
clearAuth();
window.location.href = '/login.html';
});
}


// Fetch and render todos
try {
const res = await fetch('https://jsonplaceholder.typicode.com/todos');
if (!res.ok) throw new Error('Failed to fetch todos');
const data = await res.json();


// Optionally filter to fewer items for UX
const first100 = data.slice(0, 100);
displayTodos(first100, '#todos');
} catch (err) {
console.error(err);
document.querySelector('#todos').innerHTML = `
<div class="card danger">Could not load todos. Please try again later.</div>
`;
}
});