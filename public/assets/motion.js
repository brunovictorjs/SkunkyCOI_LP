/* Motion layer for the Skunky COI landing page: GSAP + ScrollTrigger for reveals, Lenis for smooth scrolling. */
(function(){
  var root=document.documentElement;
  function show(){root.classList.remove('intro');}
  if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion: reduce)').matches){show();return;}
  gsap.registerPlugin(ScrollTrigger);
  var all=function(s,el){return gsap.utils.toArray((el||document).querySelectorAll(s));};
  var main=document.getElementById('top');
  var clear={clearProps:'transform,opacity,visibility'};

  /* ---------- smooth scrolling ---------- */
  var lenis=null;
  if(window.Lenis){
    lenis=new Lenis({lerp:.1});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(function(t){lenis.raf(t*1000);});
    gsap.ticker.lagSmoothing(0);
    document.addEventListener('click',function(e){
      var a=e.target.closest('a[href^="#"]');
      if(!a||e.ctrlKey||e.metaKey||e.shiftKey) return;
      var id=a.getAttribute('href').slice(1),target=document.getElementById(id);
      if(!target||!main.contains(target)) return;
      e.preventDefault();
      history.pushState(null,'','#'+id);
      target.tabIndex=-1;target.focus({preventScroll:true});   // keyboard focus follows the jump
      lenis.scrollTo(target===main?0:target,{duration:1.2});
    });
  }

  /* ---------- text helpers ---------- */
  function words(el){
    var out=[];
    (function walk(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var frag=document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(part){
            if(!part) return;
            if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(' '));return;}
            var w=document.createElement('span'),s=document.createElement('span');
            w.className='w';s.textContent=part;w.appendChild(s);frag.appendChild(w);out.push(s);
          });
          node.replaceChild(frag,n);
        }else if(n.nodeType===1&&n.tagName.toLowerCase()!=='svg') walk(n);
      });
    })(el);
    return out;
  }
  function reveal(targets,trigger,opt){
    targets=gsap.utils.toArray(targets);
    if(!targets.length) return;
    gsap.from(targets,Object.assign({y:46,opacity:0,duration:1,ease:'power3.out',stagger:.09,
      scrollTrigger:{trigger:trigger||targets[0],start:'top 86%',once:true}},clear,opt||{}));
  }

  /* ---------- hero entrance ---------- */
  var h1=document.querySelector('.hero h1'),swash=h1.querySelector('.swash path'),len=swash.getTotalLength();
  var intro=gsap.timeline({defaults:{ease:'power4.out'},delay:.1});
  gsap.set(swash,{strokeDasharray:len+10,strokeDashoffset:len+10});
  intro.from(words(h1),{yPercent:120,duration:1.1,stagger:.06})
    .from('.hero .lede,.hero-ctas,.micro',Object.assign({y:28,autoAlpha:0,duration:.9,stagger:.1},clear),.45)
    .from('.hero-shot .frame',Object.assign({y:90,autoAlpha:0,duration:1.3},clear),.35)
    .to(swash,{strokeDashoffset:0,duration:.9,ease:'power2.inOut'},.95)
    .from('.hero-shot .toast',Object.assign({y:24,scale:.92,autoAlpha:0,duration:.7,ease:'back.out(1.6)'},clear),1.25);
  all('.px-lamp b').forEach(function(b){
    var end=+b.textContent,n={v:0};
    intro.fromTo(n,{v:0},{v:end,duration:1.2,ease:'power2.out',onUpdate:function(){b.textContent=Math.round(n.v);}},.8);
  });
  show();
  gsap.to('.hero-shot',{y:-50,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  /* ---------- headings ---------- */
  all('main .h2,.feat-text h3,.final-card h2').forEach(function(h){
    gsap.from(words(h),{yPercent:120,duration:1,ease:'power4.out',stagger:.035,scrollTrigger:{trigger:h,start:'top 88%',once:true}});
  });
  all('main .sec-head .eyebrow,main .sec-head .lede,.faq-side .eyebrow,.faq-side .contact').forEach(function(el){reveal(el,el,{y:22});});

  /* ---------- groups ---------- */
  reveal('.builtfor p,.aud span','.builtfor',{y:20});
  reveal('.video','.video',{y:70,scale:.94,duration:1.2});
  reveal('.pain','.pains');
  reveal('.sheet','.sheet',{y:80,duration:1.2});
  reveal('.sticky','.sheet',{y:-30,scale:1.2,delay:.7,duration:.6,ease:'back.out(2)'});
  reveal('.step','.steps',{stagger:.14});
  all('.feat').forEach(function(f){
    reveal(all('.feat-text p,.ticks li',f),f.querySelector('.feat-text'),{y:26,delay:.15});
    reveal(f.querySelector('.feat-shot'),f.querySelector('.feat-shot'),{y:70,duration:1.2});
    gsap.fromTo(f.querySelector('.feat-shot>*'),{y:22},{y:-22,ease:'none',scrollTrigger:{trigger:f.querySelector('.feat-shot'),start:'top bottom',end:'bottom top',scrub:true}});
  });
  reveal('.rf','.read',{x:-18,y:0,duration:.6,stagger:.12,delay:.5});
  reveal('.scan mark','.read',{y:0,duration:.6,delay:1.3});
  reveal('.mg','.minigrid');
  reveal('.price-card','.price-grid',{y:80,duration:1.2});
  all('.days h3').forEach(function(h){reveal(h,h,{y:26});});
  reveal('.days li','.days ol',{stagger:.15});
  reveal('.faq-list details','.faq-list',{y:26,stagger:.07});
  reveal('.final-card .act','.final-card',{y:26,delay:.35});

  /* ---------- founder's note: words light up while reading ---------- */
  var note=document.querySelector('.founder-text');
  if(note){
    all('p:not(.founder-sign)',note).forEach(function(p){
      gsap.fromTo(words(p),{opacity:.22},{opacity:1,ease:'none',stagger:.05,scrollTrigger:{trigger:p,start:'top 82%',end:'bottom 58%',scrub:.4}});
    });
    reveal('.founder-sign','.founder-sign',{y:20});
    gsap.fromTo('.founder-photo img',{scale:1.18},{scale:1,duration:1.6,ease:'power3.out',scrollTrigger:{trigger:'.founder-photo',start:'top 85%',once:true}});
  }

  /* ---------- depth and transitions ---------- */
  gsap.fromTo('.skunk-bg',{y:90},{y:-50,ease:'none',scrollTrigger:{trigger:'.pricing',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.fromTo('.final-card .mascot',{rotation:-10,y:24},{rotation:8,y:-14,ease:'none',scrollTrigger:{trigger:'.final-card',start:'top bottom',end:'bottom top',scrub:true}});
  var curve=document.createElement('div');
  curve.className='curve';curve.setAttribute('aria-hidden','true');curve.innerHTML='<i></i>';
  document.querySelector('.pricing').after(curve);
  gsap.fromTo(curve.firstChild,{scaleY:1},{scaleY:0,ease:'none',scrollTrigger:{trigger:curve,start:'top bottom',end:'top 15%',scrub:true}});

  /* Heights change when fonts and the app screen settle, and when a question opens */
  window.addEventListener('load',function(){ScrollTrigger.refresh();});
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ScrollTrigger.refresh();});
  all('.faq-list details').forEach(function(d){d.addEventListener('toggle',function(){if(lenis) lenis.resize();ScrollTrigger.refresh();});});
})();
