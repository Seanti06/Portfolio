const copyBtn = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');

if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
        const email = 'chuaseanmanuel3@gmail.com';
        try {
            await navigator.clipboard.writeText(email);
            copyStatus.textContent = 'Copied';
        } catch {
            copyStatus.textContent = email;
        }
        setTimeout(() => {
            copyStatus.textContent = '';
        }, 2200);
    });
}
