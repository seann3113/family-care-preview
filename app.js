'use strict'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const panel=$('#panel'), site=$('.site')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const one=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const mock='체험용 화면입니다. 실제 개인정보는 입력하지 마세요. 외부 전송이나 접수는 이루어지지 않습니다.'
const groups={
 '가족 간병인':['가족 간병인 신청 현황','가족 간병인 신청'],
 '전문 간병인':['전문 간병인 요청 현황','전문 간병인 요청','전문 간병인 등록'],
 '동행 매니저':['동행 매니저 요청 현황','동행 매니저 요청','동행 매니저 등록'],
 '알림게시판':['공지사항','자료실'],
 '고객의 소리':['이용 리뷰','포인트 사용 후기','회원 문의','손해사정 문의','지점 신청'],
 '빠른 고객지원':['상담 연결','카톡 상담'],
 '센터 안내':['회사 소개','제휴 안내','서비스 소개']
}
const quick=['간병인 요청','간편 전화등록','간병일지 작성','설계사 전용','보험금 청구하기']
const notices=[
 ['간병일지 원격 지원 서비스 시행','2026.12.09',386,'간병일지 작성을 도와드립니다. 카카오톡 채널에서 원격일지작성을 선택해 지원을 요청하세요. 별도 프로그램 없이 휴대폰으로 진행할 수 있습니다.','카톡 상담'],
 ['복수간병인 추가 적용 업데이트 안내','2026.11.25',426,'한 환자에게 등록할 수 있는 간병인이 세 명에서 다섯 명으로 늘었습니다. 최초 신청 때 함께 등록하면 각 간병인이 일지 작성 링크를 받습니다.','가족 간병인 신청'],
 ['무료 보험금 청구 서류 전송 지원 서비스','2026.11.23',399,'보험사와 청구 항목을 선택한 뒤 필요한 서류를 첨부하고 서명하는 순서로 진행합니다. 여러 보험사의 서류를 한 번에 준비할 수 있습니다.','보험금 청구하기'],
 ['전보험사 보험청구 지원 서비스 안내','2026.11.10',501,'간병보험 이외의 담보도 청구에 포함할 수 있도록 지원 범위가 넓어졌습니다. 청구 내역에서 보험사별 전송 상태를 확인하세요.','보험금 청구하기'],
 ['고객센터 대표번호 변경 안내','2026.11.02',463,'12월 1일부터 케어헬퍼 고객센터 대표번호가 1866-1004로 변경되었습니다. 원본 안내를 옮긴 예시로, 이 목업에서는 전화를 걸지 않습니다.','상담 연결']
]
const heroSlides=[
 ['가장 가까운 사람을<br>돌보는 당신 곁에','가족 간병 신청부터 보험금 청구까지 함께합니다.','가족 간병인 신청','가족 간병인 신청'],
 ['오늘의 돌봄을<br>간병일지에 기록하세요','휴대폰으로 간병인을 확인하고 일지를 작성하세요.','간병일지 작성','간병일지 작성'],
 ['병원에 가는 길도<br>함께합니다','출발지와 병원, 시간을 정해 동행을 요청하세요.','동행 매니저 요청','동행 매니저 요청'],
 ['필요한 시간에<br>전문 간병인과 함께','환자 상태와 필요한 돌봄을 알려주세요.','전문 간병인 요청','전문 간병인 요청'],
 ['전화로 간편하게<br>간병 신청하기','상담원과 통화하며 신청서를 작성할 수 있습니다.','전화등록 안내','간편 전화등록'],
 ['쌓인 포인트로<br>마음을 전하세요','포인트샵에서 생활용품과 선물을 둘러보세요.','포인트샵 보기','포인트샵']
]
const pageState={logged:false,requests:[],notes:[],claims:[],questions:[],workers:[],points:1000}
const uid='care-demo-v1'
try{Object.assign(pageState,JSON.parse(sessionStorage.getItem(uid)||'{}'))}catch{}
function persist(){try{sessionStorage.setItem(uid,JSON.stringify(pageState))}catch{}}
function bind(el,key){
 if(!el)return
 if(typeof key==='function')el._handler=key
 else el.dataset.go=key
 if(!el.matches('button,a,input,select,textarea')){
  el.setAttribute('role','button');el.tabIndex=0
  el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}
 }
}
const canvas=document.createElement('div')
canvas.className='canvas'
site.before(canvas)
canvas.append(site,$('.foot'))
const fitButton=document.createElement('button')
fitButton.id='fit'
$('#fold').before(fitButton)
let fit=false
try{fit=sessionStorage.getItem('care-fit')==='1'}catch{}
if(window.self!==window.top && location.hash==='#thumbnail'){
 document.body.classList.add('thumbnail')
 fit=true
}
function resize(){
 const overview=fit&&!document.body.classList.contains('inside')
 document.body.classList.toggle('fit',overview)
 const ratio=(canvas.clientWidth-1)/1800
 const scale=overview?Math.min(ratio,(canvas.clientHeight-5)/1120):1
 document.documentElement.style.setProperty('--scale',scale)
 fitButton.textContent=fit?'기본 보기':'한눈에'
 fitButton.setAttribute('aria-pressed',String(fit))
}
fitButton.onclick=()=>{fit=!fit;try{sessionStorage.setItem('care-fit',fit?'1':'0')}catch{}resize();canvas.scrollTop=0}
new ResizeObserver(resize).observe(canvas)
resize();addEventListener('resize',resize)
const fold=$('#fold')
fold.onclick=()=>{
 const mini=$('.dock').classList.toggle('mini')
 fold.textContent=mini?'시안 선택 ⌃':'⌄'; fold.setAttribute('aria-label',mini?'시안 선택 펼치기':'시안 선택 접기')
}
all('.brand,.home').forEach(e=>bind(e,()=>{if(route)navigate('');slide(0);canvas.scrollTo(0,0)}))
all('footer div,.sublink').forEach(e=>bind(e,e.textContent.trim()))
const mainNav=$('header nav')
mainNav.setAttribute('aria-label','주요 서비스')
const headerMain=mainNav.closest('main')
mainNav.insertAdjacentHTML('beforeend','<button>서비스 소개</button><button>제휴 안내</button>')
$('.utility').remove()
const menuTitles=[...mainNav.children].map(el=>el.textContent.trim())
const dropdown=document.createElement('nav')
dropdown.id='header-dropdown'
dropdown.hidden=true
canvas.after(dropdown)
let activeTrigger=null,leaveTimer

function menuGroups(name){
 const services=Object.keys(groups).slice(0,3)
 const help=['알림게시판','고객의 소리','빠른 고객지원']
 const menus={
  ...groups,
  '회원 메뉴':pageState.logged?['마이페이지','로그아웃']:['로그인','회원가입'],
  '빠른 이용':quick,
  '포인트샵':shopCategories,
  '제휴 안내':['제휴처 목록','지점 신청','회원 문의'],
  '서비스 소개':['서비스 이용 안내','간병인 요청','간편 전화등록','간병일지 작성','보험금 청구하기']
 }
 const mega=menuTitles.includes(name)
 const titles=mega?menuTitles:name==='계정'?['회원 메뉴']:
  ['회원 메뉴','센터 안내',...services,'빠른 이용',...help,'포인트샵']
 const columns={'서비스 현황':services,'고객센터':help,'회사소개':['센터 안내']}
 const links={'제휴처 목록':'제휴 안내','서비스 이용 안내':'서비스 소개'}
 dropdown.classList.toggle('mega',mega)
 dropdown.setAttribute('aria-label',mega?'주요 메뉴':name)
 dropdown.style.setProperty('--groups',Math.min(3,titles.length))
 dropdown.innerHTML=titles.map(title=>{
  const parts=columns[title]||[title]
  const items=parts.map(part=>menus[part].map(item=>routeLink(item,links[item]||item)).join('')).join('<hr>')
  return '<section class="'+(title===name?'selected':'')+'"><h2>'+title+'</h2>'+items+'</section>'
 }).join('')
}
function closeMenu(restore=false){
 clearTimeout(leaveTimer)
 if(!activeTrigger)return
 const trigger=activeTrigger
 activeTrigger=null
 dropdown.hidden=true
 trigger.setAttribute('aria-expanded','false')
 if(restore)trigger.focus({preventScroll:true})
}
function toggleMenu(trigger,name,hover=false){
 if(trigger===activeTrigger){
  if(!hover)closeMenu()
  return
 }
 if(hover&&activeTrigger&&dropdown.classList.contains('mega')){
  activeTrigger.setAttribute('aria-expanded','false')
  activeTrigger=trigger
  trigger.setAttribute('aria-expanded','true')
  dropdown.querySelector('.selected').classList.remove('selected')
  dropdown.children[menuTitles.indexOf(name)].classList.add('selected')
  return
 }
 closeMenu()
 activeTrigger=trigger
 trigger.setAttribute('aria-expanded','true')
 menuGroups(name)
 dropdown.hidden=false
 dropdown.scrollTop=0
 const mega=dropdown.classList.contains('mega')
 const rect=(mega?mainNav:trigger).getBoundingClientRect()
 const compact=mega&&rect.width<650
 dropdown.classList.toggle('compact',compact)
 dropdown.style.width=mega&&!compact?rect.width+'px':''
 const headerBottom=$('header').getBoundingClientRect().bottom
 if(mega)document.body.style.setProperty('--header-bottom',headerBottom+'px')
 const top=Math.max(8,headerBottom-3)
 const width=dropdown.offsetWidth
 const left=Math.min(rect.left+(rect.width-width)/2,innerWidth-width-12)
 dropdown.style.left=Math.max(12,left)+'px'
 dropdown.style.top=top+'px'
 dropdown.style.maxHeight='calc(100dvh - '+(top+70)+'px)'
}
function attachMenu(el,name){
 el.setAttribute('aria-label',name)
 el.setAttribute('aria-expanded','false')
 el.setAttribute('aria-controls',dropdown.id)
 bind(el,e=>toggleMenu(el,name,mainNav.contains(el)&&e.pointerType==='mouse'))
 el.addEventListener('keydown',e=>{
  if(e.key!=='ArrowDown'&&!(e.key==='Tab'&&!e.shiftKey&&activeTrigger===el))return
  e.preventDefault()
  if(activeTrigger!==el)toggleMenu(el,name)
  const first=dropdown.querySelector('.selected :is(a,button)')||dropdown.querySelector('a,button')
  first.focus({preventScroll:true})
  first.scrollIntoView({block:'nearest'})
 })
}
menuTitles.forEach((title,i)=>{
 const el=mainNav.children[i]
 if(el.matches('b')&&!el.querySelector('svg'))el.append($('header nav b svg').cloneNode(true))
 attachMenu(el,title)
 el.addEventListener('pointerenter',e=>{
  if(e.pointerType==='mouse')toggleMenu(el,title,true)
 })
})
for(const region of [mainNav,dropdown]){
 region.addEventListener('pointerenter',()=>clearTimeout(leaveTimer))
 region.addEventListener('pointerleave',e=>{
  if(e.pointerType!=='mouse'||!activeTrigger||!dropdown.classList.contains('mega'))return
  // 헤더에서 하위 메뉴로 이동하는 동안에는 닫지 않는다.
  leaveTimer=setTimeout(()=>{
   if(!dropdown.querySelector(':focus-visible'))closeMenu()
  },120)
 })
}
all('.headicons svg').forEach((svg,i)=>{
 const button=document.createElement('button')
 svg.replaceWith(button)
 button.append(svg)
 attachMenu(button,i?'전체 메뉴':'계정')
})
if($('.menu'))attachMenu($('.menu'),'전체 메뉴')
dropdown.addEventListener('click',e=>{
 if(e.target.closest('a,button'))closeMenu(true)
})
document.addEventListener('keydown',e=>{
 if(!activeTrigger)return
 if(e.key==='Escape'){e.preventDefault();closeMenu(true)}
 if(e.key==='Tab'&&e.shiftKey&&e.target===dropdown.querySelector('a,button')){
  e.preventDefault()
  activeTrigger.focus({preventScroll:true})
 }
})
function dismissMenu(e){
 if(activeTrigger&&!activeTrigger.contains(e.target)&&!dropdown.contains(e.target))closeMenu()
}
document.addEventListener('click',dismissMenu,true)
document.addEventListener('focusin',dismissMenu)
canvas.addEventListener('scroll',()=>closeMenu())
addEventListener('resize',()=>closeMenu())
all('.action,.shortcuts article').forEach((e,i)=>bind(e,quick[i]))
all('.resources>div').forEach((e,i)=>bind(e,['포인트샵','이용 리뷰','상담 연결','카톡 상담'][i]))
all('.clip,.clips article').forEach((e,i)=>bind(e,'영상'+i))
all('.entry').forEach((e,i)=>{
 const [title,date,count]=notices[i];e.childNodes.forEach(node=>{if(node.nodeType===3&&node.textContent.trim())node.nodeValue=title})
 const hits=e.querySelector('span');if(hits.lastChild?.nodeType===3)hits.lastChild.nodeValue=' '+count
 e.querySelector('time').textContent=date;bind(e,'공지'+i)
})
bind($('.news h2 span,.notice h2 small'),'공지사항')
const account=$('.login,.signin'), greet=$('.intro,.welcome')
const defaultGreeting=greet.innerHTML, defaultAccount=account.innerHTML
function accountUI(){
 greet.innerHTML=defaultGreeting;account.innerHTML=defaultAccount
 const logged=pageState.logged
 if(logged){
  greet.querySelector('h2').textContent='김가온 님'
  greet.querySelector('p').textContent='보유 포인트 '+pageState.points.toLocaleString()+' P · 신청 현황 '+pageState.requests.length+'건'
  account.children[0].textContent='마이페이지';account.children[1].textContent='로그아웃'
 }
 bind(greet,'계정');for(const b of account.children)bind(b,b.textContent)
}
accountUI()
const hero=$('.forest,.hero'), headline=hero.querySelector('h1'), initial=headline.innerHTML
const description=hero.querySelector('p'), initialDescription=description.textContent
const actions=hero.querySelectorAll('.buttons b,.ctas b')
bind(actions[1],'가족 간병인 신청 현황')
let current=0,cycling=false,bannerTimer
const pager=hero.querySelector('.pager')||document.createElement('div')
pager.className='pager'
pager.setAttribute('role','group')
pager.setAttribute('aria-label','배너 조작')
headline.setAttribute('aria-live','polite')
hero.append(pager)
pager.innerHTML='<button aria-label="이전 배너"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button><b>01</b><span class="track"></span>06<button aria-label="다음 배너"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button><button class="pause">▶</button>'
function slide(n){
 current=(n+heroSlides.length)%heroSlides.length
 const [h,p,label,key]=heroSlides[current]
 hero.classList.toggle('alt',current!==0)
 headline.innerHTML=current?h:initial
 description.textContent=current?p:initialDescription
 actions[0].firstChild.nodeValue=label+' ';bind(actions[0],key)
 pager.querySelector('b').textContent='0'+(current+1)
 pager.style.setProperty('--progress',((current+1)*100/6)+'%')
}
function cycle(on){
 clearInterval(bannerTimer);cycling=on
 const b=pager.querySelector('.pause');b.textContent=on?'Ⅱ':'▶';b.setAttribute('aria-label',on?'배너 멈춤':'배너 재생')
 if(on)bannerTimer=setInterval(()=>{if(!panel.open&&!document.hidden)slide(current+1)},6000)
}
const controls=pager.querySelectorAll('button')
controls[0].onclick=()=>{cycle(false);slide(current-1)}
controls[1].onclick=()=>{cycle(false);slide(current+1)}
controls[2].onclick=()=>cycle(!cycling)
cycle(false);slide(0)
const btn=(label,to=label,kind='row')=>'<button type="button" class="'+kind+'" data-go="'+one(to)+'">'+label+'</button>'
const primary=(t,k=t)=>btn(t,k,'primary')
const list=items=>'<div class="list">'+items.map(x=>btn(x)).join('')+'</div>'
const cards=keys=>keys.map(k=>'<h3>'+k+'</h3>'+list(groups[k])).join('')
const hint=(t=mock)=>'<div class="hint">'+t+'</div>'
const info=t=>'<div class="info">'+t+'</div>'
const summary=(k,v)=>'<div class="summary"><span>'+one(k)+'</span><b>'+one(v)+'</b></div>'
const submit=t=>'<button type="submit" class="primary">'+t+'</button>'
const field=(name,label,value='',type='text',extra='')=>'<label>'+label+'<input autocomplete="off" required type="'+type+'" name="'+name+'" value="'+one(value)+'" '+extra+'></label>'
const select=(name,label,opts)=>'<label>'+label+'<select name="'+name+'">'+opts.map(x=>'<option>'+one(x)+'</option>').join('')+'</select></label>'
const area=(label,value='')=>'<label>'+label+'<textarea name="text" required maxlength="600">'+one(value)+'</textarea></label>'
const pairs=(a,b)=>'<div class="pairs">'+a+b+'</div>'
let stack=[],currentView=null,guideTimer
function display(title,content,init){
 clearInterval(guideTimer)
 panel.classList.toggle('login-modal',title==='회원 로그인')
 currentView=()=>display(title,content,init)
 panel.innerHTML='<div class="dialog-heading">'+(stack.length?'<button aria-label="이전 화면" data-back>‹</button>':'')+'<div id="panelTitle">'+title+'</div><button aria-label="닫기" data-close>×</button></div><div class="sheet">'+content+'</div>'
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
 panel.querySelector('[data-close]').focus({preventScroll:true})
 if(init)init(panel.querySelector('.sheet'))
}
function form(title,content,done,label,submitAction,render=pageContent){
 render(title,content+'<form autocomplete="off">'+done+submit(label)+'</form>',s=>{s.querySelector('form').onsubmit=e=>{e.preventDefault();submitAction(Object.fromEntries(new FormData(e.target)))} })
}
function complete(title,desc,to='홈',label='홈으로'){
 persist();accountUI();stack=[]
 if(route){
  if(routes.has(to)&&route!==to)history.replaceState(history.state,'',routeHash(to))
  renderRoute(true)
 }
 display(title,'<div class="complete">✓</div><p>'+desc+'</p>'+hint('목업에서만 처리되었습니다. 실제 전송이나 결제는 없습니다.')+primary(label,to))
}
panel.onclose=()=>{clearInterval(guideTimer);stack=[];currentView=null}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#/"]')
 if(link&&link.hash===location.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();renderRoute();return}
 if(e.target===panel&&e.clientX!==0){const b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close();return}
 const el=e.target.closest('button,[role=button]')
 if(!el)return
 if(el.hasAttribute('data-step'))return steps.pop()()
 if(el.hasAttribute('data-close'))return panel.close()
 if(el.hasAttribute('data-back'))return stack.length?stack.pop()():panel.close()
 if(el._handler)return el._handler(e)
 if(el.dataset.go)openPage(el.dataset.go)
})
const insurers={
 '손해 보험사':'삼성화재 KB손보 메리츠화재 DB손보 한화손보 흥국화재 롯데손보 MG손보 MG새마을금고보험 NH농협손보 현대해상 하나손보 라이나손보 AIG손보',
 '생명 보험사':'삼성생명 한화생명 교보생명 신한라이프 NH농협생명 미래에셋생명 동양생명 흥국생명 라이나생명 AIA생명 DB생명 KDB생명 ABL생명 하나생명 KB라이프',
 '기타 보험사':'우체국보험'
}
function pickInsurance(title,lead,previous,next,multiple=false){
 let selected=[...previous]
 const options=Object.entries(insurers).map(([group,words])=>'<h3>'+group+'</h3><div class="tags">'+words.split(' ').map(t=>'<button type="button" aria-pressed="'+selected.includes(t)+'">'+t+'</button>').join('')+'</div>').join('')
 pageContent(title,lead+options+'<button class="primary" id="chosen">선택 완료</button>',s=>{
  const done=s.querySelector('#chosen')
  done.disabled=!selected.length
  s.querySelectorAll('.tags button').forEach(b=>b.onclick=()=>{
   const t=b.textContent
   selected=selected.includes(t)?selected.filter(x=>x!==t):multiple?[...selected,t]:[t]
   s.querySelectorAll('.tags button').forEach(a=>a.setAttribute('aria-pressed',String(selected.includes(a.textContent))))
   done.disabled=!selected.length
  })
  done.onclick=()=>next(selected)
 })
}
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function saveRequest(type,details){
 pageState.requests.unshift({type,details,date:today()})
 complete(type+' 신청 예시 완료','신청 현황에서 작성한 내용을 확인할 수 있습니다.',type+(type==='가족 간병인'?' 신청 현황':' 요청 현황'),'신청 현황 보기')
}
function family(transfer=false){
 const title=transfer?'전원 또는 재입원':'가족 간병인 신청'
 pickInsurance('보험사 선택','<p>'+title+' · 가입하신 간병보험사를 선택해 주세요.</p>',[],chosen=>{
  steps.push(()=>family(transfer))
  const fields=select('relation','간병인과 환자의 관계',['가족','지인'])+select('number','등록할 간병인 수',['1명','2명','3명','4명','5명'])+field('hospital',transfer?'전원 또는 재입원할 병원':'입원 병원','가온병원')+field('start','간병 시작일',today(),'date')
  form(title,hint()+summary('선택한 보험사',chosen.join(', '))+info('환자 김예시 · 간병인 이가온 외\n최대 5명까지 등록할 수 있습니다.'),fields,'신청 내용 확인',v=>{
   display('신청 내용 확인',summary('환자','김예시')+summary('보험사',chosen.join(', '))+summary('간병인',v.relation+' · '+v.number)+summary('병원',v.hospital)+summary('시작일',v.start)+hint()+'<button class="primary" id="finish">신청 체험 완료</button>',s=>s.querySelector('#finish').onclick=()=>saveRequest('가족 간병인',[transfer?'전원·재입원':'신규등록','김예시 · 이가온',v.relation+' '+v.number,v.hospital,chosen.join(', '),v.start]))
  })
 },true)
}
function professional(){
 form('전문 간병인 요청',hint()+'<h3>환자 성함을 입력해 주세요.</h3>',field('name','환자 성명','김예시'),'다음',v=>{
  steps.push(professional)
  form('전문 간병인 요청',summary('환자',v.name)+hint('이후 단계는 맞춤형 매칭을 위한 예시입니다.'),field('hospital','병원명','가온병원')+select('mobility','환자 상태',['자가보행 가능','휠체어 이용','와상 상태','지팡이 보행'])+field('start','간병 시작일',today(),'date')+select('shift','필요한 시간',['주간','야간','24시간'])+select('preference','간병인 성별',['무관','여성','남성']),'요청하기',v=>saveRequest('전문 간병인',[v.hospital,v.mobility,v.start,v.shift,v.preference]))
 })
}
function accompany(){
 form('동행 매니저 요청서',hint(),'<h3>1. 환자 정보</h3>'+info('김예시 · 010-0000-0000 · 생년월일 확인 예시')+select('mobility','환자 상태',['자가보행 가능','휠체어 이용','와상 상태','지팡이 보행'])+'<h3>2. 동행 정보</h3>'+field('from','출발지 주소','서울역 1번 출구')+field('to','목적지 주소','서울시 중구 가온로 1')+field('hospital','병원 이름','가온병원')+select('how','이동 수단',['대중교통(버스)','택시','이동 약자 택시'])+pairs(field('day','예약 일자',today(),'date'),field('hour','예약 시간','10:00','time'))+'<h3>3. 동행 시간 및 이용요금</h3>'+select('length','동행 시간',Array.from({length:21},(_,i)=>(i+4)+'시간'))+'<p class="fine" id="price"></p>','동행 요청하기',v=>saveRequest('동행 매니저',[v.day+' '+v.hour,v.length,v.how,v.from+' → '+v.hospital]))
 const lengthBox=page.querySelector('[name=length]')
 lengthBox.onchange=()=>$('#price').textContent='총 이용요금 예시 · '+(parseInt(lengthBox.value)*18000).toLocaleString()+'원 (수수료 포함)'
 lengthBox.onchange()
}
function worker(type){
 const cities=['서울특별시','경기도','강원특별자치도','부산광역시','인천광역시','대구광역시','대전광역시','광주광역시','울산광역시','충청남도','충청북도','경상북도','경상남도','전북특별자치도','전라남도','제주특별자치도','세종특별자치시']
 form(type+' 등록',hint(),'<h3>기본 정보</h3>'+info('이가온 · 010-0000-0000 · 본인확인 예시')+field('address','거주지','서울시 중구')+'<h3>경력 정보</h3>'+field('years','경력 연수',2,'number','min="0" max="65"')+'<label>자격증<input placeholder="자격증 이름"></label><label>자기소개<textarea maxlength="300"></textarea></label><h3>서비스 정보</h3>'+select('region','서비스 가능 지역',cities)+'<button id="more" class="light" type="button">지역 추가 (최대 5개)</button><h3>계좌 정보</h3>'+select('bank','은행 선택',['국민은행','신한은행','하나은행','우리은행','기업은행','새마을금고'])+info('예시 계좌 · 000-000-000000\n실제 계좌 조회 없이 체험합니다.'),'등록 체험 완료',v=>{pageState.workers.push(type);complete('등록 예시 완료',type+' 프로필을 마이페이지에서 확인할 수 있어요.','마이페이지','마이페이지')})
 let count=1
 $('#more').onclick=e=>{e.target.insertAdjacentHTML('beforebegin',select('region'+(++count),'추가 지역 '+count,cities));e.target.disabled=count===5}
}
function historyView(type){
 const entries=pageState.requests.filter(a=>a.type===type)
 const title=type+(type==='가족 간병인'?' 신청':' 요청')
 const columns={'가족 간병인':'환자 · 간병인 · 지역 · 진행상황 · 신청일자','전문 간병인':'진행 상태 · 위치 · 요청일자','동행 매니저':'매칭상태 · 출발지 · 도착지 · 등록일자'}
 pageContent(title+' 현황',hint(columns[type])+ (entries.length?entries.map(e=>info('접수 예시 · '+e.date+'\n'+one(e.details.join(' · ')))).join(''):info('아직 신청 내역이 없습니다.'))+primary(title))
}
function diary(){
 pageContent('간병인 확인하기',hint()+info('간병인 성함 · 이가온\n주민등록번호 · •••••• – •••••••\n휴대폰번호 · 010-0000-0000')+'<p>원본에서는 간병인 본인의 정보를 확인한 뒤 휴대폰 인증을 진행합니다.</p>'+primary('인증번호 발송 체험','인증')+btn('작성한 간병일지','일지 목록'))
}
function logForm(i){
 const note=pageState.notes[i]
 form('간병일지 작성',hint(),field('day','간병 날짜',note?.day||today(),'date')+pairs(field('start','시작 시간',note?.start||'09:00','time'),field('end','종료 시간',note?.end||'18:00','time'))+area('간병 내용',note?.text||'식사 보조와 병동 산책을 도왔습니다.'),'일지 저장',v=>{
  if(note)pageState.notes[i]=v;else pageState.notes.unshift(v)
  persist();accountUI();openPage('일지 목록',true)
 })
}
function claim(step=0,v={}){
 const stages=['피보험자','보험사선택','경위서','수익자','서류·서명','확인']
 const top=hint('청구 체험 · 개인정보 입력, 실명확인, 서명 및 보험사 전송은 모의 처리합니다.')+'<div class="tags">'+stages.map((s,i)=>'<span class="'+(step===i?'on':'')+'">'+(i+1)+' '+s+'</span>').join('')+'</div>'
 const next=values=>{steps.push(()=>claim(step,v));claim(step+1,{...v,...values})}
 if(step===1)return pickInsurance('보험사 선택',top,v.companies||[],companies=>next({companies}),true)
 const fields=[
  info('피보험자 · 김예시\n실명확인과 휴대폰 번호 확인을 예시 정보로 진행합니다.')+select('job','직업',['회사원','자영업','기타'])+select('aid','의료급여 수급권자에 해당하나요?',['아니오','예'])+select('same','피보험자와 계약자가 동일한가요?',['예','아니오']),
  '',
  select('kind','청구 항목',['간병인 사용일당','입원','통원','기타'])+field('day','발생 일자',today(),'date')+area('경위서','입원 기간 동안 간병인을 이용했습니다.'),
  select('person','보험금 수익자',['피보험자 본인','지정 수익자'])+info('예시 계좌 · 000-000-000000'),
  '<p>진단서와 영수증 촬영, 서명 단계를 예시로 진행합니다.</p><label class="check"><input required type="checkbox">예시 증빙서류 첨부</label><label class="check"><input required type="checkbox">서명 예시 확인</label>',
  summary('보험사',v.companies?.join(', '))+summary('청구 항목',v.kind)+summary('발생 일자',v.day)+summary('수익자',v.person)+summary('서류 및 서명','예시 확인 완료')
 ]
 form('보험 청구 신청',top,fields[step],step===5?'전송 체험 완료':'다음',data=>{
  if(step!==5)return next(data)
  pageState.claims.unshift({companies:v.companies,kind:v.kind,date:today()})
  complete('청구 준비 완료','청구 내역에서 선택한 보험사를 확인할 수 있습니다.','청구 내역 조회하기','청구 내역 보기')
 })
}
const catalog=[
 ['전통다과','금귤정과 선물 세트',33000],['농수산물','벌교 새꼬막 3kg',31000],['농수산물','전라도 포기김치 3kg',21800],['꽃배달','햇살 한가득 꽃바구니',65000],['네오플램','사각 에그롤 팬',24000],['기프티콘','커피 교환권',4500],['주방가전','스테인리스 전기주전자 1.5L',39900],['주방용품','사파이어 화이트 팬 2종',53000]]
const resources=[
 ['간병일지 작성 방법','간병인 확인을 마친 뒤 해당 날짜를 선택합니다. 간병 시간과 돌봄 내용을 작성하고 저장하세요.','간병일지 작성'],
 ['간병일지 수정 방법','작성한 간병일지 목록에서 날짜를 선택한 뒤 기존 내용을 수정하고 저장하세요.','일지 목록'],
 ['손해사정사 질문지 예시','사고 일자와 경위, 입원 기간과 현재 문의 내용을 정리해 주세요.','손해사정 문의'],
 ['보험사별 가입한도 안내','가입 시기와 상품에 따라 조건이 달라집니다. 해당 보험사의 계약 내용을 확인해 주세요.','보험금 청구하기']]
const page=document.createElement('div')
page.id='care-page'
page.hidden=true
site.after(page)
const homeTitle=document.title
const shopCategories=['추천 상품',...new Set(catalog.map(p=>p[0]))]
const sections={
 '서비스 현황':[...groups['가족 간병인'],...groups['전문 간병인'],...groups['동행 매니저']],
 '고객센터':[...groups['알림게시판'],...groups['고객의 소리'],...groups['빠른 고객지원']],
 '포인트샵':shopCategories,
 '회사소개':groups['센터 안내'],
 '간병 서비스':['간병인 요청','간편 전화등록','간병일지 작성','일지 목록','보험금 청구하기','청구 내역 조회하기','설계사 전용']
}
const dialogs=new Set(['간병인 요청','간편 전화등록','회원 문의','손해사정 문의',...groups['빠른 고객지원']])
const routes=new Map()
for(const [section,items] of Object.entries(sections)){
 for(const item of items)if(!dialogs.has(item))routes.set(item,{section,item})
}
function detail(key,parent){
 routes.set(key,routes.get(parent))
}
notices.forEach((_,i)=>detail('공지'+i,'공지사항'))
resources.forEach((_,i)=>detail('자료'+i,'자료실'))
detail('전원 또는 재입원','가족 간병인 신청')
detail('청구 시작하기','보험금 청구하기')
detail('일지 쓰기','간병일지 작성')
let route='',steps=[],noticeSearch=''
const routeHash=k=>k?'#/'+encodeURIComponent(k):''
function routeLink(label,k=label){
 if(routes.has(k))return '<a href="'+routeHash(k)+'">'+one(label)+'</a>'
 if(k==='로그아웃')return btn(label,k,'menu-link')
 return '<button type="button" class="menu-link" data-go="'+one(k)+'" aria-haspopup="dialog">'+one(label)+'</button>'
}
function renderRoute(keepDialog=false){
 let k=''
 if(location.hash.startsWith('#/')){
  try{k=decodeURIComponent(location.hash.slice(2))}catch{}
 }
 route=routes.has(k)?k:''
 closeMenu()
 if(panel.open&&!keepDialog)panel.close()
 if(routes.get(route)?.item!=='공지사항')noticeSearch=''
 steps=[]
 page.hidden=!route
 if(headerMain){
  if(route)headerMain.setAttribute('role','presentation')
  else headerMain.removeAttribute('role')
 }
 document.body.classList.toggle('inside',!!route)
 fitButton.hidden=!!route
 resize()
 canvas.scrollTop=0
 if(!route){
  page.replaceChildren()
  document.title=homeTitle
  return
 }
 if(shopCategories.includes(route))shop(route)
 else showScreen(route)
}
function navigate(k){
 if(location.hash===routeHash(k))renderRoute()
 else location.hash=routeHash(k)
}
function pageContent(title,content,init){
 const {section,item}=routes.get(route)
 const menu=sections[section].map(name=>'<li'+(name===item?' aria-current="page"':'')+'>'+routeLink(name)+'</li>').join('')
 const heading=title==='보험사 선택'?route:title
 const sub=heading===title?'':'<h3>'+title+'</h3>'
 document.title=heading+' · '+homeTitle
 page.dataset.section=section
 page.innerHTML=`
  <div class="page-trail"><button data-go="홈">홈</button><span>›</span>${section}<span>›</span>${item}</div>
  <div class="page-grid">
   <div class="page-menu" role="navigation" aria-label="${section}">
    <strong>${section}</strong><ul>${menu}</ul>
   </div>
   <div class="page-main" role="main" aria-labelledby="page-title">
    <div class="page-heading"><h1 id="page-title" tabindex="-1">${heading}</h1>
     ${steps.length?'<button data-step>이전 단계</button>':''}
    </div>
    <div class="sheet">${sub+content}</div>
   </div>
  </div>`
 if(init)init(page.querySelector('.sheet'))
 canvas.scrollTop=0
 $('#page-title').focus({preventScroll:true})
 const current=page.querySelector('[aria-current]')
 current.firstElementChild.setAttribute('aria-current','page')
 const rail=current.parentElement
 rail.scrollLeft=current.offsetLeft-(rail.clientWidth-current.offsetWidth)/2
}
addEventListener('hashchange',()=>renderRoute())
function shop(filter){
 const products=catalog.map(([c,t,p],i)=>filter==='추천 상품'||c===filter
  ?btn('<div><small>'+c+'</small>'+t+'<strong>'+p.toLocaleString()+'원</strong></div>','상품'+i):'').join('')
 pageContent(filter,hint('보유 '+pageState.points.toLocaleString()+' P · 상품과 가격은 목업용 예시입니다.')+'<div class="products">'+products+'</div>')
}
function product(i){
 const [c,t,p]=catalog[i]
 form(t,hint('실제 구매나 결제는 진행되지 않습니다.'),summary(c,p.toLocaleString()+'원')+field('qty','수량',1,'number','min="1" max="10"')+field('point','사용할 포인트',0,'number','min="0" max="'+pageState.points+'"')+'<div id="total"></div>','주문 체험',v=>{pageState.points-=Number(v.point);complete('주문 예시 완료','실제 상품은 배송되지 않습니다.',route,'쇼핑 계속하기')},display)
 const update=()=>{$('#total').innerHTML=summary('결제 예정 금액',Math.max(0,p*$('[name=qty]').value-$('[name=point]').value).toLocaleString()+'원')}
 all('#panel input').forEach(e=>e.oninput=update);update()
}
function guide(which){
 const steps=which?[['간병인 확인','간병인 정보를 확인하고 휴대폰 인증을 진행합니다.'],['간병 내용 기록','날짜와 시작·종료 시간을 정하고 돌봄 내용을 작성합니다.'],['일지 저장','저장한 뒤 목록에서 날짜별 기록을 확인합니다.']]:[['신규등록','간병인 요청에서 가족 또는 지인간병 신청을 선택합니다.'],['보험사 선택','가입한 간병보험사를 찾고 선택 완료를 누릅니다.'],['신청 현황','신청 내용을 확인하고 서비스 현황에서 진행 상태를 조회합니다.']]
 let i=0
 function draw(){
 display(which?'간병일지 작성 방법':'가족 간병 신청 방법','<div class="stage"><img src="assets/'+(which?'diary':'2')+'.png" alt=""><div class="meter"><div style="width:'+((i+1)/3*100)+'%"></div></div><h3>0'+(i+1)+' · '+steps[i][0]+'</h3><p>'+steps[i][1]+'</p></div>'+pairs('<button id="replay" class="light">처음부터</button>','<button class="light" id="step">'+(i===2?'다시 보기':'다음 단계')+'</button>')+primary(which?'간병일지 작성':'가족 간병인 신청')+'<p class="fine">유튜브 연결 전 임시 안내입니다.</p>',()=>{
  $('#replay').onclick=()=>{i=0;draw()}
  $('#step').onclick=()=>{i=(i+1)%3;draw()}
  if(i<2&&!reduce.matches)guideTimer=setTimeout(()=>{i++;draw()},4500)
 })
 }
 draw()
}
function loginModal(){
 display('회원 로그인',`
  <form method="dialog" autocomplete="off">
   <label>아이디<input value="care_demo" required maxlength="60" autocomplete="off" spellcheck="false"></label>
   <div class="login-field">
    <label>비밀번호<input type="password" value="preview" required maxlength="80" autocomplete="new-password"></label>
    <button type="button" class="reveal" aria-label="비밀번호 보기" aria-pressed="false">
     <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/><path class="slash" d="M3 3l18 18"/>
     </svg>
    </button>
   </div>
   <button class="login-submit" type="submit">로그인</button>
  </form>
  <p class="login-join">처음 방문하셨나요? <button data-go="회원가입">회원가입</button></p>`,sheet=>{
   const cover=document.createElement('div')
   cover.className='login-cover'
   cover.innerHTML='<span>가족을 돌보는 당신도<br>함께 돌봅니다.</span>'
   panel.prepend(cover)
   const mark=document.createElement('div')
   mark.className='login-mark'
   mark.append($('.site .brand svg').cloneNode(true),'가족간병지원센터')
   $('#panelTitle').before(mark)
   $('#panelTitle').insertAdjacentHTML('afterend','<p class="demo-note">실제 정보 대신 예시 계정을 사용해 주세요.</p>')
   const password=sheet.querySelector('input[type=password]')
   const reveal=sheet.querySelector('.reveal')
   reveal.onclick=()=>{
    const show=password.type==='password'
    password.type=show?'text':'password'
    reveal.setAttribute('aria-pressed',String(show))
    reveal.setAttribute('aria-label',show?'비밀번호 숨기기':'비밀번호 보기')
   }
   sheet.querySelector('form').onsubmit=e=>{
    e.preventDefault()
    e.currentTarget.reset()
    openPage('회원 시작')
   }
  })
}
function openPage(k,reset=false){
 if(k==='홈'){navigate('');return}
 if(k==='포인트샵')k='추천 상품'
 if(routes.has(k))return navigate(k)

 if(panel.open&&currentView&&!reset)stack.push(currentView)
 if(!panel.open||reset)stack=[]
 showScreen(k)
}
function showScreen(k){
 if(/^공지\d+$/.test(k)){
  const [title,date,hits,body,to]=notices[Number(k.slice(2))]
  return pageContent(title,'<p class="fine">관리자 · '+date+' · 조회 '+hits+'</p><p>'+body+'</p>'+primary(to)+btn('공지사항 목록','공지사항','light'))
 }
 if(/^상품\d+$/.test(k))return product(+k.slice(2))
 if(/^수정\d+$/.test(k)){steps.push(()=>showScreen('일지 목록'));return logForm(+k.slice(2))}
 if(/^자료\d+$/.test(k)){const [title,text,to]=resources[+k.slice(2)];return pageContent(title,info(text)+primary(to))}
 if(k.endsWith(' 현황')&&k!=='서비스 현황')return historyView(k.replace(/ (신청|요청) 현황/,''))
 if(k==='계정')k=pageState.logged?'마이페이지':'로그인'
 switch(k){
 case '서비스 현황':return display(k,cards(Object.keys(groups).slice(0,3)))
 case '고객센터':return display(k,cards(['알림게시판','고객의 소리','빠른 고객지원']))
 case '회사소개':return display(k,cards(['센터 안내']))
 case '회사 소개':case '서비스 소개':return pageContent(k,'<div class="center-banner">가족간병지원센터</div><p>가족과 지인의 간병 신청부터 전문 간병인 매칭, 병원 동행까지 필요한 돌봄을 연결합니다.</p>'+info('환자 상태와 시간에 맞춘 매칭\n간병인 일정과 신청 내역 확인\n간병일지 작성과 보험 청구 서류 준비\n상담과 이용 후기, 포인트 혜택')+list(['서비스 현황','상담 연결','제휴 안내']))
 case '제휴 안내':return pageContent(k,hint('케어헬퍼 제휴 목록을 참고한 예시입니다.')+['STCO','최고집','바른정비','네일어그','더케이모터스','SK 공식인증 조앤대리점','춘향전','원주광택','커피베르','원가해물순두부'].map((t,i)=>summary(i===3?'순천시':i===4?'수원시':'원주시',t)).join('')+primary('지점 신청'))
 case '이용약관':case '개인정보처리방침':return display(k,hint(mock)+info('이 목업은 예시 데이터로 동작합니다. 입력한 기록은 브라우저 탭에서만 유지하며 실제 계정, 인증, 계약, 보험 청구 또는 결제에 사용하지 않습니다.')+btn('체험 기록 초기화','초기화','light'))
 case '초기화':return display('체험 기록을 지울까요?',info('현재 탭의 목업에서 입력한 모든 기록이 지워집니다.')+primary('지우기','초기화 실행'))
 case '초기화 실행':try{sessionStorage.removeItem(uid)}catch{}location.reload();return
 case '간병인 요청':return display('간병인 요청 유형 선택','<h3>가족 또는 지인간병 신청</h3><p>가족 또는 가까운 지인이 간병합니다.</p>'+pairs(primary('신규등록','가족 간병인 신청'),btn('전원 또는 재입원','전원 또는 재입원','light'))+'<h3>전문 간병 요청</h3><p>환자 상태와 돌봄 시간에 맞는 간병인을 찾습니다.</p>'+primary('전문 간병인 요청하기','전문 간병인 요청'))
 case '가족 간병인 신청':return family()
 case '전원 또는 재입원':return family(true)
 case '전문 간병인 요청':return professional()
 case '동행 매니저 요청':return accompany()
 case '전문 간병인 등록':case '동행 매니저 등록':return worker(k.slice(0,-3))
 case '간편 전화등록':return display('간편 전화등록 서비스 이용 안내','<p>모바일로 작성하기 어려운 경우 전화로 신청을 도와드립니다.</p>'+summary('월~금','09:00 – 22:00')+summary('토·일 및 공휴일','09:00 – 18:00')+info('통화 중 잘못 전달된 정보가 없는지 신청 후 확인해 주세요. 전화 등록은 포인트 지급 대상에서 제외됩니다. 원본 서비스는 간병인 실명 확인과 소득자료 제출을 위해 주민등록번호 수집을 안내합니다.')+hint('화면 체험용입니다. 실제 동의나 전화 연결은 이루어지지 않습니다.')+'<label class="check"><input type="checkbox">위 내용을 확인했습니다.</label><button class="primary" data-go="상담 연결" disabled>동의하고 전화연결 체험</button>',s=>s.querySelector('input').onchange=e=>s.querySelector('.primary').disabled=!e.target.checked)
 case '간병일지 작성':return diary()
 case '인증':return form('인증번호 확인',hint('문자 발송 없이 체험용 번호 123456을 사용합니다.'),field('code','인증번호','123456','text','pattern="123456" maxlength="6"'),'확인하고 일지 작성',()=>openPage('일지 쓰기'),display)
 case '일지 쓰기':return logForm()
 case '일지 목록':return pageContent('작성한 간병일지',(pageState.notes.map((v,i)=>btn('<div>'+one(v.day)+' · '+one(v.start)+' – '+one(v.end)+'<small>'+one(v.text)+'</small></div>','수정'+i)).join('')||info('작성한 일지가 없습니다.'))+primary('간병일지 작성'))
 case '보험금 청구하기':return pageContent('보험 청구 지원','<h3>보험금 청구, 이제 간단하게</h3><p>정보를 한 번 입력해 여러 보험사의 서류를 준비합니다. 증빙서류 촬영과 첨부, 설계사와 함께 서류를 준비하는 기능이 있습니다.</p>'+primary('청구 시작하기')+btn('청구 내역 조회하기')+hint())
 case '청구 시작하기':return claim()
 case '청구 내역 조회하기':return pageContent(k,(pageState.claims.map(v=>info(one(v.date)+' · 전송 예시\n'+one(v.companies.join(', '))+' · '+one(v.kind))).join('')||info('청구 내역이 없습니다.'))+primary('청구 시작하기'))
 case '설계사 전용':return pageContent(k,hint('설계사 권한이 필요한 화면입니다. 아래는 서류 준비와 서명 요청을 위한 예시입니다.')+btn('청구 서류 준비','청구 시작하기')+btn('서명 요청 체험','서명 요청')+btn('청구 내역 조회하기'))
 case '서명 요청':return complete('서명 요청 예시','고객에게 전송할 요청서를 준비했습니다.')
 case '로그인':return loginModal()
 case '회원가입':return display(k,hint('실제 비밀번호나 개인정보를 받지 않습니다. 예시 회원으로 체험하세요.')+info('김가온 · 일반 회원\n휴대폰 010-0000-0000')+primary('회원가입 체험','회원 시작')+btn('로그인'))
 case '회원 시작':pageState.logged=true;persist();accountUI();panel.close();return
 case '로그아웃':pageState.logged=false;persist();accountUI();panel.close();return
 case '마이페이지':if(!pageState.logged)return openPage('로그인',true);return display(k,info('김가온 · 예시 회원\n보유 포인트 '+pageState.points.toLocaleString()+' P · 신청 '+pageState.requests.length+'건')+list(['가족 간병인 신청 현황','전문 간병인 요청 현황','동행 매니저 요청 현황'])+btn('작성한 간병일지','일지 목록')+btn('청구 내역 조회하기')+pageState.workers.map(t=>summary(t,'등록 예시 완료')).join('')+btn('로그아웃','로그아웃','light'))
 case '공지사항':{
  const rows=notices.map(([t,d,h],i)=>btn('<div>'+t+'<small>'+d+' · 조회 '+h+'</small></div>','공지'+i)).join('')
  return pageContent(k,'<label>공지 검색<input type="search" placeholder="제목을 입력하세요"></label><div class="list">'+rows+'</div><p hidden>일치하는 공지가 없습니다.</p>',s=>{
   const search=s.querySelector('input')
   search.value=noticeSearch
   search.oninput=()=>{
    noticeSearch=search.value
    s.querySelectorAll('.row').forEach((b,i)=>b.hidden=!notices[i][0].includes(noticeSearch.trim()))
    s.querySelector('p').hidden=!!s.querySelector('.row:not([hidden])')
   }
   search.oninput()
  })
 }
 case '자료실':return pageContent(k,resources.map(([t],i)=>btn(t,'자료'+i)).join(''))
 case '영상0':case '영상1':return guide(k==='영상1')
 case '상담 연결':return display(k,hint('케어헬퍼 공개 연락처 예시입니다. 실제 전화는 걸리지 않습니다.')+summary('고객센터','1866-1004')+list(['간편 전화등록','회원 문의','카톡 상담']))
 case '카톡 상담':return display(k,hint('카카오톡 채널 상담 미리보기입니다. 외부로 연결되지 않습니다.')+info('어떤 도움이 필요하신가요?')+list(['원격일지작성','간병인 요청','보험금 청구하기','회원 문의']))
 case '원격일지작성':return display(k,info('간병인 본인이 채널에서 원격 지원을 요청합니다. 별도 설치 없이 휴대폰으로 도움을 받을 수 있습니다.')+primary('간병일지 작성'))
 case '지점 신청':return form('지점 신청서',hint(),[1,2,3].map((x,i)=>field('region'+x,x+'지망 지역',['서울','경기','인천'][i])).join('')+info('김가온 · 010-0000-0000 · 예시 회원')+field('address','거주지','서울')+field('job','현재 직업','간병인')+area('자기소개 및 신청 동기','지역에서 돌봄을 지원하고 싶습니다.'),'신청서 제출 체험',()=>complete('지점 신청 예시 완료','신청 내용을 확인했습니다.'))
 case '이용 리뷰':case '포인트 사용 후기':case '회원 문의':case '손해사정 문의':{
  const review=k.includes('리뷰')||k.includes('후기')
  const posts=pageState.questions.filter(q=>q.category===k).map(q=>info(one(q.text))).join('')
  return form(k,hint()+posts+(review?info(k==='이용 리뷰'?'예시 후기 · 가족 간병 신청부터 일지 작성까지 한곳에서 확인했어요.':'예시 후기 · 모은 포인트로 부모님께 꽃바구니를 보냈어요.'):''),area(review?'후기 작성':'문의 내용'),review?'후기 등록':'문의 등록',v=>{pageState.questions.unshift({category:k,text:v.text});persist();openPage(k,true)},review?pageContent:display)
 }
 default:throw Error('연결되지 않은 메뉴 '+k)
 }
}

if(location.hash.startsWith('#/'))renderRoute()
