/* Home page: demo video, expiration runway and hero screen scaling */
(function(){
  var video=document.getElementById('demo-video'),id=video.dataset.youtube.trim();
  video.querySelector('.play').addEventListener('click',function(e){
    e.preventDefault();
    var player=document.createElement('iframe');
    player.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0';
    player.title='Skunky COI demo video';
    player.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen=true;
    player.referrerPolicy='strict-origin-when-cross-origin';
    player.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0';
    video.replaceChildren(player);
    player.focus();
  });
  // Vendors on the expiration runway: name, days until the policy ends (same data as the app demo)
  var due=[['Kissimmee Pest',6],['Gulf Breeze',12],['Atlantic Elevator',12],['Riverbend Irrigation',18],['Magnolia Waste',19],['Lakeside Plumbing',22],['Summit HVAC',27],['Osprey Security',80]];
  document.querySelectorAll('[data-runway]').forEach(function(el){
    var at=function(d){return (d/90*100).toFixed(2)+'%';};
    el.innerHTML=[[0,7,'exp-bg'],[7,14,'warn-bg'],[14,30,'sage-50']].map(function(b){return '<div class="band" style="left:'+at(b[0])+';width:'+at(b[1]-b[0])+';background:var(--'+b[2]+')"></div>';}).join('')
      +'<div class="today"></div><div class="axis"></div>'
      +[['Today',0],['Jan 7',30],['Feb 6',60],['Mar 8',90]].map(function(t){return '<span class="tick" style="left:'+at(t[1])+'">'+t[0]+'</span>';}).join('')
      +due.map(function(v,i){var late=v[1]>30;return '<span class="vdot'+(late?' flip':'')+'" style="left:'+at(v[1])+';bottom:'+(30+Math.max(0,6-i)*21)+'px;--c:'+(late?'#8E7BB4':'var(--lamp-a)')+'"><i></i><span>'+v[0]+'</span></span>';}).join('');
  });
  // Scale the hero app screen to its frame
  var shot=document.querySelector('.shot'),px=shot.querySelector('.px');
  function fitShot(){
    if(!shot.clientWidth) return;
    var k=shot.clientWidth/px.offsetWidth;
    px.style.transform='scale('+k+')';
    shot.style.height=Math.round(px.offsetHeight*k)+'px';
  }
  fitShot();
  new ResizeObserver(fitShot).observe(shot);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fitShot);
})();
