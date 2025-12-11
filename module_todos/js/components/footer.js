// js/components/footer.js
export default function footer() {
const year = new Date().getFullYear();
return `
<div class="footer">
<p>© ${year} Modular Todos • Built with ES Modules</p>
</div>
`;
}