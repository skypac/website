/* SkyPac Contracting: the one script every page shares (site.css is the one stylesheet). Each page's own file holds
   only its words and pictures. When this file or site.css changes, raise the number after ?v= on both tags in all six
   pages, so no visitor is left running an old copy against a new page. */
(function(){
  var VIEWS=['home','about','approach','science','projects','homesite'];
  /* names that are not tabs: each opens a tab and scrolls to a place in it (no tab given: stay on this one) */
  var ALIAS={contact:[null,'contact'],testimonials:['home','words'],words:['home','words'],developer:['about','developer'],architect:['about','architect'],cmar:['approach','method'],method:['approach','method'],scope:['approach','scope'],technology:['approach','technology'],care:['approach','care'],homesites:['homesite',null],lot94:['homesite','lot94'],lot50:['homesite','lot50'],lot51:['homesite','lot51']};
  var $=function(id){return document.getElementById(id)};
  var body=document.body, menu=$('menu'), menuBtn=$('menuBtn'), video=$('heroVideo');
  /* Each tab is its own page, so search engines can list each one, and data-page on <body> names it. The site began
     as one page with a tab per hash, so an old link such as /#about still lands on the right page. */
  var PAGE=body.getAttribute('data-page'), routed=false;
  var URLS={home:'/',about:'/about/',approach:'/approach/',science:'/science-and-technology/',projects:'/projects/',homesite:'/homesites/'};
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* tabs: one view per hash */
  function route(){
    var v=location.hash.slice(1), to=null, al=ALIAS[v]; if(al){ to=al[1]; v=al[0]||body.dataset.view; } if(VIEWS.indexOf(v)<0) v=PAGE||'home';
    if(PAGE&&v!==PAGE){ location.replace(URLS[v]+(to?'#'+to:'')); return; }       /* an old link such as /#about */
    body.dataset.view=v;
    VIEWS.forEach(function(n){ var el=$('view-'+n); if(el) el.hidden=(n!==v); });
    replay($('view-'+v)); replay(document.querySelector('footer'));
    current(v);
    setMenu(false); if(to&&$(to)) $(to).scrollIntoView(); else if(!PAGE||routed) window.scrollTo(0,0);   /* a page keeps the place the browser restores */
    routed=true;
    if(video&&video.src){ if(v==='home') video.play().catch(function(){}); else video.pause(); }
    opened();
  }
  /* menu: opens as a circle growing out of the button; the photograph behind it follows the link in hand */
  var arts=[].slice.call(menu.querySelectorAll('.menu-art i')), links=[].slice.call(menu.querySelectorAll('nav a'));
  var behind=[document.querySelector('main'),document.querySelector('footer')];
  function artUrl(i){ return '/img/m-'+i.getAttribute('data-art')+'-'+(matchMedia('(orientation:portrait)').matches?'p':'l')+'.webp'; }
  function paint(i){ if(!i._set){ i._set=1; i.style.backgroundImage='url('+artUrl(i)+')'; } }      /* each photograph loads when first wanted */
  function art(k){ arts.forEach(function(i){ var on=i.getAttribute('data-art')===k; if(on) paint(i); i.classList.toggle('on',on); }); }
  function here(){ return body.dataset.view; }
  function warm(){ var k=here(); arts.forEach(function(i){ if(i.getAttribute('data-art')===k&&!i._warm){ i._warm=1; new Image().src=artUrl(i); } }); }
  function aim(){                                    /* the circle starts at the button and just reaches the farthest corner */
    var r=menuBtn.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2;
    menu.style.setProperty('--mx',x+'px'); menu.style.setProperty('--my',y+'px');
    menu.style.setProperty('--mr',(Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)))+8)+'px');
  }
  function setMenu(open){
    if(open===menu.classList.contains('open')) return;
    if(open){ aim(); art(here()); if(matchMedia('(hover:hover)').matches) arts.forEach(paint); }
    menu.classList.toggle('open',open); menu.setAttribute('aria-hidden',!open);
    menuBtn.setAttribute('aria-expanded',open); menuBtn.setAttribute('aria-label',open?'Close the menu':'Open the menu');
    behind.forEach(function(el){ if(el) el.inert=open; });                                          /* the page behind the open menu takes no focus */
    body.classList.toggle('locked',open||!$('gallery').hidden);
    bar.classList.toggle('bare',open);                                                              /* no ground under the header across the open menu */
  }
  menuBtn.addEventListener('click',function(){ setMenu(!menu.classList.contains('open')); });
  ['pointerenter','touchstart','focus'].forEach(function(n){ menuBtn.addEventListener(n,warm,{passive:true}); });
  links.forEach(function(a){
    var k=a.getAttribute('data-tab');
    a.addEventListener('mouseenter',function(){ art(k); }); a.addEventListener('focus',function(){ art(k); });
    a.addEventListener('click',function(e){
      if(PAGE){                                       /* to another page: the next page closes this menu over itself */
        if(k!==PAGE&&!(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)) try{ current(k); sessionStorage.setItem('skypacMenu',JSON.stringify(['--mx','--my','--mr'].map(function(n){ return menu.style.getPropertyValue(n); }))); }catch(err){}
        return;
      }
      if('#'+k===location.hash){ setMenu(false); window.scrollTo(0,0); }       /* the tab already open: just close */
    });
  });
  menu.querySelector('nav').addEventListener('mouseleave',function(){ art(here()); });
  function current(v){ links.forEach(function(a){ if(a.getAttribute('data-tab')===v) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); }); }
  addEventListener('pageshow',function(e){                                    /* back to a page the browser kept */
    if(e.persisted) wake();
    if(!PAGE||!e.persisted) return;
    menu.style.transition='none'; setMenu(false); current(PAGE); void menu.offsetWidth; menu.style.transition='';
  });
  document.querySelector('.brand').addEventListener('click',function(){ if(!PAGE&&location.hash==='#home'){ setMenu(false); window.scrollTo(0,0); } });
  if(PAGE) document.addEventListener('click',function(e){                     /* a link to the page already open: close and go to the top */
    var a=e.target.closest?e.target.closest('a[href]'):null;
    if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button) return;
    if(a.origin===location.origin&&a.pathname===location.pathname&&!a.hash){ e.preventDefault(); setMenu(false); window.scrollTo(0,0); }
  });
  addEventListener('resize',function(){ if(menu.classList.contains('open')) aim(); });
  addEventListener('hashchange',route);

  /* header (round 53): out of the way of the words. Near the top of a page, over its opening photograph, it is as it
     always was. Further down it slides away on the way down and comes back on the way up, on solid ground, so the
     logo never lies over a headline or a paragraph. A page that opens part way down shows it on that ground. The
     open menu and keyboard focus always have it. The end of the page counts as no movement, so the bounce of an
     iPhone at the foot does not call it back. */
  var bar=document.querySelector('.top'), barY=0, barTick=false;
  function barAt(){ var max=Math.max(0,document.documentElement.scrollHeight-innerHeight); return Math.min(max,Math.max(0,window.scrollY||0)); }
  function barNear(y){ return y<Math.min(140,innerHeight*.18); }
  function barSet(){
    barTick=false;
    var y=barAt();
    if(menu.classList.contains('open')){ barY=y; return; }
    if(barNear(y)) bar.classList.remove('away','solid');
    else if(y>barY+6) bar.classList.add('away');
    else if(y<barY-6){ bar.classList.remove('away'); bar.classList.add('solid'); }
    else return;                                       /* too small a move to count: keep measuring from where it began */
    barY=y;
  }
  barY=barAt(); if(!barNear(barY)) bar.classList.add('solid');
  addEventListener('scroll',function(){ if(!barTick){ barTick=true; requestAnimationFrame(barSet); } },{passive:true});
  bar.addEventListener('focusin',function(){ bar.classList.remove('away'); if(!barNear(barAt())) bar.classList.add('solid'); });

  /* hero film: six shots from four projects (build/film49.py, on film47, film46, film45, film44, film42, film41 and
     film26: North 1st from across the street, the Christian Drive great room and kitchen, the Haidyn trusses from the
     drone, North 1st on pour day from the drone, the South Avenue Townhomes rendering; the 1920 x 1080 copy for large screens is rendered the same way as build/film34.py). The moon's phase and the two caption lines follow the
     shot on screen by the film's clock: each shot holds 4.8 s, and the caption turns over in the middle of the dissolve.
     The moon's table is MOON, not PHASE: the scope builder further down owns PHASE, and while the two shared the name
     the moon never moved. */
  var SHOTS=[['Front elevation','North 1st Street Condominiums'],['Great room','Christian Drive Residence'],['Kitchen','Christian Drive Residence'],['Roof trusses','Haidyn Residences'],['Pour day','North 1st Street Condominiums'],['Street front, rendering','South Avenue Townhomes']];
  /* The film opens on the great room, its second shot, so the finished home is the first picture (round 53). OPEN is
     where that shot begins on the film's clock. The moon's phases run from there, so the last phase is the first shot's. */
  var MOON=[48,7,13,19,25,32], STEP=4.8, LOOP=STEP*SHOTS.length, OPEN=STEP, shot=-1;
  function showShot(i){ if(i===shot||!SHOTS[i]) return; shot=i; $('shotName').textContent=SHOTS[i][0]; $('shotJob').textContent=SHOTS[i][1]; $('moonCut').style.transform='translateX('+MOON[i]+'px)'; }
  if(video) video.addEventListener('timeupdate',function(){ if(video.classList.contains('on')) showShot(Math.floor(((video.currentTime+.6)%LOOP)/STEP)%SHOTS.length); });   /* only while the film shows: over the still the caption stays on the still (round 52) */
  /* The still under the film is the film's own picture at OPEN: the great room a fifth of the way along its move, cut
     from the same photograph and toned to match the film. It holds still. The film is streamed from its own address
     (round 54), so it starts once its first seconds are in. Until then every visitor waited for the whole file, 5 to
     10 MB, before anything moved, and the file was handed to the player under a mistyped label ('/video/mp4'). Once
     playing, the film is set to OPEN, and showFilm fades it in over the still at the moment its picture is the
     still's, so nothing jumps and the first shot never shows for a moment. Nothing here runs against a clock: a slow
     film leaves the still up until it comes. A film the browser refuses to start by itself (an iPhone in Low Power
     Mode) starts at the visitor's first tap anywhere on the page, and any film not yet showing is tried again when
     the page is next come back to. */
  var still=video?document.querySelector('.hero picture img'):null, filmAsked=false, tapWaits=false;
  function showFilm(){                                  /* called as the film's clock moves */
    if(video.classList.contains('on')||video.seeking||video.readyState<2) return;
    var t=video.currentTime; if(t<OPEN-.05||t>OPEN+1.3) return;
    video.classList.add('on'); if(body.dataset.view!=='home'||document.hidden) video.pause();
  }
  function startFilm(){                                 /* play, then go to the still's picture */
    var p=video.play();                                 /* an iPhone loads nothing until play() */
    if(p&&p.then) p.then(function(){ if(!video.classList.contains('on')) video.currentTime=OPEN; },function(e){ if(e&&e.name==='NotAllowedError') onTap(); });
  }
  function onTap(){                                     /* refused: a tap is the visitor's leave to play */
    if(tapWaits) return; tapWaits=true;
    var go=function(){ removeEventListener('touchend',go); removeEventListener('click',go); tapWaits=false; if(!video.classList.contains('on')) startFilm(); };
    addEventListener('touchend',go,{passive:true}); addEventListener('click',go);
  }
  if(video){ video.addEventListener('timeupdate',showFilm); video.addEventListener('seeked',showFilm); }
  /* Back from another app or tab (round 52). Coming back to the page on an iPhone, the film could stand still for a
     while as the caption ran on: the phone can keep a film running behind a picture it no longer draws, which a seek
     brings back (WebKit bug 187445), and it may refuse to start a film while the page is out of sight. So the film is
     held while the page is hidden, and on the way back it is played and, in WebKit (Safari, and every browser on an
     iPhone), sought a millisecond back from where it stands (WebKit skips a seek to the very same time), which draws
     it again. Other browsers draw it anyway, and there a seek would only hold the desktop film while it decodes from
     its last key frame. A film that was interrupted before it came in comes in now, as on a first visit. */
  var WEBKIT=!!video&&typeof video.webkitSetPresentationMode==='function';
  function wake(){
    if(!video||!video.src||document.hidden||body.dataset.view!=='home') return;
    if(!video.classList.contains('on')){ startFilm(); return; }
    function redraw(){ if(!WEBKIT) return; var t=video.currentTime; video.currentTime=t>.01?t-.001:t+.001; }
    if(!video.paused) return redraw();
    video.addEventListener('playing',redraw,{once:true});
    video.play().catch(function(){ video.removeEventListener('playing',redraw); redraw(); });
  }
  document.addEventListener('visibilitychange',function(){
    if(!document.hidden) wake(); else if(video&&video.classList.contains('on')) video.pause();
  });
  function loadFilm(){
    if(!video||calm||filmAsked) return;
    filmAsked=true;
    /* three copies of the same cut: upright for phones, 1600 wide for small landscape screens, 1920 wide for a
       desktop or laptop screen, where the smaller one was stretched and looked soft */
    var big=matchMedia('(min-width:1100px)').matches&&innerWidth*(window.devicePixelRatio||1)>1700;
    video.src=matchMedia('(orientation: portrait)').matches?'/video/hero-p.mp4':big?'/video/hero-xl.mp4':'/video/hero-l.mp4';
    startFilm();
  }

  /* gallery: one picture at a time, with its caption and its place in the set. A set is its job's name and a list of
     [file, caption, 1 if the picture is always shown whole]. */
  var SETS={
    southave:['South Avenue Townhomes',[['/img/g-southave-front.webp','Street front, rendering',1],['/img/g-southave-front2.webp','Street front from the other end, rendering',1],['/img/g-southave-rear.webp','Private yards from above, rendering',1]]],
    christian:['Christian Drive Residence',[['/img/front-l.webp','Front elevation'],['/img/great-l.webp','Great room'],['/img/kitchen-l.webp','Kitchen'],['/img/entry-l.webp','Entry and dining'],['/img/rear-l.webp','Covered patio'],['/img/aerial-l.webp','Linda Vista from the air']]],
    haidyn:['Haidyn Residences',[['/img/g-haidyn-framing.webp','Roof trusses going on, November 2026'],['/img/g-haidyn-deck.webp','On the subfloor, November 2026',1],['/img/g-haidyn-foundation.webp','Foundation walls, November 2026']]],
    n1:['North 1st Street Condominiums',[['/img/g-n1-front.webp','The street front, weather barrier on',1],['/img/g-n1-street.webp','Weather barrier on, October 2026'],['/img/g-n1-gap.webp','The gap to the building next door',1],['/img/g-n1-render.webp','Rendering of the finished building',1]]],
    private:['Private Residence',[['/img/g-private-render.webp','Rendering of the finished home',1],['/img/g-private-ground.webp','Breaking ground, October 2026'],['/img/g-private-forms.webp','Stem wall forms, November 2026'],['/img/g-private-forms2.webp','The forms from the far corner'],['/img/g-private-rebar.webp','Reinforcing steel, November 2026',1]]],
    pattee:['Pattee Creek Condominiums',[['/img/g-pattee-lot.webp','Site work under way, November 2026']]],
    lot94:['Lot 94, Travis Drive',[['/img/g-lot94-map.webp','Lot 94, outlined. Map: Montana Cadastral.',1],['/img/g-lot94-where.webp','Where Lot 94 sits, on Travis Drive. Map: Montana Cadastral.',1]]],
    lot50:['Lot 50, Sophie Drive',[['/img/g-lots-view1.webp','The view from Lots 50 and 51'],['/img/g-lots-view2.webp','The view from Lots 50 and 51, along the valley'],['/img/g-lot50-map.webp','Lot 50, outlined. Map: Montana Cadastral.',1],['/img/g-lot50-where.webp','Where Lot 50 sits, on Sophie Drive. Map: Montana Cadastral.',1]]],
    lot51:['Lot 51, Sophie Drive',[['/img/g-lots-view1.webp','The view from Lots 50 and 51'],['/img/g-lots-view2.webp','The view from Lots 50 and 51, along the valley'],['/img/g-lot51-map.webp','Lot 51, outlined. Map: Montana Cadastral.',1],['/img/g-lot51-where.webp','Where Lot 51 sits, on Sophie Drive. Map: Montana Cadastral.',1]]],
    halle:['Halle Drive Residence',[['/img/g-halle-front.webp','Front elevation, rendering',1],['/img/g-halle-rear.webp','Rear elevation, rendering',1],['/img/g-halle-kitchen.webp','Kitchen, rendering',1]]]
  };
  /* It is stepped with the buttons, the arrow keys, a swipe, or a tap on either half of the picture, so it never
     depends on small buttons at the foot of a phone's screen, where the browser's own bar can lie over them. The
     picture last asked for always wins, and the last one comes down while the next is on its way, so a caption is
     never under the wrong picture. The pictures either side of the one on screen are fetched ahead, so a step is
     instant (round 54; before, each picture was fetched only when stepped to, and stayed under the next caption
     until it came). */
  var gal=$('gallery'), galImg=$('galImg'), gi=0, set=SETS.christian, opener=null, asked=0, touch=null;
  function fetchAhead(p){ if(!p._got){ p._got=1; new Image().src=p[0]; } }
  function showPhoto(i){
    var s=set[1], n=s.length, want=++asked, pic=new Image(), p;
    gi=(i%n+n)%n; p=s[gi];
    gal.classList.add('loading'); gal.classList.toggle('one',n<2);
    $('galPrev').hidden=$('galNext').hidden=n<2;
    $('galCap').textContent=p[1]; $('galCount').textContent=n<2?'':(gi+1)+' / '+n;
    pic.onload=pic.onerror=function(){
      if(want!==asked) return;                         /* another picture has been asked for since */
      galImg.src=p[0]; galImg.alt=p[1]+', '+set[0]; galImg.style.objectFit=p[2]?'contain':'';
      gal.classList.remove('loading');
    };
    pic.src=p[0];
    if(n>1){ fetchAhead(s[(gi+1)%n]); fetchAhead(s[(gi+n-1)%n]); }
  }
  function setGallery(open){ gal.hidden=!open; body.classList.toggle('locked',open); document.querySelector('.top').style.visibility=open?'hidden':'';
    document.documentElement.classList.toggle('viewing',open);                                      /* see .viewing in site.css */
    behind.forEach(function(el){ if(el) el.inert=open; });                                          /* the page behind takes no focus */
    if(open){ gal.setAttribute('aria-label',set[0]+' images'); showPhoto(0); $('galClose').focus(); }
    else{ asked++; galImg.removeAttribute('src'); galImg.alt=''; if(opener) opener.focus(); } }     /* closed: nothing of this set is left for the next to open on */
  [].forEach.call(document.querySelectorAll('[data-gallery]'),function(b){
    var s=SETS[b.getAttribute('data-gallery')]; if(!s) return;
    b.addEventListener('click',function(){ set=s; opener=b; setGallery(true); });
    ['pointerenter','touchstart','focus'].forEach(function(n){ b.addEventListener(n,function(){ fetchAhead(s[1][0]); },{passive:true}); });   /* its first picture is on the way before the tap lands */
  });
  $('galClose').addEventListener('click',function(){ setGallery(false); });
  $('galPrev').addEventListener('click',function(){ showPhoto(gi-1); });
  $('galNext').addEventListener('click',function(){ showPhoto(gi+1); });
  galImg.addEventListener('click',function(e){ if(set[1].length>1) showPhoto(gi+(e.clientX<innerWidth/2?-1:1)); });
  gal.addEventListener('touchstart',function(e){ touch=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null; },{passive:true});   /* one finger: two are a pinch */
  gal.addEventListener('touchend',function(e){
    if(!touch) return; var t=e.changedTouches[0], dx=t.clientX-touch[0], dy=t.clientY-touch[1]; touch=null;
    if(set[1].length>1&&Math.abs(dx)>44&&Math.abs(dx)>1.5*Math.abs(dy)) showPhoto(gi+(dx<0?1:-1));
  },{passive:true});
  gal.addEventListener('touchcancel',function(){ touch=null; },{passive:true});
  addEventListener('keydown',function(e){
    if(e.key==='Escape'){ if(shutReader()){} else if(!gal.hidden) setGallery(false); else if(menu.classList.contains('open')){ setMenu(false); menuBtn.focus(); } }
    if(!gal.hidden&&e.key==='ArrowRight') showPhoto(gi+1);
    if(!gal.hidden&&e.key==='ArrowLeft') showPhoto(gi-1);
  });

  /* Web3Forms' public form key, shared by the testimonial form and the contact form: it can only deliver to the address
     Cy registered with that service. Both forms send through post(): the button says Sending and takes no second
     press, and the promise settles once the service has said yes or no. */
  var FORMKEY='f1f0db6d-5e40-41f2-b690-b4069892f6ca', TO='cy@skypaccontracting.com';
  function post(data,btn){
    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email_or_phone)) data.email=data.email_or_phone;
    btn.disabled=true; btn.textContent='Sending';
    var free=function(){ btn.disabled=false; btn.textContent='Send to SkyPac'; };
    var ask=window.fetch?fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
      .then(function(r){ return r.json().then(function(j){ if(!r.ok||!j||j.success!==true) throw new Error('not sent'); }); }):Promise.reject(new Error('no fetch'));
    return ask.then(free,function(e){ free(); throw e; });
  }
  /* testimonials. Only words Cy has approved are in the page's markup; what a visitor writes is never shown here.
     The row is swiped or stepped with two buttons, a long one opens whole, and the form drafts an email to SkyPac. */
  var fitWords=function(){}, shutReader=function(){ return false; };
  (function(){
    var band=$('words'), row=$('said'), box=$('reader'); if(!band||!row||!box) return;
    var told=[].slice.call(row.querySelectorAll('figure')), from=null;
    band.classList.add('ready');
    function setReader(open){
      box.hidden=!open; body.classList.toggle('locked',open); document.querySelector('.top').style.visibility=open?'hidden':'';
      behind.forEach(function(el){ if(el) el.inert=open; });
      if(open){ box.querySelector('figure').scrollTop=0; $('readerClose').focus(); } else if(from){ from.focus(); from=null; }
    }
    shutReader=function(){ if(box.hidden) return false; setReader(false); return true; };
    $('readerClose').addEventListener('click',function(){ setReader(false); });
    if(told.length){
      $('saidWrap').hidden=false;
      var mark=function(){
        $('saidNav').hidden=row.scrollWidth<=row.clientWidth+4;
        $('saidPrev').disabled=row.scrollLeft<4; $('saidNext').disabled=row.scrollLeft+row.clientWidth>=row.scrollWidth-4;
      };
      var move=function(d){ row.scrollBy({left:d*(told.length>1?told[1].offsetLeft-told[0].offsetLeft:row.clientWidth),behavior:calm?'auto':'smooth'}); };
      $('saidPrev').addEventListener('click',function(){ move(-1); });
      $('saidNext').addEventListener('click',function(){ move(1); });
      var busy=false; row.addEventListener('scroll',function(){ if(!busy){ busy=true; requestAnimationFrame(function(){ busy=false; mark(); }); } },{passive:true});
      fitWords=function(){
        if(!row.clientWidth) return;                                               /* Home is not the open tab */
        told.forEach(function(f){
          var q=f.querySelector('blockquote'), b=f.querySelector('button'), long=q.scrollHeight>q.clientHeight+2;
          f.classList.toggle('long',long);
          if(long&&!b){
            b=document.createElement('button'); b.className='btn'; b.type='button'; b.textContent='Continue reading'; b.setAttribute('aria-haspopup','dialog');
            b.addEventListener('click',function(){ $('readerText').innerHTML=q.innerHTML; $('readerBy').innerHTML=f.querySelector('figcaption').innerHTML; from=b; setReader(true); });
            f.insertBefore(b,q.nextSibling);
          }
          if(b) b.hidden=!long;
        });
        mark();
      };
      addEventListener('resize',fitWords);
      if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fitWords);
    }
    /* the form sends through Web3Forms to SkyPac's inbox. If the send fails, the same words are offered as a drafted
       email. */
    var note=$('tell'), ready=$('tellDraft'), done=$('tellDone'), opener=$('tellOpen'), send=note.querySelector('button[type=submit]');
    function shown(what){ note.hidden=what!==note; ready.hidden=what!==ready; done.hidden=what!==done; if(what&&what!==note) what.focus(); }
    opener.addEventListener('click',function(){
      var open=note.hidden&&ready.hidden; shown(open?note:null);                    /* from the thank you, it opens a fresh form */
      opener.setAttribute('aria-expanded',open); opener.textContent=open?'Close the form':'Add your testimonial';
      if(open) $('t-name').focus();
    });
    note.addEventListener('submit',function(e){
      e.preventDefault(); if(send.disabled) return;
      var name=$('t-name').value.trim(), role=$('t-role').value.trim(), said=$('t-words').value.trim(), reach=$('t-reach').value.trim();
      if(!name||!said||!reach){ $('tellHelp').textContent='Add your name, your testimonial and an email or phone number so SkyPac can confirm it with you.'; (!name?$('t-name'):!said?$('t-words'):$('t-reach')).focus(); return; }
      var text='Hello SkyPac,\n\nHere is my testimonial for your website.\n\n"'+said+'"\n\n'+name+(role?'\n'+role:'')+'\n'+reach+'\n\nYou may publish these words with my name.';
      $('tellText').textContent=text;
      $('tellMail').href='mailto:'+TO+'?subject='+encodeURIComponent('Testimonial from '+name)+'&body='+encodeURIComponent(text);
      var thanks=function(){ note.reset(); shown(done); opener.setAttribute('aria-expanded','false'); opener.textContent='Add your testimonial'; };
      if($('t-check').checked){ thanks(); return; }                                 /* a box no person can see was ticked */
      post({access_key:FORMKEY,subject:'New testimonial from '+name,from_name:'SkyPac website',name:name,project_company_or_role:role||'(not given)',testimonial:said,email_or_phone:reach,permission:'SkyPac may publish these words with my name.'},send)
        .then(thanks,function(){ shown(ready); });
    });
    $('tellEdit').addEventListener('click',function(){ shown(note); $('t-words').focus(); });
    $('tellCopy').addEventListener('click',function(e){
      var b=e.currentTarget, said=function(ok){ b.textContent=ok?'Copied':'Select the text above to copy it'; };
      try{ navigator.clipboard.writeText($('tellText').textContent).then(function(){said(true)},function(){said(false)}); }catch(err){ said(false); }
    });
  })();

  /* contact (round 53): the message goes to SkyPac's inbox through Web3Forms, as the testimonial form's does. If the
     send fails, the same words are offered as a drafted email, and the page never says a message was sent when it
     was not. (Before, this form only drafted the email.) */
  var form=$('ask'), draft=$('draft'), sent=$('askDone'), HELP=$('formHelp').textContent;
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var name=$('f-name').value.trim(), reach=$('f-reach').value.trim(), kind=$('f-kind').value, note=$('f-note').value.trim(), go=form.querySelector('button[type=submit]');
    if(go.disabled) return;
    if(!name||!reach){ $('formHelp').textContent='Add your name and an email or phone number so SkyPac can reply.'; (name?$('f-reach'):$('f-name')).focus(); return; }
    var text='Hello SkyPac,\n\nI am planning a project: '+kind.toLowerCase()+'.\n'+(note?'\n'+note+'\n':'')+'\n'+name+'\n'+reach;
    $('draftText').textContent=text;
    $('draftMail').href='mailto:'+TO+'?subject='+encodeURIComponent('Project inquiry: '+kind)+'&body='+encodeURIComponent(text);
    var thanks=function(){ form.reset(); $('f-note').removeAttribute('data-auto'); $('formHelp').textContent=HELP; form.hidden=true; draft.hidden=true; sent.hidden=false; sent.focus(); };
    if($('f-check').checked){ thanks(); return; }                                 /* a box no person can see was ticked */
    post({access_key:FORMKEY,subject:'Project inquiry from '+name+': '+kind,from_name:'SkyPac website',name:name,email_or_phone:reach,building:kind,details:note||'(none given)'},go)
      .then(thanks,function(){ form.hidden=true; draft.hidden=false; draft.focus(); });
  });
  function askOpen(){ sent.hidden=true; draft.hidden=true; form.hidden=false; }                    /* back to the form, whatever was showing */
  $('askAgain').addEventListener('click',function(){ askOpen(); $('f-name').focus(); });
  $('draftEdit').addEventListener('click',function(){ draft.hidden=true; form.hidden=false; $('f-note').focus(); });
  $('draftCopy').addEventListener('click',function(e){
    var b=e.currentTarget, text=$('draftText').textContent;
    var done=function(ok){ b.textContent=ok?'Copied':'Select the text above to copy it'; };
    try{ navigator.clipboard.writeText(text).then(function(){done(true)},function(){done(false)}); }catch(err){ done(false); }
  });

  /* in-page jump, kept off the hash because the hash names the tab */
  document.addEventListener('click',function(e){
    var j=e.target.closest?e.target.closest('[data-jump]'):null; if(!j) return;
    var t=$(j.getAttribute('data-jump')), ask=j.getAttribute('data-ask'), nf=$('f-note');
    if(ask&&nf&&(!nf.value.trim()||nf.hasAttribute('data-auto'))){ nf.value='I am asking about '+ask+'.'; nf.setAttribute('data-auto','1'); }
    if((ask||j.id==='scopeGo')&&!sent.hidden) askOpen();                             /* a new question after a sent one: the form again */
    setMenu(false); if(t) t.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});
  });

  /* wall assembly: tap a number and the wall is shown as built up to that layer, with that layer lit.
     "The whole wall" cuts every layer back on a diagonal so all nine show at once. */
  var WALL=[['Capillary break','Concrete wicks moisture upward. A capillary break under the bottom plate stops it, sealed with one bead beneath and one above.'],
    ['Framing','Studs, plates and the window opening. The air barrier seals to the plates, the seam studs and the opening.'],
    ['Sealant','A bead runs wherever a sheet\'s edges will land: the plates, every vertical seam and around each opening.'],
    ['Plywood','Plywood beds into those beads and becomes the air barrier. It dries faster than OSB and holds its shape when wet.'],
    ['Housewrap','A weather barrier over the plywood sheds water that gets past the siding and still lets vapor out.'],
    ['Window sill','The sill slopes outward from a back dam at its inside edge, so water drains away from the framing.'],
    ['Rainscreen','Battens hold the siding off the wall, so water drains down the gap and air moving up dries it.'],
    ['Siding','The cladding takes the weather first. Everything behind it is built to drain and dry.'],
    ['Inside','Insulation fills the cavities. Behind the drywall, a smart vapor retarder slows moisture in winter and opens to let the wall dry.']];
  (function(){ var wall=$('wall'); if(!wall) return;
  var wLayers=[].slice.call(wall.querySelectorAll('.L')), wChips=[].slice.call(wall.querySelectorAll('.chip')),
      wPeel=[].slice.call(wall.querySelectorAll('[data-peel]')), wStep=0;
  function showWall(k){
    wStep=k; var all=!k, top=all?9:k;
    wLayers.forEach(function(g){ var n=+g.getAttribute('data-layer'); g.classList.toggle('off',n>top); g.classList.toggle('on',n===k); });
    wPeel.forEach(function(g){ if(all) g.setAttribute('clip-path',g.getAttribute('data-peel')); else g.removeAttribute('clip-path'); });
    wall.classList.toggle('focus',!all);
    wChips.forEach(function(c,i){ c.setAttribute('aria-pressed',i+1===k); });
    $('wallT').textContent=all?'The whole wall':k+'. '+WALL[k-1][0];
    $('wallD').textContent=all?'Nine layers, each with a job. Gold marks every bead of sealant. Tap a number to build the wall.':WALL[k-1][1];
    $('wallNext').textContent=all?'Start at the foundation':'Next layer';
    $('wallNext').hidden=k===9; $('wallAll').hidden=all;
    var r=wall.getBoundingClientRect();   /* keep the controls and both drawings in one frame */
    if(!all&&(r.top<50||r.bottom>innerHeight)) wall.scrollIntoView({behavior:calm?'auto':'smooth',block:r.height>innerHeight-60?'start':'nearest'});
  }
  wChips.forEach(function(c,i){ c.addEventListener('click',function(){ showWall(i+1); }); });
  wLayers.forEach(function(g){ g.addEventListener('click',function(){ showWall(+g.getAttribute('data-layer')); }); });
  $('wallNext').addEventListener('click',function(){ showWall(wStep+1); });
  $('wallAll').addEventListener('click',function(){ showWall(0); $('wallNext').focus(); });
  })();

  /* scope builder: development runs in order, so one choice sets where SkyPac comes in and everything after it follows.
     The lit and dimmed rows are CSS. This rewrites what Design, Permitting and Construction say for the chosen start,
     because what SkyPac does in a phase depends on whether it arrives from an earlier one or comes in there. */
  var starts=[].slice.call(document.querySelectorAll('input[name="start"]')), noteField=$('f-note');
  var PHASE=['inception','design','permitting','construction'];
  var SAYS=[
    null,
    [
    "We maximize the value of the project we selected together, weighing every design decision against the pro forma.",
    "You bring the project. We learn its numbers, then maximize its value while the drawings can still move.",
    "We maximize the value of the selected project while the drawings can still move.",
    "We maximize the value of the selected project while the drawings can still move."
    ],
    [
    "We helped shape these drawings, so the set goes in complete. Then we leverage our working relationships to expedite the review.",
    "We helped shape these drawings, so the set goes in complete. Then we leverage our working relationships to expedite the review.",
    "You bring the drawings. We review every sheet before it goes in, then leverage our working relationships to expedite the review.",
    "We leverage our working relationships to expedite the review process."
    ],
    [
    "We build what we underwrote, shaped and carried through review, knowing every detail on day one. Trades aligned, budget transparent, building science in every wall.",
    "We build what we helped design and carried through review, already knowing its details. Trades aligned, budget transparent, building science in every wall.",
    "We build the plan set we carried through review, having been through every sheet. Trades aligned, budget transparent, building science in every wall.",
    "You bring a permitted plan set, and we make the most of it: every sheet reviewed, every trade met before hiring, budget transparent, building science in every wall."
    ]
    ];
  function startAt(){ for(var i=0;i<starts.length;i++) if(starts[i].checked) return i; return 0; }
  function scopeRender(told){
    var k=startAt();
    [1,2,3].forEach(function(p){
      var em=document.querySelector('#scope em[data-ph="'+p+'"]'), t=SAYS[p][k];
      if(em.textContent===t) return;
      em.textContent=t;
      if(!calm){ em.classList.remove('swap'); void em.offsetWidth; em.classList.add('swap'); }
    });
    if(told) $('scopeSay').textContent='SkyPac starts at '+PHASE[k]+'. In scope: '+PHASE.slice(k).join(', ')+'.';
  }
  starts.forEach(function(r){ r.addEventListener('change',function(){ scopeRender(true); }); });
  noteField.addEventListener('input',function(){ noteField.removeAttribute('data-auto'); });
  if($('scopeGo')) $('scopeGo').addEventListener('click',function(){
    var k=startAt();
    if(!noteField.value.trim()||noteField.hasAttribute('data-auto')){ noteField.value='Scope I have in mind: start SkyPac at '+PHASE[k]+'. In scope: '+PHASE.slice(k).join(', ')+'.'; noteField.setAttribute('data-auto','1'); }
  });
  if($('scope')) scopeRender(false);

  /* scroll motion, in both directions. Headlines and lead sentences are split into words. Every block has a waiting
     place just off its real one: 34px low when it will come in from below, 34px high when it will come back from above.
     Scrolling down, a block is revealed when its top crosses a line 14 percent up from the bottom of the screen.
     Scrolling back up, it is revealed when its bottom crosses a line 22 percent down from the top, clear of the header.
     Once a block is wholly off screen it goes back to waiting, so the motion plays again on the way back.
     Positions are measured on scroll, so this does not lean on how a browser or an embedding frame reports
     visibility. A block that sits on screen without crossing its line is revealed after a second or two, and the top
     and the end of a page reveal whatever is on screen. A tab replays its blocks when it opens.
     Nothing is hidden unless this runs and motion is allowed. */
  var RV='.plate:not(.hero) .inner>*,.band>h2,.band>p,.sketch .sk,.sk-text>p,.intro>*,.cols>div,.care .row,.path label,.scope-foot,.said-wrap,.tell,.wall-ctl,.wall-fig';
  var moving=false, live=[], drift=null, queued=false;
  function words(el){
    [].slice.call(el.childNodes).forEach(function(n){
      if(n.nodeType!==3) return;
      var f=document.createDocumentFragment();
      n.nodeValue.split(/(\s+)/).forEach(function(t){
        if(!t) return;
        if(/^\s+$/.test(t)){ f.appendChild(document.createTextNode(' ')); return; }
        var w=document.createElement('span'); w.className='wd'; w.textContent=t; f.appendChild(w);
      });
      el.replaceChild(f,n);
    });
    var step=/^H[12]$/.test(el.tagName)?80:34;
    [].forEach.call(el.querySelectorAll('.wd'),function(w,i){ w.style.transitionDelay=Math.min(i*step,900)+'ms'; });
    el.classList.add('sp');
  }
  function show(el,i){ if(!el.classList.contains('sp')) el.style.transitionDelay=Math.min(i,6)*90+'ms'; el.classList.add('in'); }
  function arm(list){              /* [block, side] pairs: put each back in its waiting place, without a transition */
    if(!list.length) return;
    list.forEach(function(a){ var el=a[0]; el.classList.add('nt'); el.classList.remove('in'); el.classList.toggle('up',a[1]==='top'); el._from=a[1]; el._seen=0; });
    void document.body.offsetWidth;
    list.forEach(function(a){ a[0].classList.remove('nt'); });
  }
  function sweep(opening){
    var h=innerHeight, lo=h*.86, hi=h*.22, edge=pageYOffset<=2||h+pageYOffset>=document.documentElement.scrollHeight-4, i=0, back=[];
    live.forEach(function(el){
      var r=el.getBoundingClientRect(); if(!r.width&&!r.height) return;            /* in a tab that is not open */
      if(el.classList.contains('in')){                                             /* shown: wait again once wholly off screen */
        if(r.bottom<-40) back.push([el,'top']); else if(r.top>h+40) back.push([el,'bottom']);
        return;
      }
      if(r.bottom<0){ if(el._from!=='top') back.push([el,'top']); return; }        /* passed while waiting: it returns from above */
      if(r.top>h){ if(el._from!=='bottom') back.push([el,'bottom']); return; }
      if(edge||(opening&&el._open)||(el._from==='top'?r.bottom+el._off>hi:r.top-el._off<lo)) show(el,i++);
    });
    arm(back);
  }
  function linger(){
    if(document.hidden) return; var h=innerHeight, i=0;
    live.forEach(function(el){
      if(el.classList.contains('in')) return;
      var r=el.getBoundingClientRect(); if(!r.width&&!r.height){ el._seen=0; return; }
      var on=el._from==='top'?(r.bottom+el._off>16&&r.top<h):(r.top-el._off<h-16&&r.bottom>0);
      el._seen=on?(el._seen||0)+1:0;
      if(el._seen>2) show(el,i++);
    });
  }
  function tick(){ queued=false; if(moving) sweep(false); if(drift) drift(); }
  /* On a fresh page the words on the opening photograph wait (class "wait", set in the head) until their typefaces are
     in, at most 1.5 s, so they never change face while fading in (round 50). Later tabs open at once. */
  function whenType(go){
    var h=document.documentElement;
    if(!h.classList.contains('wait')) return go();
    var done=false, fin=function(){ if(done) return; done=true; h.classList.remove('wait'); go(); };
    Promise.all(['300 1em "Josefin Sans"','300 1em Jost','400 1em Jost'].map(function(f){ return document.fonts.load(f); })).then(fin,fin);
    setTimeout(fin,1500);
  }
  function opened(){ whenType(function(){ if(moving) sweep(true); if(drift) drift(); fitWords(); }); }      /* a tab has just opened */
  function replay(scope){
    if(!moving) return;
    arm([].map.call(scope.querySelectorAll('.rv'),function(el){ return [el,'bottom']; }));
  }
  if(!calm){
    moving=true; document.documentElement.classList.add('js');
    live=[].slice.call(document.querySelectorAll(RV));
    live.forEach(function(el){
      el.classList.add('rv');
      if((/^H[12]$/.test(el.tagName)||el.classList.contains('lead'))&&!el.hasAttribute('aria-live')) words(el);
      el._off=(el.classList.contains('sp')||el.matches('.care .row'))?0:34;       /* how far off its place a waiting block sits */
      el._open=!!el.closest('.view>.plate:first-child');                           /* a tab's opening photo plays as the tab opens */
      el._from='bottom';
    });
    addEventListener('scroll',function(){ if(!queued){ queued=true; requestAnimationFrame(tick); } },{passive:true});
    addEventListener('resize',tick);
    setInterval(linger,600);
    /* photographs drift against the scroll and the type on them dissolves as they leave. The drift runs on a scroll
       timeline where the browser has one, and from the scroll listener where it does not. The dissolve always runs
       from the listener and touches the type only while its plate is leaving: type kept on an animated layer the
       whole time was drawn a little soft on an ordinary desktop screen. */
    var timed=!!(window.CSS&&CSS.supports&&CSS.supports('animation-timeline: view()'));
    var plates=[].slice.call(document.querySelectorAll('.plate'));
    plates.forEach(function(p){
      p._pic=(timed||p.classList.contains('hero'))?null:p.querySelector('picture');
      p._inn=p.closest('.view')?p.querySelector('.inner'):null;
    });
    drift=function(){
      var h=innerHeight;
      plates.forEach(function(p){
        var r=p.getBoundingClientRect(); if(!r.height||r.bottom<0||r.top>h) return;
        if(p._pic&&!(p.classList.contains('pano')&&matchMedia('(orientation:portrait)').matches)) p._pic.style.transform='translate3d(0,'+(((h-r.top)/(h+r.height)-.5)*8.18).toFixed(2)+'%,0)';
        if(p._inn){
          var q=Math.min(1,Math.max(0,(-r.top/r.height-.45)/.47));
          p._inn.style.opacity=q?(1-q).toFixed(3):''; p._inn.style.transform=q?'translate3d(0,'+(-40*q).toFixed(1)+'px,0)':'';
        }
      });
    };
  }

  route();
  if(!still||(still.complete&&still.naturalWidth)) loadFilm(); else still.addEventListener('load',loadFilm,{once:true});
  if(document.readyState==='complete') loadFilm(); else addEventListener('load',loadFilm);   /* if the still never loads */
})();
