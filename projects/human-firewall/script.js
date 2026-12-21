(function(){
  var $=function(i){return document.getElementById(i)};
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ORDER=["fear","trust","greed","authority","urgency"];
  var TR={fear:"الخوف",trust:"الثقة",greed:"الطمع",authority:"السلطة",urgency:"الاستعجال"};
  var TIPS={
    fear:"عندما يخيفك أحدهم، توقّف 10 ثوانٍ وادخل إلى المنصة بنفسك دون المرور بالرابط. التهديد وُضع ليُلغي تفكيرك.",
    trust:"الثقة بصديق لا تعني الثقة بالحساب الذي يتحدث. تحقق عبر قناة أخرى، ولا تشارك رموز التحقق مع أي أحد.",
    greed:"كل عرض يعدك بربح كبير مقابل مبلغ صغير هو فخ. الجوائز الحقيقية لا تُطلب مقابلها أموال.",
    authority:"المنصب لا يعطي الحق في طلب مال أو أسرار بشكل عاجل وسري. تحقق من أي طلب مالي عبر قناة رسمية معروفة.",
    urgency:"المهلة القصيرة تكتيك، لا ظرف حقيقي. أي عرض جاد يتحمّل ساعة من البحث والتفكير."
  };

  var S=[
    {t:"fear",app:"Instagram",from:"Meta Support",ini:"M",
     msg:"تنبيه أخير: حسابك مخالف لسياسة حقوق النشر وسيتم حذفه نهائيًا خلال 24 ساعة. لإلغاء الحذف أكمل نموذج الاعتراض الآن: instagram-appeal-center.co/verify",
     opts:[
      {txt:"أضغط الرابط وأكمل النموذج بسرعة قبل أن يُحذف حسابي",score:0,why:"الرابط ليس نطاقًا رسميًا والنموذج يسرق بيانات دخولك. التهديد بالحذف يوقف التفكير ويدفعك للتصرف بسرعة."},
      {txt:"أرد عليه وأسأله: هل أنتم فعلًا Meta؟",score:50,why:"سؤالك جيد، لكنك تتواصل مع المحتال. ردّك يؤكد أن حسابك نشط ويفتح الباب لمزيد من الضغط."},
      {txt:"لا أضغط. أفتح التطبيق مباشرة وأراجع الإشعارات الرسمية ثم أبلّغ عن الرسالة",score:100,why:"الإشعارات الرسمية تظهر داخل التطبيق فقط. أي تحذير يصلك برابط خارجي في رسالة خاصة هو تصيّد."}]},
    {t:"trust",app:"Messenger",from:"ياسين (صاحبك)",ini:"ي",
     msg:"واشك اخويا،اسمع شوف تراه او وصلك كود على تيليفونك غلطة، ابعثهولي بزربة ربي يعطيك احبب 🙏",
     opts:[
      {txt:"أبعث له الكود، هذا صديقي",score:0,why:"الكود مفتاح حسابك. الحساب المخترق يستغل ثقتك بصاحبه، وأنت ترى اسمه وصورته فقط."},
      {txt:"أسأله: لماذا تحتاجه؟ ثم أقرر",score:50,why:"أفضل من الإرسال المباشر، لكن المحتال يجهّز قصة مقنعة، والمحادثة نفسها قد تكون تحت سيطرته."},
      {txt:"أتصل به هاتفيًا أو عبر قناة أخرى وأتأكد، ولا أرسل أي كود",score:100,why:"التحقق عبر قناة مستقلة هو الحل الأقوى. ولا يطلب أي طرف شرعي منك رمز التحقق أبدًا."}]},
    {t:"greed",app:"TikTok",from:"Gift Center",ini:"G",
     msg:"🎉 مبروك! تم اختيارك للفوز بـ 50,000 دج. لاستلام الجائزة ادفع 1,000 دج رسوم التوصيل عبر بريدي موب. العرض لك وحدك!",
     opts:[
      {txt:"أدفع، 1000 دج بسيطة مقابل 5 ملاين",score:0,why:"لا توجد جائزة. المبلغ الصغير يقنعك بالدفع ثم تأتي رسوم جديدة. لا أحد يطلب رسومًا مقابل جائزة حقيقية."},
      {txt:"أطلب إثباتًا: ليرسلوا لي أولًا جزءًا من المبلغ",score:50,why:"تفكير جيد، لكنك دخلت في تفاوض. سيرسلون صورًا مزورة ويطيلون الحديث لإقناعك."},
      {txt:"أتجاهل وأحظر وأبلّغ الحساب",score:100,why:"الفوز بمسابقة لم تشارك فيها مستحيل. الطمع هو الباب الأسهل لدى المحتالين."}]},
    {t:"authority",app:"WhatsApp",from:"المدير (رقم جديد)",ini:"م",
     msg:"اسمع اني في اجتماع ومانقدرش نعيطلك، وهذا رقمي الجديد. أحتاج منك الآن شراء بطاقات رصيد بمبلغ كبير وإرسال الأكواد، وسأعوّضك اليوم. ماتقول لحتى واحد وازرب عليا .",
     opts:[
      {txt:"أنفّذ فورًا، هو المدير ولا يجوز أن أرفض",score:0,why:"السلطة تُسكت الشك. عبارات «رقم جديد» و«لا أستطيع الاتصال» و«لا تخبر أحدًا» من أبرز علامات الاحتيال."},
      {txt:"أرد: هل يمكنك تأكيد ذلك برسالة صوتية؟",score:50,why:"فكرة معقولة، لكن المحتال قد يتهرب أو يتذرع. الأفضل أن تتحقق من قناة أخرى لا يتحكم بها."},
      {txt:"أتصل بالمدير على رقمه المعروف أو أسأل زميلًا قبل أي خطوة",score:100,why:"الطلبات المالية العاجلة من رقم جديد تُتحقق دائمًا عبر قناة رسمية ومعروفة."}]},
    {t:"urgency",app:"Telegram",from:"فرص عمل بالخارج",ini:"ف",
     msg:"وظيفة براتب 30 مليون شهريًا! باقي 3 أماكن فقط والتسجيل ينتهي بعد 10 دقائق. أرسل صورة جواز السفر وبطاقة التعريف الآن لتأكيد مكانك.",
     opts:[
      {txt:"أرسل الوثائق بسرعة قبل أن تضيع الفرصة",score:0,why:"الاستعجال المصطنع يمنعك من البحث. وثائقك قد تُستعمل في انتحال هويتك."},
      {txt:"أرد: أعطني اسم الشركة والموقع وسأفكر",score:50,why:"سؤال جيد، لكن الأجوبة ستكون مزيفة ومقنعة. تحقق بنفسك دون الاعتماد على ما يرسله."},
      {txt:"أتجاهل وأبحث عن الشركة بنفسي. العرض الحقيقي لا ينتهي في 10 دقائق",score:100,why:"الشركات الحقيقية لا تطلب جواز السفر عبر تيليجرام ولا تفرض مهلة بالدقائق."}]}
  ];

  var idx=0,res={},locked=false,cur=[];

  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
  function screen(id){["intro","play","end"].forEach(function(s){$(s).hidden=(s!==id)});window.scrollTo(0,0)}
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}

  function start(){idx=0;res={};screen("play");render()}

  function render(){
    var s=S[idx];locked=false;
    $("step").textContent="الموقف "+(idx+1)+" من "+S.length;
    var p=$("prog");p.innerHTML="";
    S.forEach(function(_,i){p.appendChild(el("i",i<idx?"done":(i===idx?"now":"")))});
    $("ava").textContent=s.ini;$("who").textContent=s.from;$("app").textContent=s.app;
    var chat=$("chat");chat.innerHTML="";$("opts").innerHTML="";
    $("fb").hidden=true;$("next").hidden=true;
    var ty=el("div","bub in typing");ty.appendChild(el("b"));ty.appendChild(el("b"));ty.appendChild(el("b"));
    chat.appendChild(ty);
    var mine=idx;
    setTimeout(function(){
      if(mine!==idx)return;
      if(ty.parentNode)chat.removeChild(ty);
      chat.appendChild(el("div","bub in",s.msg));
      cur=shuffle(s.opts);
      cur.forEach(function(o,i){
        var b=el("button","opt",o.txt);
        b.onclick=function(){pick(i)};
        $("opts").appendChild(b);
      });
    },reduce?0:900);
  }

  function pick(i){
    if(locked)return;locked=true;
    var o=cur[i],s=S[idx];
    res[s.t]=o.score;
    $("chat").appendChild(el("div","bub out",o.txt));
    $("opts").innerHTML="";
    var fb=$("fb");
    fb.className="fb s"+o.score;
    $("verdict").textContent=o.score===100?"تصرف سليم":(o.score===50?"مخاطرة":"وقعت في الفخ");
    $("why").textContent=o.why;
    $("tip").textContent="المحفّز النفسي: "+TR[s.t];
    fb.hidden=false;
    var n=$("next");
    n.textContent=idx<S.length-1?"الموقف التالي":"اعرض نتيجتي";
    n.hidden=false;n.focus();
  }

  function radar(){
    var ns="http://www.w3.org/2000/svg",cx=200,cy=165,R=105,n=ORDER.length,svg=$("radar");
    svg.innerHTML="";
    function pt(k,r){var a=-Math.PI/2+k*2*Math.PI/n;return [cx+r*Math.cos(a),cy+r*Math.sin(a)]}
    function mk(t,a){var e=document.createElementNS(ns,t);for(var k in a)e.setAttribute(k,a[k]);return e}
    [25,50,75,100].forEach(function(l){
      svg.appendChild(mk("polygon",{"class":"ring",points:ORDER.map(function(_,k){return pt(k,R*l/100).join(",")}).join(" ")}));
    });
    ORDER.forEach(function(t,k){
      var e=pt(k,R),l=pt(k,R+22),dx=l[0]-cx;
      svg.appendChild(mk("line",{"class":"axis",x1:cx,y1:cy,x2:e[0],y2:e[1]}));
      var tx=mk("text",{"class":"lab",x:l[0],y:l[1]+5,"text-anchor":Math.abs(dx)<10?"middle":(dx>0?"start":"end")});
      tx.textContent=TR[t];svg.appendChild(tx);
    });
    var pts=ORDER.map(function(t,k){return pt(k,R*Math.max(res[t],4)/100)});
    svg.appendChild(mk("polygon",{"class":"area",points:pts.map(function(p){return p.join(",")}).join(" ")}));
    pts.forEach(function(p){svg.appendChild(mk("circle",{"class":"dot",cx:p[0],cy:p[1],r:4}))});
  }

  function finish(){
    var sum=0,weak=ORDER[0];
    ORDER.forEach(function(t){sum+=res[t];if(res[t]<res[weak])weak=t});
    var avg=Math.round(sum/ORDER.length);
    $("pct").textContent=avg;
    $("level").textContent=avg>=85?"جدار حديدي":(avg>=60?"جدار متين بثغرات صغيرة":(avg>=30?"جدار هشّ":"مكشوف أمام المحتالين"));
    var sc=$("scores");sc.innerHTML="";
    ORDER.forEach(function(t){
      var li=el("li");li.appendChild(document.createTextNode(TR[t]+" "));
      li.appendChild(el("b",null,res[t]+"%"));sc.appendChild(li);
    });
    var w=$("weak");w.innerHTML="";
    if(res[weak]===100){
      w.appendChild(el("strong",null,"لا توجد نقطة ضعف ظاهرة"));
      w.appendChild(el("p",null,"أجبت بشكل سليم في كل المواقف. حافظ على هذه اليقظة، فالمحتالون يغيّرون أساليبهم دائمًا."));
    }else{
      w.appendChild(el("strong",null,"أضعف نقطة: "+TR[weak]));
      w.appendChild(el("p",null,TIPS[weak]));
    }
    $("copied").textContent="";
    radar();screen("end");
    $("share").dataset.text="جدار الحماية البشري: "+avg+"%. "+(res[weak]===100?"لا توجد نقطة ضعف!":"أضعف نقطة عندي: "+TR[weak]+".")+" جرّب الاختبار: "+location.href;
  }

  function share(){
    var t=$("share").dataset.text,ok=function(){$("copied").textContent="تم نسخ النتيجة، يمكنك لصقها أينما شئت."};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){$("copied").textContent=t})}
    else{$("copied").textContent=t}
  }

  $("start").onclick=start;
  $("again").onclick=start;
  $("share").onclick=share;
  $("next").onclick=function(){idx++;idx<S.length?render():finish()};
})();
