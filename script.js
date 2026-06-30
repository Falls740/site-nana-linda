const body = document.body;
const audioToggle = document.getElementById('audioToggle');
const audioToggleFloating = document.getElementById('audioToggleFloating');
const bgMusic = document.getElementById('bgMusic');
const galleryItems = document.querySelectorAll('.gallery-item');
const galleryModal = document.getElementById('galleryModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.getElementById('modalClose');
const letterToggle = document.getElementById('letterToggle');
const letterCard = document.getElementById('letterCard');
const cursorLayer = document.getElementById('cursorHearts');
const historyImageFolder = 'assets/images history';
const siteMusicFolder = 'assets/sitemusic';
const siteMusicFiles = [
  'Lady Gaga, Bruno Mars - Die With A Smile (Lyrics).mp3'
  // Substitua ou adicione o arquivo .mp3 aqui para trocar a música do site.
];
const historyImages = [
  '0d8165d1-ec49-4a8a-95f5-30c4921fe0c6.jpg',
  '23e1173e-0ed5-4744-93a8-7c5a55adbddc.jpg',
  '27d3edc2-a4fa-4926-a5cd-dc8b1554636d.jpg',
  '3ba4c9a6-7e98-4f8a-9aa3-184434926fbc.jpg',
  '4a77cda9-6301-4e11-9037-3a3f0c56b640.jpg',
  '52c6b0b2-9e7f-4c17-b33b-9d3016bf1a45.jpg',
  '62d5fd0c-111d-4408-9805-864b0837175c.jpg',
  '740b0f58-7fbc-48ab-92f2-d16e26e8be15.jpg',
  '7eef9faf-de45-4bf8-a09a-2e059f197253.jpg',
  'a70ef6ce-78a7-4e1d-b4d9-4f1fcbe0df29.jpg',
  'af59554a-b803-4254-ae6b-f3ec269910f8.jpg',
  'be104cef-8056-4660-a394-b2308de7c96b.jpg',
  'c2f73fb0-2a1e-46af-aa15-9dbc14032c0f.jpg',
  'd7f92e83-75dc-4c9d-85d4-49635fdd3e83.jpg',
  'e9b593ac-7bfc-478f-8ca3-c1a087c5145d.jpg',
  'f2633cde-3ddd-4ea3-aca1-d6ca2782c37b.jpg'
  // Adicione novos nomes de arquivos aqui para que eles apareçam automaticamente no site.
];

function createSparkles() {
  const hero = document.querySelector('.hero');
  const layer = document.querySelector('.sparkles');
  if (!hero || !layer) return;

  for (let i = 0; i < 18; i += 1) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.animationDelay = `${Math.random() * 4}s`;
    layer.appendChild(sparkle);
  }
}

function revealOnScroll() {
  const revealItems = document.querySelectorAll('.reveal, .reason-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealItems.forEach((item) => observer.observe(item));
}

function addCursorHearts(event) {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const heart = document.createElement('span');
  heart.className = 'cursor-heart';
  heart.textContent = '♥';
  heart.style.left = `${event.clientX}px`;
  heart.style.top = `${event.clientY}px`;
  heart.style.animationDelay = `${Math.random() * 0.15}s`;
  cursorLayer.appendChild(heart);

  setTimeout(() => heart.remove(), 900);
}

function updateMusicButtonLabel() {
  const label = bgMusic && !bgMusic.paused ? 'Pausar Música ⏸️' : 'Tocar Música ▶️';
  if (audioToggle) {
    audioToggle.textContent = label;
  }
  if (audioToggleFloating) {
    audioToggleFloating.textContent = label;
  }
}

function loadSiteMusic() {
  if (!bgMusic || !siteMusicFiles.length) return;

  const firstTrack = siteMusicFiles[0];
  const audioSource = `./${siteMusicFolder}/${encodeURIComponent(firstTrack)}`;
  bgMusic.src = audioSource;
  bgMusic.load();
  updateMusicButtonLabel();
}

function toggleMusic() {
  if (!bgMusic) return;

  if (bgMusic.paused) {
    const playPromise = bgMusic.play();
    if (playPromise) {
      playPromise.then(() => {
        updateMusicButtonLabel();
      }).catch(() => {
        updateMusicButtonLabel();
      });
    }
  } else {
    bgMusic.pause();
    updateMusicButtonLabel();
  }
}

function openGallery(imageSource, altText) {
  modalImage.src = imageSource;
  modalImage.alt = altText;
  galleryModal.classList.add('open');
  galleryModal.setAttribute('aria-hidden', 'false');
}

function closeGallery() {
  galleryModal.classList.remove('open');
  galleryModal.setAttribute('aria-hidden', 'true');
}

function toggleLetter() {
  letterToggle.classList.toggle('open');
  letterCard.classList.toggle('open');
}

function updateParallax() {
  const offset = window.scrollY * 0.08;
  document.documentElement.style.setProperty('--parallax-offset', `${offset}px`);
}

function buildHistoryImageUrl(fileName) {
  return `./${historyImageFolder}/${encodeURIComponent(fileName)}`;
}

function loadHistoryImages() {
  const heroImage = document.querySelector('.hero-photo img');
  const storyImage = document.querySelector('.story-photo img');
  const galleryImages = Array.from(document.querySelectorAll('.gallery-grid .gallery-item img'));
  const timelineImages = Array.from(document.querySelectorAll('.timeline-content img'));
  const slots = [heroImage, storyImage, ...galleryImages, ...timelineImages].filter(Boolean);

  if (!historyImages.length || !slots.length) return;

  const slotIndexes = [0, 1, 2, 3, 4, 5, 6, 7];

  slots.forEach((imageElement, index) => {
    const imageIndex = slotIndexes[index] ?? index;
    const fileName = historyImages[imageIndex % historyImages.length];
    const imageUrl = buildHistoryImageUrl(fileName);
    imageElement.src = imageUrl;
    imageElement.alt = `Foto ${index + 1} da pasta assets/images history/`;

    const galleryItem = imageElement.closest('.gallery-item');
    if (galleryItem) {
      galleryItem.dataset.fullImage = imageUrl;
      galleryItem.dataset.alt = imageElement.alt;
    }
  });
}

createSparkles();
revealOnScroll();
loadHistoryImages();
loadSiteMusic();
window.addEventListener('mousemove', addCursorHearts);
window.addEventListener('scroll', updateParallax, { passive: true });
window.addEventListener('load', updateParallax);

bgMusic?.addEventListener('play', updateMusicButtonLabel);
bgMusic?.addEventListener('pause', updateMusicButtonLabel);
audioToggle?.addEventListener('click', toggleMusic);
audioToggleFloating?.addEventListener('click', toggleMusic);
letterToggle?.addEventListener('click', toggleLetter);
modalClose?.addEventListener('click', closeGallery);
galleryModal?.addEventListener('click', (event) => {
  if (event.target === galleryModal) {
    closeGallery();
  }
});

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    const src = item.dataset.fullImage;
    const alt = item.dataset.alt || 'Imagem da galeria';
    if (src) {
      openGallery(src, alt);
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeGallery();
  }
});
