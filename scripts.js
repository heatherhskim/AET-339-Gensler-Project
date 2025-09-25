// 간단한 모바일 메뉴 토글
const menuBtn = document.getElementById('menuBtn');
menuBtn && menuBtn.addEventListener('click', ()=> {
  const nav = document.querySelector('.nav');
  if(!nav) return;
  if(nav.style.display === 'block') nav.style.display = '';
  else nav.style.display = 'block';
});
