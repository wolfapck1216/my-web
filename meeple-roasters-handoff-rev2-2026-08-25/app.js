(function(){
  /* .js 가 없으면 효과를 끄기로 이미 정해진 상태 */
  if(!document.documentElement.classList.contains('js')) return;

  var STEP = 90;      /* 항목 사이 간격(ms) */
  var DURATION = 900; /* CSS 전환 시간과 맞춤 */
  /* 안쪽 항목이 하나씩 나오는 묶음. style.css 의 같은 목록과 맞춰둡니다. */
  var GROUPS = ['cards','tracks','chips','sig','pricelist','pair-grid',
                'kinds','samples','nots','go-grid',
                'lib','gallery'];

  function isGroup(el){
    for(var i=0;i<GROUPS.length;i++){ if(el.classList.contains(GROUPS[i])) return true; }
    return false;
  }

  /* 실제로 움직일 항목들을 화면에 보이는 순서대로 모읍니다.
     묶음이면 묶음 자체가 아니라 그 안의 항목들을 줄 세웁니다. */
  function unitsOf(block){
    var out = [];
    Array.prototype.forEach.call(block.children, function(child){
      if(isGroup(child)) out.push.apply(out, Array.prototype.slice.call(child.children));
      else out.push(child);
    });
    return out;
  }

  function reveal(block){
    var units = unitsOf(block);
    units.forEach(function(u,i){ u.style.transitionDelay = (i*STEP)+'ms'; });
    block.classList.add('in');

    /* 다 나온 뒤에는 흔적을 지웁니다.
       그래야 카드 마우스오버 같은 원래 동작이 방해받지 않습니다. */
    window.setTimeout(function(){
      units.forEach(function(u){ u.style.transitionDelay = ''; u.style.willChange = 'auto'; });
      block.classList.remove('rv','in');
    }, DURATION + units.length*STEP + 120);
  }

  var blocks = document.querySelectorAll('.rv');

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ io.unobserve(e.target); reveal(e.target); }
    });
  },{ rootMargin:'0px 0px -14% 0px', threshold:0.05 });

  Array.prototype.forEach.call(blocks, function(block){
    if(block.hasAttribute('data-hero')){
      /* 히어로는 스크롤을 기다리지 않고 열자마자 */
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ reveal(block); }); });
    } else {
      io.observe(block);
    }
  });
})();


/* ───────────────────────────────────────────────
   소식받기 신청 폼 (subscribe.html 에서만 동작)
   ─────────────────────────────────────────────── */
(function(){
  var form = document.getElementById('join-form');
  if(!form) return;   /* 다른 페이지에서는 아무 일도 하지 않습니다 */

  var nameInput  = document.getElementById('join-name');
  var emailInput = document.getElementById('join-email');
  var agreeInput = document.getElementById('join-agree');
  var submitBtn  = document.getElementById('join-submit');
  var nameErr    = document.getElementById('err-name');
  var emailErr   = document.getElementById('err-email');
  var agreeErr   = document.getElementById('err-agree');
  var thanks     = document.getElementById('thanks');
  var thanksName = document.getElementById('thanks-name');
  var thanksMail = document.getElementById('thanks-mail');

  function setError(input, errBox, message){
    if(message){
      input.setAttribute('aria-invalid','true');
      errBox.textContent = message;
      errBox.classList.add('show');
    } else {
      input.removeAttribute('aria-invalid');
      errBox.textContent = '';
      errBox.classList.remove('show');
    }
  }

  /* 지나치게 깐깐하게 보지 않습니다. 모양만 확인합니다. */
  function looksLikeEmail(v){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  /* ── 신청이 끝나면 색종이 ──
     가게 색으로만 뿌립니다. 알록달록하면 이 가게 분위기가 아닙니다. */
  function confetti(originEl){
    try{
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    }catch(e){}
    if(!window.requestAnimationFrame) return;

    var COLORS = ['#6E2639','#8A3348','#A9884F','#F2EBDE','#E9E0CF','#3D1420'];
    var LIFE = 3600;   /* 전체 지속 시간(ms) */
    var COUNT = 110;

    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText =
      'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:999';
    document.body.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = window.innerWidth, H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    /* 인사말 상자 위쪽에서 터지게 */
    var ox = W / 2, oy = H * 0.4;
    if(originEl){
      var r = originEl.getBoundingClientRect();
      ox = r.left + r.width / 2;
      oy = r.top + Math.min(r.height * 0.3, 110);
    }
    oy = Math.max(70, Math.min(oy, H - 90));

    var pieces = [];
    for(var i = 0; i < COUNT; i++){
      var angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;   /* 위로 퍼짐 */
      var speed = 6 + Math.random() * 9;
      pieces.push({
        x: ox + (Math.random() - 0.5) * 140,
        y: oy + (Math.random() - 0.5) * 30,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        w: 5 + Math.random() * 6,
        h: 6 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        flut: Math.random() * Math.PI * 2,      /* 팔랑거림 위상 */
        vflut: 0.10 + Math.random() * 0.12,
        color: COLORS[(Math.random() * COLORS.length) | 0]
      });
    }

    var start = null;
    function frame(t){
      if(start === null) start = t;
      var elapsed = t - start;
      var fade = elapsed > LIFE - 900 ? Math.max(0, (LIFE - elapsed) / 900) : 1;

      ctx.clearRect(0, 0, W, H);

      for(var i = 0; i < pieces.length; i++){
        var p = pieces[i];
        p.vy += 0.30;      /* 중력 */
        p.vx *= 0.992;     /* 공기 저항 */
        p.vy *= 0.995;
        p.x  += p.vx;
        p.y  += p.vy;
        p.rot += p.vr;
        p.flut += p.vflut;

        if(p.y > H + 40) continue;   /* 바닥을 지난 조각은 그리지 않음 */

        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(Math.cos(p.flut), 1);   /* 얇아졌다 두꺼워졌다 — 종이가 뒤집히는 느낌 */
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if(elapsed < LIFE){
        window.requestAnimationFrame(frame);
      } else if(canvas.parentNode){
        canvas.parentNode.removeChild(canvas);
      }
    }
    window.requestAnimationFrame(frame);
  }

  /* 입력을 고치기 시작하면 경고를 지웁니다 */
  nameInput.addEventListener('input', function(){ setError(nameInput, nameErr, ''); });
  emailInput.addEventListener('input', function(){ setError(emailInput, emailErr, ''); });

  /* 동의 전에는 버튼을 잠가둡니다.
     HTML 에도 disabled 를 걸어놨으니 스크립트가 늦게 떠도 잠긴 채로 시작합니다. */
  function syncSubmit(){
    submitBtn.disabled = !agreeInput.checked;
    if(agreeInput.checked){
      agreeErr.textContent = '';
      agreeErr.classList.remove('show');
    }
  }
  agreeInput.addEventListener('change', syncSubmit);
  syncSubmit();

  form.addEventListener('submit', function(e){
    e.preventDefault();   /* 보낼 곳이 없으므로 새로고침을 막습니다 */

    var name  = nameInput.value.trim();
    var email = emailInput.value.trim();
    var ok = true;

    if(!name){
      setError(nameInput, nameErr, '어떻게 불러드리면 될까요?');
      ok = false;
    }
    if(!email){
      setError(emailInput, emailErr, '소식 보내드릴 곳이 필요합니다.');
      ok = false;
    } else if(!looksLikeEmail(email)){
      setError(emailInput, emailErr, '메일 주소를 다시 한 번 봐주세요.');
      ok = false;
    }

    /* 버튼이 잠겨 있어 여기까지 오기 어렵지만, 한 번 더 확인합니다 */
    if(!agreeInput.checked){
      agreeErr.textContent = '동의해주셔야 소식을 보내드릴 수 있습니다.';
      agreeErr.classList.add('show');
      agreeInput.focus();
      ok = false;
    }

    if(!ok){
      if(nameInput.getAttribute('aria-invalid')) nameInput.focus();
      else if(emailInput.getAttribute('aria-invalid')) emailInput.focus();
      return;
    }

    thanksName.textContent = name;
    thanksMail.textContent = email;

    form.style.display = 'none';
    thanks.classList.add('show');
    thanks.focus();
    confetti(thanks);
  });
})();
