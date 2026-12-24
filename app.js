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
 '고객의 소리':['이용 리뷰','회원 문의','상담 불편·불친절 신고','손해사정 문의','지점 신청'],
 '빠른 고객지원':['상담 연결','카톡 상담'],
 '센터 안내':['회사 소개','제휴 안내','서비스 소개']
}
const quick=['간병인 요청','간편 전화등록','간병일지 작성','설계사 전용','보험금 청구하기']
const notices=[
 {
  title:'간병일지 원격 작성 지원 안내',date:'2026.12.09',hits:386,category:'간병일지',
  intro:'간병일지를 처음 쓰시거나 휴대전화에서 작성 화면을 찾기 어려운 분을 위해 카톡 상담에 ‘원격일지작성’ 항목을 마련했습니다. 작성하다가 막힌 부분부터 안내를 받으실 수 있습니다.',
  sections:[
   ['상담을 시작하려면','카톡 상담을 열고 ‘원격일지작성’을 선택해 주세요. 일지를 아직 시작하지 못했다면 ‘간병일지 작성’으로 이동해 간병인 정보를 먼저 확인해 주세요.'],
   ['이미 작성한 일지가 있다면','‘작성한 간병일지’에서 해당 날짜를 먼저 찾아보세요. 시작 시간이 잘못됐거나 돌봄 내용이 빠졌다면 기존 기록을 열어 고칠 수 있습니다. 같은 날짜의 일지를 다시 쓸 필요가 없습니다.'],
   ['상담할 때 주의해 주세요','“밤 9시에 시작해 다음 날 아침에 끝났는데 종료 시간이 저장되지 않아요”처럼 화면에 보이는 항목과 상황을 알려 주세요. 인증번호나 환자의 신분증 사진은 보내지 마세요.']
  ],action:['카톡 상담 열기','카톡 상담']
 },
 {
  title:'가족 간병인 등록 인원 확대 안내',date:'2026.11.25',hits:426,category:'가족간병',
  intro:'가족이 번갈아 환자를 돌보는 경우, 한 번의 신청으로 등록할 수 있는 간병인 수가 기존 3명에서 최대 5명으로 늘어났습니다. 대표 간병인을 포함해 실제로 돌봄에 참여하는 인원을 선택해 주세요.',
  sections:[
   ['교대로 간병할 때 인원 계산','평일에는 배우자가, 주말에는 자녀 두 분이 번갈아 간병한다면 총 3명입니다. 같은 사람이 월요일과 수요일에 두 번 간병하더라도 한 명으로 계산합니다.'],
   ['신청서에서 확인할 항목','가족 간병인 신청에서 보험사를 고른 뒤 ‘등록할 간병인 수’를 선택해 주세요. 신청 내용 확인 화면에서 관계와 인원, 병원명, 간병 시작일을 함께 확인할 수 있습니다. 인원이 다르면 ‘내용 수정’을 눌러 바로잡아 주세요.']
  ],action:['가족 간병인 신청으로 이동','가족 간병인 신청']
 },
 {
  title:'보험금 청구 서류 전송 지원 안내',date:'2026.11.23',hits:399,category:'보험청구',
  intro:'간병이 끝난 뒤 여러 보험사에 제출할 서류를 준비하는 분들을 위해 청구 화면에서 서류와 서명, 입력한 내용을 차례로 확인할 수 있도록 했습니다. 시안에서는 예시 서류로 전송 과정을 살펴볼 수 있습니다.',
  sections:[
   ['서류를 준비할 때','여러 차례 입원했다면 먼저 이번에 청구하려는 기간을 정리해 주세요. 예를 들어 퇴원 후 다른 병원에 다시 입원했다면 각 병원의 이용 기간과 영수증을 구분해 두면 날짜를 대조하기 쉽습니다.'],
   ['마지막 확인 화면에서','피보험자 정보를 확인하고 보험사를 선택한 뒤 청구 항목과 발생 일자, 경위를 입력합니다. 수익자와 증빙서류, 서명까지 확인하면 마지막 단계에서 선택한 보험사와 입력한 내용을 한 번에 검토할 수 있습니다.'],
   ['전송 후 내역 확인','완료 화면에서 ‘청구 내역 보기’를 선택해 보세요. 시안에 입력한 내용은 현재 탭에서만 확인할 수 있으며 보험사로 전송되지 않습니다.']
  ],action:['보험금 청구 안내 보기','보험금 청구하기']
 },
 {
  title:'여러 보험사의 청구 내역 확인 방법',date:'2026.11.10',hits:501,category:'보험청구',
  intro:'여러 보험사를 함께 선택해 청구한 뒤 어느 보험사를 선택했는지 다시 확인하고 싶다는 문의가 많습니다. 청구 내역은 한 번에 작성한 신청서 단위로 표시됩니다.',
  sections:[
   ['보험사 두 곳을 함께 선택했다면','같은 신청서에서 두 곳을 선택하면 한 건의 내역에 두 보험사 이름이 나란히 표시됩니다. 목록에서 해당 줄을 누르면 청구 항목과 발생 일자, 경위서 등 작성한 내용을 펼쳐 볼 수 있습니다.'],
   ['같은 날짜에 여러 번 작성했다면','목록에 표시되는 날짜는 작성한 날입니다. 입원한 날과 다를 수 있으므로 각 내역을 열어 발생 일자와 경위서를 함께 비교해 주세요. 이 화면의 체험 기록으로는 실제 보험사의 심사 결과를 확인할 수 없습니다.']
  ],action:['청구 내역 조회하기','청구 내역 조회하기']
 },
 {
  title:'고객센터 상담 시간 및 전화 예약 안내',date:'2026.11.02',hits:463,category:'고객지원',
  intro:'병동에 계시거나 진료 일정 때문에 바로 통화하기 어려운 분은 간편 전화등록에서 상담받기 편한 시간을 미리 선택하실 수 있습니다.',
  sections:[
   ['운영 시간','평일은 오전 9시부터 오후 10시까지, 토요일과 일요일 및 공휴일은 오전 9시부터 오후 6시까지입니다. 전화 예약은 화면에서 선택할 수 있는 시간대를 기준으로 해 주세요.'],
   ['예약 시간 변경과 취소','상담 주제와 날짜, 시간을 고른 뒤 예약 내용을 확인해 주세요. 병원 일정이 바뀌면 간편 전화등록을 다시 열어 기존 내역에서 ‘예약 변경’ 또는 ‘예약 취소’를 선택하실 수 있습니다. 이 시안은 실제 통화 없이 예약 절차만 체험할 수 있습니다.']
  ],action:['전화 상담 예약 열기','간편 전화등록']
 },
 {
  title:'상담 중 불편 사항을 접수하는 방법',date:'2026.12.23',hits:12,category:'고객지원',
  intro:'상담 과정에서 안내가 충분하지 않았거나 같은 사안에 대해 서로 다른 설명을 들으셨다면 고객센터의 ‘상담 불편·불친절 신고’ 게시판에 남겨 주세요. 어느 단계에서 어떤 어려움이 있었는지 구체적으로 적어 주시면 상황을 파악하는 데 도움이 됩니다.',
  sections:[
   ['어떤 내용을 적으면 되나요?','상담을 받은 날짜와 대략적인 시간, 전화나 카톡 등 이용한 상담 방법을 적어 주세요. 이어서 처음 문의한 내용과 당시 안내받은 내용, 다시 확인하고 싶은 점을 순서대로 적으시면 됩니다. 상담 담당자의 이름을 모르셔도 괜찮습니다.'],
   ['작성 예시','“12월 18일 오후 2시쯤 전화로 가족 간병 신청 방법을 문의했습니다. 형제 두 명이 교대로 돌본다고 말씀드렸는데, 한 명씩 따로 신청해야 하는지 한 번에 두 명을 등록할 수 있는지 설명을 듣지 못했습니다. 인원을 어디에서 선택하는지 다시 안내받고 싶습니다.”'],
   ['등록한 글 확인','신고 게시판에서 ‘내 접수’를 선택하면 직접 작성한 글을 볼 수 있습니다. 이 시안에서는 작성한 글이 현재 탭에만 남습니다. 환자 이름이나 연락처 등 실제 개인정보는 적지 마세요.']
  ],action:['신고 게시판으로 이동','상담 불편·불친절 신고']
 }
]
const resources=[
 {
  title:'간병일지 작성 방법과 야간 간병 기록 예시',date:'2026.12.10',hits:315,category:'간병일지',
  intro:'간병일지는 실제로 돌봄을 시작한 날짜와 시간, 그날 도운 일을 기록하는 문서입니다. 다음 날 아침에 간병을 마쳤을 때는 종료 날짜를 구분해 주세요.',
  sections:[
   ['날짜와 시간 입력','간병인 확인을 마치고 ‘간병 날짜’에 돌봄을 시작한 날을 넣습니다. 12월 8일 밤 9시부터 9일 아침 7시까지 간병했다면 날짜는 12월 8일, 시작은 21시, 종료는 07시로 입력하고 ‘다음 날 종료’를 선택합니다.'],
   ['돌봄 내용 작성','“저녁 식사 후 세면을 도왔습니다. 밤 11시와 새벽 4시에 화장실에 동행했고 아침에는 식사를 준비했습니다.”처럼 직접 한 일을 시간 순으로 적어 주세요.'],
   ['저장한 뒤 확인','‘일지 저장’을 누른 뒤 ‘작성한 일지 보기’에서 날짜와 시간이 맞는지 확인해 주세요. 밤을 넘긴 기록은 종료 시간 앞에 ‘다음 날’이 표시됩니다.']
  ],action:['간병일지 작성으로 이동','간병일지 작성']
 },
 {
  title:'저장한 간병일지의 시간과 내용 수정 방법',date:'2026.11.28',hits:248,category:'간병일지',
  intro:'간병을 마친 시간을 잘못 입력했거나 돌봄 내용을 나중에 보충해야 할 때는 저장한 일지를 열어 수정할 수 있습니다. 이미 작성한 기록을 먼저 찾아 주세요.',
  sections:[
   ['수정할 일지 찾기','‘작성한 간병일지’에서 간병을 시작한 날짜와 시간대를 확인합니다. 같은 날 오전과 오후에 따로 기록했다면 돌봄 내용까지 비교해 수정할 항목을 선택해 주세요.'],
   ['시간을 바꾸는 경우','오후 6시로 기록한 종료 시간을 오후 7시로 고치려면 종료 시간만 19시로 바꾸면 됩니다. 간병을 시작한 날에 종료했다면 ‘다음 날 종료’가 해제되어 있는지도 확인해 주세요.'],
   ['수정 내용 저장','‘일지 저장’을 누르고 수정 완료 화면이 뜨면 목록으로 돌아가 바뀐 내용을 확인하세요. 이 시안에서 작성한 일지는 같은 브라우저 탭에서만 조회할 수 있습니다.']
  ],action:['작성한 간병일지 보기','일지 목록']
 },
 {
  title:'손해사정 문의 전에 정리할 질문과 작성 예시',date:'2026.11.14',hits:175,category:'문의안내',
  intro:'입원 기간과 간병 기간이 다르거나 병원을 옮긴 경우에는 날짜별로 상황을 먼저 정리해 보세요. 확인하고 싶은 사항을 마지막에 질문으로 남기면 문의의 요점이 분명해집니다.',
  sections:[
   ['날짜별로 적어 둘 내용','처음 입원한 날, 간병을 시작한 날, 병원을 옮긴 날, 퇴원한 날을 순서대로 적습니다. 이미 받은 서류가 있다면 문서 이름과 그 서류에 적힌 기간도 함께 정리합니다.'],
   ['문의 예시','“11월 2일부터 9일까지 입원했고 가족이 간병한 기간은 3일부터 8일까지입니다. 입퇴원 확인서에는 입원 기간만 적혀 있습니다. 두 기간이 다른 경우 어떤 자료를 더 준비해야 하는지 궁금합니다.”'],
   ['개인정보는 빼 주세요','문서의 종류와 궁금한 점만 적어도 충분합니다. 질문 예시를 따라 작성할 때 증권번호나 주민등록번호, 실제 진료 기록은 입력하지 마세요.']
  ],action:['손해사정 문의로 이동','손해사정 문의']
 },
 {
  title:'보험사별 가입 한도를 확인할 때 살펴볼 항목',date:'2026.11.03',hits:151,category:'보험청구',
  intro:'여러 계약을 한꺼번에 살펴볼 때는 보험사 이름만 적어 두면 어떤 계약에 관한 안내였는지 헷갈리기 쉽습니다. 계약별로 확인할 내용을 구분해 두는 방법을 소개합니다.',
  sections:[
   ['계약별로 나누어 기록하기','보험사, 상품명, 가입 시기, 확인하려는 특약명을 한 줄에 적어 두세요. 같은 회사의 상품이 두 개라면 별도의 줄에 적고 어떤 자료에서 확인했는지 함께 기록해 두면 다시 찾기 편합니다.'],
   ['상담 전에 질문 정리하기','“안내받은 금액은 하루 기준인가요?”, “기간을 계산하는 기준일은 언제인가요?”처럼 금액과 기간을 나누어 질문해 보세요. 안내를 받은 날짜와 답변을 같은 줄에 적어 두면 이후에 비교하기 쉽습니다.'],
   ['계약 내용 확인','이 글은 질문을 정리하기 위한 예시입니다. 개별 계약에 적용되는 금액과 조건은 해당 계약의 약관과 가입한 보험사의 안내를 확인해 주세요.']
  ]
 },
 {
  title:'간병일지 인쇄용 양식과 야간 작성 예시',date:'2026.12.23',hits:86,category:'간병일지',
  files:[
   {path:'diary.pdf',name:'간병일지_빈양식.pdf',bytes:33174},
   {path:'diary-example.pdf',name:'간병일지_야간작성예시.pdf',bytes:39656}
  ],
  intro:'병실에서 휴대전화로 바로 기록하기 어려울 때 쓸 수 있는 간병일지입니다. 빈 양식과 작성한 예시를 함께 올렸습니다. 두 파일 모두 A4 용지 한 장에 맞춰 인쇄할 수 있습니다.',
  sections:[
   ['날짜가 바뀌는 야간 간병','작성 예시에는 12월 8일 밤 9시부터 다음 날 아침 7시까지의 기록이 담겨 있습니다. 첫 칸에서 시작 날짜와 종료 날짜가 어떻게 다른지 확인한 뒤 시간 순서대로 돌봄 내용을 적어 보세요.'],
   ['교대할 때 남길 메모','마지막 칸에는 다음 가족이 알아야 할 일정을 짧게 적습니다. 예를 들어 “오전 10시에 보호자 상담이 있습니다. 안내지는 침대 옆 서랍에 두었습니다.”처럼 시간과 장소를 함께 쓰면 찾기 쉽습니다.']
  ],action:['간병일지 작성 방법 보기','자료0']
 },
 {
  title:'가족 간병 주간 교대표 양식',date:'2026.12.20',hits:127,category:'가족간병',
  files:[{path:'handover.pdf',name:'가족간병_주간교대표.pdf',bytes:34263}],
  intro:'여러 가족이 교대로 간병할 때 일주일 일정을 한눈에 살펴볼 수 있는 양식입니다. 요일별로 주간과 야간 담당자, 교대 시간, 전달할 사항을 적을 수 있습니다.',
  sections:[
   ['처음 일정을 정할 때','먼저 병원 방문이나 가족 일정처럼 시간이 정해진 약속을 맨 위에 적어 주세요. 그다음 월요일부터 일요일까지 각자 맡을 수 있는 시간을 채우고 비어 있는 시간대를 확인합니다.'],
   ['교대 시간이 달라졌다면','예정된 시간과 실제 교대한 시간이 다르다면 마지막 메모 칸에 변경 내용을 남겨 주세요. 예를 들어 “수요일 저녁 교대가 6시에서 7시로 변경되어 가족 A가 한 시간 더 머물렀습니다.”처럼 적을 수 있습니다.']
  ],action:['가족 간병인 신청으로 이동','가족 간병인 신청']
 },
 {
  title:'병원 동행 전 준비물과 약속 장소 체크리스트',date:'2026.12.15',hits:164,category:'병원동행',
  files:[{path:'escort.pdf',name:'병원동행_준비체크리스트.pdf',bytes:40189}],
  intro:'예약 시각과 동행인을 만나는 시각을 구분하고, 출발 전에 준비물을 확인할 수 있도록 체크리스트를 준비했습니다. 인쇄한 뒤 확인한 항목에 표시해 보세요.',
  sections:[
   ['전날 함께 확인할 사항','진료 예약이 오전 10시라면 이동과 접수에 걸리는 시간을 고려해 만나는 시각을 따로 정합니다. 건물이 여러 동인 병원은 “본관 1층 동쪽 출입구 안쪽”처럼 구체적인 장소를 적어 주세요.'],
   ['출발하기 전에','병원에서 안내한 서류와 개인 물품을 챙겼는지 살펴보세요. 진료 뒤에 검사나 다른 일정이 있다면 마지막 칸에 적어 동행인과 귀가 시간을 조율할 때 참고하시면 됩니다.']
  ],action:['동행 매니저 요청으로 이동','동행 매니저 요청']
 }
]

function orderedPosts(posts,prefix){
 return posts.map((post,i)=>({...post,key:prefix+i})).sort((a,b)=>b.date.localeCompare(a.date))
}
const publication={'공지사항':orderedPosts([...notices,...olderNotices],'공지'),'자료실':orderedPosts(resources,'자료')}
const pageState={logged:false,requests:[],notes:[],claims:[],questions:[],workers:[],branches:[],signatures:[]}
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
  '제휴 안내':['제휴처 목록','지점 신청','회원 문의'],
  '서비스 소개':['서비스 이용 안내','간병인 요청','간편 전화등록','간병일지 작성','보험금 청구하기']
 }
 const mega=menuTitles.includes(name)
 const titles=mega?menuTitles:name==='계정'?['회원 메뉴']:
  ['회원 메뉴','센터 안내',...services,'빠른 이용',...help]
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
 if(trigger===activeTrigger&&!hover)return closeMenu()
 if(hover&&activeTrigger&&dropdown.classList.contains('mega')){
  activeTrigger.setAttribute('aria-expanded','false')
  activeTrigger=trigger
  trigger.setAttribute('aria-expanded','true')
  dropdown.querySelector('.selected')?.classList.remove('selected')
  dropdown.children[menuTitles.indexOf(name)].classList.add('selected')
  return
 }
 closeMenu()
 activeTrigger=trigger
 trigger.setAttribute('aria-expanded','true')
 menuGroups(name)
 dropdown.hidden=false
 if(route){
  for(const link of dropdown.querySelectorAll('a')){
   if(link.hash===location.hash)link.setAttribute('aria-current','page')
  }
 }
 dropdown.scrollTop=0
 const mega=dropdown.classList.contains('mega')
 const rect=(mega?mainNav:trigger).getBoundingClientRect()
 const compact=mega&&rect.width<596
 dropdown.classList.toggle('compact',compact)
 dropdown.style.width=mega&&!compact?rect.width+'px':''
 dropdown.classList.toggle('narrow',mega&&rect.width<750)
 const headerBottom=$('header').getBoundingClientRect().bottom
 document.body.style.setProperty('--header-bottom',headerBottom+'px')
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
  const first=dropdown.children[menuTitles.indexOf(name)]?.querySelector('a,button')||dropdown.querySelector('a,button')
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
function highlightColumn(e){
 if(!dropdown.classList.contains('mega'))return
 const column=e.target.closest('section')
 if(!column||column.classList.contains('selected'))return
 dropdown.querySelector('.selected')?.classList.remove('selected')
 column.classList.add('selected')
}
dropdown.addEventListener('pointerover',highlightColumn)
dropdown.addEventListener('focusin',highlightColumn)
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
let menuWidth=innerWidth
addEventListener('resize',()=>{
 if(menuWidth!==innerWidth)closeMenu()
 menuWidth=innerWidth
})
all('.action,.shortcuts article').forEach((e,i)=>bind(e,quick[i]))
all('.resources>div').forEach((e,i)=>bind(e,['이용 리뷰','상담 연결','카톡 상담'][i]))
bind($('.quick h2'),'빠른 이용')
bind($('.stats'),'방문자 현황')
all('.entry').forEach((e,i)=>{
 const {title,date,hits,category,key}=publication['공지사항'][i]
 e.querySelector('em').textContent=category
 e.childNodes.forEach(node=>{if(node.nodeType===3&&node.textContent.trim())node.nodeValue=title})
 const views=e.querySelector('span')
 if(views.lastChild?.nodeType===3)views.lastChild.nodeValue=' '+hits
 e.querySelector('time').textContent=date
 bind(e,key)
})
const noticeHeading=$('.news h2,.notice h2')
bind(noticeHeading.querySelector('span,small'),'공지사항')
noticeHeading.addEventListener('click',e=>{
 if(e.target.closest('[role=button]'))return
 navigate('공지사항')
})
const account=$('.login,.signin'), greet=$('.intro,.welcome')
const defaultGreeting=greet.innerHTML, defaultAccount=account.innerHTML
function accountUI(){
 greet.innerHTML=defaultGreeting;account.innerHTML=defaultAccount
 const logged=pageState.logged
 if(logged){
  greet.querySelector('h2').textContent='김가온 님'
  greet.querySelector('p').textContent='신청 현황 '+pageState.requests.length+'건'
  account.children[0].textContent='마이페이지';account.children[1].textContent='로그아웃'
 }
 bind(greet,'계정');for(const b of account.children)bind(b,b.textContent)
}
accountUI()
const hero=$('.forest,.hero')
const headline=hero.querySelector('h1'), description=hero.querySelector('p')
const actions=hero.querySelectorAll('.buttons b,.ctas b')
const firstPhoto=hero.querySelector('img')
hero.addEventListener('click',e=>{
 if(e.target.closest('.buttons,.ctas,.pager'))return
 if(!window.getSelection().toString())actions[0].click()
})
const heroSlides=[
 {title:headline.innerHTML, text:description.textContent, image:firstPhoto.getAttribute('src'),
  alt:'숲길을 함께 걸으며 웃는 두 남성', primary:'가족 간병인 신청', secondary:'신청 현황 확인', history:'가족 간병인 신청 현황'},
 {title:'오늘의 돌봄을<br><strong>간병일지에</strong>', text:'간병 시간과 돌봄 내용을 휴대폰으로 기록하세요.',
  image:'assets/banner-diary.webp', alt:'소파에 앉아 함께 휴대폰을 보는 어머니와 딸',
  primary:'간병일지 작성', secondary:'내 일지 보기', history:'일지 목록'},
 {title:'병원 가는 길,<br><strong>함께 걸어요</strong>', text:'진료 일정에 맞춰 동행 매니저를 요청하세요.',
  image:'assets/banner-escort.webp', alt:'병원에서 대화를 나누며 함께 걷는 어르신과 동행 매니저',
  primary:'동행 매니저 요청', secondary:'요청 현황 확인', history:'동행 매니저 요청 현황'}
]
// Overlap the copy so a line break never moves the controls or the content below.
headline.replaceChildren()
description.replaceChildren()
headline.classList.add('banner-lines')
description.classList.add('banner-lines')
const banners=heroSlides.map((data,i)=>{
 const photo=i===0?firstPhoto:new Image()
 if(i){
  photo.src=data.image
  firstPhoto.parentElement.append(photo)
 }
 photo.alt=data.alt
 photo.className='banner-photo'
 const title=document.createElement('span'), text=document.createElement('span')
 title.innerHTML=data.title
 text.textContent=data.text
 headline.append(title)
 description.append(text)
 return [photo,title,text]
})
let current=0,cycling=false,bannerTimer
const pager=hero.querySelector('.pager')||document.createElement('div')
pager.className='pager'
pager.setAttribute('role','group')
pager.setAttribute('aria-label','배너 조작')
headline.setAttribute('aria-atomic','true')
hero.append(pager)
pager.innerHTML='<button aria-label="이전 배너"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button><b>01</b><span class="track"></span>'+String(heroSlides.length).padStart(2,'0')+'<button aria-label="다음 배너"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button><button class="pause">▶</button>'
function slide(n){
 current=(n+heroSlides.length)%heroSlides.length
 const data=heroSlides[current]
 banners.forEach((elements,i)=>{
  for(const el of elements)el.setAttribute('aria-hidden',String(i!==current))
 })
 actions[0].firstChild.nodeValue=data.primary+' '
 actions[1].firstChild.nodeValue=data.secondary+' '
 bind(actions[0],data.primary)
 bind(actions[1],data.history)
 pager.querySelector('b').textContent=String(current+1).padStart(2,'0')
 pager.style.setProperty('--progress',((current+1)*100/heroSlides.length)+'%')
}
function cycle(on){
 clearInterval(bannerTimer)
 cycling=on
 const b=pager.querySelector('.pause')
 b.textContent=on?'Ⅱ':'▶'
 b.setAttribute('aria-label',on?'배너 멈춤':'배너 재생')
 headline.setAttribute('aria-live',on?'off':'polite')
 if(on)bannerTimer=setInterval(()=>{
  if(panel.open||document.hidden||site.closest('.inside')||activeTrigger)return
  if(actions[0].parentElement.matches(':hover,:focus-within'))return
  slide(current+1)
 },6000)
}
const controls=pager.querySelectorAll('button')
controls[0].onclick=()=>{slide(current-1);cycle(cycling)}
controls[1].onclick=()=>{slide(current+1);cycle(cycling)}
controls[2].onclick=()=>cycle(!cycling)
slide(0)
cycle(!reduce.matches)
reduce.addEventListener('change',e=>{if(e.matches)cycle(false)})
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
let stack=[],currentView=null
function display(title,content,init){
 panel.classList.toggle('login-modal',title==='회원 로그인')
 currentView=()=>display(title,content,init)
 panel.innerHTML='<div class="dialog-heading">'+(stack.length?'<button aria-label="이전 화면" data-back>‹</button>':'')+'<div id="panelTitle">'+title+'</div><button aria-label="닫기" data-close>×</button></div><div class="sheet">'+content+'</div>'
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
 panel.querySelector('[data-close]').focus({preventScroll:true})
 if(init)init(panel.querySelector('.sheet'))
}
function form(title,content,fields,label,submitAction,render=pageContent,draft){
 render(title,content+'<form autocomplete="off">'+fields+'<p class="validation" role="alert" hidden></p>'+submit(label)+'</form>',sheet=>{
  const node=sheet.querySelector('form')
  const message=node.querySelector('.validation')
  for(const input of node.querySelectorAll('[name]')){
   if(!draft||!Object.hasOwn(draft,input.name))continue
   if(input.type==='checkbox')input.checked=!!draft[input.name]
   else input.value=draft[input.name]
  }
  node.oninput=e=>{
   const input=e.target
   message.hidden=true
   node.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'))
   if(draft&&input.name)draft[input.name]=input.type==='checkbox'?input.checked:input.value
  }
  function invalid(input,text){
   message.hidden=false
   message.textContent=text
   input.setAttribute('aria-invalid','true')
   input.focus()
   message.scrollIntoView({block:'nearest'})
  }
  node.onsubmit=e=>{
   e.preventDefault()
   for(const input of node.querySelectorAll('input[required],textarea[required]')){
    if(!input.value.trim())return invalid(input,'공백만 입력할 수 없습니다. 내용을 입력해 주세요.')
   }
   const data=Object.fromEntries(new FormData(node))
   for(const key of Object.keys(data))data[key]=data[key].trim()
   if(draft)Object.assign(draft,data)
   submitAction(data,(name,text)=>invalid(node.elements.namedItem(name),text))
  }
 })
}
function complete(title,desc,to='홈',label='홈으로'){
 persist();accountUI();stack=[]
 if(route&&routes.has(to)){
  if(route!==to)history.replaceState(history.state,'',routeHash(to))
  renderRoute(true)
 }
 display(title,'<div class="complete">✓</div><p>'+desc+'</p>'+hint('목업에서만 처리되었습니다. 실제 전송이나 결제는 없습니다.')+primary(label,to))
}
panel.onclose=()=>{stack=[];currentView=null}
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
function pickInsurance(title,lead,selected,next){
 const options=Object.entries(insurers).map(([group,words])=>'<h3>'+group+'</h3><div class="tags">'+words.split(' ').map(t=>'<button type="button" aria-pressed="'+selected.includes(t)+'">'+t+'</button>').join('')+'</div>').join('')
 pageContent(title,lead+options+'<button class="primary" id="chosen">선택 완료</button>',s=>{
  const done=s.querySelector('#chosen')
  done.disabled=!selected.length
  s.querySelectorAll('.tags button').forEach(b=>b.onclick=()=>{
   const t=b.textContent
   if(selected.includes(t))selected.splice(selected.indexOf(t),1)
   else selected.push(t)
   s.querySelectorAll('.tags button').forEach(a=>a.setAttribute('aria-pressed',String(selected.includes(a.textContent))))
   done.disabled=!selected.length
  })
  done.onclick=()=>next(selected)
 })
}
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function saveRequest(type,details){
 pageState.requests.unshift({type,details,date:today()})
 const action=type==='가족 간병인'?'신청':'요청'
 complete(type+' '+action+' 완료',action+' 현황에서 작성한 내용을 확인할 수 있습니다.',type+' '+action+' 현황',action+' 현황 보기')
}
function family(transfer=false,selected=[],draft={}){
 const title=transfer?'전원 또는 재입원':'가족 간병인 신청'
 pickInsurance('보험사 선택','<p>'+title+' · 가입하신 간병보험사를 선택해 주세요.</p>',selected,chosen=>{
  steps.push(()=>family(transfer,chosen,draft))
  const fields=select('relation','간병인과 환자의 관계',['가족','지인'])+select('number','등록할 간병인 수',['1명','2명','3명','4명','5명'])+field('region','간병 지역','서울 중구')+field('hospital',transfer?'전원 또는 재입원할 병원':'입원 병원','가온병원')+field('start','간병 시작일',today(),'date')
  form(title,hint()+summary('선택한 보험사',chosen.join(', '))+info('환자 김예시 · 대표 간병인 이가온\n최대 5명까지 등록할 수 있습니다.'),fields,'신청 내용 확인',v=>{
   display('신청 내용 확인',summary('신청 구분',transfer?'전원·재입원':'신규등록')+summary('환자','김예시')+summary('보험사',chosen.join(', '))+summary('간병인',v.relation+' · '+v.number)+summary('간병 지역',v.region)+summary('병원',v.hospital)+summary('시작일',v.start)+hint()+'<button class="primary" id="finish">신청 체험 완료</button><button data-close class="light">내용 수정</button>',s=>s.querySelector('#finish').onclick=()=>saveRequest('가족 간병인',[transfer?'전원·재입원':'신규등록','김예시 · 이가온',v.relation+' '+v.number,v.hospital,chosen.join(', '),v.start,v.region]))
  },pageContent,draft)
 })
}
function professional(draft={}){
 form('전문 간병인 요청',hint()+'<h3>환자 성함을 입력해 주세요.</h3>',field('name','환자 성명','김예시'),'다음',v=>{
  steps.push(()=>professional(draft))
  form('전문 간병인 요청',summary('환자',v.name)+hint('이후 단계는 맞춤형 매칭을 위한 예시입니다.'),field('hospital','병원명','가온병원')+select('mobility','환자 상태',['자가보행 가능','휠체어 이용','와상 상태','지팡이 보행','보조기구 보행','기타'])+field('start','간병 시작일',today(),'date')+select('shift','필요한 시간',['주간','야간','24시간'])+select('preference','간병인 성별',['무관','여성','남성']),'요청하기',data=>saveRequest('전문 간병인',[v.name,data.hospital,data.mobility,data.start,data.shift,data.preference]),pageContent,draft)
 },pageContent,draft)
}
const escortCost=value=>(parseInt(value)*18000).toLocaleString('ko-KR')+'원'
const miniNote=(name,title)=>'<label>'+title+'<textarea name="'+name+'" maxlength="300"></textarea></label>'
function accompany(){
 form('동행 매니저 요청서',hint(),'<h3>1. 환자 정보</h3>'+info('김예시 · 010-0000-0000 · 생년월일 확인 예시')+select('mobility','환자 상태',['자가보행 가능','휠체어 이용','와상 상태','지팡이 보행','보조기구 보행','기타'])+miniNote('memo','전달할 사항 (선택)')+'<h3>2. 동행 정보</h3>'+field('from','출발지 주소','서울역 1번 출구')+field('to','목적지 주소','서울시 중구 가온로 1')+field('hospital','병원 이름','가온병원')+select('how','이동 수단',['대중교통(버스)','택시','이동 약자 택시'])+pairs(field('day','예약 일자',today(),'date'),field('hour','예약 시간','10:00','time'))+'<h3>3. 동행 시간 및 이용요금</h3>'+select('length','동행 시간',Array.from({length:21},(_,i)=>(i+4)+'시간'))+'<p class="fine" id="price"></p>','동행 요청하기',v=>saveRequest('동행 매니저',[v.day+' '+v.hour,v.length,v.how,v.from+' → '+v.to,v.hospital,v.mobility,v.memo,escortCost(v.length)]))
 const lengthBox=page.querySelector('[name=length]')
 lengthBox.onchange=()=>$('#price').textContent='총 이용요금 예시 · '+escortCost(lengthBox.value)+' (수수료 포함)'
 lengthBox.onchange()
}
function worker(type){
 const cities=['서울특별시','경기도','강원특별자치도','부산광역시','인천광역시','대구광역시','대전광역시','광주광역시','울산광역시','충청남도','충청북도','경상북도','경상남도','전북특별자치도','전라남도','제주특별자치도','세종특별자치시']
 const saved=pageState.workers.find(w=>w.type===type)
 const draft=saved?{...saved,region:saved.regions[0],license:saved.licenses[0]||''}:{}
 const profile='<h3>기본 정보</h3>'+info('이가온 · 010-0000-0000 · 본인확인 예시')+
  field('address','거주지','서울시 중구')+
  '<h3>경력 정보</h3>'+field('years','경력 연수',2,'number','min="0" max="65"')+'<label>자격증 (선택)<input name="license" maxlength="80" placeholder="자격증 이름"></label>'+
  '<button type="button" class="light" id="add-license">자격증 추가</button>'+miniNote('bio','자기소개 (선택)')+
  '<h3>서비스 정보</h3>'+select('region','서비스 가능 지역',cities)+
  '<button id="more" class="light" type="button">지역 추가</button><h3>계좌 정보</h3>'+
  select('bank','은행 선택',['국민은행','신한은행','하나은행','우리은행','기업은행','새마을금고'])+
  info('예시 계좌 · 000-000-000000\n실제 계좌 조회 없이 체험합니다.')
 form(type+' 등록',hint()+(saved?info('저장한 프로필을 불러왔습니다. 변경한 내용은 저장 후 반영됩니다.'):''),
  profile,saved?'프로필 수정 저장':'등록 체험 완료',v=>{
  const regions=Object.keys(v).filter(key=>key.startsWith('region')).map(key=>v[key]).filter(x=>x!=='선택 안 함')
  const licenses=Object.keys(v).filter(key=>key.startsWith('license')).map(key=>v[key].trim()).filter(Boolean)
  pageState.workers=pageState.workers.filter(w=>(w.type||w)!==type)
  pageState.workers.push({type,years:v.years,address:v.address,regions:[...new Set(regions)],licenses,bio:v.bio,bank:v.bank})
  complete(saved?'프로필 수정 완료':'프로필 등록 완료',type+' 프로필을 저장했습니다.','등록 프로필','등록 프로필 보기')
 },pageContent,draft)
 function addField(id,label,values,markup){
  let count=1
  const button=$(id)
  function update(){button.disabled=count>=5;button.textContent=label+' ('+count+'/5)'}
  function append(){
   button.insertAdjacentHTML('beforebegin',markup(++count))
   update()
   return button.previousElementSibling.querySelector('input,select')
  }
  button.onclick=()=>append().focus()
  for(const value of values.slice(1,5))append().value=value
  update()
 }
 addField('#more','지역 추가',saved?.regions||[],i=>select('region'+i,'추가 지역 '+i+' (선택)',['선택 안 함',...cities]))
 addField('#add-license','자격증 추가',saved?.licenses||[],i=>'<label>자격증 '+i+' (선택)<input name="license'+i+'" maxlength="80"></label>')
}
function profiles(){
 display('등록 프로필',pageState.workers.map(w=>{
  if(typeof w==='string')return summary(w,'등록 예시 완료')
  return '<h3>'+one(w.type)+'</h3>'+summary('거주지',w.address)+summary('경력',w.years+'년')+
   summary('활동 지역',[...new Set(w.regions)].join(', '))+summary('자격증',w.licenses.join(', ')||'미입력')+
   (w.bio?summary('자기소개',w.bio):'')+summary('정산 은행',w.bank)+btn(one(w.type)+' 프로필 수정',w.type+' 등록','light')
 }).join(''))
}
function switchList(allLabel,myLabel,rows,mine,empty){
 return '<div class="scope" role="group" aria-label="조회 범위">'+
  '<button aria-pressed="true">'+allLabel+' <b>'+rows.length+'</b></button>'+
  '<button aria-pressed="false">'+myLabel+' <b>'+mine+'</b></button></div>'+
  '<div class="records">'+rows.join('')+'</div><p class="empty" '+(rows.length?'hidden':'')+'>'+empty+'</p>'
}
function scopeList(sheet){
 const toggles=sheet.querySelectorAll('.scope button')
 const examples=sheet.querySelectorAll('.records .example')
 toggles.forEach((button,i)=>button.onclick=()=>{
  toggles.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  examples.forEach(row=>row.hidden=!!i)
  sheet.querySelector('.empty').hidden=!!sheet.querySelector('.records details:not([hidden])')
 })
}
function record(title,description,date,status,content,example=false){
 return '<details class="'+(example?'example':'own')+'"><summary><span><strong>'+one(title)+'</strong><small>'+
  (example?'예시':'내 기록')+' · '+one(description)+'</small></span><time>'+one(date)+'</time>'+
  '<span class="state">'+one(status)+'</span></summary><div class="record-body">'+content+'</div></details>'
}
function historyView(type){
 const family=type==='가족 간병인',escort=type==='동행 매니저'
 const action=family?'신청':'요청',title=type+' '+action
 const fields=family?['신청 구분','환자 · 간병인','관계 · 인원','병원','보험사','간병 시작일','간병 지역']:
  escort?['예약 일시','동행 시간','이동 수단','동행 구간','병원','환자 상태','전달할 사항','이용요금 예시']:
  ['환자','병원','환자 상태','간병 시작일','간병 시간','선호 성별']
 const samples=family?[
  ['신규등록','김○민 · 김○경','가족 1명','가온병원','삼성화재',today(),'서울 중구'],
  ['전원·재입원','이○영 · 박○희','지인 1명','다온병원','교보생명',today(),'경기 수원시']
 ]:escort?[
  [today()+' 10:00','4시간','택시','서울역 → 서울 중구','가온병원','휠체어 이용'],
  [today()+' 14:30','5시간','대중교통(버스)','수원역 → 수원 영통구','다온병원','자가보행 가능']
 ]:[
  ['이○민','서울 중구 가온병원','보조기구 보행',today(),'주간','무관'],
  ['김○아','수원 다온병원','휠체어 이용',today(),'야간','여성']
 ]
 const own=pageState.requests.filter(a=>a.type===type)
 const rows=[...own,...samples.map((details,i)=>({details,date:today(),status:i?'매칭 완료':'매칭 중'}))].map(({details:d,date,status})=>{
  const name=family?d[1]:escort?d[3]:d[1]
  const desc=family?[d[6],d[3]].filter(Boolean).join(' · '):escort?d[0]+' · '+d[1]:d[2]+' · '+d[4]
  return record(name,desc,date,status||'접수 완료',fields.map((label,i)=>d[i]?summary(label,d[i]):'').join(''),!!status)
 })
 pageContent(title+' 현황','<div class="board-head"><p>항목을 선택해 '+action+' 정보를 확인하세요.</p>'+primary(title)+'</div>'+
  switchList('전체','내 '+action,rows,own.length,'아직 직접 '+action+'한 내역이 없습니다.')+
  '<p class="fine">예시 내역과 이 탭에서 체험한 '+action+'만 표시됩니다.</p>',scopeList)
}
const boardIcon=path=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>'
const searchIcon=boardIcon('<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>')
const forwardIcon=boardIcon('<path d="M4 12h16m-6-6 6 6-6 6"/>')
const listIcon=boardIcon('<path d="M4 6h.1M4 12h.1M4 18h.1M9 6h11M9 12h11M9 18h11"/>')
const postTime=date=>'<time datetime="'+one(date.replaceAll('.','-'))+'">'+one(date.replaceAll('-','.'))+'</time>'
const clipIcon=boardIcon('<path d="m20 11-8.6 8.6a5.6 5.6 0 0 1-8-8L13 2a4 4 0 0 1 5.7 5.7L9 17.4a2.2 2.2 0 0 1-3.1-3.1l9-9"/>')
const downloadIcon=boardIcon('<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>')
function fileCount(files){
 if(!files?.length)return ''
 const label='첨부파일 '+files.length+'개'
 return `<span class="file-count" role="img" aria-label="${label}" title="${label}">${clipIcon}${files.length}</span>`
}
function downloadList(files){
 if(!files?.length)return ''
 return `<section class="downloads" aria-label="첨부파일">
  <h2>${clipIcon}첨부파일 <b>${files.length}</b></h2>
  <ul>${files.map(({name,path,bytes})=>`<li>
   <a href="files/${one(path)}" download="${one(name)}">
    <span class="file-format" aria-hidden="true">PDF</span>
    <span class="file-name">${one(name)}</span>
    <small>${(bytes/1024).toFixed(1)} KB</small>
    <span class="save-file">${downloadIcon}<span>다운로드</span></span>
   </a>
  </li>`).join('')}</ul>
 </section>`
}
function readPost(key){
 const {item}=routes.get(key),posts=publication[item]
 const i=posts.findIndex(p=>p.key===key)
 const {category,title,date,hits,intro,sections,action}=posts[i]
 const adjacent=(label,post)=>post?`<a href="${routeHash(post.key)}"><span>${label}</span>${one(post.title)}</a>`:''
 const shortcut=action?`<div class="post-action">${routeLink(...action)}${forwardIcon}</div>`:''
 pageContent(title,`
  <article class="post-article">
   <div class="post-top"><a href="${routeHash(item)}">${listIcon}${item} 목록</a><span>예시 게시글</span></div>
   <h1 id="page-title" tabindex="-1">${one(title)}</h1>
   <div class="post-meta"><b>${category}</b><span>가족간병지원센터</span>${postTime(date)}<span>조회 ${hits}</span></div>
   ${downloadList(posts[i].files)}
   <div class="post-copy">
    <p>${one(intro)}</p>
    ${sections.map(([head,text])=>`<h2>${one(head)}</h2><p>${one(text)}</p>`).join('')}
    ${shortcut}
   </div>
   <nav aria-label="인접 게시글">${adjacent('이전 글',posts[i+1])}${adjacent('다음 글',posts[i-1])}</nav>
  </article>`)
}
const boards={
 '회원 문의':{noun:'문의',samples:[
  {date:'2026.12.19',title:'가족 간병 신청을 마쳤는데 신청 내역은 어디에서 보나요?',
   text:'어제 어머니가 입원하신 병원과 간병 시작일을 입력하고 신청을 마쳤습니다. 날짜를 제대로 넣었는지 다시 확인하고 싶은데 신청 메뉴를 누르니 보험사 선택부터 나옵니다. 처음부터 다시 작성해야 하나요?',
   answer:'다시 신청하실 필요가 없습니다. 상단 ‘서비스 현황’에서 ‘가족 간병인 신청 현황’을 열고 ‘내 신청’을 선택해 주세요. 해당 내역을 펼치면 간병 시작일과 병원, 등록한 인원을 함께 확인하실 수 있습니다.',action:['가족 간병인 신청 현황 보기','가족 간병인 신청 현황']},
  {date:'2026.12.16',title:'밤에 시작한 간병일지의 종료 시간을 고치고 싶어요',
   text:'저녁 8시부터 다음 날 아침 6시까지 돌봤는데 일지를 저장하고 보니 저녁 6시로 적었습니다. 기존에 적은 내용은 그대로 두고 시간만 바꿀 수 있을까요?',
   answer:'‘작성한 간병일지’에서 간병을 시작한 날짜의 기록을 열어 주세요. 시작 시간은 20시로 두고 종료 시간을 06시로 바꾼 뒤 ‘다음 날 종료’를 선택해 저장하면 됩니다. 목록에서 종료 시간 앞에 ‘다음 날’이 표시되는지도 확인해 주세요.',action:['작성한 간병일지 보기','일지 목록']},
  {date:'2026.12.11',title:'진료 일정이 바뀌어서 전화 상담 시간을 옮기고 싶습니다',
   text:'상담 예약을 해 두었는데 같은 시간에 병원 검사가 잡혔습니다. 취소하고 다시 신청해야 하는지, 시간을 바꾸는 메뉴가 있는지 궁금합니다.',
   answer:'‘간편 전화등록’을 다시 열면 예약 내역이 먼저 표시됩니다. ‘예약 변경’에서 통화가 가능한 날짜와 시간을 고른 뒤 마지막 확인 화면에서 변경 내용을 확정해 주세요. 같은 메뉴를 다시 열어 새 예약 시간을 확인할 수 있습니다.',action:['전화 상담 예약 열기','간편 전화등록']}
 ]},
 '손해사정 문의':{noun:'문의',samples:[
  {date:'2026.12.17',title:'입원 기간 중 병원을 옮겼을 때 문의 내용을 어떻게 정리하나요?',
   text:'처음 입원한 병원에서 일주일 정도 지낸 뒤 재활병원으로 옮겼습니다. 가족이 돌본 기간은 그중 나흘인데, 두 병원의 일정을 한꺼번에 설명하려니 복잡합니다. 어떤 내용을 먼저 적으면 좋을까요?',
   answer:'병원별로 입원일과 퇴원일을 한 줄씩 나눠 적고 각 줄에 실제로 간병한 기간을 덧붙여 주세요. 옮긴 날은 돌봄을 시작하고 마친 시간을 함께 적으면 구분하기 쉽습니다. 마지막에 확인하고 싶은 서류나 날짜를 질문으로 남겨 주세요.',action:['질문 작성 예시 보기','자료2']},
  {date:'2026.12.08',title:'가족 두 사람이 교대로 돌본 기간을 어떻게 구분하면 될까요?',
   text:'평일과 주말에 서로 다른 가족이 간병했습니다. 토요일 오전에 교대한 날도 있는데 날짜만 구분해서 적으면 될지 궁금합니다.',
   answer:'교대한 날을 중심으로 각자 돌본 시간을 나누어 보세요. 예를 들어 “토요일 오전 9시까지 배우자, 오전 9시 이후 자녀”처럼 적으면 상황을 설명하기 쉽습니다. 제출할 서류에 정해진 양식이 있는지는 해당 보험사에 확인해 주세요.'}
 ]},
 '상담 불편·불친절 신고':{noun:'신고',samples:[]},
 '이용 리뷰':{noun:'후기',samples:[
  {date:'2026.12.18',title:'형제끼리 나눠서 간병할 때 한 번에 신청했어요',
   text:'아버지가 입원하시고 평일에는 제가, 주말에는 동생이 병실을 지켰습니다. 처음에는 둘이 각자 신청하는 줄 알았는데 등록할 간병인 수를 두 명으로 선택하면 되더라고요.\n\n신청을 마치고 나서 동생이 시작일을 물어봤을 때 내 신청에서 병원 이름과 날짜를 바로 찾아볼 수 있었어요. 처음 쓰는 분들은 신청 전에 가족끼리 교대할 날짜를 먼저 정해 두시면 편할 것 같아요.'},
  {date:'2026.12.12',title:'진료가 늦어질 때를 생각해서 동행 시간을 정했어요',
   text:'검사와 진료가 같은 날이어서 동행을 몇 시간으로 잡아야 할지 고민이었습니다. 처음에는 진료 시간만 계산했다가 병원까지 이동하는 시간과 약국에 들를 시간도 넣었습니다.\n\n동행 시간을 바꿀 때마다 예상 요금이 바로 달라져서 가족과 상의하기 수월했어요. 전달할 사항에는 병원 입구가 두 곳이라 어느 쪽에서 만나면 좋을지 적어 두었습니다.'}
 ]}
}
function board(k){
 const {noun,samples}=boards[k],review=noun==='후기',report=noun==='신고'
 const mine=pageState.questions.filter(q=>q.category===k)
 const posts=[...mine,...samples]
 const rows=posts.map(({title,text,date,answer,action},i)=>{
  const own=i<mine.length
  const status=review?(own?'내 후기':'후기 예시'):(own?'접수 완료':'답변 완료')
  return `<details class="${own?'own':'example'}">
   <summary><span class="post-no">${posts.length-i}</span>
    <strong>${one(title||text.slice(0,40))}</strong>${postTime(date||'')}<span class="reply-state">${status}</span>
   </summary>
   <div class="message-body">
    ${review?'':'<b>'+(own?'내 '+noun:'문의 예시')+'</b>'}
    <p>${one(text)}</p>
    ${answer?'<b>가족간병지원센터 답변</b><p>'+one(answer)+'</p>':''}
    ${action?'<div class="reply-link">'+routeLink(...action)+forwardIcon+'</div>':''}
   </div>
  </details>`
 })
 const write=review?'후기 작성':noun+'하기'
 const label=review?'내 후기':'내 접수'
 const note=report?'신고 내용은 현재 탭에만 저장되며 외부에 전송되지 않습니다.':'예시 글과 현재 탭에서 직접 작성한 글만 표시됩니다.'
 pageContent(k,`
  <div class="community">
   <div class="post-tools">
    <div class="scope" role="group" aria-label="조회 범위">
     <button aria-pressed="true">전체 <b>${rows.length}</b></button>
     <button aria-pressed="false">${label} <b>${mine.length}</b></button>
    </div>
    <button class="primary" id="write">${write}</button>
   </div>
   <div class="records">
    <div class="message-cols" aria-hidden="true"><span>번호</span><span>제목</span><span>작성일</span><span>${review?'구분':'처리 상태'}</span></div>
    ${rows.join('')}
   </div>
   <p class="empty" ${rows.length?'hidden':''}>등록한 ${review?'후기가':report?'신고가':'문의가'} 없습니다.</p>
   <p class="fine">${note}</p>
  </div>`,sheet=>{
   scopeList(sheet)
   sheet.querySelector('#write').onclick=()=>form(write,hint(),'<label>제목<input name="title" required maxlength="70" pattern=".*\\S.*" placeholder="제목을 입력하세요"></label>'+area(noun+' 내용'),noun+' 등록',v=>{
    pageState.questions.unshift({category:k,title:v.title.trim(),text:v.text.trim(),date:today()})
    persist()
    panel.close()
    board(k)
    const newest=page.querySelector('.records details')
    newest.open=true
    newest.querySelector('summary').focus()
   },display)
  })
}
function diary(){
 pageContent('간병인 확인하기',hint()+info('간병인 성함 · 이가온\n주민등록번호 · •••••• – •••••••\n휴대폰번호 · 010-0000-0000')+'<p>예시 정보로 간병인을 확인한 뒤 일지를 작성하세요.</p>'+primary('인증번호 발송 체험','인증')+btn('작성한 간병일지','일지 목록'))
}
function logForm(i){
 const note=pageState.notes[i]
 const times=pairs(field('start','시작 시간','09:00','time'),field('end','종료 시간','18:00','time'))+
  '<label class="check"><input type="checkbox" name="overnight">다음 날 종료</label>'
 form('간병일지 작성',hint(),field('day','간병 날짜',today(),'date')+times+
  area('간병 내용','식사 보조와 병동 산책을 도왔습니다.'),'일지 저장',(v,invalid)=>{
   if(!v.overnight&&v.end<=v.start)return invalid('end','종료 시간을 시작 시간보다 늦게 설정하거나 다음 날 종료를 선택해 주세요.')
   if(note)pageState.notes[i]=v
   else pageState.notes.unshift(v)
   complete(note?'일지 수정 완료':'일지 저장 완료',v.day+' 간병일지를 저장했습니다.','일지 목록','작성한 일지 보기')
  },pageContent,note?{...note}:undefined)
}
function claim(step=0,v={}){
 const stages=['피보험자','보험사 선택','경위서','수익자','서류·서명','확인']
 const top='<div class="claim-steps"><div><strong>'+stages[step]+'</strong><span>'+(step+1)+' / '+stages.length+'단계</span></div>'+
  '<progress aria-label="보험 청구 진행 단계" max="'+stages.length+'" value="'+(step+1)+'"></progress></div>'+
  hint('청구 체험입니다. 실제 개인정보를 입력하지 마세요. 서명이나 보험사 전송은 이루어지지 않습니다.')
 const next=()=>{steps.push(()=>claim(step,v));claim(step+1,v)}
 if(step===1){
  v.companies??=[]
  return pickInsurance('보험사 선택',top,v.companies,next)
 }
 const fields=[
  info('피보험자 · 김예시\n실명확인과 휴대폰 번호 확인을 예시 정보로 진행합니다.')+select('job','직업',['회사원','자영업','기타'])+select('aid','의료급여 수급권자에 해당하나요?',['아니오','예'])+select('same','피보험자와 계약자가 동일한가요?',['예','아니오']),
  '',
  select('kind','청구 항목',['간병인 사용일당','입원','통원','기타'])+field('day','발생 일자',today(),'date')+area('경위서','입원 기간 동안 간병인을 이용했습니다.'),
  select('person','보험금 수익자',['피보험자 본인','지정 수익자'])+info('예시 계좌 · 000-000-000000'),
  '<p>진단서와 영수증 촬영, 서명 단계를 예시로 진행합니다.</p><label class="check"><input required name="attachment" type="checkbox">예시 증빙서류 첨부</label><label class="check"><input required name="signed" type="checkbox">서명 예시 확인</label>',
  summary('보험사',v.companies?.join(', '))+summary('청구 항목',v.kind)+summary('발생 일자',v.day)+summary('경위서',v.text)+summary('수익자',v.person)+summary('서류 및 서명','예시 확인 완료')
 ]
 form('보험 청구 신청',top,fields[step],step===5?'전송 체험 완료':'다음',()=>{
  if(step!==5)return next()
  pageState.claims.unshift({...v,date:today()})
  complete('청구 체험 완료','청구 내역에서 입력한 내용을 확인할 수 있습니다.','청구 내역 조회하기','청구 내역 보기')
 },pageContent,v)
}
const page=document.createElement('div')
page.id='care-page'
page.hidden=true
site.after(page)
const homeTitle=document.title
const sections={
 '서비스 현황':[...groups['가족 간병인'],...groups['전문 간병인'],...groups['동행 매니저']],
 '고객센터':[...groups['알림게시판'],...groups['고객의 소리'],...groups['빠른 고객지원']],
 '회사소개':groups['센터 안내'],
 '간병 서비스':['간병인 요청','간편 전화등록','간병일지 작성','일지 목록','보험금 청구하기','청구 내역 조회하기','설계사 전용']
}
const dialogs=new Set(['간병인 요청','간편 전화등록',...groups['빠른 고객지원']])
const routes=new Map()
for(const [section,items] of Object.entries(sections)){
 for(const item of items)if(!dialogs.has(item))routes.set(item,{section,item})
}
function detail(key,parent){
 routes.set(key,routes.get(parent))
}
for(const [name,posts] of Object.entries(publication))posts.forEach(post=>detail(post.key,name))
detail('전원 또는 재입원','가족 간병인 신청')
detail('청구 시작하기','보험금 청구하기')
detail('일지 쓰기','간병일지 작성')
detail('서명 요청 내역','설계사 전용')
detail('지점 신청 내역','지점 신청')
let route='',steps=[],postSearch=''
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
 if(routes.get(k)?.item!==routes.get(route)?.item){postSearch='';resetBoard()}
 route=routes.has(k)?k:''
 closeMenu()
 if(panel.open&&!keepDialog)panel.close()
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
 showScreen(route)
}
function navigate(k){
 if(location.hash===routeHash(k))renderRoute()
 else location.hash=routeHash(k)
}
function pageContent(title,content,init){
 const {section,item}=routes.get(route)
 const menu=sections[section].map(name=>'<li'+(name===item?' aria-current="page"':'')+'>'+routeLink(name)+'</li>').join('')
 const heading=title==='보험사 선택'?(route==='청구 시작하기'?'보험 청구 신청':route):title
 const reading=Object.hasOwn(publication,item)&&route!==item
 const sub=heading===title||route==='청구 시작하기'?'':'<h3>'+title+'</h3>'
 document.title=heading+' · '+homeTitle
 page.dataset.section=section
 page.innerHTML=`
  <div class="page-trail"><button data-go="홈">홈</button><span>›</span><span class="trail-wide">${section}　›　${item}</span>
   <button class="page-switch" aria-controls="related-menu" aria-expanded="false">${section} 메뉴</button>
  </div>
  <div class="page-grid">
   <div class="page-menu" role="navigation" aria-label="${section}">
    <strong>${section}</strong><ul id="related-menu">${menu}</ul>
   </div>
   <div class="page-main" role="main" aria-labelledby="page-title">
    ${reading?'':`<div class="page-heading"><h1 id="page-title" tabindex="-1">${heading}</h1>
     ${steps.length?'<button data-step>이전 단계</button>':''}
    </div>`}
    <div class="sheet">${sub+content}</div>
   </div>
  </div>`
 if(init)init(page.querySelector('.sheet'))
 canvas.scrollTop=0
 $('#page-title').focus({preventScroll:true})
 const current=page.querySelector('[aria-current]')
 current.firstElementChild.setAttribute('aria-current','page')
 const toggle=page.querySelector('.page-switch')
 toggle.onclick=()=>toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'))
 page.onkeydown=e=>{
  if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){
   toggle.setAttribute('aria-expanded','false')
   toggle.focus()
  }
 }
}
addEventListener('hashchange',()=>renderRoute())
const phoneHint='전화 상담 체험입니다. 실제 전화가 걸리거나 예약 정보가 전송되지 않습니다.'
const phoneHours=()=>summary('월~금','09:00 – 22:00')+summary('토·일 및 공휴일','09:00 – 18:00')
function phoneBooking(){
 const saved=pageState.callback
 if(saved){
  return display('전화 상담 예약 내역',hint(phoneHint)+summary('상담 주제',one(saved.topic))+
   summary('예약 일시',one(saved.day+' '+saved.time))+summary('예시 연락처','010-0000-0000')+
   primary('예약 변경','전화 상담 예약')+btn('예약 취소','상담 취소 확인','light'))
 }
 display('간편 전화등록',hint(phoneHint)+phoneHours()+info('상담받고 싶은 주제와 시간을 선택하세요. 예약 내역은 이 탭에서 확인할 수 있습니다.')+
  '<label class="check"><input type="checkbox">위 내용을 확인했습니다.</label><button class="primary" data-go="전화 상담 예약" disabled>상담 시간 선택</button>',sheet=>{
   sheet.querySelector('input').onchange=e=>sheet.querySelector('.primary').disabled=!e.target.checked
  })
}
function scheduleCallback(previous=pageState.callback){
 const days=[1,2,3].map(offset=>{
  const d=new Date()
  d.setDate(d.getDate()+offset)
  return d.toLocaleDateString('ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'short'})
 })
 form('전화 상담 예약',hint(phoneHint)+summary('예시 연락처','010-0000-0000'),
  select('topic','상담 주제',['가족 간병 신청','전문 간병인 요청','병원 동행','간병일지','보험금 청구'])+
  select('day','상담 날짜',days)+select('time','상담 시간',['09:00','10:30','13:30','15:00','16:30']),
  '예약 확인',v=>{
   stack.push(()=>scheduleCallback(v))
   display('예약 내용을 확인해 주세요',summary('상담 주제',one(v.topic))+summary('예약 일시',one(v.day+' '+v.time))+
    hint(phoneHint)+'<button type="button" class="primary" id="save-callback">예약 확정 체험</button>'+
    '<button type="button" class="light" data-back>다시 선택</button>',sheet=>{
     sheet.querySelector('#save-callback').onclick=()=>{
      pageState.callback=v
      persist()
      openPage('간편 전화등록',true)
     }
    })
  },display)
 if(previous){
  for(const input of panel.querySelectorAll('select')){
   const value=previous[input.name]
   if(Array.from(input.options).some(o=>o.value===value))input.value=value
  }
 }
}
function chat(messages=[]){
 const topics=[
  ['원격일지작성',/일지|기록|원격/,'간병인 확인 후 날짜와 돌봄 시간을 입력하세요. 작성한 일지는 목록에서 수정할 수 있어요.','간병일지 작성'],
  ['병원 동행',/동행|매니저/,'출발지와 병원, 예약 시간을 선택하면 동행 시간에 따른 예상 요금을 볼 수 있어요.','동행 매니저 요청'],
  ['보험금 청구하기',/청구|보험|서류/,'보험사를 고르고 경위서와 예시 서류를 차례로 확인해 보세요.','보험금 청구하기'],
  ['간병인 요청',/간병|가족|돌봄/,'가족이나 지인이 돌보는 경우 신규등록을, 도움이 필요한 경우 전문 간병인 요청을 선택하세요.','간병인 요청'],
  ['상담 예약',/전화|예약|상담|시간/,'평일은 오전 9시부터 밤 10시까지, 주말과 공휴일은 오후 6시까지입니다. 희망 시간을 선택해 보세요.','간편 전화등록'],
  ['회원 문의',/회원|로그인|가입/,'회원 문의에 내용을 남기면 같은 탭에서 다시 확인할 수 있어요.','회원 문의']
 ]
 display('카톡 상담',hint('자동 답변 체험입니다. 실제 카카오톡으로 전송되지 않습니다. 개인정보는 입력하지 마세요.')+
   '<div class="chat-log" role="log" aria-label="상담 대화" tabindex="0"><p>어떤 도움이 필요하신가요?</p>'+messages.join('')+'</div>'+
   '<div class="tags">'+topics.map(([label])=>'<button type="button">'+label+'</button>').join('')+'</div>'+
   '<form class="chat-form"><input aria-label="상담 메시지" autocomplete="off" placeholder="궁금한 내용을 입력하세요" maxlength="200" required><button class="primary">보내기</button></form>',sheet=>{
    const log=sheet.querySelector('.chat-log'), input=sheet.querySelector('input')
    function send(text){
     if(!text.trim()){input.value='';input.focus();return}
     const compact=text.replace(/\s/g,'')
     const topic=/내역|현황|프로필/.test(compact)
      ?[null,null,'예시 계정으로 로그인한 뒤 마이페이지에서 신청 내역과 등록한 프로필을 확인할 수 있어요.','마이페이지']
      :topics.find(([,pattern])=>pattern.test(compact))
     const reply=topic?topic[2]:'아래에서 상담 주제를 선택하거나 회원 문의를 남겨 주세요.'
     const target=topic?topic[3]:'회원 문의'
     const turn='<p class="sent">'+one(text)+'</p><p>'+reply+'</p>'+btn(target,target,'light')
     messages.push(turn)
     log.insertAdjacentHTML('beforeend',turn)
     log.scrollTop=log.scrollHeight
     input.value=''
    }
    log.scrollTop=log.scrollHeight
    sheet.querySelectorAll('.tags button').forEach(b=>b.onclick=()=>send(b.textContent))
    sheet.querySelector('form').onsubmit=e=>{e.preventDefault();send(input.value)}
   })
 currentView=()=>chat(messages)
}
function loginModal(continueToAccount=false){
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
    if(continueToAccount){pageState.logged=true;persist();accountUI();openPage('마이페이지',true)}
    else openPage('회원 시작')
   }
  })
}
function openPage(k,reset=false){
 if(k==='홈'){if(panel.open)panel.close();navigate('');return}
 if(routes.has(k))return navigate(k)

 if(panel.open&&currentView&&!reset)stack.push(currentView)
 if(!panel.open||reset)stack=[]
 showScreen(k)
}
function savedList(title,entries,row,action){
 const list=entries.length?'<div class="records">'+entries.map(row).join('')+'</div>':info('저장된 내역이 없습니다.')
 if(action==='지점 신청'){
  return pageContent(title,branchToolbar('현재 탭에서 제출한 신청서만 표시됩니다.','지점 신청서 작성',action)+
   '<div class="branch-history">'+(entries.length?list:'<p class="empty">아직 신청한 지점이 없습니다.</p>')+'</div>')
 }
 pageContent(title,hint('이 탭에서 체험한 내역입니다. 실제 접수나 전송은 이루어지지 않습니다.')+list+primary(action))
}
function signature(draft={}){
 form('서명 요청',hint('예시 고객에게 보낼 서류를 선택하세요. 실제 전송은 이루어지지 않습니다.')+
  summary('고객','김예시 · 010-0000-0000'),select('document','요청 서류',['보험금 청구서','개인정보 처리 동의서','위임장']),'요청서 미리보기',v=>{
   stack.push(()=>signature(v))
   display('서명 요청 미리보기',info('김예시 님, '+one(v.document)+' 내용을 확인하고 서명해 주세요.')+
    '<button type="button" class="primary" id="send-example">요청 보내기 체험</button>'+
    '<button type="button" class="light" data-back>서류 다시 선택</button>',sheet=>{
     sheet.querySelector('#send-example').onclick=()=>{
      pageState.signatures.unshift({...v,date:today()})
      complete('서명 요청 체험 완료','서명 요청 내역에 저장했습니다.','서명 요청 내역','서명 요청 내역 보기')
     }
    })
  },display,draft)
}
function showScreen(k){
 if(/^(공지|자료)\d+$/.test(k))return readPost(k)
 if(/^수정\d+$/.test(k)){steps.push(()=>showScreen('일지 목록'));return logForm(+k.slice(2))}
 const history=k.match(/^(.+) (신청|요청) 현황$/)
 if(history)return historyView(history[1])
 if(Object.hasOwn(boards,k))return board(k)
 if(k==='계정')k=pageState.logged?'마이페이지':'로그인'
 switch(k){
 case '빠른 이용':return display(k,list(quick))
 case '방문자 현황':{
  const numbers=all('.stats b').map(b=>parseInt(b.textContent.replaceAll(',',''),10))
  const diff=numbers[0]-numbers[1]
  return display(k,hint('시안 확인용 예시 수치입니다.')+
   ['오늘','어제','누적'].map((label,i)=>summary(label,numbers[i].toLocaleString('ko-KR')+'명')).join('')+
   info('전일 대비 '+(diff>0?'+':'')+diff.toLocaleString('ko-KR')+'명'))
 }
 case '서비스 현황':return display(k,cards(Object.keys(groups).slice(0,3)))
 case '고객센터':return display(k,cards(['알림게시판','고객의 소리','빠른 고객지원']))
 case '회사소개':return display(k,cards(['센터 안내']))
 case '서비스 소개':{
  const choices=[
   ['가족 간병인 신청','가족이나 지인이 병원에서 직접 돌봐요.'],
   ['전문 간병인 요청','환자 상태와 돌봄 시간에 맞는 간병인이 필요해요.'],
   ['동행 매니저 요청','이동부터 병원 진료까지 동행이 필요해요.']
  ]
  return pageContent(k,'<div class="center-banner service-photo">어떤 돌봄이<br>필요하신가요?</div>'+
   '<div class="list">'+choices.map(([name,desc])=>btn('<div>'+name+'<small>'+desc+'</small></div>',name)).join('')+'</div>'+
   '<h3>간병 기록과 청구</h3>'+list(['간병일지 작성','일지 목록','보험금 청구하기','청구 내역 조회하기']))
 }
 case '회사 소개':return pageContent(k,'<div class="center-banner">가족간병지원센터</div><p>가족과 지인의 간병 신청부터 전문 간병인 매칭, 병원 동행까지 필요한 돌봄을 연결합니다.</p>'+info('환자 상태와 시간에 맞춘 매칭\n간병인 일정과 신청 내역 확인\n간병일지 작성과 보험 청구 서류 준비\n상담과 이용 후기')+list(['서비스 현황','상담 연결','제휴 안내']))
 case '제휴 안내':{
  const partners={
   원주시:['바른정비','춘향전','SK 공식인증 조앤대리점','STCO','최고집','커피베르','원가해물순두부','원주광택'],
   수원시:['더케이모터스'],순천시:['네일어그']
  }
  const rows=Object.entries(partners).flatMap(([city,names])=>names.map(name=>summary(city,name))).join('')
  return pageContent(k,'<div class="board-head"><p>지역별 제휴처 예시입니다.</p>'+primary('지점 신청')+'</div>'+
   select('city','지역 선택',['전국',...Object.keys(partners)])+'<div class="partner-list">'+rows+'</div>',sheet=>{
    const cities=sheet.querySelector('select')
    cities.onchange=()=>sheet.querySelectorAll('.summary').forEach(line=>{
     line.hidden=cities.value!=='전국'&&cities.value!==line.firstElementChild.textContent
    })
   })
 }
 case '이용약관':case '개인정보처리방침':return display(k,hint(mock)+info('이 목업은 예시 데이터로 동작합니다. 입력한 기록은 브라우저 탭에서만 유지하며 실제 계정, 인증, 계약, 보험 청구 또는 결제에 사용하지 않습니다.')+btn('체험 기록 초기화','초기화','light'))
 case '초기화':return display('체험 기록을 지울까요?',info('현재 탭의 목업에서 입력한 모든 기록이 지워집니다.')+primary('지우기','초기화 실행'))
 case '초기화 실행':try{sessionStorage.removeItem(uid)}catch{}location.reload();return
 case '간병인 요청':return display('간병인 요청 유형 선택','<h3>가족 또는 지인간병 신청</h3><p>가족 또는 가까운 지인이 간병합니다.</p>'+pairs(primary('신규등록','가족 간병인 신청'),btn('전원 또는 재입원','전원 또는 재입원','light'))+'<h3>전문 간병 요청</h3><p>환자 상태와 돌봄 시간에 맞는 간병인을 찾습니다.</p>'+primary('전문 간병인 요청하기','전문 간병인 요청'))
 case '가족 간병인 신청':return family()
 case '전원 또는 재입원':return family(true)
 case '전문 간병인 요청':return professional()
 case '동행 매니저 요청':return accompany()
 case '전문 간병인 등록':case '동행 매니저 등록':return worker(k.slice(0,-3))
 case '간편 전화등록':return phoneBooking()
 case '전화 상담 예약':return scheduleCallback()
 case '상담 취소 확인':return display('예약을 취소할까요?',hint(phoneHint)+primary('예약 취소 확정','상담 취소')+'<button type="button" class="light" data-back>예약 유지</button>')
 case '상담 취소':
  delete pageState.callback
  persist()
  stack=[]
  return display('예약 취소 완료',info('체험용 전화 상담 예약을 취소했습니다.')+primary('다시 예약하기','간편 전화등록'))
 case '간병일지 작성':return diary()
 case '인증':return form('인증번호 확인',hint('문자 발송 없이 체험용 번호 123456을 사용합니다.'),field('code','인증번호','123456','text','pattern="123456" maxlength="6"'),'확인하고 일지 작성',()=>openPage('일지 쓰기'),display)
 case '일지 쓰기':return logForm()
 case '일지 목록':return pageContent('작성한 간병일지',(pageState.notes.map((v,i)=>btn('<div>'+one(v.day)+' · '+one(v.start)+' – '+(v.overnight?'다음 날 ':'')+one(v.end)+'<small>'+one(v.text)+'</small></div>','수정'+i)).join('')||info('작성한 일지가 없습니다.'))+primary('간병일지 작성'))
 case '보험금 청구하기':return pageContent('보험 청구 지원','<h3>보험금 청구, 이제 간단하게</h3><p>정보를 한 번 입력해 여러 보험사의 서류를 준비합니다. 증빙서류 촬영과 첨부, 설계사와 함께 서류를 준비하는 기능이 있습니다.</p>'+primary('청구 시작하기')+btn('청구 내역 조회하기')+hint())
 case '청구 시작하기':return claim()
 case '청구 내역 조회하기':return savedList(k,pageState.claims,v=>record(
  v.companies.join(', '),v.kind,v.date,'청구 체험',
  summary('청구 항목',v.kind)+(v.day?summary('발생 일자',v.day)+summary('경위서',v.text)+
   summary('수익자',v.person)+summary('직업',v.job)+summary('의료급여 수급',v.aid)+summary('계약자 동일',v.same)+
   summary('서류 및 서명','예시 확인 완료'):'')),'청구 시작하기')
 case '설계사 전용':return pageContent(k,hint('예시 고객의 청구 서류와 서명 요청을 준비합니다. 실제 전송은 없습니다.')+
  btn('청구 서류 준비','청구 시작하기')+btn('서명 요청 체험','서명 요청')+btn('서명 요청 내역')+btn('청구 내역 조회하기'))
 case '서명 요청':return signature()
 case '서명 요청 내역':return savedList(k,pageState.signatures,v=>record(v.document,'김예시',v.date,'요청 체험',
  summary('예시 고객','김예시')+summary('요청 서류',v.document)+summary('발송 여부','체험용 · 미발송')),'설계사 전용')
 case '지점 신청 내역':return savedList(k,pageState.branches,v=>record(
  v.region1+' 지점 신청','김가온',v.date,'접수 완료',summary('희망 지역',[v.region1,v.region2,v.region3].join(' → '))+
  summary('거주지',v.address)+summary('현재 직업',v.job)+summary('신청 동기',v.text)),'지점 신청')
 case '로그인':return loginModal()
 case '회원가입':return display(k,hint('실제 비밀번호나 개인정보를 받지 않습니다. 예시 회원으로 체험하세요.')+info('김가온 · 일반 회원\n휴대폰 010-0000-0000')+primary('회원가입 체험','회원 시작')+btn('로그인'))
 case '회원 시작':pageState.logged=true;persist();accountUI();panel.close();return
 case '로그아웃':pageState.logged=false;persist();accountUI();panel.close();return
 case '마이페이지':if(!pageState.logged)return loginModal(true);return display(k,info('김가온 · 예시 회원\n신청 '+pageState.requests.length+'건')+list(['가족 간병인 신청 현황','전문 간병인 요청 현황','동행 매니저 요청 현황'])+btn('작성한 간병일지','일지 목록')+btn('청구 내역 조회하기')+btn(pageState.callback?'전화 상담 예약 내역':'전화 상담 예약','간편 전화등록')+btn('서명 요청 내역')+btn('지점 신청 내역')+btn('내 문의 내역')+(pageState.workers.length?btn('등록 프로필'):'')+btn('로그아웃','로그아웃','light'))
 case '등록 프로필':return profiles()
 case '내 문의 내역':{
  const posts=pageState.questions.filter(q=>q.category!=='이용 리뷰')
  return display(k,posts.map(q=>'<h3>'+one(q.category)+'</h3>'+info(one([q.title,q.text].filter(Boolean).join('\n')))).join('')||info('아직 등록한 문의가 없습니다.'))
 }
 case '공지사항':
 case '자료실':return postList(k)
 case '상담 연결':return display(k,hint(phoneHint)+phoneHours()+primary(pageState.callback?'예약 내역 확인':'전화 상담 예약하기','간편 전화등록')+list(['회원 문의','카톡 상담']))
 case '카톡 상담':return chat()
 case '지점 신청':{
  const top=branchToolbar('체험용 신청서입니다. 실제 개인정보는 입력하지 마세요.','지점 신청 내역','지점 신청 내역')
  const regions=['서울','경기','인천'].map((name,i)=>field('region'+(i+1),(i+1)+'지망 지역',name)).join('')
  const address=field('address','거주지','서울'),job=field('job','현재 직업','간병인')
  const reason=area('자기소개 및 신청 동기','지역에서 돌봄을 지원하고 싶습니다.')
  const fields=branchFields(regions,address,job,reason)
  return form('지점 신청서',top,fields,'신청서 제출 체험',(v,invalid)=>{
   const choices=[v.region1,v.region2,v.region3]
   const repeated=choices.findIndex((name,i)=>choices.indexOf(name)!==i)
   if(repeated!==-1)return invalid('region'+(repeated+1),'희망 지역은 지망별로 다르게 입력해 주세요.')
   pageState.branches.unshift({...v,date:today()})
   complete('지점 신청 체험 완료','희망 지역을 '+one(choices.join(' → '))+' 순서로 선택했습니다.','지점 신청 내역','지점 신청 내역 보기')
  })
 }
 default:throw Error('연결되지 않은 메뉴 '+k)
 }
}

if(location.hash.startsWith('#/'))renderRoute()
