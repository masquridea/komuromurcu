// Sayfa içeriği tamamen yüklendikten sonra çalıştır
document.addEventListener('DOMContentLoaded', () => {

  // 1. MÜZİK MANTIĞI
  const music = document.getElementById('bg-music');

  function playMusic() {
    if (music) {
      music.play().then(() => {
        // Çalmaya başlayınca olay dinleyicilerini kaldır
        window.removeEventListener('click', playMusic);
        window.removeEventListener('keydown', playMusic);
      }).catch(err => console.log("Müzik otomatikte engellendi, etkileşim bekleniyor:", err));
    }
  }

  window.addEventListener('click', playMusic);
  window.addEventListener('keydown', playMusic);

  // 2. RESİM BÜYÜTME (LIGHTBOX) MANTIĞI
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxCaption = document.getElementById('lightbox-caption');

  // Sayfadaki tüm tıklanabilir resimleri seç
  const images = document.querySelectorAll('img');

  images.forEach(img => {
    // Lightbox'ın kendi resmi değilse büyüteç efekti ve tıklama ekle
    if (img.id !== 'lightbox-img') {
      img.style.cursor = 'zoom-in';

      img.addEventListener('click', (e) => {
        e.stopPropagation();
        if (lightbox && lightboxImg) {
          lightboxImg.src = img.src;
          if (lightboxCaption && img.alt) {
            lightboxCaption.innerText = img.alt;
          }
          lightbox.classList.add('active'); // CSS ile animasyonlu açılış
        }
      });
    }
  });

  // Kapatma Fonksiyonu
  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('active');
    }
  }

  // Kapatma Olay Dinleyicileri
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target !== lightboxImg) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

});