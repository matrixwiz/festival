/* Festival Greetings — main app */
(function(){
  'use strict';

  var C = FESTIVAL_CONFIG;
  var BASE = location.origin + location.pathname;

  /* ── Apply CSS theme tokens from config ────────────── */
  (function applyTheme(){
    var s = document.documentElement.style;
    s.setProperty('--c-primary',   C.COLORS.primary);
    s.setProperty('--c-secondary', C.COLORS.secondary);
    s.setProperty('--c-bg-from',   C.COLORS.bg_from);
    s.setProperty('--c-bg-to',     C.COLORS.bg_to);
    s.setProperty('--c-btn-text',  C.COLORS.text_on_primary);
  })();

  /* ── Populate static text ──────────────────────────── */
  function setText(id, val){ var el=document.getElementById(id); if(el) el.textContent=val; }

  setText('festival-emoji',    C.FESTIVAL_EMOJI);
  setText('festival-greeting', C.FESTIVAL_GREETING);
  setText('festival-tagline',  C.FESTIVAL_TAGLINE);
  setText('recv-emoji',        C.FESTIVAL_EMOJI);
  setText('create-label',      'Create Your Own ' + C.FESTIVAL_NAME + ' Wishes');

  /* ── Helpers ────────────────────────────────────────── */
  function enc(str){ return encodeURIComponent(str); }

  function sanitize(str){
    var d=document.createElement('div');
    d.textContent=str;
    return d.innerHTML;
  }

  function makeLink(name){
    return BASE + '?sender=' + enc(name);
  }

  /* ── Sender view ────────────────────────────────────── */
  var nameInput   = document.getElementById('sender-name');
  var createBtn   = document.getElementById('create-btn');
  var senderView  = document.getElementById('sender-view');
  var receiverView= document.getElementById('receiver-view');

  createBtn.addEventListener('click', onCreate);
  nameInput.addEventListener('keydown', function(e){ if(e.key==='Enter') onCreate(); });

  function onCreate(){
    var name = nameInput.value.trim();
    if(!name){
      nameInput.classList.add('shake');
      nameInput.focus();
      setTimeout(function(){ nameInput.classList.remove('shake'); }, 500);
      return;
    }
    // Redirect to receiver URL so Back button works naturally
    location.href = makeLink(name);
  }

  /* ── Receiver view ──────────────────────────────────── */
  function getParam(key){
    var p = new URLSearchParams(location.search);
    return (p.get(key)||'').trim().replace(/[<>"'&]/g,'').substring(0,50);
  }

  var senderName = getParam('sender');

  if(senderName){
    showReceiver(senderName);
  } else {
    senderView.removeAttribute('hidden');
    nameInput.focus();
  }

  function showReceiver(name){
    receiverView.removeAttribute('hidden');

    // Main greeting message
    var msg = C.FESTIVAL_MESSAGE.replace('{SENDER}', sanitize(name));
    document.getElementById('wish-message').textContent = msg;

    // Update page title dynamically for SEO
    document.title = name + ' - ' + C.FESTIVAL_GREETING + ' Wishes';

    // WhatsApp share
    var link = makeLink(name);
    var waText = C.WHATSAPP_TEXT
      .replace('{SENDER}', name)
      .replace('{LINK}',   link)
      .replace('{FESTIVAL_NAME}', C.FESTIVAL_NAME);

    document.getElementById('wa-btn').href = 'https://wa.me/?text=' + enc(waText);
    document.getElementById('fb-btn').href = 'https://www.facebook.com/sharer/sharer.php?u=' + enc(link);
    document.getElementById('tg-btn').href = 'https://t.me/share/url?url=' + enc(link) + '&text=' + enc(name + ' is wishing you ' + C.FESTIVAL_GREETING + '!');
    document.getElementById('tw-btn').href = 'https://twitter.com/intent/tweet?text=' + enc(name + ' wishes you ' + C.FESTIVAL_GREETING + '! ' + link);

    // Native share
    var nativeBtn = document.getElementById('native-btn');
    if(navigator.share){
      nativeBtn.removeAttribute('hidden');
      nativeBtn.addEventListener('click', function(){
        navigator.share({
          title: name + ' - ' + C.FESTIVAL_GREETING + ' Wishes',
          text:  name + ' wishes you ' + C.FESTIVAL_GREETING + '!',
          url:   link
        }).catch(function(){});
      });
    }

    // "Create your own" button
    document.getElementById('create-own-btn').addEventListener('click', function(){
      history.pushState({}, '', BASE);
      receiverView.setAttribute('hidden', '');
      senderView.removeAttribute('hidden');
      nameInput.value = '';
      nameInput.focus();
    });

    // Launch confetti
    setTimeout(function(){
      Confetti.start(C.CONFETTI);
    }, 200);

    // Build floating particles
    buildParticles();
  }

  /* ── Floating emoji particles ───────────────────────── */
  function buildParticles(){
    if(window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var bg  = document.getElementById('particles');
    var num = window.innerWidth < 480 ? 8 : 14;
    var p   = C.PARTICLES;
    for(var i=0;i<num;i++){
      var s = document.createElement('span');
      s.className = 'particle';
      s.textContent = p[i % p.length];
      s.style.left     = (Math.random()*90+5) + '%';
      s.style.top      = (Math.random()*85+5) + '%';
      s.style.fontSize = (1.2 + Math.random()*1.4) + 'rem';
      s.style.animationDelay    = (Math.random()*5) + 's';
      s.style.animationDuration = (5 + Math.random()*5) + 's';
      s.style.opacity  = (0.3 + Math.random()*0.5).toString();
      bg.appendChild(s);
    }
  }

})();
