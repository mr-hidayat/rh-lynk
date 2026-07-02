document.getElementById('giveawayForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const msg = document.getElementById('responseMessage');

    btn.innerText = 'Mengirim...';
    btn.disabled = true;

    const formData = new FormData(this);

    // Ganti dengan URL Web App dari Google Apps Script Anda
    const scriptURL = 'URL_GOOGLE_APPS_SCRIPT_ANDA';

    fetch(scriptURL, { method: 'POST', body: formData })
        .then(response => {
            btn.innerText = 'Ikutan Undian';
            btn.disabled = false;
            msg.innerText = '🎉 Berhasil mendaftar! Semoga beruntung.';
            msg.className = 'text-[11px] text-center mt-2 text-emerald-400';
            msg.classList.remove('hidden');
            document.getElementById('giveawayForm').reset();
        })
        .catch(error => {
            btn.innerText = 'Ikutan Undian';
            btn.disabled = false;
            msg.innerText = '❌ Gagal mengirim, coba lagi nanti.';
            msg.className = 'text-[11px] text-center mt-2 text-rose-400';
            msg.classList.remove('hidden');
        });
});