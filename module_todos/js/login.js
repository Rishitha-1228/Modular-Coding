// js/login.js
import navbar from './components/navbar.js';
import footer from './components/footer.js';
import { findUser, setAuth } from './utils/auth.js';


window.addEventListener('DOMContentLoaded', () => {
document.querySelector('#navbar').innerHTML = navbar();
document.querySelector('#footer').innerHTML = footer();


const form = document.getElementById('login-form');
form.addEventListener('submit', (e) => {
e.preventDefault();
const formData = new FormData(form);
const email = String(formData.get('email')).trim();
const password = String(formData.get('password'));


const user = findUser(email, password);
if (!user) {
alert('Invalid credentials. Please try again or sign up.');
return;
}


setAuth(user);
window.location.href = '/todos.html';
});
});