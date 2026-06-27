/* Confetti — canvas-only, no libraries, CPU-friendly */
(function(){
  let cv, cx, parts=[], raf, on=false;

  function init(colors){
    cv = document.getElementById('confetti');
    if(!cv) return;
    cx = cv.getContext('2d');
    cv.width  = cv.offsetWidth;
    cv.height = cv.offsetHeight;
    if(window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    parts=[];
    for(let i=0;i<70;i++) parts.push(mk(colors));
    on=true; loop();
  }

  function mk(c){
    return {
      x:  Math.random()*cv.width,
      y:  Math.random()*-20-5,
      w:  5+Math.random()*8,
      h:  3+Math.random()*6,
      col: c[Math.floor(Math.random()*c.length)],
      vx: (Math.random()-0.5)*2,
      vy: 2+Math.random()*3.5,
      ang: Math.random()*Math.PI*2,
      sp:  (Math.random()-0.5)*0.12,
      op:  1,
      fd:  0.005+Math.random()*0.006
    };
  }

  function loop(){
    if(!on) return;
    cx.clearRect(0,0,cv.width,cv.height);
    parts.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy; p.vy+=0.04;
      p.ang+=p.sp; p.op-=p.fd;
      cx.save();
      cx.globalAlpha=Math.max(0,p.op);
      cx.translate(p.x,p.y);
      cx.rotate(p.ang);
      cx.fillStyle=p.col;
      cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
      cx.restore();
    });
    parts=parts.filter(p=>p.op>0&&p.y<cv.height+20);
    if(parts.length) raf=requestAnimationFrame(loop);
    else on=false;
  }

  window.Confetti={start:init};
})();
