

const phoneBook = document.querySelector('#phone-book');

if (phoneBook) {
    phoneBook.onclick = () => {
        if (PHONE_NUMBER) {
            location.href = 'tel:' + PHONE_NUMBER;
        }
    };
}
const form=document.querySelector('#form'),status=document.querySelector('#status'),cal=document.querySelector('#calendar'),chosen=document.querySelector('#chosen-dates');
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const [yy,mm]=today().split('-').map(Number);let year=yy,month=mm-1;let picks=[];const pad=n=>String(n).padStart(2,'0');
function render(){document.querySelector('#cal-month').textContent=`${year}年 ${month+1}月`;document.querySelector('#prev-month').disabled=year===yy&&month===mm-1;cal.replaceChildren();for(const d of ['日','月','火','水','木','金','土']){let e=document.createElement('div');e.className='weekday';e.textContent=d;cal.append(e)}for(let i=0;i<new Date(year,month,1).getDay();i++)cal.append(document.createElement('div'));for(let d=1;d<=new Date(year,month+1,0).getDate();d++){let date=`${year}-${pad(month+1)}-${pad(d)}`,dow=new Date(year,month,d).getDay(),indices=picks.map((x,i)=>x.date===date?i+1:0).filter(Boolean),b=document.createElement('button');b.type='button';b.textContent = d;

if (dow === 0 || CLOSED_DATES.includes(date)) {
    const sm = document.createElement('small');
    sm.textContent = '休診';
    b.append(sm);
};b.disabled = date < today() || dow === 0 || CLOSED_DATES.includes(date);b.setAttribute('aria-label',date+(dow===0?' 休診':''));b.setAttribute('aria-pressed',indices.length>0);if(indices.length>0){b.className='selected';let sm=document.createElement('small');sm.textContent=indices.map(i=>`第${i}`).join('・')+'希望';b.append(sm)}b.onclick=()=>{if(picks.length<3)picks.push({date,time:''});else{status.textContent='第3希望まで選択できます。';return}status.textContent='';render()};cal.append(b)}chosen.replaceChildren();picks.forEach((p,i)=>{let row=document.createElement('div');row.className='chosen-row';let label=document.createElement('strong');label.innerHTML=`<span>第${i+1}希望</span>${p.date.replaceAll('-','/')}`;let sel=document.createElement('select');sel.setAttribute('aria-label',`第${i+1}希望の時間`);let day=new Date(p.date+'T12:00:00').getDay();let placeholder=document.createElement('option');placeholder.value='';placeholder.textContent='時間を選択';placeholder.disabled=true;sel.append(placeholder);sel.required=true;for(const [start,end,interval] of BOOKING_HOURS[day]){for(let m=start;m<=end;m+=interval){let t=pad(Math.floor(m/60))+':'+pad(m%60);let o=document.createElement('option');o.value=t;o.textContent=t;sel.append(o)}}sel.value=p.time;sel.onchange=()=>{p.time=sel.value};let del=document.createElement('button');del.type='button';del.className='pick-remove';del.textContent='削除';del.setAttribute('aria-label',`第${i+1}希望を削除`);del.onclick=()=>{picks.splice(i,1);status.textContent='';render()};row.append(label,sel,del);chosen.append(row)})}
function move(n){let d=new Date(year,month+n,1);year=d.getFullYear();month=d.getMonth();render()}
document.querySelector('#prev-month').onclick=()=>move(-1);document.querySelector('#next-month').onclick=()=>move(1);form.addEventListener('submit',e=>e.preventDefault());
document.querySelector('#line').onclick = async () => {

    if (!form.reportValidity()) return;

    if (!picks.length) {
        status.textContent = 'ご希望の日付を選択してください。';
        return;
    }

    if (picks.some(p => !p.time)) {
        status.textContent = 'ご希望の時間を選択してください。';
        return;
    }

    if (!LINE_URL) {
        status.textContent = 'LINEが設定されていません。';
        return;
    }

    const name = document.querySelector('#name').value.trim();
    const visit = document.querySelector('#visit').value;

    const message = [
        '【予約希望】',
        '',
        'お名前：' + name,
        '診療区分：' + visit,
        '',
        ...picks.map((p, i) =>
            '第' + (i + 1) + '希望：' +
            p.date.replaceAll('-', '/') + ' ' + p.time
        ),
        '',
        'よろしくお願いいたします。'
    ].join('\n');

    try {
        await navigator.clipboard.writeText(message);
    } catch (error) {
        window.prompt(
            '以下の予約内容をコピーしてください。',
            message
        );
    }

    const proceed = window.confirm(
        'LINEのトーク画面で予約内容を貼り付けて、送信してください。'
    );

    if (proceed) {
        location.href =
  
            "https://line.me/R/share?text=" +
  
            encodeURIComponent(message);
    }
};
document.querySelector('#menu').onclick=()=>{let open=document.querySelector('#links').classList.toggle('open');document.querySelector('#menu').setAttribute('aria-expanded',open)};document.querySelectorAll('#links a').forEach(a=>a.onclick=()=>{document.querySelector('#links').classList.remove('open');document.querySelector('#menu').setAttribute('aria-expanded','false')});render();

;
(()=>{const root=document.querySelector('.clinic-slider'),slides=[...root.querySelectorAll('.clinic-slide')];let current=0,timer,stopped=matchMedia('(prefers-reduced-motion: reduce)').matches;function show(i){current=(i+slides.length)%slides.length;slides.forEach((e,j)=>{e.classList.toggle('active',j===current);e.setAttribute('aria-hidden',String(j!==current))})}function restart(){clearInterval(timer);if(!stopped)timer=setInterval(()=>show(current+1),5000)}restart()})();


// LINE友だち追加ボタン

const lineFriendButton =
    document.querySelector('#line-add-friend');

if (lineFriendButton && LINE_URL) {
    lineFriendButton.href = LINE_URL;
}
