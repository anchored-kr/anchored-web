(async()=>{
 const c=document.getElementById('knot'),box=c.parentElement,hero=box.parentElement;
 const gl=c.getContext('webgl',{alpha:true,antialias:true});
 if(!gl)return;
 const program=gl.createProgram();
 function shader(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(program,s);
 }
 shader(gl.VERTEX_SHADER,`
 attribute vec3 position, normal;
 uniform float chain; uniform vec3 angle; uniform float roll; uniform vec2 joint; uniform vec4 linkPose; uniform vec2 framing;
 varying vec3 N;
 varying float depth; varying vec2 plane;
 mat2 rot(float a){float s=sin(a),b=cos(a);return mat2(b,s,-s,b);}
 vec3 turn(vec3 p){
   p.xy=rot(roll)*p.xy;
   p.yz=rot(angle.x)*p.yz;
   
   p.xy=rot(angle.z)*p.xy;
   return p;
 }
 void main(){
   N=turn(normal);
   vec3 eye=vec3(0.,1.537,0.);
   vec3 p=position*(chain>.5?1.:1.12)-eye;
   if(chain>.5){
     // Undo the Blender right-hand link pose, then align it with the moving strand.
     p.xy-=1.3*vec2(cos(.39),sin(.39));
     p.xy=rot(-.83)*p.xy-vec2(.57,0.);
     vec3 n=normal;
     n.xy=rot(-.83)*n.xy;
     p.yz=rot(.58+linkPose.y)*p.yz;
     n.yz=rot(.58+linkPose.y)*n.yz;
     p.xy=rot(linkPose.x)*p.xy;
     n.xy=rot(linkPose.x)*n.xy;
     p*=linkPose.z;
     // Align the links with the through-bore.
     p.xy+=joint;
     p.xz=rot(.21)*p.xz;
     n.xz=rot(.21)*n.xz;
     N=turn(n);
   }
   float weight=chain>.5?1.-smoothstep(1.,3.2,abs(p.x)):1.;
   p=mix(p,turn(p),weight)+eye;

   mat2 camera=rot(angle.y);
   p.xz=mix(p.xz,camera*p.xz,weight);
   N.xz=camera*N.xz;
   depth=p.z;plane=p.xy;
   gl_Position=vec4(p.x*framing.x+framing.y,(p.y-.713)/3.10,-p.z/16.,1.);
 }`);
 shader(gl.FRAGMENT_SHADER,`
 precision highp float; uniform float chain;
 varying vec3 N;
 varying float depth; varying vec2 plane;
 void main(){
   vec3 n=normalize(N);
   vec3 r=reflect(vec3(0.,0.,-1.),n);
   float x=r.x,y=-r.y,d=r.z;
   // Studio reflections: broad overhead panel and narrow side strips.
   float band=y+.27*x+.13*sin(plane.x*1.8+3.*x);
   float rim=pow(clamp(1.-n.z,0.,1.),3.);
   float chrome=.105+.36*smoothstep(.11,.52,-band)
     +.83*exp(-abs(band+.11)*12.)+.76*exp(-abs(band-.56)*13.)
     +.65*exp(-abs(x-.51*d+.13)*8.)+.47*rim;
   float light=chrome;
   if(chain<-.5){
     float grain=fract(sin(dot(floor(plane*vec2(30.,440.)),vec2(12.9898,78.233)))*43758.545);
     light=.18+.39*chrome+.26*smoothstep(-.32,.45,n.y)+.038*grain;
     light*=.46+.54*smoothstep(.23,.4,abs(depth)+abs(plane.y-2.98));
     if(plane.y<2.47) light=.07+.78*chrome; else light*=1.-.48*smoothstep(.49,.61,abs(plane.x))*(1.-smoothstep(.30,.45,depth));
   }else if(chain<.5){
     float s=plane.y-.52*plane.x+.72*x;
     float soft=.69+.18*cos(2.34*s-1.75)+.065*sin(3.5*plane.x+.7*x)
       +.28*exp(-abs(s-1.88)*3.)+.10*exp(-abs(s+1.82)*3.);
     float grain=fract(sin(dot(floor(plane*vec2(8.,310.)),vec2(12.9898,78.233)))*43758.545);
     light=mix(chrome,soft+.036*(grain-.5),smoothstep(.86,.998,n.z));
     light*=.99-.26*exp(-length((plane-vec2(0.,1.54))*vec2(3.,6.)));
   }
   vec3 silver=mix(vec3(.70,.81,1.),vec3(1.,.995,.99),smoothstep(.12,1.,light));
   silver+=vec3(.10,.08,.34)*abs(n.x)+vec3(-.18,.03,.10)*max(0.,-n.x);
   float opacity=chain>.5?mix(.91,mix(.105,.175,step(0.,plane.x)),smoothstep(.8,3.45,abs(plane.x))):1.;
   gl_FragColor=vec4(silver*min(1.,light)*opacity,opacity);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
 const framing=gl.getUniformLocation(program,'framing');
 const stage=c.closest('.hero');
 let leftCount=5,rightCount=5;
 const angle=gl.getUniformLocation(program,'angle');
 const rollLoc=gl.getUniformLocation(program,'roll'),chainLoc=gl.getUniformLocation(program,'chain');
 const pose=gl.getUniformLocation(program,'linkPose');
 const joint=gl.getUniformLocation(program,'joint');
 const attrs=['position','normal'].map(name=>gl.getAttribLocation(program,name));
 const meshes=await Promise.all(['chain-pendant','emblem-official','steel-lock11'].map(async name=>{
  let raw
  for(let attempt=0;attempt<3;attempt++){
   try{
    const response=await fetch('/'+name+'.bin');
  if(!response.ok)throw Error(name);
    raw=await response.arrayBuffer();
    break;
   }catch(error){
    if(attempt===2)throw error;
    await new Promise(resolve=>setTimeout(resolve,350*(attempt+1)));
   }
  }
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  if(name.startsWith('chain-')){
   const vertexBytes=new DataView(raw).getUint32(0,true);
   gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(raw,4,vertexBytes),gl.STATIC_DRAW);
   const indices=gl.createBuffer();
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);
   const faces=new Uint16Array(raw,4+vertexBytes);
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,faces,gl.STATIC_DRAW);
   return {buffer,indices,count:faces.length};
  }
  gl.bufferData(gl.ARRAY_BUFFER,raw,gl.STATIC_DRAW);
  return {buffer,count:raw.byteLength/24};
 }));
 function drawMesh(mesh,rx,ry,rz,bend=0){
  gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buffer);
  attrs.forEach((loc,i)=>{gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,24,i*12)});
  gl.uniform3f(angle,rx,ry,rz);
  gl.uniform1f(rollLoc,0);gl.uniform2f(joint,0,0);
  gl.uniform1f(chainLoc,mesh.indices?1:mesh===meshes[2]?-1:0);
  if(mesh.indices){
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.indices);
   // Uniform arc-length spacing along a catenary. Orient each rigid link
   // along its chord so its two contact points coincide with its neighbours.
   const count=mesh.count/4;
   const beat=t/1.14, step=Math.floor(beat);
   const phase=beat-step-.32*Math.sin(2*Math.PI*beat)/(2*Math.PI);
   const pitch=.84;
   const path=s=>{
    // Shallow rise at each shoulder, then a level run past the viewport.
    const d=Math.max(0,Math.abs(s)-.76);
    const rise=1-Math.exp(-.43*d*d);
    return [s-Math.sign(s)*.032*rise,1.444+.435*rise];
   };
   for(let i=-leftCount;i<=rightCount;i++){
    const s=(i+phase)*pitch;
    const [ax,ay]=path(s),[bx,by]=path(s+pitch);
    const slope=Math.atan2(by-ay,bx-ax);
    const twist=(((i-step)&1)?1.01:1.01-Math.PI/2)+.055*Math.sin(s+.5+follow);
    gl.uniform2f(joint,(ax+bx)/2,(ay+by)/2);
    gl.uniform4f(pose,slope,twist,.715,0);
    gl.uniform1f(rollLoc,bend*.18);
    gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,6*count);
   }
  }else gl.drawArrays(gl.TRIANGLES,0,mesh.count);
 }
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let swing=0,speed=0,follow=0;
 let tx=0,ty=0,x=0,y=0,t=0,prev=0,frame=0,visible=true;
 const sensor=window.DeviceOrientationEvent;
 let neutral=null,usingTilt=false,permissionButton;
 let pitchSwing=0,pitchSpeed=0,pitchFollow=0,ax=0,az=0;
 const screenAngle=()=>((screen.orientation?.angle??window.orientation??0)*Math.PI/180);
 function resetTilt(){
  neutral=null;usingTilt=false;tx=ty=ax=az=0;
  pitchSwing=pitchSpeed=pitchFollow=0;
 }
 function orient({beta,gamma}){
  if(reduce.matches||document.hidden||!visible||!Number.isFinite(beta)||!Number.isFinite(gamma))return;
  permissionButton?.remove();
  const rad=Math.PI/180,b=beta*rad,g=gamma*rad,a=screenAngle();
  const right=Math.sin(g)*Math.cos(b),down=Math.sin(b);
  const horizontal=right*Math.cos(a)+down*Math.sin(a);
  const pitch=Math.atan2(down*Math.cos(a)-right*Math.sin(a),Math.cos(g)*Math.cos(b));
  if(!neutral||neutral.a!==a)neutral={horizontal,pitch,a};
  usingTilt=true;
  const soft=v=>Math.sign(v)*Math.max(0,Math.abs(v)-.012);
  tx=-.38*Math.tanh(soft(horizontal-neutral.horizontal)*2.65);
  ty=.46*Math.tanh(soft(Math.sin(pitch-neutral.pitch))*2.45);
 }
 function motion({acceleration:v}){
  if(!v||!usingTilt||!visible||document.hidden||reduce.matches)return;
  const a=screenAngle(),lateral=v.x*Math.cos(a)-v.y*Math.sin(a);
  // Only linear acceleration, with a small dead zone for sensor noise.
  const impulse=n=>Number.isFinite(n)&&Math.abs(n)>.22?Math.tanh(n/3):0;
  ax=.11*impulse(lateral);az=-.14*impulse(v.z);
 }
 if(sensor&&isSecureContext&&navigator.maxTouchPoints>0){
  const listen=()=>{
   window.addEventListener('deviceorientation',orient);
   window.addEventListener('devicemotion',motion);
  };
  listen();
  if(typeof sensor.requestPermission==='function'){
   const button=permissionButton=document.createElement('button');
   button.type='button';
   button.textContent=({ko:'탭하여 기울기 켜기',ja:'タップで傾き効果をオン'})[document.documentElement.lang]||'Tap to enable tilt';
   button.style.cssText='position:absolute;inset:0;z-index:2;display:flex;align-items:flex-end;justify-content:center;padding:0 0 6px;color:#d2e2fc;font-size:12px;background:none';
   async function enable(tapped){
    if(reduce.matches||usingTilt)return;
    try{
     const result=await sensor.requestPermission();
     if(result==='granted'){button.remove();listen();return}
     if(tapped){button.remove();return}
    }catch{ /* A first-time grant requires a user gesture. */ }
    if(!usingTilt&&!reduce.matches&&!tapped)box.append(button);
   }
   button.onclick=()=>enable(true);
   reduce.addEventListener('change',()=>{if(reduce.matches)button.remove();else enable(false)});
   enable(false);
  }
  document.addEventListener('visibilitychange',resetTilt);
  reduce.addEventListener('change',resetTilt);
 }
 hero.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||usingTilt||reduce.matches)return;
  const rect=hero.getBoundingClientRect();
  const center=box.getBoundingClientRect();
  tx=.16*Math.tanh((e.clientX-center.left-center.width/2)/(center.width*.48));ty=((e.clientY-rect.top)/rect.height-.5)*.26;
 });
 hero.addEventListener('pointerleave',()=>{if(!usingTilt)tx=ty=0});
 function render(now){
  frame=0;
  if(!visible||document.hidden||gl.isContextLost())return;
  const elapsed=prev?Math.min(.25,(now-prev)/1000):0;const dt=Math.min(.05,elapsed);prev=now;
  if(!reduce.matches){
   t+=elapsed;const fade=1-Math.exp(-dt*4);
   x+=(tx-x)*fade;y+=(ty-y)*fade;
   // Damped pendulum with a slower response at the chain joints.
   speed+=((tx+ax-swing)*40-speed*(usingTilt?5.5:4.35))*dt;
   pitchSpeed+=((ty+az-pitchSwing)*46-pitchSpeed*6.2)*dt;
   pitchSwing+=pitchSpeed*dt;
   pitchFollow+=(pitchSwing-pitchFollow)*(1-Math.exp(-5*dt));
   ax*=Math.exp(-8*dt);az*=Math.exp(-8*dt);
   swing+=speed*dt;
   follow+=(swing-follow)*(1-Math.exp(-5*dt));
  }else{tx=ty=x=y=t=swing=speed=follow=0}
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const orbit=.078*Math.sin(t*Math.PI/1.32)+x*.42;
  const drift=.012*Math.sin(t*Math.PI/1.32);
  const tilt=.10*swing+.12*follow+drift*.5+(usingTilt ? .19*follow:0);
  const hinge=usingTilt ? pitchFollow*.42 : y*.4;
  drawMesh(meshes[0],hinge,orbit,tilt,-tilt*1.9+speed*.025);
  drawMesh(meshes[2],hinge,orbit,tilt);
  drawMesh(meshes[1],usingTilt ? pitchSwing*.84 : hinge,orbit,drift+.75*swing);
  box.classList.add('live');
  if(!reduce.matches)start();
 }
 function start(){if(!frame)frame=requestAnimationFrame(render)}
 function layout(){
  const rect=box.getBoundingClientRect(), bounds=stage.getBoundingClientRect();
  if(!rect.width||!bounds.width)return;
  const left=rect.left-bounds.left, center=left+rect.width/2;
  const density=Math.min(2,Math.max(1.5,devicePixelRatio),3600/bounds.width);
  c.style.cssText='pointer-events:none;left:'+(-left)+'px;width:'+bounds.width+'px;filter:none';
  c.width=Math.round(bounds.width*density);c.height=Math.round(rect.width*density);
  gl.viewport(0,0,c.width,c.height);
  gl.uniform2f(framing,rect.width/(3.1*bounds.width),2*center/bounds.width-1);
  const linksPerPixel=6.2/(rect.width*.84*Math.cos(.21));
  leftCount=Math.ceil(center*linksPerPixel)+3;
  rightCount=Math.ceil((bounds.width-center)*linksPerPixel)+3;
  start();
 }
 const resize=new ResizeObserver(layout);resize.observe(box);resize.observe(stage);
 layout();
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)start();else resetTilt()}).observe(box);
 document.addEventListener('visibilitychange',start);reduce.addEventListener('change',start);
 c.addEventListener('webglcontextlost',()=>box.classList.remove('live'));
})().catch(error=>console.warn("3D preview unavailable",error));
