const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

function closeOnEscape(e){
  if(e.key === 'Escape'){
    mobileMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded','false');
  }
}

menuBtn.addEventListener('click', () => {
  const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu.classList.toggle('open');
  if(!isOpen){ document.addEventListener('keydown', closeOnEscape); }
  else{ document.removeEventListener('keydown', closeOnEscape); }
});

mobileMenu.addEventListener('click', (e) => {
  if(e.target.tagName === 'A'){
    mobileMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded','false');
  }
});
