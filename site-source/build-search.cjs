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
 const image=abs(img?.getAttribute('src')||'/guild-06658.jpg')
 if(img&&route!==''){img.removeAttribute('loading');img.setAttribute('fetchpriority','high')}
 add('link',{rel:'canonical',href:url})
 if(!one('link[rel=icon]'))add('link',{rel:'icon',href:'/mark.png'})
 for(const l of [...langs,'x-default'])add('link',{rel:'alternate',hreflang:l,href:root+(['en','ja'].includes(l)?'/'+l+'/':'/')+route})
 for(const [name,content] of Object.entries({description:desc,robots:group?'noindex,follow':'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1','twitter:card':'summary_large_image','twitter:title':title,'twitter:description':desc,'twitter:image':image}))add('meta',{name,content})
 for(const [property,content] of Object.entries({'og:title':title,'og:description':desc,'og:type':id?'article':'website','og:url':url,'og:site_name':'Anchored','og:locale':locale,'og:image':image}))add('meta',{property,content})
 const org={'@type':'Organization','@id':root+'/#org',name:'Anchored',alternateName:['앵커드','アンカード'],url:root+'/',logo:root+'/mark.png',email:'contact@anchored.kr',sameAs:['https://www.instagram.com/anchored_kr/','https://www.youtube.com/@anchored_kr','https://x.com/anchored_kr']}
 const publisher={'@id':org['@id']},site={'@type':'WebSite','@id':root+'/#website',name:'Anchored',url:root+'/',publisher,inLanguage:langs}
 const item={'@type':id?'Article':route==='news/'||route==='work/'?'CollectionPage':'WebPage','@id':url+'#page',url,name:title,description:desc,inLanguage:lang,image,publisher,isPartOf:{'@id':site['@id']}}
 if(id)Object.assign(item,{headline:one('h1').textContent,author:publisher,mainEntityOfPage:url,articleBody:all('article > p,article section p').map(el=>el.textContent).join('\n')})
 const graph=[org,site,item]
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
