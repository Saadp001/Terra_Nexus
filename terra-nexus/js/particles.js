/* Star particles + orbit glow particles */
(function(){
'use strict';
/* Star canvas */
const canvas=document.getElementById('stars-canvas');if(!canvas)return;
const ctx=canvas.getContext('2d');
let w,h;
function resize(){w=canvas.width=window.innerWidth;h=canvas.height=window.innerHeight}
resize();
const stars=[];for(let i=0;i<300;i++){stars.push({x:Math.random()*2000,y:Math.random()*2000,r:Math.random()*1.5+0.3,a:Math.random(),s:Math.random()*0.02+0.005})}
function drawStars(){
  ctx.clearRect(0,0,w,h);
  stars.forEach(s=>{
    s.a+=s.s;if(s.a>1)s.a=0;
    const alpha=Math.sin(s.a*Math.PI);
    ctx.beginPath();ctx.arc(s.x%w,s.y%h,s.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(200,220,255,${alpha*0.8})`;ctx.fill();
  });
  requestAnimationFrame(drawStars);
}
drawStars();
window.addEventListener('resize',resize,{passive:true});

/* Orbit particles around Earth */
const particles=document.querySelectorAll('.hero__orbit-particle');
const earthWrap=document.querySelector('.hero__earth-wrapper');
if(earthWrap&&particles.length){
  const orbits=[
    {el:particles[0],rx:280,ry:120,speed:0.0008,offset:0,size:6},
    {el:particles[1],rx:340,ry:150,speed:0.0006,offset:2.1,size:4},
    {el:particles[2],rx:400,ry:170,speed:0.0004,offset:4.2,size:3}
  ];
  function animateOrbits(){
    const t=Date.now();
    const rect=earthWrap.getBoundingClientRect();
    const cx=rect.width/2,cy=rect.height/2;
    orbits.forEach(o=>{
      const angle=t*o.speed+o.offset;
      const x=cx+Math.cos(angle)*o.rx-o.size/2;
      const y=cy+Math.sin(angle)*o.ry-o.size/2;
      o.el.style.left=x+'px';o.el.style.top=y+'px';
      o.el.style.width=o.size+'px';o.el.style.height=o.size+'px';
      o.el.style.opacity=0.5+Math.sin(angle*2)*0.5;
    });
    requestAnimationFrame(animateOrbits);
  }
  animateOrbits();
}
})();
