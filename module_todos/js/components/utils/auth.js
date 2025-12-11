// js/utils/auth.js
export function saveUser(user) {
const users = JSON.parse(localStorage.getItem('users') || '[]');
users.push(user);
localStorage.setItem('users', JSON.stringify(users));
}


export function findUser(email, password) {
const users = JSON.parse(localStorage.getItem('users') || '[]');
return users.find(u => u.email === email && u.password === password) || null;
}


export function setAuth(user) {
localStorage.setItem('authUser', JSON.stringify({ email: user.email }));
}


export function getAuth() {
const raw = localStorage.getItem('authUser');
return raw ? JSON.parse(raw) : null;
}


export function clearAuth() {
localStorage.removeItem('authUser');
}