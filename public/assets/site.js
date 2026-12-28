/* Mobile menu, shared by every page */
(function(){
  var nav=document.querySelector('.nav'),menuBtn=nav.querySelector('.menu-btn');
  function setMenu(open){
    nav.classList.toggle('open',open);
    menuBtn.setAttribute('aria-expanded',String(open));
    menuBtn.setAttribute('aria-label',open?'Close menu':'Open menu');
  }
  menuBtn.addEventListener('click',function(){setMenu(!nav.classList.contains('open'));});
  nav.addEventListener('click',function(e){if(e.target.closest('a')) setMenu(false);});
  document.addEventListener('click',function(e){if(!nav.contains(e.target)) setMenu(false);});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menuBtn.focus();}
  });
})();
