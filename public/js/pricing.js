// pricing.js
export function initializePricingPage() {
    const buttons = document.querySelectorAll('.sidebar-headers [data-target]');
    const panels = document.querySelectorAll('.sitting-pricing, .additional-options');

    if (buttons.length === 0 || panels.length === 0) return;

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // Update button states
            buttons.forEach(b => {
                const isActive = b === button;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-pressed', String(isActive));
            });

            // Show only the selected panel
            panels.forEach(panel => panel.classList.remove('active'));
            document.querySelector(button.dataset.target)?.classList.add('active');
        });
    });
}