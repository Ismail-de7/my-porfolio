(function(){
  var $=function(id){return document.getElementById(id)};

  function parse(v){
    var m=v.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
    if(!m) return null;
    var o=[+m[1],+m[2],+m[3],+m[4]],p=+m[5];
    if(o.some(function(x){return x>255})||p>32) return null;
    return {ip:((o[0]<<24)|(o[1]<<16)|(o[2]<<8)|o[3])>>>0,prefix:p};
  }
  function str(n){return [n>>>24,(n>>>16)&255,(n>>>8)&255,n&255].join(".")}
  function bits(n){return ("0000000000000000000000000000000"+(n>>>0).toString(2)).slice(-32)}

  function kind(ip){
    var a=ip>>>24,b=(ip>>>16)&255;
    if(a===10||(a===172&&b>=16&&b<=31)||(a===192&&b===168)) return "خاص (Private)";
    if(a===127) return "Loopback";
    if(a===169&&b===254) return "Link-local";
    if(a===100&&b>=64&&b<=127) return "CGNAT";
    if(a>=224&&a<=239) return "Multicast";
    return "عام (Public)";
  }
  function cls(ip){
    var a=ip>>>24;
    return a<128?"A":a<192?"B":a<224?"C":a<240?"D":"E";
  }

  function calc(ip,p){
    var mask=p===0?0:((0xFFFFFFFF<<(32-p))>>>0);
    var net=(ip&mask)>>>0, bc=(net|(~mask>>>0))>>>0;
    var first,last,hosts;
    if(p===32){first=last=ip;hosts=1}
    else if(p===31){first=net;last=bc;hosts=2}
    else{first=net+1;last=bc-1;hosts=Math.pow(2,32-p)-2}
    return {mask:mask,net:net,bc:bc,wild:(~mask)>>>0,first:first,last:last,hosts:hosts};
  }

  function row(grid,k,v){
    var r=document.createElement("div");r.className="row";
    var dt=document.createElement("dt");dt.textContent=k;
    var dd=document.createElement("dd");dd.textContent=v;
    r.appendChild(dt);r.appendChild(dd);grid.appendChild(r);
  }
  function binLine(label,n,p){
    var d=document.createElement("div"),s=document.createElement("small");
    s.textContent=label;d.appendChild(s);
    var b=bits(n);
    for(var i=0;i<32;i++){
      var sp=document.createElement("span");
      sp.className=i<p?"n":"h";
      sp.textContent=b[i]+((i%8===7&&i<31)?".":"");
      d.appendChild(sp);
    }
    return d;
  }

  function run(){
    var err=$("err"),out=$("out");
    var r=parse($("ip").value);
    if(!r){err.textContent="صيغة غير صحيحة. مثال صحيح: 192.168.1.10/24";out.hidden=true;return}
    err.textContent="";
    var c=calc(r.ip,r.prefix),g=$("grid");
    g.innerHTML="";
    row(g,"العنوان المُدخل",str(r.ip)+" /"+r.prefix);
    row(g,"عنوان الشبكة (Network)",str(c.net));
    row(g,"عنوان البث (Broadcast)",str(c.bc));
    row(g,"Subnet Mask",str(c.mask));
    row(g,"Wildcard Mask",str(c.wild));
    row(g,"أول جهاز (First Host)",str(c.first));
    row(g,"آخر جهاز (Last Host)",str(c.last));
    row(g,"عدد الأجهزة المتاحة",c.hosts.toLocaleString("en-US"));
    row(g,"النوع",kind(r.ip));
    row(g,"الفئة (Class)",cls(r.ip));
    var b=$("bin");b.innerHTML="";
    b.appendChild(binLine("IP",r.ip,r.prefix));
    b.appendChild(binLine("Mask",c.mask,r.prefix));
    b.appendChild(binLine("Network",c.net,r.prefix));
    out.hidden=false;
  }

  $("go").onclick=run;
  $("ip").addEventListener("keydown",function(e){if(e.key==="Enter")run()});
  run();
})();
