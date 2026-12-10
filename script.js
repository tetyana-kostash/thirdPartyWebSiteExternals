const openBtn = document.getElementById('open');
const closeBtn = document.getElementById('close');
const pageContainer = document.querySelector('.page-container');

openBtn.addEventListener('click', () => {
  pageContainer.classList.add('show-nav');
});

closeBtn.addEventListener('click', () => {
  pageContainer.classList.remove('show-nav');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    pageContainer.classList.remove('show-nav');
  }
});
