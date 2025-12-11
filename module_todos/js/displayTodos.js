/ js/displayTodos.js
export function displayTodos(data, mountSelector = '#todos') {
const container = document.querySelector(mountSelector);
if (!container) return;


container.innerHTML = data.map(todo => `
<div class="card todo ${todo.completed ? 'done' : ''}">
<h3>#${todo.id} ${escapeHtml(todo.title)}</h3>
<p>Status: <strong>${todo.completed ? 'Completed' : 'Pending'}</strong></p>
<p class="muted">User: ${todo.userId}</p>
</div>
`).join('');
}


// Minimal HTML escaping for safety
function escapeHtml(str) {
return String(str)
.replace(/&/g, '&amp;')
.replace(/</g, '&lt;')
.replace(/>/g, '&gt;')
.replace(/"/g, '&quot;')
.replace(/'/g, '&#039;');
}