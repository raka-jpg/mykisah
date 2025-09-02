
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('I LOVE U').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 300); // 1000ms delay
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 1000);
};

window.addEventListener('load', () => {
  const audio = document.getElementById('myAudio');

  // Coba play langsung setelah halaman load, mute dulu supaya autoplay bisa
  audio.play().then(() => {
    console.log('Autoplay started muted');
  }).catch(() => {
    console.log('Autoplay gagal, tunggu interaksi user');
  });

  // Kalau autoplay gagal, aktifkan setelah user klik
  document.addEventListener('click', () => {
    audio.muted = false;  // unmute saat user klik
    audio.play().catch(e => {
      console.log('Gagal play setelah klik:', e);
    });
  }, { once: true });
});


const audio = document.getElementById('myAudio');
const playBtn = document.getElementById('playButton');

playBtn.addEventListener('click', () => {
  audio.play();
  playBtn.style.display = 'none';  // hilangkan tombol setelah play
});
