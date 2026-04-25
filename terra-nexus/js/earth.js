/* Three.js Earth with drag rotation + orbit particles */
(function(){
'use strict';
if(typeof THREE==='undefined'){console.error('Three.js not loaded');return}
const isMobile=window.innerWidth<768,isTablet=window.innerWidth>=768&&window.innerWidth<1024;
const SEGS=64,STAR_COUNT=2000,AUTO_SPEED=0.001,CLOUD_SPEED=0.0012;
let canvasSize=500;if(isTablet)canvasSize=380;if(isMobile)canvasSize=260;
const canvas=document.getElementById('earth-canvas');if(!canvas)return;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(45,1,0.1,1000);camera.position.z=2.5;
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.setSize(canvasSize,canvasSize);

/* Loader */
const loaderBarFill=document.querySelector('.loader__bar-fill');
const loaderRingFill=document.querySelector('.loader__ring-fill');
const loaderStatus=document.querySelector('.loader__status');
let loaded=0,total=4;
function onLoad(){
  loaded++;
  const p=loaded/total*100;
  if(loaderBarFill)loaderBarFill.style.width=p+'%';
  if(loaderRingFill)loaderRingFill.style.strokeDashoffset=283-(283*p/100);
  if(loaderStatus){
    const msgs=['Loading textures...','Building atmosphere...','Calibrating orbit...','Systems online.'];
    loaderStatus.textContent=msgs[Math.min(loaded-1,3)];
  }
  if(loaded>=total)setTimeout(()=>window.dispatchEvent(new CustomEvent('earthReady')),400);
}

/* Procedural Earth */
function createEarthTex(){
  const s=isMobile?1024:2048,c=document.createElement('canvas');c.width=s;c.height=s/2;
  const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,c.height);
  g.addColorStop(0,'#1a3a5c');g.addColorStop(0.3,'#0d4d7a');g.addColorStop(0.5,'#0a5e8c');g.addColorStop(0.7,'#0d4d7a');g.addColorStop(1,'#1a3a5c');
  x.fillStyle=g;x.fillRect(0,0,c.width,c.height);
  function land(lx,ly,lw,lh,col){
    x.fillStyle=col||'#2d5a1e';x.beginPath();
    const cx2=lx+lw/2,cy2=ly+lh/2,pts=[];
    for(let i=0;i<12;i++){const a=(i/12)*Math.PI*2;pts.push({x:cx2+Math.cos(a)*(lw/2)*(0.7+Math.random()*0.3),y:cy2+Math.sin(a)*(lh/2)*(0.7+Math.random()*0.3)})}
    x.moveTo(pts[0].x,pts[0].y);
    for(let i=1;i<pts.length;i++){x.quadraticCurveTo(pts[i-1].x,pts[i-1].y,(pts[i-1].x+pts[i].x)/2,(pts[i-1].y+pts[i].y)/2)}
    x.closePath();x.fill();
  }
  const sw=c.width,sh=c.height;
  land(sw*0.1,sh*0.12,sw*0.14,sh*0.25,'#2a6b2e');land(sw*0.08,sh*0.2,sw*0.1,sh*0.15,'#3a7d3e');
  land(sw*0.2,sh*0.5,sw*0.08,sh*0.3,'#2d6b2a');land(sw*0.22,sh*0.45,sw*0.07,sh*0.15,'#3a8d3e');
  land(sw*0.44,sh*0.15,sw*0.08,sh*0.1,'#4a7d3a');
  land(sw*0.45,sh*0.3,sw*0.1,sh*0.28,'#5a8d3a');land(sw*0.47,sh*0.25,sw*0.07,sh*0.15,'#4a7d2e');
  land(sw*0.55,sh*0.1,sw*0.2,sh*0.2,'#3a7d3e');land(sw*0.6,sh*0.2,sw*0.12,sh*0.12,'#4a8d4a');
  land(sw*0.6,sh*0.32,sw*0.05,sh*0.1,'#5a9d4a');
  land(sw*0.72,sh*0.55,sw*0.08,sh*0.08,'#7d6b3a');
  land(sw*0.1,sh*0.88,sw*0.8,sh*0.08,'#c8d8e8');
  for(let i=0;i<4000;i++){const nx=Math.random()*sw,ny=Math.random()*sh;const px=x.getImageData(Math.floor(nx),Math.floor(ny),1,1).data;if(px[1]>40){x.fillStyle=`rgba(${30+Math.random()*40},${60+Math.random()*50},${20+Math.random()*30},0.3)`;x.fillRect(nx,ny,2,2)}}
  for(let i=0;i<2000;i++){const nx=Math.random()*sw,ny=Math.random()*sh;x.fillStyle=`rgba(10,${40+Math.random()*40},${80+Math.random()*50},0.1)`;x.fillRect(nx,ny,3+Math.random()*5,1)}
  const t=new THREE.CanvasTexture(c);t.needsUpdate=true;return t;
}

function createCloudTex(){
  const s=isMobile?512:1024,c=document.createElement('canvas');c.width=s;c.height=s/2;
  const x=c.getContext('2d');x.fillStyle='rgba(0,0,0,0)';x.fillRect(0,0,c.width,c.height);
  for(let i=0;i<200;i++){const cx2=Math.random()*c.width,cy2=Math.random()*c.height,r=10+Math.random()*40;const g=x.createRadialGradient(cx2,cy2,0,cx2,cy2,r);g.addColorStop(0,`rgba(255,255,255,${0.1+Math.random()*0.2})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(cx2-r,cy2-r,r*2,r*2)}
  for(let i=0;i<80;i++){const cx2=Math.random()*c.width,cy2=c.height*0.3+Math.random()*c.height*0.4,r=20+Math.random()*60;const g=x.createRadialGradient(cx2,cy2,0,cx2,cy2,r);g.addColorStop(0,`rgba(255,255,255,${0.08+Math.random()*0.12})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(cx2-r,cy2-r,r*2,r*2)}
  const t=new THREE.CanvasTexture(c);t.needsUpdate=true;return t;
}

const earthGeo=new THREE.SphereGeometry(1,SEGS,SEGS);
const earthTex=createEarthTex();onLoad();
const earthMat=new THREE.MeshPhongMaterial({map:earthTex,specular:new THREE.Color(0x334466),shininess:25});
const earth=new THREE.Mesh(earthGeo,earthMat);scene.add(earth);

const cloudGeo=new THREE.SphereGeometry(1.01,SEGS,SEGS);
const cloudTex=createCloudTex();onLoad();
const cloudMat=new THREE.MeshPhongMaterial({map:cloudTex,transparent:true,opacity:0.4,depthWrite:false});
const clouds=new THREE.Mesh(cloudGeo,cloudMat);scene.add(clouds);

/* Atmosphere */
const atmoGeo=new THREE.SphereGeometry(1.15,SEGS,SEGS);
const atmoMat=new THREE.ShaderMaterial({
  vertexShader:`varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
  fragmentShader:`varying vec3 vN;void main(){float i=pow(0.65-dot(vN,vec3(0,0,1.0)),3.0);gl_FragColor=vec4(0.1,0.6,1.0,1.0)*i;}`,
  blending:THREE.AdditiveBlending,side:THREE.BackSide,transparent:true
});
scene.add(new THREE.Mesh(atmoGeo,atmoMat));

/* Lights */
scene.add(new THREE.AmbientLight(0x111133,0.4));
const sun=new THREE.DirectionalLight(0xFFEECC,1.8);sun.position.set(-2,1.5,1);scene.add(sun);
const rim=new THREE.DirectionalLight(0x0066FF,0.3);rim.position.set(2,-1,-2);scene.add(rim);

/* Stars */
const starGeo=new THREE.BufferGeometry();const sp=new Float32Array(STAR_COUNT*3);
for(let i=0;i<STAR_COUNT;i++){sp[i*3]=(Math.random()-0.5)*100;sp[i*3+1]=(Math.random()-0.5)*100;sp[i*3+2]=(Math.random()-0.5)*100}
starGeo.setAttribute('position',new THREE.BufferAttribute(sp,3));
const starMat=new THREE.PointsMaterial({color:0xFFFFFF,size:0.08,transparent:true,opacity:0.8,sizeAttenuation:true});
const stars=new THREE.Points(starGeo,starMat);scene.add(stars);
onLoad();onLoad();

/* Mouse DRAG rotation */
let isDragging=false,prevMX=0,prevMY=0,dragRotX=0.3,dragRotY=0;
canvas.addEventListener('pointerdown',e=>{isDragging=true;prevMX=e.clientX;prevMY=e.clientY;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!isDragging)return;const dx=e.clientX-prevMX,dy=e.clientY-prevMY;dragRotY+=dx*0.005;dragRotX+=dy*0.005;dragRotX=Math.max(-1,Math.min(1,dragRotX));prevMX=e.clientX;prevMY=e.clientY});
canvas.addEventListener('pointerup',()=>{isDragging=false});

/* Animation */
let isVisible=true,animId,twinkle=0;
document.addEventListener('visibilitychange',()=>{isVisible=!document.hidden;if(isVisible&&!animId)animate()});
function animate(){
  if(!isVisible){animId=null;return}
  animId=requestAnimationFrame(animate);
  if(!isDragging)dragRotY+=AUTO_SPEED;
  earth.rotation.y=dragRotY;earth.rotation.x=dragRotX;
  clouds.rotation.y=dragRotY+0.01;clouds.rotation.x=dragRotX;
  twinkle+=0.01;starMat.opacity=0.7+Math.sin(twinkle)*0.1;
  stars.rotation.y+=0.0001;stars.rotation.x+=0.00005;
  renderer.render(scene,camera);
}
animate();

/* Resize */
let rto;window.addEventListener('resize',()=>{clearTimeout(rto);rto=setTimeout(()=>{const w=window.innerWidth;let ns=500;if(w<768)ns=260;else if(w<1024)ns=380;renderer.setSize(ns,ns);renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))},200)},{passive:true});

window.terraEarth={earth,clouds,stars,scene,camera,renderer,canvas};
})();
