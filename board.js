const olderNotices=[
 ['간병일지','밤을 넘겨 간병한 날의 일지 작성 기준','2026.10.27',327,'간병을 마친 날 아침에 일지를 작성할 때는 간병을 시작한 날로 날짜를 맞춰 주세요. 자정이 지나도 한 번에 이어서 돌봤다면 한 건의 일지로 기록할 수 있습니다.','밤 10시부터 아침 6시까지 간병했다면 시작 시간은 22시, 종료 시간은 06시로 입력하고 ‘다음 날 종료’를 선택해 주세요.','자료0','야간 간병 작성 예시 보기'],
 ['고객지원','병원 동행 예약 전 출발지와 도착지 확인 안내','2026.10.19',291,'같은 병원에도 출입구가 여러 곳인 경우가 있습니다. 동행 매니저를 만날 장소와 진료를 받을 장소를 구분해 적어 주세요.','출발지에 역 이름을 적었다면 전달할 사항에 출구 번호를 함께 적어 주세요. 병원에서 바로 만나는 경우에는 본관이나 별관 등 건물 이름도 알려 주세요.','동행 매니저 요청','동행 매니저 요청하기'],
 ['가족간병','전원과 재입원 시 가족 간병 신청 방법','2026.10.12',633,'다른 병원으로 옮기거나 퇴원 후 다시 입원한 경우에는 가족 간병인 신청에서 ‘전원 또는 재입원’을 선택해 주세요.','이전 병원명 대신 새로 간병할 병원명을 적어 주세요. 전원한 날짜와 가족이 실제 간병을 시작한 날짜가 다르면 간병 시작일을 한 번 더 확인해 주세요.','전원 또는 재입원','전원 또는 재입원 신청하기'],
 ['보험청구','손해사정 문의에 필요한 내용 정리 방법','2026.09.30',389,'입원 기간과 실제로 돌봄을 받은 기간이 다를 때에는 각각의 날짜를 나누어 정리해 두시면 문의에 도움이 됩니다.','처음 입원한 날과 퇴원한 날, 간병을 시작하고 마친 날을 순서대로 적고, 궁금한 사항을 마지막에 질문으로 정리해 주세요.','자료2','문의 예시 보기'],
 ['간병일지','저장한 일지 확인 및 수정 안내','2026.09.21',714,'돌봄 시간이나 내용을 고치려는 경우에는 일지를 다시 작성하지 않고 저장해 둔 기록을 수정할 수 있습니다.','간병 날짜와 시작 시간을 대조해 해당 기록을 엽니다. 수정 후에는 ‘일지 저장’을 누르고 목록에서 바뀐 시간을 확인해 주세요.','일지 목록','작성한 간병일지 보기'],
 ['가족간병','신청 내역에서 간병 시작일을 확인하는 방법','2026.09.14',508,'신청을 마친 뒤 입력한 정보를 다시 확인하고 싶다면 ‘가족 간병인 신청 현황’을 이용해 주세요.','‘내 신청’을 선택하고 해당 병원명이 있는 줄을 누르세요. 선택한 보험사와 환자, 간병 시작일, 간병 지역을 함께 볼 수 있습니다.','가족 간병인 신청 현황','가족 간병인 신청 현황 보기']
].map(([category,title,date,hits,intro,text,key,label])=>({category,title,date,hits,intro,sections:[['이용 방법',text]],action:[label,key]}))
let boardPage=1,boardCategory='',searchField='all'
const perPage=8
function resetBoard(){
 boardCategory=''
 boardPage=1
 searchField='all'
}
function postList(k){
 const posts=publication[k]
 const categories=[...new Set(posts.map(p=>p.category))]
 const options=['전체',...categories].map((c,i)=>`<option value="${i?c:''}">${c}</option>`).join('')
 pageContent(k,`
  <div class="board-tools">
   <span role="status" aria-live="polite"></span>
   <form role="search" aria-label="${k} 검색">
    <select aria-label="분류">${options}</select>
    <select aria-label="검색 범위"><option value="all">제목+내용</option><option value="title">제목</option><option value="body">내용</option></select>
    <input type="search" placeholder="검색어 입력" aria-label="${k} 검색어">
    <button type="submit">${searchIcon}검색</button>
   </form>
  </div>
  <table class="board-list" aria-label="${k} 목록">
   <thead><tr>${['번호','제목','작성자','등록일','조회'].map(t=>'<th scope="col">'+t+'</th>').join('')}</tr></thead>
   <tbody></tbody>
  </table>
  <div class="no-results" hidden>검색 결과가 없습니다.<button type="button">전체 글 보기</button></div>
  <nav class="pages" aria-label="게시글 페이지"></nav>`,sheet=>{
  const form=sheet.querySelector('form')
  const [category,field,input]=form.elements
  const status=sheet.querySelector('[role=status]'),body=sheet.querySelector('tbody')
  const pager=sheet.querySelector('nav'),empty=sheet.querySelector('.no-results')
  const normalize=s=>s.toLowerCase().replace(/\s/g,'')
  const pin=boardIcon('<path d="M3 10v4l5 1 12 5V4L8 9l-5 1Zm5-1v6l1 5H6l-1-5"/>')
  function draw(){
   category.value=boardCategory
   field.value=searchField
   if(input.value!==postSearch)input.value=postSearch
   const query=normalize(postSearch)
   const results=posts.filter(p=>{
    if(boardCategory&&boardCategory!==p.category)return false
    const text=[p.intro,...p.sections.flat(),...(p.files||[]).map(f=>f.name)].join(' ')
    return !query||normalize(searchField==='body'?text:searchField==='title'?p.title:p.title+' '+text).includes(query)
   })
   const total=Math.ceil(results.length/perPage),offset=(boardPage-1)*perPage
   const count=query||boardCategory?'검색 결과':'전체'
   status.innerHTML=`${count} <b>${results.length}</b>건`+(total>1?`<span>${boardPage} / ${total} 페이지</span>`:'')
   empty.hidden=results.length>0
   body.innerHTML=results.slice(offset,offset+perPage).map(p=>{
    const fixed=p.key==='공지5',n=posts.length-posts.indexOf(p)
    return `<tr class="${fixed?'pinned':''}">
     <td>${fixed?'<span class="pin">'+pin+'공지</span>':n}</td>
     <td><a href="${routeHash(p.key)}"><span>[${p.category}]</span>${one(p.title)}${fileCount(p.files)}</a></td>
     <td>운영팀</td><td>${postTime(p.date)}</td><td><span>조회 </span>${p.hits}</td>
    </tr>`
   }).join('')
   pager.hidden=total<2
   const pageBtn=(n,content,label)=>`<button type="button" data-page="${n}" aria-label="${label}" ${n===boardPage?'aria-current="page"':''} ${n<1||n>total?'disabled':''}>${content}</button>`
   pager.innerHTML=pageBtn(boardPage-1,boardIcon('<path d="m15 6-6 6 6 6"/>'),'이전 페이지')+
    Array.from({length:total},(_,i)=>pageBtn(i+1,i+1,(i+1)+'페이지')).join('')+
    pageBtn(boardPage+1,boardIcon('<path d="m9 6 6 6-6 6"/>'),'다음 페이지')
  }
  function search(){
   boardPage=1
   postSearch=input.value
   boardCategory=category.value
   searchField=field.value
   draw()
  }
  form.onsubmit=e=>{e.preventDefault();search();input.focus()}
  input.oninput=search
  category.onchange=field.onchange=search
  pager.onclick=e=>{
   const button=e.target.closest('button')
   if(!button||button.disabled)return
   boardPage=Number(button.dataset.page)
   draw()
   canvas.scrollTop=0
   sheet.querySelector('tbody a').focus({preventScroll:true})
  }
  empty.querySelector('button').onclick=()=>{resetBoard();postSearch='';draw();input.focus()}
  draw()
 })
}

function branchToolbar(note,label,to){
 return `<div class="branch-tools">
  <p>${note}</p>
  <a href="${routeHash(to)}">${label}${forwardIcon}</a>
 </div>`
}
function branchFields(regions,address,job,reason){
 return `<div class="branch-fields">
  <div class="branch-line">
   <span>신청인</span>
   <div class="branch-person"><b>김가온 <small>예시 회원</small></b>
    <span>1990.01.01</span><span>010-0000-0000</span><span>care@example.com</span>
   </div>
  </div>
  <div class="branch-line" role="group" aria-labelledby="wanted-region">
   <span id="wanted-region">희망 지역</span>
   <div>
    <div class="branch-regions">${regions}</div>
    <p>희망하는 순서대로 서로 다른 지역 세 곳을 입력해 주세요.</p>
   </div>
  </div>
  <div class="branch-pair">${address+job}</div>
  <div class="branch-reason">${reason}</div>
 </div>`
}
