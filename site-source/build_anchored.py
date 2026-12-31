from pathlib import Path
import os,re
os.chdir(Path(__file__).parent/'anchored-web')
import json
footer_template='<link rel="stylesheet" href="news.css"><footer><a href="#" aria-label="앵커드 홈"><img width="116" src="anchored.png" alt="Anchored"></a><div class="channels"></div><a href="#">맨 위로 ↑</a></footer><script src="news.js?v=results27"></script>'

nav={'news.html?lang=ko':'소식','community/':'개발자 커뮤니티','korea/':'플랫폼 협력','ip/':'IP 사업','work/':'프로젝트'}
def btn(url,name):return f'<a class="btn" href="{url}">{name} ↗</a>'
def photo(src,alt):return f'<img src="/{src}" alt="{alt}">'
def article(key):return '/news.html?lang=ko&post='+key
def sec(title,body,desc='',dark='',id=''):
 return f'<section class="{dark}" id="{id}"><div class="wrap"><h2>{title}</h2>'+ (f'<p>{desc}</p>' if desc else '')+body+'</div></section>'
def tiles(items):
 return '<div class="tiles">'+''.join(f'<a href="{article(k)}"><div>{photo(src,name)}</div><small>{tag}</small><h3>{name} ↗</h3></a>' for k,src,name,tag in items)+'</div>'
events=[('meet26','archive/field/stage26.webp','한국 로블록스 개발자 밋업','2026 · 라인게임즈 카페 · 현장 참석 134명'),('school','archive/field/showcase26.webp','앵커드 스쿨 겨울 캠프','16명이 4주간 완성한 게임 6개'),('workshop','archive/Icon5.webp','게임 개발 워크숍','워크숍 5회 · 캐릭터 인형 제작')]
games=[('gokui','play-gokui.jpg','고쿠이','WACHAJACK · 원작 게임화 기획'),('anomaly-survival','archive/field/combat.webp','Anomaly Survival','소맥거핀 · 게임 설계와 개발, 운영'),('yomi','archive/ySchool.webp','요미타운','요미월드 · 프로젝트 관리 전담'),('pang','archive/oxHost.jpg','춘천 애니토이페스티벌 · 빵신TV OX 퀴즈쇼','빵신유튜브 · 참여형 콘텐츠')]
live=[('korean-bbq-tycoon','archive/bbStreet.webp','Korean BBQ Tycoon','골목 스튜디오 · 게임 운영'),('wings','play-wings.jpg','Wings Obby','비행 장애물 코스'),('blast','play-blast.jpg','Blast and Survive','생존 게임'),('shop','play-shop.jpg','ROLIVE YOUNG','가상 매장'),('sauna','play-sauna.jpg','휴지찜질방','공간 제작'),('table-flip','archive/tfPlay.webp','+1 Table Flip','게임 출시')]
stats='<div class="stats"><div><strong id="count">1,656</strong>명<small>앵커드 길드 회원 · 2026년 12월</small></div><div><strong>4</strong>년 연속<small>개발자 밋업 개최 · 2023–2026</small></div><div><strong>1,707</strong>건<small>개발 작품 공유 활동 · 2025–2026</small></div><div><strong>71</strong>%↑<small title="작품 공유 증가율 · 2025년 대비 2026년 3–11월">작품 공유 · 전년 동기 대비</small></div></div>'
years='<div class="years">밋업 기록 '+''.join(f'<a href="{article("meet"+str(y))}">20{y} ↗</a>' for y in range(23,27))+'</div>'
network=sec('앵커드의 시작은<br>개발자 커뮤니티입니다.',stats+f'<div class="mosaic">'+''.join(f'<a href="{article(k)}">{photo(src,name)}<span>{name} ↗</span></a>' for k,src,name,tag in [events[0],('school','archive/field/studio.webp',events[1][2],''),('meet25','archive/field/hall25.webp','2025 밋업 현장','')])+'</div>'+years+btn('/community/','길드 활동 보기')+f'<a class="sub" href="{article("origins")}">앵커드의 시작 읽기 ↗</a>','국내 최대 로블록스 개발자 커뮤니티, 앵커드 길드. 2023년 첫 국내 밋업 이후 4년 연속 행사를 열었고, 회원은 약 4배로 늘었습니다.','','network')
def rows(items):return '<div class="rows2">'+''.join(f'<div><b>{i:02}</b><h3>{t}</h3><p>{p}</p></div>' for i,(t,p) in enumerate(items,1))+'</div>'
def intro(tag,title,p,src,cta,url='#contact'):
 return f'<div class="intro">{photo(src,tag)}<div class="wrap"><small>{tag}</small><h1>{title}</h1><p>{p}</p>{btn(url,cta)}</div></div>'
def contact(role):
 options=['플랫폼·제작도구 협력','IP·브랜드 협업','개발자 참여','투자 협력','기타 문의']
 return f'''<section id="contact" class="night"><div class="wrap contact"><div class="reach"><h2>무엇을 함께할까요?</h2><p>새로운 프로젝트와 협업 제안을 기다립니다.</p><div class="address"><a href="mailto:contact@anchored.kr">contact@anchored.kr</a><button id="copy">주소 복사</button></div><div class="channels"><a href="https://www.instagram.com/anchored_kr/">Instagram ↗</a><a href="https://www.youtube.com/@anchored_kr">YouTube ↗</a><a href="https://x.com/anchored_kr">X ↗</a><a href="https://www.linkedin.com/in/inwoobaek/">대표 링크드인 ↗</a></div></div><form><label>문의 분야<select name="topic">{''.join(f'<option {"selected" if i==role else ""}>{o}</option>' for i,o in enumerate(options))}</select></label><div class="pair"><label id="who">이름 · 소속<input required maxlength="100" name="who" autocomplete="name"></label><label>회신 이메일<input required type="email" name="email" autocomplete="email"></label></div><label><span id="question">협업 목표</span><textarea required name="goal" rows="3" maxlength="600"></textarea></label><div class="pair"><label>참고 링크 (선택)<input name="url" type="url" placeholder="https://"></label><label>상담 가능 시간 · 시간대 (선택)<input name="time" placeholder="예) 화요일 오후 3시, 한국 시간"></label></div><small>이메일 앱에서 직접 보내야 접수됩니다. 입력 내용은 사이트에 저장되지 않습니다.</small><button class="btn">이메일 초안 열기 ↗</button> <button type="button" id="draft">내용 복사</button><output aria-live="polite"></output></form></div></section>'''
def page(route,title,body,role=0):
 path=Path(route+'index.html');path.parent.mkdir(exist_ok=True)
 menu=''.join(f'<a href="/{k}" {"aria-current=page" if k==route else ""}>{v}</a>' for k,v in nav.items())
 foot=footer_template.split('<script')[0].split('<footer>')[1].replace('href="#"','href="/"',1).replace('src="anchored.png"','src="/anchored.png"').replace('<div class="channels"></div>','<span class="copyright">© 2026 Anchored. All rights reserved.</span>')
 path.write_text(f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} | 앵커드</title><link rel="icon" href="/mark.png"><link rel="stylesheet" href="/ecosystem.css?v=field42"></head><body>
<header><a href="/"><img src="/anchored.png" alt="앵커드 홈"></a><nav>{menu}</nav><select id="language" aria-label="홈페이지 언어"><option value="ko">한국어</option><option value="en">English</option><option value="ja">日本語</option></select><a class="ask" href="#contact">협업 문의 ↗</a><button id="menu" aria-label="메뉴" aria-expanded="false">☰</button></header>
<main>{body}{contact(role)}</main><footer>{foot}<script src="/ecosystem.js?v=search32"></script></body></html>''')
hero='''<div class="hero"><div class="wrap"><div><small>앵커드　 /　 게임 개발자 네트워크</small><h1>한국 게임 개발자와<br><span>세계를 연결합니다.</span></h1><p>글로벌 플랫폼이 한국 개발팀과 첫 게임을 출시하고,<br>IP 보유사가 원작을 게임으로 옮길 수 있도록 돕습니다.</p><a class="btn" href="/korea/">플랫폼 협력 알아보기 ↗</a><a class="sub" href="#network">앵커드 길드 ↓</a></div><div class="sculpture"><canvas id="knot" aria-hidden="true"></canvas></div></div></div><script defer src="/sculpture.js?v=motion37"></script>'''
services=sec('두 가지 협력 방식','<div class="services">'+''.join(f'<a href="/{url}/">{photo(src,t)}<div><small>{tag}</small><h3>{t} ↗</h3><p>{p}</p></div></a>' for url,src,tag,t,p in [('korea','guild-01623.jpg','플랫폼 · 제작도구 기업','한국 개발팀과 첫 출시까지','개발팀 발굴부터 도구 연동, 출시 후 활동 확인까지 한국에서 함께합니다.'),('ip','play-gokui.jpg','IP 보유사 · 브랜드','원작에서 시작하는 게임','원작에 맞는 개발팀을 찾고 게임 기획과 제작 일정, 검수를 조율합니다.')])+'</div>','','night','how')
guild_invite='<a class="btn" href="https://discord.gg/anchored" target="_blank" rel="noopener noreferrer">앵커드 길드 디스코드 바로가기 ↗</a>'
dev='<section class="guild-banner"><div class="wrap"><div><small>ANCHORED GUILD</small><h2>게임을 만드는 동료를 만나세요.</h2><p>작업 중인 게임을 보여주고 피드백을 나누세요. 제작도구 테스트와 유료 프로젝트 소식도 길드에서 받아보세요.</p>'+guild_invite+'<a class="sub" href="/community/">길드 활동 보기 ↗</a></div><img loading="lazy" src="/guild-06823.jpg" alt="한국 로블록스 개발자 밋업"></div></section>'
partner_list=[
('korean-bbq-tycoon','게임 운영 · 골목스튜디오','Golmok Studio','Korean BBQ Tycoon에서 첫 손님을 받기 전, 플레이어가 건설 버튼을 찾고 식탁을 놓도록 안내하는 과정을 설계했습니다.'),
('school','캠프 지원','라인게임즈 · 로블록스 코리아','라인게임즈와 로블록스 코리아가 앵커드 스쿨 겨울 캠프를 지원했습니다. 참가자 16명이 4주 동안 만든 게임 6개를 라인게임즈 오피스에서 시연했습니다.'),
('gokui','IP 게임화 기획','WACHAJACK','일본 WACHAJACK의 오리지널 IP ‘고쿠이’를 로블록스 게임으로 옮기는 기획을 함께 진행했습니다.'),
('anomaly-survival','게임 개발 · 운영','샌드박스네트워크 · 소맥거핀','소맥거핀의 세계를 배경으로 한 협동 생존 게임 ‘Anomaly Survival’에서 앵커드는 게임 설계와 개발, 운영을 맡았습니다.')]
marks={
 'golmok':('archive/field/golmok.webp','Golmok Studio','게임 운영','korean-bbq-tycoon'),
 'devlox':('marks/devlox.webp','DEVLOX','개발자 커뮤니티','devlox'),
 'line':('marks/line.png','라인게임즈','겨울 캠프 지원','school'),
 'wacha':('marks/wacha.svg','WACHAJACK','고쿠이 · IP 게임화','gokui'),
 'sandbox':('marks/dark.png','샌드박스네트워크','이상현상 서바이벌','anomaly-survival'),
 'geek':('marks/geek.png','GeekOut','대표 · 인큐베이션 파트너','')}
def mark(k):
 src,name,_,_=marks[k]
 return f'<div class="mark m-{k}">{photo(src,name)}</div>'
def logo_slide(k,duplicate):
 _,name,tag,post=marks[k]
 url='https://devlox.net/' if k=='devlox' else article(post) if post else '#partners'
 attr='tabindex="-1"' if duplicate else ''
 return f'<a class="brand-slide slide-{k}" href="{url}" {attr}>{mark(k)}</a>'
def logos(duplicate):
 attr='aria-hidden="true"' if duplicate else ''
 return f'<div class="track" {attr}>'+''.join(logo_slide(k,duplicate) for k in ['line','wacha','devlox','geek','sandbox'])+'</div>'
reel='<div class="reel" aria-label="협력사"><div class="reelbar"><button aria-label="자동 이동 일시 정지">Ⅱ</button></div><div class="film">'+logos(False)+logos(True)+'</div></div>'
geek='''<a class="geek" href="https://www.kspost.biz/ko-kr/articles/765" target="_blank" rel="noopener"><small>2025. 03　 /　 업무협약</small>'''+mark('geek')+'''<h3>한일 로블록스 개발자 육성</h3><p>앵커드와 일본 GeekOut은 한국과 일본의 로블록스 크리에이터를 육성하고 새로운 게임 IP를 발굴하기 위해 업무협약을 체결했습니다.</p><span>업무협약 기사 보기 ↗</span></a>'''
partners=sec('협력사와 함께한 일','<div class="partners">'+geek+'<div>'+''.join(f'<a class="partner" href="{article(key)}"><div class="markset">{"".join(mark(k) for k in marks if marks[k][3]==key)}</div><small>{tag} ↗</small><p>{desc}</p></a>' for key,tag,name,desc in partner_list)+'<a class="partner" href="https://devlox.net/"><div class="markset">'+mark('devlox')+'</div><small>한일 개발자 교류 ↗</small><p>앵커드와 DEVLOX는 한국과 일본의 개발자가 함께하는 로블록스 게임 개발 이벤트를 비롯해 다양한 글로벌 커뮤니티 행사를 공동 개최했습니다.</p></a></div></div>','','collabs','partners')
growth=sec('다시 작품을 올리는 개발자들','<div class="compare"><div><h3>작품 공유 건수</h3><b>+71%</b><div>2025\u3000450</div><i style="width:58.4%"></i><div>2026\u3000771</div><i></i></div><div><h3>작품을 올린 계정</h3><b>+72%</b><div>2025\u3000105</div><i style="width:58.0%"></i><div>2026\u3000181</div><i></i></div><div><h3>여러 달에 걸쳐 참여한 계정</h3><b>+84%</b><div>2025\u300050</div><i style="width:54.3%"></i><div>2026\u300092</div><i></i></div></div><p>각 연도 3–11월 비교입니다. 전체 공유 활동은 2025년 1월 13일부터 2026년 12월 29일까지 길드의 개발자랑과 작품공유 게시판에 올라온 글을 집계했습니다. 같은 게임의 업데이트도 포함됩니다.</p>'+rows([('밋업 참석자 40% 증가', '현장 출석 기록을 기준으로 2025년 96명에서 2026년 134명으로 늘었습니다.'), ('작업을 이어가는 개발자들', '첫 공유와 마지막 공유 사이가 30일 이상인 계정은 153개였습니다. 64개 계정은 2025년과 2026년 모두 작품을 공유했습니다.'), ('질문과 동료 찾기', '길드 공개 게시판에는 질문 590건과 구인·구직 글 790건이 올라왔습니다. 답변이나 채용 성사 여부는 집계하지 않았습니다.')]),'작품을 공유한 286개 계정 중 188개(65.7%)가 두 번 이상 작품을 올렸습니다. 166개는 두 달 이상, 109개는 세 달 이상에 걸쳐 참여했습니다.','blue')
brand_story='<div class="camp-film"><div><img loading="lazy" style="display:block;width:100%;border-radius:15px" src="/archive/field/store24-1.webp" alt="게임 안에 배치하는 아디다스 스토어 예시"><small>길드 모집 자료 · 스토어 외관 예시</small></div><div><small>DUBIT\u3000/\u30002024.03</small><h3>아디다스 UGC 스토어에 한국 게임 3편을 제안했습니다</h3><p>게임의 분위기를 해치지 않고 스토어를 넣을 수 있을까? 앵커드는 길드에 참여 조건을 알리고, 게임 콘셉트와 개발 일정을 고려해 후보작을 찾았습니다. 영국 게임사 Dubit은 앵커드가 제안한 세 작품을 모두 아디다스에 검토 요청했습니다.</p></div></div>'
brand_block=sec('글로벌 브랜드와 한국 개발자를 연결합니다',brand_story+'<div style="margin-top:24px">'+btn('/community/#global','길드의 글로벌 활동 보기')+'</div>','','','brands')
guild_cases='<div class="case42"><figure><a href="/archive/field/store24-0.webp" target="_blank" rel="noopener"><img loading="lazy" src="/archive/field/store24-0.webp" alt="아바타로 상품을 입어 보는 화면"></a><figcaption>길드 모집 자료 · 상품 선택 화면 예시</figcaption></figure><div><h3>아바타로 상품을 입어 보는 화면</h3><p>2024년 3월 10일, 길드에 월간 활성 이용자 20만 명 이상인 게임을 대상으로 참여 안내를 올렸습니다. 개발자가 게임에 매장을 배치하는 방법과 플레이어가 아바타에 상품을 입혀 보는 화면을 함께 소개했습니다.</p></div></div><div class="case42 exchange42" id="exchange"><div><small>KR × TR\u3000 /\u3000 2026.03</small><h3>한국과 튀르키예, 서로의 작품에 투표하다</h3><p>3월 8일 모집을 시작했습니다. 게임부터 3D 모델, 건축, 시각 효과, 아트워크, 스크립트까지 개발 중인 작품도 받았습니다. 참가자는 프로젝트 링크와 짧은 영문 설명을 한 작품씩 제출했습니다.</p></div><div><strong>한국 개발자 → 튀르키예 작품 심사</strong><strong>튀르키예 개발자 → 한국 작품 심사</strong><p>3월 22일, 양국에서 한 명씩 우승자 두 명을 발표했습니다. 우승자에게는 각각 10,000 Robux와 길드 내 수상자 역할을 부여하는 조건이었습니다.</p></div></div>'
global_records=sec('국경을 넘어 함께한 활동',brand_story+guild_cases+rows([('틱톡 영상 제작자 모집', '2024년 3월, 로블록스 관련 유료 영상 제작 기회를 길드에 소개하고 관심 있는 제작자가 자신의 계정으로 지원하는 방법을 안내했습니다.'), ('게임 제작 대회 본선 5팀', '2024년 2월, 밋업에서 게임을 발표할 다섯 팀을 선정했습니다. 로블록스 한국 대표와 Dubit 개발자 등이 심사위원으로 이름을 올렸습니다.'), ('혼다의 미래 모빌리티 공모', '2023년 11월, 혼다의 아이디어 공모를 한국어로 소개했습니다. 길드 회원들에게 응모 방법과 아이디어가 로블록스 체험이나 시제품으로 구현될 가능성을 안내했습니다.'), ('길드 초창기의 초대 소식', '2022년 8월, 앵커드 대표가 에떼리움이라는 이름으로 활동하던 시절, 로블록스의 커뮤니티 초대를 받은 소식을 길드에 전했습니다.')]),'','','global')
page('','한국 게임 개발자와 세계를 연결합니다',hero+reel+network+services+sec('함께 만들어 온 프로젝트',tiles([games[1],events[1],(*games[3][:2],"빵신유튜브",games[3][2])])+btn('/work/','전체 프로젝트 보기'),'','','work')+brand_block+partners+dev+sec('앵커드 소식','<div id="updates"></div>'+btn('/news.html?lang=ko','소식 전체 보기'))+'<script defer src="/news.js?v=results27"></script>')
guild_film='<div class="year-film"><a href="/news/meet24/"><img loading="lazy" src="/archive/field/stage24.webp" alt="2024년 제2회 밋업에서 발표하는 백인우 대표"><span>2024\u3000↗</span></a><div><h3>첫 밋업부터 지금까지</h3><p>2024년 두 번째 밋업에서 앵커드 백인우 대표가 무대에 섰습니다. 2년 뒤 라인게임즈 카페에서 열린 네 번째 밋업에는 134명이 참석했습니다.</p><video controls muted playsinline preload="none" poster="/archive/field/stage26.webp" aria-label="2026 한국 로블록스 개발자 밋업 현장 · 무음 영상"><source src="/archive/field/meetup.mp4" type="video/mp4"></video><small>2026 한국 로블록스 개발자 밋업 현장 · 무음 영상</small></div></div>'
page('community/','앵커드 길드',intro('개발자 커뮤니티','함께 만들고,<br>서로의 게임을 플레이합니다.','앵커드 길드는 로블록스 개발자들이 동료를 찾고 직접 만든 게임을 선보이는 커뮤니티입니다.','guild-06823.jpg','참여 방법 보기','#join')+sec('개발자가 만나는 자리',stats+guild_film+tiles([('meet26','archive/field/setup26.webp',*events[0][2:]),*events[1:]])+years+'<a href="/work/#partners">협력사와 GeekOut 업무협약 기록 ↗</a>'+f'<a class="sub" href="{article("origins")}">앵커드의 시작 읽기 ↗</a>','2021년, 로블록스 코딩을 가르치던 앵커드 대표는 학생들이 수업 후에도 질문을 주고받을 공간을 열었습니다. 함께 게임을 만들 동료들이 모이면서 2023년에는 온라인에서 나누던 작품을 무대에 올리는 첫 밋업을 열었습니다. 당시 422명이던 길드는 2026년 12월 1,656명으로 성장했습니다.')+growth+global_records+sec('길드 구성원의 작품',tiles([('monthly','en/korea/alley.webp','등불이 켜진 골목','월간 선정작'),('build','en/korea/cafe.webp','불을 밝힌 카페','파트빌드 챌린지 4위'),('build','en/korea/snow.webp','눈밭 위의 푸른빛','파트빌드 챌린지 5위')]),'로블록스의 기본 도형인 파트를 하나씩 쌓아 완성한 풍경입니다.','night')+sec('참여 방법',rows([('길드와 데모데이','함께 만들 동료를 찾거나 작업 중인 게임을 시연하고 다른 개발자의 의견을 들어보세요.'),('제작도구 테스트','관심 있는 도구를 직접 사용해 보고 환경 설정부터 첫 빌드까지 막힌 지점을 공유합니다.'),('유료 프로젝트','모집 시 작업 범위와 보상, 결과물 활용 조건을 확인한 뒤 원하는 프로젝트에만 지원하세요. 참여와 정보 공유는 본인의 선택입니다.')])+guild_invite+f'<a class="sub" href="{article("origins")}">길드 소개 ↗</a>'+'<a class="sub" href="/news.html?post=anchored-demo-day&lang=ko">데모데이 기록 ↗</a>','','','join'),2)
page('work/','프로젝트',intro('프로젝트','게임과 사람,<br>그 사이의 기록.','프로젝트마다 앵커드가 맡은 역할과 개발 과정, 현장의 이야기를 소개합니다.','play-wings.jpg','사례 살펴보기','#cases')+sec('IP 협업',tiles(games),'','','cases')+sec('개발자 프로그램',tiles(events),'','night')+sec('게임 제작과 운영',tiles(live))+partners)
boss_case=sec('소맥거핀의 캐릭터가 보스가 되기까지','<div class="boss-strip"><figure><img loading="lazy" src="/archive/anomaly-2.jpg" alt="소맥거핀의 캐릭터와 적들 · 게임 일러스트"><figcaption>소맥거핀의 캐릭터와 적들 · 게임 일러스트</figcaption></figure><figure><img loading="lazy" src="/archive/field/models.webp" alt="게임용 보스 3종 · Blender 렌더링"><figcaption>게임용 보스 3종 · Blender 렌더링</figcaption></figure><figure><img loading="lazy" src="/archive/field/combat.webp" alt="왕관을 쓴 보스와의 전투 · 실제 플레이 화면"><figcaption>왕관을 쓴 보스와의 전투 · 실제 플레이 화면</figcaption></figure></div>'+btn(article('anomaly-survival'),'게임 제작 과정 보기'),'앵커드가 설계·개발·운영한 Anomaly Survival에서 왕관을 쓴 초록색 보스를 만나보세요. 모델의 생김새와 실제 전투에서 플레이어가 마주하는 크기를 비교할 수 있습니다.','blue','boss-case')
page('ip/','IP 사업',intro('IP 사업','원작 IP에 창의성을 더해,<br>게임으로 만듭니다.','원작에서 팬들이 사랑하는 요소를 찾아 플레이 방식으로 옮기고, 제작을 이끌 개발팀과 연결합니다.','play-gokui.jpg','IP 협업 문의')+boss_case+sec('원작을 게임으로 만드는 과정',rows([('목표와 권리 확인','IP 보유사와 게임화 범위, 팬층, 활용 가능한 자료와 승인 절차를 정합니다.'),('콘셉트와 개발팀 선정','원작에 어울리는 플레이 방식과 플랫폼을 정하고 개발팀의 제안과 제작 경험을 비교합니다.'),('제작 계획 조율','일정과 제작 범위를 합의하고 필요한 경우 외부 자금 연계를 검토합니다. 투자와 계약은 개별 심사를 거칩니다.'),('제작과 검수','독립 개발팀이 제작과 운영을 주도합니다. 앵커드는 진행 상황을 점검하고 IP 보유사의 검수 의견을 개발팀과 조율합니다.'),('출시와 성과 관리','출시를 결정하면 홍보 일정과 채널을 조율하고 이용자 반응과 후속 업데이트, 정산 내역을 함께 검토합니다.')] ))+sec('IP 협업 사례',tiles(games),'기획부터 개발과 운영까지 참여 범위는 프로젝트마다 다릅니다. 요미타운에서는 여러 개발자의 일정과 결과물을 조율하는 프로젝트 관리만 맡았습니다.','night')+sec('출시 이후의 게임',tiles([live[0],live[5],live[1]]),'게임별로 플레이 방식과 운영 기록을 확인하세요.','','operations'),1)
sample=sec('몇 팀이 어디에서 멈췄을까요?','<div class="report"><h3>개발팀 참여 현황</h3>'+''.join(f'<div><span>{n}</span><i style="--pct:{v*12.5}%"></i><b>{v}팀</b></div>' for n,v in [('참여 확정',8),('온보딩 완료',6),('첫 빌드 완성',4),('게임 공개',3),('공개 30일 후 업데이트',2)])+'</div><p>예시 관찰　설치 안내에 권한 설정이 빠져 두 팀이 환경 설정을 마치지 못했습니다. 다음 모집 전 한국어 설치 문서에 운영체제별 권한 안내와 테스트 프로젝트를 추가합니다.</p>','가상의 8개 팀으로 구성한 보고서 예시입니다. 실제 고객 성과나 목표 수치가 아닙니다.','night','samples')
steps=[('한국 개발팀 발굴','관심 장르와 출시 경험을 바탕으로 팀을 찾습니다. 참여에 동의한 팀의 프로필과 모집 결과를 공유합니다.'),('한국어 온보딩','개발 환경을 함께 설정하고 계정 생성, 설치, 문서에서 발생한 문제를 기록합니다.'),('첫 빌드와 SDK 연동','게임이 실행되는지 확인합니다. SDK는 실제 프로젝트에서 요청한 기능이 정상 동작하는지 점검합니다.'),('게임 공개 준비','웹게임은 모바일 조작과 첫 3분의 플레이 경험을 검토합니다. 공개 요건과 남은 과제를 개발팀에 전달합니다.'),('공개 30일 후 확인','공개한 게임의 업데이트 기록과 제품 사용 여부를 확인합니다. 중단한 팀에는 이유를 묻고 미응답과 구분합니다.'),('영문 성과 보고','단계별 참여팀 수, 중단 사유와 재현 가능한 제품 문제를 정리해 다음 달 개선 과제를 제안합니다.')]
adoption=[('개발팀 발굴', '장르와 개발 경험을 기준으로 제품에 맞는 팀을 찾습니다.'), ('제품 도입', '한국어로 설치를 돕고 첫 빌드에서 SDK가 작동하는지 확인합니다.'), ('출시 지원', '플레이 테스트를 거쳐 공개 요건과 남은 과제를 점검합니다.'), ('정착 지원', '공개 30일 후 업데이트 여부와 사용을 중단한 이유를 확인합니다.')]
journey=sec('개발팀의 제품 도입 과정','<ol class="adoption">'+''.join(f'<li><small>0{i}　{tag}</small><h3>{name}</h3><p>{detail}</p></li>' for i,((name,detail),tag) in enumerate(zip(adoption,['DISCOVER','ACTIVATE','LAUNCH','RETAIN']),1))+'</ol>','첫 빌드부터 출시 후 업데이트까지, 팀이 어디까지 진행했고 무엇이 발목을 잡았는지 영어로 보고합니다.','','journey')
programs=[('겨울 캠프 데모데이', '참가자들이 직접 게임을 실행하고 팀별로 완성한 작품을 소개했습니다.'), ('한일 공동 개발 이벤트', 'DEVLOX와 함께 한국과 일본 개발자가 참여하는 로블록스 게임 개발 이벤트를 공동 개최했습니다.'), ('한국 개발자 밋업', '현장 참석자가 2025년 96명에서 2026년 134명으로 약 40% 늘었습니다.')]
program_cards=''.join(f'<a href="{url}"><div>{photo(img,name)}</div><h3>{name} ↗</h3><p>{body}</p></a>' for (name,body),(url,img) in zip(programs,[(article('school'),'camp-group.jpg'),('/work/#partners','marks/devlox.webp'),(article('meet26'),'archive/field/stage26.webp')]))
camp_film='<div class="camp-film"><div><video controls muted playsinline preload="none" poster="/archive/field/studio.webp" aria-label="앵커드 스쿨에서 로블록스 스튜디오로 게임을 테스트하는 모습"><source src="/archive/field/practice.mp4" type="video/mp4"></video><small>로블록스 스튜디오 실습 · 무음 영상</small></div><div><small>ANCHORED SCHOOL\u3000 /\u3000 2026</small><h3>첫 실습부터 게임 시연까지</h3><p>앵커드 스쿨 겨울 캠프에서는 참가자 16명이 4주 동안 게임 6개를 완성했습니다. 라인게임즈와 로블록스 코리아가 지원한 과정입니다.</p><ol><li>1월 19일 · 팀 프로젝트 시작</li><li>1월 29일 · 스튜디오에서 직접 실행하고 수정</li><li>2월 12일 · 라인게임즈에서 완성작 시연</li></ol><a href="/news/school/">겨울 캠프 현장 보기 ↗</a></div></div>'
field=sec('개발자가 함께한 현장',camp_film+'<div class="tiles field">'+program_cards+'</div><div class="guild-note"><div><b>길드에서 작품을 공유한 286개 계정 중 188개(65.7%)가 두 번 이상 작품을 올렸습니다.</b><small>2025–2026년 길드 게시판 기준이며, 개별 플랫폼의 이용률과는 구분됩니다.</small></div><a href="/community/">길드 활동 기록 보기 ↗</a></div>','','blue','programs')
offer=sec('플랫폼 맞춤 서비스',rows(steps[:2]+[('개발자 프로그램 운영', '게임잼과 워크숍을 기획하고 참가자 모집, 제작 중 질의응답, 결과물 시연을 진행합니다.'), ('SDK 연동과 출시 지원', '첫 빌드에서 핵심 기능을 검증하고 웹게임은 모바일 조작과 첫 3분의 플레이 경험을 점검합니다.')]+steps[4:][::-1])+'<p class="analysis-note">Speed Obby에서는 스테이지 사이 30개 구간을 분석해 이탈률이 10%를 넘는 6곳을 찾았습니다.</p>'+btn(article('speed-obby'),'실증 사례 보기'),'팀 모집부터 기술 지원과 분석까지, 필요한 업무와 보고 범위를 함께 정합니다.','','services')
page('korea/','플랫폼 협력',intro('플랫폼 · 제작도구 기업','한국 개발팀의 첫 빌드부터<br>출시 이후까지.','한국 개발팀을 찾고, 여러분의 플랫폼과 제작도구를 실제 게임에 도입하도록 돕습니다. 팀이 어디에서 막혔는지 영어로 보고합니다.','guild-06658.jpg','20분 상담 요청').replace('</a>','</a><a class="sub" href="#samples">보고서 예시 ↓</a>')+journey+brand_block+field+offer+sample+sec('어디서부터 시작할까요?',rows([('2주 유료 진단','한국 개발자 인터뷰와 제품 테스트를 바탕으로 사용을 가로막는 문제와 우선순위를 정리합니다.'),('30일 시범 운영','소규모로 팀을 모집해 첫 빌드 또는 기능 연동을 지원합니다. 기간 내 확인한 결과와 후속 과제를 공유합니다.'),('월간 운영','신규 팀을 발굴하고 기존 팀의 출시와 재참여를 추적합니다. 공개 후 30일 확인은 관찰 기간을 포함해 일정을 정합니다.')]),'고객별로 자료와 접근 권한을 분리하고 개발팀이 동의한 범위에서만 정보를 공유합니다. 계약이나 출시는 보장되지 않습니다.','','pilot'))
copy=json.loads(Path('../site-copy.json').read_text())
for k,v in list(copy.items()):
 if k.startswith(("춘천 애니","Speed Obby 분석","겨울 캠프 데모데이")):copy.setdefault(k+" ↗",[s+" ↗" for s in v])
 if k.endswith(' ↗'):copy.setdefault(k[:-2],[s.removesuffix(' ↗') for s in v])
for code,col in [('en',0),('ja',1)]:
 def tr(match):
  key=match[1].strip()
  if not re.search('[가-힣]',key):return match[1]
  return copy[key][col]
 for route in ('','community/','work/','ip/','korea/'):
  html=Path(route+'index.html').read_text()
  html=re.sub(r'(?<=title=")([^"]+)(?=")',tr,html)
  html=re.sub(r'(?<=>)([^<>]+)(?=<)',tr,html)
  html=re.sub(r'(?<=(?:alt="))([^"]+)(?=")|(?!)',tr,html)
  for attr in ('aria-label','placeholder'):
   html=re.sub('(?<='+attr+'=")([^"]+)(?=")',tr,html)
  html=html.replace('lang="ko"',f'lang="{code}"').replace('lang=ko',f'lang={code}').replace(f'value="{code}"',f'selected value="{code}"')
  html=re.sub(r'href="/(?=(?:community/|ip/|work/|korea/)?(?:#|"))',f'href="/{code}/',html)
  html=html.replace('href="/news/', f'href="/{code}/news/')
  html=html.replace('src="anchored.png"','src="/anchored.png"')
  if code=='en':html=html.replace('teams<br>and','teams<br> and')
  dest=Path(code)/route/'index.html';dest.parent.mkdir(exist_ok=True,parents=True);dest.write_text(html)
Path('international.html').write_text("""<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Anchored</title><script>const l=new URLSearchParams(location.search).get('lang');location.replace((l==='ja'?'/ja/':l==='ko'?'/':'/en/')+location.hash)</script>""")

# Render localized articles and metadata before publishing the static directory.
import subprocess
subprocess.run(['node','../build-search.cjs'],check=True)
