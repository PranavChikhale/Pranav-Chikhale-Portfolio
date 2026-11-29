(()=>{
const J=id=>JSON.parse(document.getElementById(id).textContent), P=J("pdata"), E=J("edata"), PR=J("prdata"), S=J("sdata");
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* particle network background */
const cv=document.getElementById("bg"),cx=cv.getContext("2d");let W,H,pts=[],m={x:-999,y:-999};
const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;pts=Array.from({length:Math.min(90,W/16|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))};
addEventListener("resize",rs);rs();
const col=()=>getComputedStyle(document.documentElement).getPropertyValue("--mint").trim();
(function f(){cx.clearRect(0,0,W,H);const c=col();cx.fillStyle=c;cx.strokeStyle=c;
 for(const a of pts){if(!reduce){a.x+=a.vx;a.y+=a.vy}if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
  cx.globalAlpha=.5;cx.fillRect(a.x,a.y,2,2);
  for(const b of pts){const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){cx.globalAlpha=(1-d/120)*.22;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
  const dm=Math.hypot(a.x-m.x,a.y-m.y);if(dm<170){cx.globalAlpha=(1-dm/170)*.6;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(m.x,m.y);cx.stroke()}}
 requestAnimationFrame(f)})();
const g=document.getElementById("glow");
addEventListener("pointermove",e=>{m.x=e.clientX;m.y=e.clientY;g.style.transform=`translate(${e.clientX-260}px,${e.clientY-260}px)`});
/* typed role */
const words=["Python Full Stack Developer","Django & REST APIs","Razorpay payments engineer","Multi-tenant SaaS builder"];
const t=document.getElementById("typed");let wi=0,ci=0,del=false;
(function tp(){const w=words[wi];t.textContent=w.slice(0,ci);
 if(!del&&ci===w.length){del=true;return setTimeout(tp,1500)}
 if(del&&ci===0){del=false;wi=(wi+1)%words.length}
 ci+=del?-1:1;setTimeout(tp,del?30:70)})();
/* the star of the page: interactive terminal */
const out=document.getElementById("out"),inp=document.getElementById("cmd");
const pr=(s,c="")=>{const d=document.createElement("div");if(c)d.className=c;d.textContent=s;out.appendChild(d);out.scrollTop=out.scrollHeight};
const sleep=ms=>new Promise(r=>setTimeout(r,reduce?0:ms));
const cmds={
 help:()=>["Commands:","  about       who I am","  experience  what I have shipped","  projects    things I built","  skills      my toolbox","  contact     reach me","  resume      download my CV","  clear       wipe the screen","  sudo hire-me   try it :)"],
 about:()=>[`${P.name}, ${P.role} from ${P.location}.`,P.tagline],
 experience:()=>[`${E.title} @ ${E.company} (${E.period})`,E.product,...E.points.map(x=>"  - "+x)],
 projects:()=>PR.flatMap(p=>[`> ${p.name} [${p.stack.join(", ")}]`,"  "+p.desc]),
 skills:()=>[S.join("  |  ")],
 contact:()=>[`email   ${P.email}`,`github  ${P.github}`,`linkedin ${P.linkedin}`,`phone   ${P.phone}`],
 resume:()=>{const a=document.createElement("a");a.href="/static/resume.pdf";a.download="";a.click();return["Downloading resume.pdf ..."]},
 "sudo hire-me":()=>["[sudo] password for recruiter: ********","Access granted.","Offer letter generating... 100%","Opening your mail client.","(Send me an email: "+P.email+")"],
 whoami:()=>["a developer who ships billing code that works on day one."]
};
async function boot(){
 for(const l of ["$ python manage.py runserver","Watching for file changes with StatReloader","System check identified no issues (0 silenced).","Django version 5, using settings 'config.settings'","Starting development server at http://127.0.0.1:8000/","> Portfolio loaded. Type 'help' to explore."]){
  pr(l,l.startsWith("$")?"c":l.startsWith(">")?"g":"d");await sleep(380)}
}
const hist=[];let hi=0;
inp.addEventListener("keydown",e=>{
 if(e.key==="ArrowUp"&&hist.length){hi=Math.max(0,hi-1);inp.value=hist[hi];e.preventDefault()}
 if(e.key==="ArrowDown"){hi=Math.min(hist.length,hi+1);inp.value=hist[hi]||""}
 if(e.key!=="Enter")return;const v=inp.value.trim().toLowerCase();inp.value="";if(!v)return;hist.push(v);hi=hist.length;
 pr("$ "+v,"c");if(v==="clear"){out.innerHTML="";return}
 if(v==="sudo hire-me")setTimeout(()=>location.href="mailto:"+P.email,1800);
 const f=cmds[v];f?cmds[v]().forEach(l=>pr(l,v==="sudo hire-me"?"g":"")):pr(`command not found: ${v}. Try 'help'.`,"d")});
document.getElementById("term").addEventListener("click",()=>inp.focus());
boot();
/* counters + reveal */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add("in");
 const n=x.target.querySelector("[data-n]");if(n&&!n.done){n.done=1;const to=+n.dataset.n;let i=0;const s=setInterval(()=>{n.textContent=++i;if(i>=to)clearInterval(s)},reduce?0:140)}
 io.unobserve(x.target)}),{threshold:.2});
document.querySelectorAll(".card,.stats>div,h2,.contact").forEach(e=>{e.classList.add("rv");io.observe(e)});
/* 3D tilt + magnetic button */
document.querySelectorAll(".tilt").forEach(c=>{
 c.addEventListener("pointermove",e=>{if(reduce)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`});
 c.addEventListener("pointerleave",()=>c.style.transform="")});
const mg=document.querySelector(".magnet");
mg.addEventListener("pointermove",e=>{if(reduce)return;const r=mg.getBoundingClientRect();mg.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});
mg.addEventListener("pointerleave",()=>mg.style.transform="");
})();
