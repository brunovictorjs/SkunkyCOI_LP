/* Hide the hero until its entrance starts; the timer shows it anyway if the animation files fail to load */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.documentElement.classList.add('intro');
  setTimeout(function(){document.documentElement.classList.remove('intro');},2500);
}
