function toggleMenu() {
  const nav = document.querySelector('.nav-links');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  nav.style.flexDirection = 'column';
}

document.getElementById('orderForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Pesanan Anda sudah terkirim! Tim DimsumBro akan menghubungi via WhatsApp.');
});
