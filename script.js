const imagePaths = [
  "https://picsum.photos/id/1015/800/400",
  "https://picsum.photos/id/1016/800/400",
  "https://picsum.photos/id/1018/800/400",
  "https://picsum.photos/id/1020/800/400",
];

const slidesContainer = document.getElementById('slides');
let currentIndex = 0;

// Dynamically add images
imagePaths.forEach(src => {
  const img = document.createElement('img');
  img.src = src;
  slidesContainer.appendChild(img);
});

const totalSlides = imagePaths.length;

function showSlide(index) {
  if (index >= totalSlides) currentIndex = 0;
  else if (index < 0) currentIndex = totalSlides - 1;
  else currentIndex = index;

  slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
}

document.getElementById('next').addEventListener('click', () => showSlide(currentIndex + 1));
document.getElementById('prev').addEventListener('click', () => showSlide(currentIndex - 1));

// Auto-slide every 3 seconds
setInterval(() => showSlide(currentIndex + 1), 3000);
