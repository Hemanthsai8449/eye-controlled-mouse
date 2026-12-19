// A deterministic radial drawing, with a focus ring that follows the pointer.
const canvas = document.querySelector("canvas");
const c = canvas.getContext("2d");
c.scale(2.4,2.4);
c.translate(300,269);
const tau = Math.PI*2;
let seed = 4621;
const rnd = () => (seed = Math.imul(seed,1664525)+1013904223 >>> 0) / 4294967296;
function ring(r, color, w=1) {
  c.beginPath(); c.arc(0,0,r,0,tau); c.strokeStyle=color; c.lineWidth=w; c.stroke();
}
for (let x=-280;x<=280;x+=14) for(let y=-252;y<=252;y+=14){
  c.fillStyle="rgba(44,91,212,"+Math.max(0,.31-Math.hypot(x,y)*.00094)+")";
  c.fillRect(x,y,1.4,1.4);
}
ring(213,"#2359db33",.75);
c.setLineDash([2,5]); ring(193,"#3869d790",.8); c.setLineDash([]);
for(let i=0;i<120;i++){
  c.rotate(tau/120);c.fillStyle=i%5?"#658ff880":"#365fd9";
  c.fillRect(-.45,207,.9,i%5?3:9);
}
const iris=c.createRadialGradient(0,0,63,0,0,174);
for(const [r,tint] of [[0,"#102a92"],[.18,"#195af0"],[.35,"#5b9dff"],[.63,"#89cdff"],[.83,"#407ff6"],[.96,"#1537ba"],[1,"#071b69"]])iris.addColorStop(r,tint);
c.fillStyle=iris; c.beginPath();c.arc(0,0,174,0,tau);c.fill();
c.save();c.clip();
for(let i=0;i<4400;i++){
  const a=rnd()*tau, end=141+rnd()*39, start=52+rnd()*52;
  const tone=rnd(), phase=rnd()*tau;
  c.beginPath();
  for(let r=start;r<end;r+=2){
    const wave=.018*Math.sin(26*a+r/17)+.012*Math.cos(63*a-r/10)+.008*Math.sin(r/4+phase)+.004*rnd();
    const theta=a+wave;
    c.lineTo(r*Math.cos(theta),r*Math.sin(theta));
  }
  c.lineWidth=.25+rnd()*1.65;
  c.strokeStyle=tone<.46?"rgba(6,25,124,"+(.08+rnd()*.42)+")":tone<.66?"#2258fd70":"rgba(204,246,255,"+(.1+rnd()*.55)+")";
  c.stroke();
}
for(let i=0;i<17000;i++){
  const a=rnd()*tau, r=56+rnd()*119;
  c.fillStyle=rnd()<.5?"#02177166":"#defaff99";
  c.fillRect(Math.cos(a)*r,Math.sin(a)*r,.2+rnd()*1.3,.2+rnd());
}
c.restore();
ring(174,"#0e289c",2);
ring(177,"#4875ed88",.8);
const pupil=c.createRadialGradient(8,21,0,0,0,70);
pupil.addColorStop(0,"#020929");pupil.addColorStop(.82,"#051143");pupil.addColorStop(1,"#091d7299");
c.fillStyle=pupil;c.beginPath();c.arc(0,0,69,0,tau);c.fill();
c.fillStyle="#fff";c.beginPath();c.ellipse(-45,-49,29,18,-.6,0,tau);c.fill();
c.beginPath();c.arc(-73,-19,6,0,tau);c.fill();
c.strokeStyle="#fff9";c.lineWidth=3;c.beginPath();c.arc(0,0,159,3.62,4.65);c.stroke();
const box = document.querySelector(".art");
const cursor = document.querySelector(".overlay g");
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
  box.addEventListener("pointermove", e=>{
    const r=box.getBoundingClientRect();
    cursor.setAttribute("transform","translate("+(383+32*((e.clientX-r.left)/r.width-.5))+" "+(312+32*((e.clientY-r.top)/r.height-.5))+") rotate(-12)");
  });
}

const examples={
  setup:["Gaze Mouse session settings with Try preview selected","Session settings · Camera off"],
  preview:["Illustrated camera preview and live gaze map","Preview · Simulated camera and gaze data"],
  ready:["Confirmation screen with Enable cursor control button","Ready screen · Simulated calibration data"]
};
const choices=document.querySelectorAll(".choices button");
const screenImage=document.querySelector("#screen");
choices.forEach(choice=>choice.addEventListener("click",()=>{
  const name=choice.dataset.screen;
  choices.forEach(item=>item.setAttribute("aria-pressed",String(choice===item)));
  screenImage.src=name+".png";
  screenImage.alt=examples[name][0];
  document.querySelector("figcaption").textContent=examples[name][1];
}));
