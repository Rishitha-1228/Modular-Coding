// js/signup.js
import navbar from './components/navbar.js';
import footer from './components/footer.js';
import { saveUser, setAuth } from './utils/auth.js';


window.addEventListener('DOMContentLoaded', () => {
document.querySelector('#navbar').innerHTML = navbar();
document.querySelector('#footer').innerHTML = footer();


const form = document.getElementById('signup-form');
form.addEventListener('submit', (e) => {
e.preventDefault();
const formData = new FormData(form);
const email = String(formData.get('email')).trim();
const password = String(formData.get('password'));


// Basic validation
if (!email || !password) {
alert('Please fill all fields.');
return;
}


// Save user
saveUser({ email, password });


// Auto-login after signup
setAuth({ email });


alert('Signup successful! Redirecting to Todos...');
window.location.href = '/todos.html';
});
});