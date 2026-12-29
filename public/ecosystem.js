const get=s=>document.querySelector(s)
const lang=document.documentElement.lang
const pick=(ko,en,ja)=>({ko,en,ja})[lang]
const prefix=lang==='ko'?'':'/'+lang
const route=location.pathname.replace(/^\/(en|ja)(?=\/)/,'')
const go=l=>location.assign((l==='ko'?'':'/'+l)+route+location.hash)
const requested=new URLSearchParams(location.search).get('lang')
if(['en','ja','ko'].includes(requested)&&requested!==lang)go(requested)
localStorage.setItem('anchored.lang',lang)
get('#language').value=lang
get('#language').onchange=e=>go(e.target.value)
const menu=get('#menu')
function show(open){get('nav').classList.toggle('opened',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>show(menu.getAttribute('aria-expanded')==='false')
document.addEventListener('keydown',e=>{if(e.key==='Escape')show(false)})
document.addEventListener('click',e=>{if(!menu.contains(e.target))show(false)})
const form=get('form'),out=get('output'),addr='contact@anchored.kr'
function topic(){
 const i=form.elements.topic.selectedIndex
 get('#question').textContent=pick(['어떤 제품을 한국에서 도입하고 싶으신가요?','원작과 협업 목표를 알려주세요.','관심 분야와 개발 경험을 알려주세요.','관심 있는 프로젝트 유형을 알려주세요.','문의 내용'],['Which product would you like to introduce in Korea?','Tell us about your IP and goals.','What are your interests and development experience?','What kind of projects are you interested in?','Your message'],['韓国で導入したい製品を教えてください。','原作と協業の目的を教えてください。','興味のある分野と開発経験を教えてください。','関心のあるプロジェクトを教えてください。','お問い合わせ内容'])[i]
 get('#who').firstChild.textContent=i===2?pick('이름 또는 활동명','Name or alias','お名前・活動名'):pick('이름 · 소속','Name and organization','お名前・所属')
}
form.onchange=topic
function anchor(){
 const key=location.hash.slice(1)
 const map={why:'/korea/',operations:'/ip/#operations',ipwork:'/ip/',guild:'/community/',meetups:'/community/',camp:'/community/',showcase:'/community/',community:'/community/',sourcing:'#services',onboarding:'#services','game-review':'#services',playtesting:'#services',workshops:'#services'}
 if(key==='operations'&&route==='/korea/')return location.replace('#pilot')
 if(map[key]&&route+location.hash!==map[key])location.replace((map[key].startsWith('/')?prefix:'')+map[key])
}
topic();anchor();window.addEventListener('hashchange',anchor)
function draft(){
 const f=Object.fromEntries(new FormData(form))
 return [pick('[앵커드] ','[Anchored] ','[Anchored] ')+f.topic+(form.elements.topic.selectedIndex===0?pick(' · 20분 상담 요청',' · 20-minute call request',' · 20分の相談希望'):''),[f.who,f.email,f.goal,f.url,f.time].filter(Boolean).join('\n\n')]
}
form.onsubmit=e=>{e.preventDefault();const [s,b]=draft();out.textContent=pick('이메일 앱에서 보내기를 눌러야 접수됩니다.','Send the draft in your email app to submit your inquiry.','メールアプリで送信を押してください。');location.href='mailto:'+addr+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b)}
const toast=document.createElement('div')
toast.className='copy-toast'
toast.setAttribute('role','status')
document.body.append(toast)
let toastTimer
function showCopied(){
 clearTimeout(toastTimer)
 toast.textContent=pick('복사했습니다.','Copied.','コピーしました。')
 toast.classList.add('visible')
 toastTimer=setTimeout(()=>{
  toast.classList.remove('visible')
  toast.textContent=''
 },2200)
}
async function copy(t){try{await navigator.clipboard.writeText(t);showCopied()}catch{window.prompt(pick('직접 복사해 주세요.','Copy this text.','コピーしてください。'),t)}}
get('#copy').onclick=()=>copy(addr)
get('#draft').onclick=()=>copy(draft().join('\n\n'))
function rollStat(target){
 const value=target.textContent
 const reels=document.createElement('span')
 reels.setAttribute('aria-hidden','true')
 const animations=[]
 let index=0
 for(const char of value){
  if(!/[0-9]/.test(char)){reels.append(char);continue}
  const slot=document.createElement('span')
  slot.style.cssText='display:inline-block;position:relative;vertical-align:bottom;overflow:hidden'
  const guide=document.createElement('span')
  guide.style.visibility='hidden'
  guide.textContent=char
  const strip=document.createElement('span')
  strip.style.cssText='position:absolute;inset:0;display:block;text-align:center'
  const steps=Number(char)+(index?10:0)
  for(let i=0;i<=steps;i++){
   const digit=document.createElement('span')
   digit.style.cssText='display:block;height:100%'
   digit.textContent=i%10
   strip.append(digit)
  }
  slot.append(guide,strip)
  reels.append(slot)
  animations.push(strip.animate([{transform:'translateY(0)'},{transform:'translateY(-'+steps*100+'%)'}],{
   duration:value.length===1?1350:1150+index*115,
   easing:value.length===1?'cubic-bezier(.24,.35,.32,1)':'cubic-bezier(.19,.59,.22,1)',fill:'both'
  }))
  index++
 }
 target.setAttribute('aria-label',value)
 target.replaceChildren(reels)
 Promise.allSettled(animations.map(a=>a.finished)).then(()=>{
   target.textContent=value
   target.removeAttribute('aria-label')
 })
}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const io=new IntersectionObserver(entries=>entries.forEach(({target, isIntersecting})=>{
 if(!isIntersecting)return
 io.unobserve(target)
 if(!target.matches('.stats strong'))target.animate([{opacity:.3,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:580,easing:'ease-out'})
 else rollStat(target)
 }),{rootMargin:'0px 0px -5%'})
 document.querySelectorAll('section h2,.tiles,.rows2>div,.stats strong').forEach(el=>io.observe(el))
}
const adoptionPath=get('.adoption')
if(adoptionPath){
 const revealPath=new IntersectionObserver(([entry],observer)=>{
  if(entry.isIntersecting){entry.target.classList.add('in-view');observer.disconnect()}
 })
 revealPath.observe(adoptionPath)
}
const reelToggle=get('.reelbar button')
if(reelToggle)reelToggle.onclick=()=>{
 const paused=get('.film').classList.toggle('paused')
 reelToggle.textContent=paused?'▶':'Ⅱ'
 reelToggle.setAttribute('aria-label',paused?pick('자동 이동 재생','Resume scrolling','自動スクロールを再開'):pick('자동 이동 일시 정지','Pause scrolling','自動スクロールを停止'))
}
