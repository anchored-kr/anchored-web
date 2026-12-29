const channels = {'문의　contact@anchored.kr':'mailto:contact@anchored.kr',Instagram:'https://www.instagram.com/anchored_kr/',YouTube:'https://www.youtube.com/@anchored_kr',X:'https://x.com/anchored_kr','대표 LinkedIn':'https://www.linkedin.com/in/inwoobaek/'}
const links = obj => Object.entries(obj).map(([name,url])=>`<a href="${url}" ${url.startsWith('https')?'target="_blank" rel="noopener"':''}>${name} ↗</a>`).join('')
if(document.body.matches('.journal'))document.querySelector('.channels').innerHTML=links(channels)
if(!document.body.matches('.journal')){
 for(const el of document.querySelectorAll('.meetup,.school-record,.spot,.play-grid figure')){
   const link=el.querySelector('a[href^="news.html"]')
   if(link) el.onclick=e=>{if(!e.target.closest('a')&&!getSelection().toString())link.click()}
 }
}
{
const project=id=>({'앵커드 프로젝트 소개':'https://anchored.kr/projects/'+id})
const entries=[
['table-flip','2026.12','출시','운동으로 힘을 키워 밥상을 뒤집는 +1 Table Flip 출시','archive/tfPlay.webp','운동으로 힘을 쌓고, 지금보다 더 큰 밥상에 도전합니다. 다음 밥상을 뒤집는 순간이 곧 캐릭터의 성장을 확인하는 순간입니다.','출시 후에는 플레이 데이터를 바탕으로 단계별 성장 속도를 조정했습니다. 같은 운동을 얼마나 반복해야 다음 밥상으로 넘어갈 수 있는지가 운영의 핵심이었습니다.',project('table-flip')],
['korean-bbq-tycoon','2026.10','출시','골목 스튜디오의 첫 게임, Korean BBQ Tycoon 출시','archive/bbSnow.webp','플레이어가 고깃집 사장이 됩니다. 손님을 맞고 고기를 구워 내면서 작은 식당을 더 큰 가게로 키워 갑니다.','가게를 키운 뒤에도 다시 방문할 이유를 만들기 위해 시즌 이벤트와 정기 업데이트를 이어갑니다. 디스코드에서는 플레이어와 직접 이야기를 나눕니다.',project('korean-bbq-tycoon')],
['meet26','2026.02.28','밋업','라인게임즈 카페에서 만난 한국 로블록스 개발자들','guild-06658.jpg guild-01623.jpg guild-06823.jpg','현장 참석자는 지난해 96명에서 올해 134명으로 약 40% 늘었습니다. 2월 28일 오후 2시부터 8시까지 서울 강남 라인게임즈 카페에서 한국 로블록스 개발자 밋업을 열었습니다.','무대에서는 발표자가 화면을 띄우고 개발 경험을 소개했습니다. 발표가 끝난 뒤에는 테이블마다 작은 대화가 이어졌습니다. 무대와 객석, 개발자들이 마주 앉은 순간을 사진으로 담았습니다.',{'행사 안내':'https://event-us.kr/anchored/event/120390'}],
['school','2026.02.12','캠프','앵커드 스쿨 겨울 캠프, 16명이 만든 여섯 게임','camp-demo.jpg camp-group.jpg activity-school.webp','1월 19일부터 2월 12일까지 4주 동안 참가자 16명이 팀을 이뤄 로블록스 게임 여섯 개를 완성했습니다. 라인게임즈와 로블록스 코리아가 캠프를 지원했습니다.','마지막 날에는 라인게임즈 오피스에서 데모데이를 열었습니다. 참가자들은 각 팀이 만든 게임을 직접 실행해 보여줬습니다. 아래에서 시연 영상과 캠프 모집 당시의 프로그램을 볼 수 있습니다.',{'데모데이 영상 · X':'https://x.com/anchored_kr/status/2022230489168498873','캠프 프로그램':'https://event-us.kr/anchored/event/119381'}],
['meet25','2025.02.27','밋업','2025 한국 로블록스 개발자 밋업 현장','activity-meet25.webp','이날 현장에서 출석을 확인한 참가자는 96명이었습니다. 온라인에서 서로의 작품을 접하던 개발자들이 한자리에 모였습니다. 참가자들이 도착한 순간부터 마지막 무대까지 사진과 영상으로 돌아봅니다.','사진에 담긴 발표부터 참가자들이 서로 인사를 나누는 시간까지, 그날의 분위기를 현장 영상으로 만나보세요.',{'현장 영상 · YouTube':'https://www.youtube.com/watch?v=1rEJD2MqAs8'}],
['build','2024.12.22','이벤트','각자의 맵을 한곳에 모은 크리스마스 파트빌드 챌린지','activity-build.webp','길드 구성원들에게 주어진 주제는 크리스마스였습니다. 로블록스의 기본 조형 요소인 파트를 조합해 각자 크리스마스 맵을 만드는 도전입니다.','작품 접수 기간은 11월 25일부터 12월 18일까지였습니다. 12월 22일 오후 1시에는 각자의 맵을 한곳에서 둘러볼 수 있는 공개 행사를 예고했습니다.'],
['meet24','2024.02.19','밋업','한 장의 단체 사진으로 돌아보는 2024 개발자 밋업','activity-meet24.webp','2023년 여름 첫 만남에 이어 이듬해 겨울에도 로블록스 개발자들이 모였습니다.','이날의 기록으로 참가자들이 함께 찍은 단체 사진을 골랐습니다. 아래 밋업 기록에서 첫해의 프로젝트 발표와 다음 해의 현장 영상도 볼 수 있습니다.'],
["origins", "2021", "길드", "수업이 끝나도 질문은 남았습니다 — 앵커드 길드의 시작", "activity-meet23.webp", "2021년, 앵커드 대표는 초등학생에게 코딩을 가르치며 로블록스를 처음 만났습니다. 수업 시간이 끝나도 각자의 게임을 만들던 학생들에게는 물어볼 것이 남아 있었습니다.", "", {}],
["space-explorers", "2022", "캠프", "국립어린이과학관과 함께한 로블록스 우주탐사대", "archive/space-explorers.jpg", "2022년 앵커드는 국립어린이과학관의 온라인 과학 교육 프로그램 ‘로블록스 우주탐사대’를 진행했습니다. 어린이들이 로블록스에 모여 함께 우주를 탐험하는 수업이었습니다.", "", {"과학관 공식 영상": "https://www.youtube.com/watch?v=QMGyvGXYY5E"}],
["science-awards", "2023.10.21", "이벤트", "국립어린이과학관 메타버스 게임개발자 경진대회 심사와 시상식 진행", "archive/science-awards.jpg", "앵커드 대표는 국립어린이과학관의 메타버스 게임개발자 경진대회에서 어린이들이 만든 게임을 심사하고 2023년 10월 21일 시상식 사회를 맡았습니다.", "", {"과학관 공식 영상": "https://www.youtube.com/watch?v=OB05NI84exk", "교육·경진대회 안내": "https://www.scicenter.or.kr/bbs/board.php?bo_table=member_news&page=391&wr_id=11128"}],
["constellations", "2024.12.14", "캠프", "국립어린이과학관 로블록스 별자리 탐사대, 나만의 별자리를 만들다", "archive/constellations.jpg", "2024년 앵커드는 국립어린이과학관에서 ‘로블록스 별자리 탐사대’를 진행했습니다. 어린이들이 밤하늘에서 별자리를 찾는 법을 배우고 직접 새로운 별자리를 만드는 프로그램입니다.", "", {"과학관 공식 영상": "https://www.youtube.com/watch?v=INId-cZ5iI0"}],
['meet23','2023.07.29','밋업','첫 한국 로블록스 개발자 밋업, 프로젝트를 무대에 올리다','activity-meet23.webp','앵커드 길드의 첫 개발자 밋업에서는 개발자가 직접 프로젝트를 소개했습니다. 발표 화면과 이를 지켜보는 참가자들이 한 프레임에 담겼습니다.','이날 시작한 오프라인 만남은 2024년과 2025년을 지나 2026년 라인게임즈 카페 밋업까지 이어졌습니다.'],
...[
['workshop','개발 워크숍 시리즈','activity-workshop.webp','게임 기획부터 제작까지 동료 개발자와 함께 배우는 길드 프로그램입니다.','워크숍에서는 만들고 싶은 게임의 규칙을 정하고, 아이디어를 플레이 가능한 형태로 옮기는 과정을 다룹니다.'],
['monthly','길드에서 선정한 1월의 월간 작품','activity-monthly.webp activity-pick.webp','월간 작품은 앵커드 길드 구성원이 만든 작업을 선정해 소개하는 프로그램입니다.','1월의 소개 이미지와 선정작을 함께 실었습니다. 이미지를 누르면 원본 크기로 감상할 수 있습니다.'],
['anchored-demo-day','매달 개발 중인 게임을 소개하는 데모데이','camp-demo.jpg', '개발자가 지금 만들고 있는 게임을 직접 시연합니다.','동료 개발자들은 시연을 보고 플레이 경험에 대한 의견을 나눕니다. 발표자는 다음 버전에서 무엇을 바꿀지 고민하는 데 이 의견을 활용할 수 있습니다.',project('anchored-demo-day')],
['fleet','개발팀을 꾸리는 Anchored Fleet','guild-06658.jpg', '길드 개발자들이 팀을 이뤄 로블록스 게임을 제작하는 파트너 프로그램입니다.','참여에 관심이 있다면 포트폴리오와 자신이 맡고 싶은 역할, 함께 만들고 싶은 게임을 적어 앵커드에 보내주세요.',{'개발팀 참여 문의':'mailto:contact@anchored.kr'}]
].map(row=>[row[0],'','길드',...row.slice(1)]),
...[
['gokui','GOKUI','play-gokui.jpg','일본 WACHAJACK의 오리지널 IP를 바탕으로 로블록스 게임을 기획했습니다.','개발 중인 숲과 목조 승강기를 Roblox Studio에서 촬영했습니다. 최종 출시 화면은 달라질 수 있습니다.'],
['anomaly-survival','소맥거핀의 Anomaly Survival, 1~4인 협동 생존 베타 출시','archive/anDoor.webp soma.jpg','소맥거핀 애니메이션의 세계를 친구들과 함께 탐험하는 협동 생존 게임으로 옮겼습니다.','익숙한 장소에 생긴 낯선 변화를 눈여겨보세요. 동료와 함께 이상현상을 찾아내고 살아남는 것이 목표입니다. 현재 출시 후 운영 중입니다.',project('anomaly-survival')],
['pang', '춘천 애니토이페스티벌에서 펼쳐진 빵신TV OX 퀴즈쇼', 'archive/oxHost.jpg', '2026년 10월 4일, 춘천 애니메이션박물관에서 열린 빵신TV 게임쇼에 관객이 로블록스로 참여할 수 있도록 앵커드가 실시간 OX 퀴즈 게임을 제작하고 진행을 지원했습니다.', '',{'춘천시 행사 안내':'https://www.chuncheon.go.kr/happiness/festival-news/?bbsId=BBSMSTR_000000000295&flag=view&nttId=465011','가위바위보 타워':'https://www.roblox.com/games/138653330621379','OX 퀴즈쇼':'https://www.roblox.com/games/82563298378822'}],
['yomi','요미타운, 여러 개발자의 작업을 하나의 도시로 잇다','archive/ySchool.webp','요미타운은 여러 개발자가 각자의 전문 분야를 맡아 구현한 로블록스 도시입니다. 앵커드는 프로젝트 매니저로 참여해 단계별 진행 상황을 점검하고 개발자 간 협업을 조율했습니다.',''], 
['shop','ROLIVE YOUNG 매장 안팎 둘러보기','play-shop.jpg play-inside.jpg','한국의 뷰티 매장을 로블록스 안에 구현했습니다.','첫 화면에서는 거리에서 바라본 건물 전체를, 두 번째 화면에서는 매장 안의 상품 진열대와 통로를 볼 수 있습니다.'],
['wings','Wings Obby 비행 코스','play-wings.jpg','파란 드래곤 날개를 펼친 캐릭터가 공중 장애물 코스에 진입합니다.','화면 앞쪽의 회전 장애물이 지나가는 순간을 살피며 날아갈 방향과 통과할 타이밍을 정하는 구간입니다.'],
['blast','Blast and Survive 생존 전투','play-blast.jpg','좀비를 피해 살아남는 전투 게임입니다.','탱크 좀비가 다가오고 폭발이 일어나는 순간을 담았습니다. 적의 위치를 확인하면서 빠져나갈 길을 찾아야 합니다.'],
['sauna','휴지찜질방의 휴게실','play-sauna.jpg','한국 찜질방의 휴게 공간을 로블록스 안에 옮겼습니다.','나무 바닥이 이어지는 휴게실에서 찜질방 입구를 바라본 장면입니다.'],
['speed-obby','Speed Obby 1.0.5, 같은 코스를 달리는 친구가 보입니다','archive/soDoor.webp','장애물 코스를 얼마나 빨리 통과할 수 있을까요?','기록 단축에 도전하는 타임어택 게임입니다. 출시 후에는 플레이어의 재방문과 구간별 난이도를 살피며 운영합니다.',project('speed-obby')],
['tribe-conquers-all','TRIBE CONQUERS ALL, 동물 부족 대전으로 재출시','archive/tcLand.webp','동물 부족끼리 맞붙는 대전 게임입니다.','동물과 부족을 테마로 한 게임의 대표 이미지와 프로젝트 소개를 함께 담았습니다.',project('tribe-conquers-all')],
['telum','Telum','archive/teVillage.webp','무기와 지형을 활용하는 대전 게임입니다.','어떤 무기를 들고 어디에서 상대를 만나는지에 따라 전투 방식이 달라집니다.',project('telum')]
].map(([key,...fields])=>[key,...({'pang':['2026.10.04','프로젝트'],'anomaly-survival':['2026.12','베타 출시'],'tribe-conquers-all':['2026.11','재출시'],'speed-obby':['2026.05.17','업데이트']}[key]||['','프로젝트']),...fields])]
// Use publication dates, not the dates of the events being covered.
const press=[
 ['2025.04.09','코리아스타트업포스트','한일 로블록스 크리에이터 육성을 위한 앵커드와 긱아웃의 협약','https://www.kspost.biz/ko-kr/articles/765'],
 ['2025.04.09','스타트업엔','앵커드와 일본 긱아웃, 한일 개발자 육성에 협력','https://www.startupn.kr/news/articleView.html?idxno=51475'],
 ['2025.04.09','벤처스퀘어','앵커드, 일본 긱아웃과 업무협약 체결','https://www.venturesquare.net/964285/'],
 ['2024.04.04','벤처스퀘어','앵커드의 로블록스 공식 이벤트 오거나이저·커뮤니티 앰배서더 선정 소식','https://www.venturesquare.net/919948/'],
 ['2024.04.04','스타트업엔','로블록스 한국 커뮤니티 활동에 참여하는 앵커드','https://www.startupn.kr/news/articleView.html?idxno=45188'],
 ['2024.04.04','게임포커스','앵커드, 로블록스 이벤트 운영과 커뮤니티 앰배서더 활동','https://gamefocus.co.kr/detail.php?number=150912']
]
if(document.body.matches('.journal')){
 for(const [date,source,headline,url] of press)entries.push([url,date,'프레스',headline,'',source])
}
entries.sort((a,b)=>b[1].localeCompare(a[1]))
const main=document.querySelector('main')
const entry=entries.find(e=>e[0]===new URLSearchParams(location.search).get('post'))
function cards(rows){
 if(document.body.matches('.journal'))return '<div class="stories rows">'+rows.map(([id,date,type,title,images,intro])=>type==='프레스'?`<a class="press-item" href="${id}" target="_blank" rel="noopener"><span class="stamp"><time datetime="${date.replaceAll('.','-')}">${date}</time><b>프레스</b></span><div class="brief"><h3>${title}</h3></div><strong>${intro}</strong><span aria-hidden="true">↗</span></a>`:`<a href="news.html?post=${id}"><span class="stamp">${date?'<time datetime="'+date.replaceAll('.','-')+'">'+date+'</time>':''}<b>${type}</b></span><div class="brief"><h3>${title}</h3><p>${intro}</p></div><img loading="lazy" src="${images.split(' ')[0]}" alt=""><span aria-hidden="true">↗</span></a>`).join('')+'</div>'
 return '<div class="stories">'+rows.map(([id,date,type,title,images])=>`<a href="news.html?post=${id}"><div class="cover">${images?'<img loading="lazy" src="/'+images.split(' ')[0]+'" alt="">':'ANCHORED GUILD'}</div><small>${type}　${date}</small><h3>${title}</h3></a>`).join('')+'</div>'}
if(!document.body.matches('.journal')){
 const language=document.documentElement.lang
 const newsCol=['en','ja'].indexOf(language)
 const headlines={
  'table-flip':['+1 Table Flip launches on Roblox','+1 Table Flip 公開'],
  'anomaly-survival':['Anomaly Survival enters co-op beta','Anomaly Survival 協力プレイのベータ公開'],
  'tribe-conquers-all':['Tribe Conquers All returns with crowd battles','TRIBE CONQUERS ALL が集団戦で再登場']
 }
 const tags={'출시':['Launch','公開'],'베타 출시':['Beta','ベータ公開'],'재출시':['Relaunch','再公開']}
 document.querySelector('#updates').innerHTML=cards(entries.slice(0,3).map(([id,date,type,title,...rest])=>[id,date,tags[type]?.[newsCol]||type,headlines[id]?.[newsCol]||title,...rest]))
 for(const a of document.querySelectorAll('#updates a'))a.href='/news.html?lang='+language+'&post='+new URL(a.href).searchParams.get('post')

 const film=document.querySelector('.film'), button=document.querySelector('.reelbar button')
 button.onclick=()=>{
   const paused=film.classList.toggle('paused')
   button.textContent=paused?'▶':'Ⅱ'
   button.setAttribute('aria-label',paused?(['Resume scrolling','自動スクロールを再開'][newsCol]||'자동 이동 재생'):(['Pause scrolling','自動スクロールを停止'][newsCol]||'자동 이동 일시 정지'))
 }
}else if(entry){
 const [id,date,type,title,images,intro,body,refs={}]=entry
 document.title=title+' — Anchored'
 main.innerHTML=`<article><a href="news.html">← 소식 전체</a><small>${type}　${date}</small><h1>${title}</h1><p>${intro}</p>${articleBody(id,images,title,refs)}<div class="channels">${links(refs)}</div></article><h2>관련 기록</h2>${cards(entries.filter(e=>e!==entry&&e[2]===type).concat(entries.filter(e=>e!==entry&&e[2]!==type)).slice(0,3))}`
 }else{
 const groups={'전체':entries,'프레스':entries.filter(e=>e[2]==='프레스'),'게임':entries.filter(e=>['출시','재출시','베타 출시','프로젝트','업데이트'].includes(e[2])),'밋업':entries.filter(e=>e[2]==='밋업'),'길드·캠프':entries.filter(e=>['캠프','이벤트','길드'].includes(e[2]))}
 const current=Object.keys(groups).find(k=>k===new URLSearchParams(location.search).get('group'))||'전체'
 const rows=groups[current],records=rows.filter(e=>!e[1])
 main.innerHTML='<small>ANCHORED　 /　 NEWS</small><h1>소식</h1><nav class="filters" aria-label="소식 분류">'+Object.entries(groups).map(([key,list])=>`<a href="?group=${encodeURIComponent(key)}" ${current===key?'aria-current="page"':''}>${key} <sup>${list.length}</sup></a>`).join('')+'</nav>'+cards(rows.filter(e=>e[1]))+(records.length?'<h2>길드와 프로젝트 기록</h2>'+cards(records):'')
 }
}
