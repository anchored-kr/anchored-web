const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright')
const copy=require('./search-copy.json'),root='https://anchored.kr',langs=['ko','en','ja']
const groups={'전체':'','프레스':'press','게임':'games','밋업':'meetups','길드·캠프':'guild'}
const save=(file,data)=>{fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,data)}
const read=f=>fs.readFileSync(f,'utf8')
const prefix=l=>l==='ko'?'/':'/'+l+'/'
const urls=[],assets=new Set(),links=new Set()
async function build(){
const browser=await chromium.launch()
try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e)))
 // Offline rendering. Only execute the site's news scripts, never load external content.
 await page.route('**/*',r=>{
  const u=new URL(r.request().url()),name=u.pathname.slice(1)
  if(u.origin!==root)return r.abort()
  if(name==='news.html')return r.fulfill({contentType:'text/html',body:read('../journal-source.html')})
  if(['news.js','article-locales.js','translations.js','stories.js'].includes(name))return r.fulfill({contentType:'text/javascript',body:read(name)})
  if(!name)return r.fulfill({contentType:'text/html',body:'<!doctype html><body></body>'})
  return r.abort()
 })
 for(const [idx,lang] of langs.entries()){
 const base=prefix(lang)
 await page.goto(root+'/news.html?lang='+lang)
 const posts=await page.evaluate(()=>Array.from(document.querySelectorAll('.rows a:not(.press-item)'),a=>new URL(a.href).searchParams.get('post')))
 if(posts.length<15||posts.some(p=>!p||!/^[a-z0-9-]+$/.test(p)))throw Error(JSON.stringify(posts))
 const jobs=Object.keys(copy).filter(k=>k!=='news/').map(route=>({route}))
 jobs.push({route:'news/'},...posts.map(id=>({route:'news/'+id+'/',id})),...Object.entries(groups).filter(([,v])=>v).map(([group,v])=>({route:'news/category/'+v+'/',group})))
 for(const {route,id,group} of jobs){
 const journal=route.startsWith('news/'),local=base+route
 if(journal)await page.goto(root+'/news.html?'+new URLSearchParams({lang,...(id?{post:id}:group?{group}:{})}),{waitUntil:'domcontentloaded'})
 else await page.goto(root+'/')
 if(errors.length)throw Error(route+errors)
 const input=journal?'':read(local.slice(1)+'index.html')
 const result=await page.evaluate(({input,root,route,local,base,id,group,lang,idx,groups,meta,langs,homeScript})=>{
 const doc=input?new DOMParser().parseFromString(input,'text/html'):document
 const all=s=>Array.from(doc.querySelectorAll(s)),one=s=>doc.querySelector(s)
 if(!input){
  all('script').forEach(el=>el.remove())
  const script=doc.createElement('script');script.src='/journal-nav.js';doc.body.append(script)
  one('select.languages option[value="'+lang+'"]').setAttribute('selected','')
  if(group)one('h1').textContent+=' · '+one('.filters [aria-current]').firstChild.textContent.trim()
 }else if(route===''){
  // Render the home news teasers in the build document without running WebGL.
  document.documentElement.lang=lang
  document.body.innerHTML='<div id="updates"></div><div class="reelbar"><button></button></div>'
  Function(homeScript)()
  one('#updates').innerHTML=document.querySelector('#updates').innerHTML
  one('script[src*="news.js"]').remove()
 }
 const abs=v=>new URL(v,root+'/').href
 for(const a of all('a[href]')){
  let v=a.getAttribute('href')
  if(v.startsWith('#'))continue
  const u=new URL(v,location.href)
  if(u.origin!==root)continue
  if(u.pathname.startsWith('/projects/')){a.setAttribute('href',u.pathname.replace(/\/?$/,'/'));continue}
  if(u.pathname==='/news.html'){
    const post=u.searchParams.get('post'),cat=groups[u.searchParams.get('group')]
    a.setAttribute('href',base+'news/'+(post?post+'/':cat?'category/'+cat+'/':''))
  }else if(!v.startsWith('http'))a.setAttribute('href',u.pathname+u.search+u.hash)
 }
 for(const el of all('img[src],source[src],video[poster],link[rel="stylesheet"]')){
  const attr=el.matches('link')?'href':el.matches('video')?'poster':'src'
  el.setAttribute(attr,el.getAttribute(attr).replace(/^(?!\/|https?:)/,'/'))
 }
 const title=meta?.[0]||one('h1').textContent.trim()+' | '+['앵커드','Anchored','アンカード'][idx]
 const desc=meta?.[1]||one('article > p')?.textContent.trim()||title
 if(!one('h1')||!desc||!title||doc.body.textContent.includes('undefined'))throw Error(route)
 doc.title=title
 const add=(tag,attrs)=>{const el=doc.createElement(tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);doc.head.append(el);return el}
 const url=root+local,locale=['ko_KR','en_US','ja_JP'][idx]
 const img=one('article figure img,.intro img,.mosaic img,.rows img')
 const image=route===''?root+'/anchored-share.jpg':abs(img?.getAttribute('src')||'/guild-06658.jpg')
 if(img&&route!==''){img.removeAttribute('loading');img.setAttribute('fetchpriority','high')}
 add('link',{rel:'canonical',href:url})
 if(local==='/')add('meta',{name:'naver-site-verification',content:'c87e910763907c6cb3037002c8e9123a16b421b6'})
 if(local==='/')add('meta',{name:'google-site-verification',content:'m8WUlUZk5D--wv7EAb7Wbw3rhxxqQxKWF0g8g8_SGj8'})
 if(!one('link[rel=icon]'))add('link',{rel:'icon',href:'/mark.png'})
 for(const l of [...langs,'x-default'])add('link',{rel:'alternate',hreflang:l,href:root+(['en','ja'].includes(l)?'/'+l+'/':'/')+route})
 for(const [name,content] of Object.entries({description:desc,robots:group?'noindex,follow':'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1','twitter:card':'summary_large_image','twitter:title':title,'twitter:description':desc,'twitter:image':image}))add('meta',{name,content})
 for(const [property,content] of Object.entries({'og:title':title,'og:description':desc,'og:type':id?'article':'website','og:url':url,'og:site_name':'Anchored','og:locale':locale,'og:image':image}))add('meta',{property,content})
 if(route===''){
 const alt=['앵커드의 금속 닻과 체인, ANCHORED 로고','Anchored metal anchor, chain and wordmark','アンカードの金属の錨とチェーン、ANCHOREDロゴ'][idx]
 for(const [property,content] of Object.entries({'og:image:width':'1200','og:image:height':'630','og:image:type':'image/jpeg','og:image:alt':alt}))add('meta',{property,content})
 add('meta',{name:'twitter:image:alt',content:alt})
 }
 const org={'@type':'Organization','@id':root+'/#org',name:'Anchored',alternateName:['앵커드','アンカード'],url:root+'/',logo:root+'/mark.png',email:'contact@anchored.kr',sameAs:['https://www.instagram.com/anchored_kr/','https://www.youtube.com/@anchored_kr','https://x.com/anchored_kr']}
 const publisher={'@id':org['@id']},site={'@type':'WebSite','@id':root+'/#website',name:'Anchored',url:root+'/',publisher,inLanguage:langs}
 const item={'@type':id?'Article':route==='news/'||route==='work/'?'CollectionPage':'WebPage','@id':url+'#page',url,name:title,description:desc,inLanguage:lang,image,publisher,isPartOf:{'@id':site['@id']}}
 if(id)Object.assign(item,{headline:one('h1').textContent,author:publisher,mainEntityOfPage:url,articleBody:all('article > p,article section p').map(el=>el.textContent).join('\n')})
 const graph=[org,site,item]
 if(!route){
   const primary={'@type':'ImageObject','@id':url+'#primaryimage',url:image,contentUrl:image,width:1200,height:630}
   item.primaryImageOfPage={'@id':primary['@id']}
   item.thumbnailUrl=image
   graph.push(primary)
 }
 if(['korea/','ip/'].includes(route)){
 const service={'@type':'Service','@id':url+'#service',name:title.split(' | ')[0],description:desc,provider:publisher,url}
 graph.push(service);item.mainEntity={'@id':service['@id']}
 }
 if(route){
 const crumbs=[[['홈','Home','ホーム'][idx],root+base]]
 if(id||group)crumbs.push([['소식','News','ニュース'][idx],root+base+'news/'])
 crumbs.push([title.split(' | ')[0],url])
 graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,item],n)=>({'@type':'ListItem',position:n+1,name,item}))})
 }
 add('script',{type:'application/ld+json'}).textContent=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
 if(id==='speed-obby'){
 const t=(...a)=>a[idx]
 const sections=all('article section')
 const chart=(title,rows,foot)=>{
 const box=doc.createElement('div')
 box.className='so42'
 box.innerHTML='<strong>'+title+'</strong>'+rows.map(([name,val,num],i)=>`<div><span>${name}</span><i><b style="width:${Math.abs(num)}%;background:${num<0?'#3574ef':'#9861d4'}"></b></i><em>${val}</em></div>`).join('')+'<small>'+foot+'</small>'
 return box
 }
 const style=doc.createElement('style')
 style.textContent='.so42{background:#eff4fb;color:#132340;border-radius:20px;padding:clamp(16px,4vw,34px);margin:26px 0;line-height:1.55}.so42 strong{display:block;font-size:19px;margin:0 0 20px}.so42 div{display:grid;grid-template-columns:minmax(60px,20%) 1fr 78px;gap:8px;align-items:center;font:600 clamp(13px,2vw,15px)/1.6 system-ui;margin:12px 0}.so42 i,.so42 b{display:block;border-radius:8px;height:10px;background:#dce4f2}.so42 em{text-align:right;font-style:normal;font-variant-numeric:tabular-nums}.so42 small{display:block;margin:20px 0 0;color:#485a74;font-size:14px}'
 doc.head.append(style)
 sections[3].append(chart(t('광고 소재별 클릭률','Click-through rate by ad','広告別クリック率'),[['A','2.03%',-81.2],['B','2.20%',88]],t('A는 캐릭터 두 명, B는 한 명과 속도선을 강조했습니다. 차이는 0.17%p입니다.','A featured two characters. B used one character and speed lines. The gap was 0.17 percentage points.','Aは2人のキャラクター、Bは1人とスピード線。差は0.17ポイントでした。')))
 const last=sections[5]
 last.querySelector('p').textContent=last.querySelector('p').textContent.replace('4월 19일부터 5월 2일까지','4월 27일부터 5월 2일까지').replace('April 19','April 27').replace('4月19日','4月27日')
 last.append(chart(t('4월 26일 패치 전후 이탈률 변화','Drop-off change after the April 26 patch','4月26日の調整前後の離脱率の変化'),[[10,-2.96],[15,1.8],[17,3.89],[19,-.74],[26,-1.42]].map(([n,v])=>['Stage '+n,(v>0?'+':'−')+Math.abs(v).toFixed(2)+' pp',25*v]),t('파란색은 이탈 감소, 보라색은 증가입니다. 5곳 중 3곳에서 이탈률이 낮아졌지만 17단계에서는 3.89%p 높아졌습니다.','Blue shows a decrease and purple an increase. Drop-off fell in three stages but rose 3.89 percentage points at stage 17.','青は離脱率の低下、紫は上昇です。3か所で低下しましたが、ステージ17では3.89ポイント上昇しました。')))
 last.append(chart(t('28 → 29단계 이탈률','Drop-off from stage 28 to 29','ステージ28から29への離脱率'),[[t('변경 전','Before','変更前'),'52.83%',-52.83],[t('변경 후','After','変更後'),'56.67%',56.67]],t('판정 변경 후 3.84%p 상승 · 2026년 4월 27일~5월 2일 기준','Up 3.84 percentage points after the rule change · April 27–May 2, 2026','判定変更後に3.84ポイント上昇 · 2026年4月27日〜5月2日')))
 }
 const recaps={meet26:'Da_Gq6mqOxI',meet25:'1rEJD2MqAs8',meet24:'7q1g67wwx7Y',meet23:'nJKsp5X2Hak'}
 const hub=route==='community/'
 if(hub||recaps[id]){
 const label=['밋업 스케치','Meetup highlights','ミートアップのダイジェスト'][idx]
 const block=doc.createElement('div')
 block.className='meetup-recaps'
 block.innerHTML='<h3>'+label+'</h3>'+Object.entries(recaps).filter(([key])=>hub||key===id).map(([key,code],i)=>{
 const year='20'+key.slice(-2)
 return '<details name="meetup-video" '+(!i?'open':'')+'><summary>'+year+'　<span>▶</span></summary><iframe loading="lazy" title="'+year+' '+label+'" src="https://www.youtube-nocookie.com/embed/'+code+'" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><a href="https://www.youtube.com/watch?v='+code+'" target="_blank" rel="noopener">'+year+' · YouTube ↗</a></details>'
 }).join('')
 const style=doc.createElement('style')
 style.textContent='.meetup-recaps{max-width:920px;margin:48px auto;color:inherit}.meetup-recaps h3{font-size:clamp(23px,3vw,34px);margin:0 0 20px}.meetup-recaps details{border-top:1px solid #899abd55}.meetup-recaps summary{display:flex;justify-content:space-between;padding:16px 0;font-size:19px;font-weight:750;cursor:pointer}.meetup-recaps summary::-webkit-details-marker{display:none}.meetup-recaps summary span{color:#5676ff;font-size:14px}.meetup-recaps details[open] span{transform:rotate(90deg)}.meetup-recaps iframe{display:block;width:100%;aspect-ratio:16/9;border:0;border-radius:16px;background:#081221}.meetup-recaps details a{display:block;text-align:right;margin:12px 0 20px;font-size:14px}'
 doc.head.append(style)
 if(hub)one('.year-film').after(block)
 else one('article section').before(block)
 }
 return {html:'<!doctype html>'+doc.documentElement.outerHTML,assets:all('img[src],video[poster],source[src],script[src],link[rel=stylesheet],link[rel=icon]').map(e=>e.getAttribute('src')||e.getAttribute('poster')||e.getAttribute('href')),links:all('a[href^="/"]').map(a=>a.getAttribute('href'))}
 },{input,root,route,local,base,id,group,lang,idx,groups,meta:copy[route]?.[idx],langs,homeScript:route?'':read('news.js')})
 save(local.slice(1)+'index.html',result.html)
 if(!route)assets.add('/anchored-share.jpg')
 for(const a of result.assets)assets.add(a.split('?')[0])
 for(const a of result.links)links.add(a.split(/[?#]/)[0])
 if(!group)urls.push(root+local)
 }
 }
 }finally{await browser.close()}
 const missing=[...assets,...links].filter(a=>!a.startsWith('/projects/')&&a.startsWith('/')&&!fs.existsSync(decodeURI(a.slice(1))+(a.endsWith('/')?'index.html':'')))
 if(missing.length)throw Error('Missing '+missing.join(','))
 save('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'<url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>')
 save('../web-assets.json',JSON.stringify([...assets].sort(),null,2))
 console.log(urls.length+' indexable pages, '+assets.size+' referenced assets')
}
build().catch(e=>{console.error(e);process.exitCode=1})
