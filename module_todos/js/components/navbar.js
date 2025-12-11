// js/components/navbar.js
export default function navbar() {
const isAuthed = Boolean(localStorage.getItem('authUser'));
return `
<nav class="nav">
<a href="/" class="brand">Modular Todos</a>
<div class="spacer"></div>
<a href="/" class="nav-link">Home</a>
<a href="/todos.html" class="nav-link">Todos</a>
${isAuthed
? '<button id="logout-btn" class="btn small danger">Logout</button>'
: '<a class="btn small" href="/login.html">Login</a>'}
</nav>
`;
}