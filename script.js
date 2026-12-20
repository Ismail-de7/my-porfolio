(function(){
  var items=[
    {from:"security@paypa1-support.com",text:"حسابك سيُغلق خلال 24 ساعة. أكّد بياناتك الآن: http://paypa1-verify.xyz/login",bad:true,why:"العنوان يستبدل حرف l بالرقم 1، والرسالة تضغط عليك بالوقت. هذه علامات تصيّد."},
    {from:"no-reply@github.com",text:"You requested a new sign-in email. If this wasn't you, you can ignore this message.",bad:false,why:"المرسل رسمي، ولا يطلب منك شيئًا ولا يضغط عليك بأي رابط."},
    {from:"Giveaway Team",text:"مبروك! ربحت هاتفًا جديدًا. ادفع 500 دج للشحن فقط واستلم جائزتك.",bad:true,why:"جائزة لم تشارك فيها ثم طلب دفع. الطمع والاستعجال هما سلاح المحتال."},
    {from:"Instagram",text:"Someone tried to log in from a new device. Open the app to review login activity.",bad:false,why:"لا رابط مشبوه: تُطلب منك مراجعة النشاط من داخل التطبيق نفسه."}
  ];
  var i=0,score=0,done=0;
  var msg=document.getElementById("msg"),fb=document.getElementById("fb"),
      bBad=document.getElementById("bBad"),bOk=document.getElementById("bOk"),
      next=document.getElementById("next"),sc=document.getElementById("score");
  function show(){
    var m=items[i];
    msg.innerHTML="";
    var b=document.createElement("b");b.textContent="From: "+m.from;
    msg.appendChild(b);msg.appendChild(document.createTextNode(m.text));
    fb.textContent="";fb.className="feedback";
    bBad.disabled=bOk.disabled=false;next.style.display="none";
  }
  function answer(guessBad){
    var m=items[i],right=(guessBad===m.bad);
    if(right)score++;done++;
    bBad.disabled=bOk.disabled=true;
    fb.className="feedback "+(right?"ok":"bad");
    fb.innerHTML="<strong>"+(right?"أحسنت.":"انتبه.")+"</strong> "+m.why;
    sc.textContent="نتيجتك: "+score+" من "+done;
    next.style.display="inline";next.focus();
  }
  bBad.onclick=function(){answer(true)};
  bOk.onclick=function(){answer(false)};
  next.onclick=function(){i=(i+1)%items.length;show()};
  show();
})();
