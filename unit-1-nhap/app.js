function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
(function(){
var FLM_PH={},FC_IMG=[],FC_ADJ=[],FC_ASP=[],FC_VG=[];

// Mỗi unit: [Lesson A, Lesson B, Practical English hoặc Revise and Check]; A/B = [tên, trang, grammar, vocabulary, pronunciation]
var U=[
[["Eating in...and out",6,"present simple and continuous, action and non-action verbs","food and cooking","short and long vowel sounds"],["Modern families",10,"future forms: present continuous, be going to, will / won’t","family, adjectives of personality","sentence stress, word stress"],["Practical English Episode 1",14,"reacting to what people say"]],
[["Spending money",16,"present perfect and past simple","money","o and or"],["Changing lives",20,"present perfect + for / since, present perfect continuous","strong adjectives: exhausted, amazed, etc.","sentence stress"],["Revise and Check 1&2",24]],
[["Survive the drive",26,"choosing between comparatives and superlatives","transport","/ʃ/, /tʃ/, and /dʒ/, linking"],["Men, women, and children",30,"articles: a / an, the, no article","collocation: verbs / adjectives + prepositions","/ə/, two pronunciations of the"],["Practical English Episode 2",34,"giving opinions"]],
[["Bad manners?",36,"obligation and prohibition: have to, must, should","phone language","silent consonants"],["Yes, I can!",40,"ability and possibility: can, could, be able to","-ed / -ing adjectives","sentence stress"],["Revise and Check 3&4",44]],
[["Sporting superstitions",46,"past tenses: simple, continuous, perfect","sport","/ɔː/ and /ɜː/"],["#thewaywemet",50,"past and present habits and states","relationships","the letter s, used to"],["Practical English Episode 3",54,"permission and requests"]],
[["Behind the scenes",56,"passive (all tenses)","cinema","regular and irregular past participles"],["Every picture tells a story",60,"modals of deduction: might, can’t, must","the body","diphthongs"],["Revise and Check 5&6",64]],
[["Live and learn",66,"first conditional and future time clauses + when, until, etc.","education","the letter u"],["The hotel of Mum and Dad",70,"second conditional, choosing between conditionals","houses","sentence stress, the letter c"],["Practical English Episode 4",74,"making suggestions"]],
[["The right job for you",76,"choosing between gerunds and infinitives","work","word stress"],["Have a nice day!",80,"reported speech: sentences and questions","shopping, making nouns from verbs","the letters ai"],["Revise and Check 7&8",84]],
[["Lucky encounters",86,"third conditional","making adjectives and adverbs","sentence rhythm, weak pronunciation of have"],["Digital detox",90,"quantifiers","electronic devices","linking, ough and augh"],["Practical English Episode 5",94,"indirect questions"]],
[["Idols and icons",96,"relative clauses: defining and non-defining","compound nouns","word stress"],["And the murderer is...",100,"question tags","crime","intonation in question tags"],["Revise and Check 9&10",104]],
[["Films and TV programmes",30,"articles","films and TV programmes","–"],["Quantity",32,"quantity; must, mustn’t, needn’t","kinds of video games","–"],["Screen exports",40,"–"]]
];

var EXTRA=[["Communication",106],["Writing",115],["Listening",125],["Grammar Bank",132],["Vocabulary Bank",152],["Irregular verbs",165],["Sound Bank",166]];

var mainEls=[document.querySelector("main"),document.querySelector(".rail")],lib=document.getElementById("lib"),cur=0,tabi=0;

function names(i){if(i===11)return "Introduction";if(i===10)return "On screen";return U[i][0][0]+" · "+U[i][1][0]}

function range(i){if(i===11)return "pp. 4–7";if(i===10)return "p. 30";return "pp. "+U[i][0][1]+"–"+(i<9?U[i+1][0][1]-1:105)}

function secs(i){
  if(i===11)return SEC0;
  if(i===10)return SEC11;
  var u=U[i],c=u[2],pe=/^Practical/.test(c[0]);
  return [
    {k:"Lesson A",t:u[0][0],p:u[0][1],l:[["Grammar",u[0][2]],["Vocabulary",u[0][3]],["Pronunciation",u[0][4]]]},
    {k:"Lesson B",t:u[1][0],p:u[1][1],l:[["Grammar",u[1][2]],["Vocabulary",u[1][3]],["Pronunciation",u[1][4]]]},
    {k:pe?"Practical English":"Revise and Check",t:c[0],p:c[1],l:pe?[["Focus",c[2]]]:[["Revision","Units "+i+" and "+(i+1)]]}
  ];
}

function grid(){
  lib.innerHTML='<h1>English File</h1><p class="sub">Pick a unit to see its grammar, vocabulary and pronunciation.</p>'+
  '<div class="sec"><h2>Course units</h2></div><div class="units">'+U.map(function(u,i){if(i!==10)return'';
    return '<button class="card unit" type="button" data-u="'+(i+1)+'"><span class="badge">'+(i+1)+'</span><b>Unit '+(i+1)+'</b><span class="us">'+esc(names(i))+'</span><span class="ft"><span>'+range(i)+'</span><i><svg><use href="#i-chev"/></svg></i></span></button>'}).join("")+
  '</div><div class="sec" style="margin-top:30px"><h2>Additional sections</h2></div><div class="extra">'+EXTRA.map(function(e){return '<div class="card">'+esc(e[0])+'<small>p. '+e[1]+'</small></div>'}).join("")+'</div>';
}

var UBAN="";

var TABIC=['<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>','<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>','<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>','<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'];

function unitView(focus){
  var i=cur,S=secs(i),n=(i===10?3:i+1),h='<header class="uhero"><div class="uimg'+(UBAN?' has':'')+'" aria-hidden="true"'+(UBAN?' style="background-image:url('+UBAN+')"':'')+'></div><div class="ut"><nav class="bcr" aria-label="Breadcrumb"><button class="bc" type="button" data-h="dashboard" aria-label="Home"><svg viewBox="0 0 24 24"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></button><svg class="sep"><use href="#i-chev"/></svg><button class="bc" type="button" data-h="library">Library</button><svg class="sep"><use href="#i-chev"/></svg><span class="bc">'+(i===11?"Introduction":"Unit "+n)+'</span></nav><span class="upill">'+(i===11?"Introduction":"Unit "+n)+'</span><h1>'+esc(names(i))+'</h1><p class="usub">'+(i===10?'Student’s Book · Unit 3 · ':i===11?'Student’s Book · Introduction · ':'Student’s Book · ')+range(i)+'</p></div></header><div class="tabs">';
  var labels=["Overview"].concat(S.map(function(s,j){return (i===11||j<2)?String.fromCharCode(65+j)+" "+s.t:s.t}));
  h+=labels.map(function(l,j){return '<button class="tab utab" type="button" data-d="'+j+'" aria-pressed="'+(j===tabi)+'"><svg viewBox="0 0 24 24">'+(TABIC[j]||TABIC[1])+'</svg>'+esc(l)+'</button>'}).join("")+'</div>';
  if(tabi===0){
    h+='<div class="card ovp"><h2>'+(i===11?"Introduction":"Unit "+n)+' overview</h2><p>Here is what you will learn in this unit. Choose a section to begin, or press Next to start from the first one.</p><div class="card inner"><h3>Unit overview</h3><div class="ov">'+S.map(function(s,j){
      return '<button class="sc" type="button" data-d="'+(j+1)+'"><span class="sh"><b>'+esc(s.t)+'</b><small>'+(typeof s.p==="number"?"p. ":"")+s.p+'</small></span><ul>'+s.l.map(function(x){return '<li><b>'+x[0]+':</b> '+esc(x[1])+'</li>'}).join("")+'</ul></button>'}).join("")+'</div></div></div>';
  }else{
    var s=S[tabi-1];
    h+='<div class="card ovp"><div class="sh2"><span class="tag">'+s.k+'</span><h2>'+esc(s.t)+'</h2><small>'+(typeof s.p==="number"?"p. ":"")+s.p+'</small></div><div class="info">'+s.l.map(function(x){return '<div><b>'+x[0]+'</b>'+esc(x[1])+'</div>'}).join("")+'</div></div>';
  }
  if(cur===10&&tabi===0)h+=UM11();
  if(isL(cur,tabi))h+=lesson1A();
  var last=tabi===S.length;
  if(!(sec&&(isL(cur,tabi))))h+='<div class="pn"><button class="btn-o pv" type="button"'+(tabi?'':' disabled')+'>Previous</button><button class="btn nx" type="button"'+(last&&i===U.length-1?' disabled':'')+'>'+(last?'Next unit':'Next')+'</button></div>';
  lib.innerHTML=h;initLq();
  if(focus){var t=lib.querySelector('.utab[aria-pressed="true"]');if(t)t.focus()}
}

// === UNIT 1 · LESSON 1A: khung nội dung ===
// Điền nội dung: gán HTML vào CONTENT theo id, ví dụ CONTENT["1a-vocab"]="<p>...</p>";
// id: 1a-vocab, 1a-pron, 1a-gram-a, 1a-gram-b, 1a-gram-c, 1a-gram-d, 1a-read, 1a-ls, 1a-list, 1a-speak
var CONTENT={};

function initVocab(){

var Q=[
 {i:"unit1-001.jpg",a:["pear"],t:["There are only ten minutes in the life of a "," when it is perfect to eat."],by:"Ralph Waldo Emerson"},
 {i:"unit1-002.jpg",a:["pasta"],t:["Life is a combination of magic and ","."],by:"Federico Fellini"},
 {i:"unit1-003.jpg",a:["onions"],t:["One day, I’m going to make the "," cry."],by:""},
 {i:"unit1-004.jpg",a:["tomato","fruit salad"],t:["Knowledge is knowing that a "," is a fruit. Wisdom is not putting it in a ","."],by:"Miles Kington"},
 {i:"unit1-005.jpg",a:["cake"],t:["A party without "," is just a meeting."],by:"Julia Child"},
 {i:"unit1-006.jpg",a:["cookie"],t:["A balanced diet is a "," in each hand."],by:"Barbara Johnson"}
];
var W=["cake","cookie","fruit salad","onions","pasta","pear","tomato"];
var ADJ=[["fresh","/freʃ/","fresh fish, vegetables, etc."],["ripe","/raɪp/","ripe fruit, avocados, etc."],["frozen","/ˈfrəʊzn/","frozen peas, fish, pizza, etc."],["hot / spicy","/ˈspaɪsi/","hot / spicy sauce, chicken, etc."],["low-fat","/ləʊ fæt/","low-fat yogurt, cheese, etc."],["raw","/rɔː/","raw fish, vegetables, etc."],["rare","/reə/","rare steak, beef, etc."],["tinned","/tɪnd/","tinned tomatoes, tuna, etc."]];
var qs=document.getElementById("quotes"),sels=[];
Q.forEach(function(q,n){
  var d=document.createElement("div");d.className="q";
  var img=document.createElement("img");img.src=q.i;img.alt="Quote "+(n+1);d.appendChild(img);
  var t=document.createElement("div");t.className="t";
  t.appendChild(document.createTextNode((n+1)+". “"));
  q.t.forEach(function(s,k){
    t.appendChild(document.createTextNode(s));
    if(k<q.a.length){
      var sel=document.createElement("select");
      sel.innerHTML='<option value="">—</option>'+W.map(function(w){return'<option>'+w+'</option>'}).join("");
      sel.dataset.ans=q.a[k];sels.push(sel);t.appendChild(sel);
    }
  });
  t.appendChild(document.createTextNode("”"));
  if(q.by){var s=document.createElement("small");s.textContent="– "+q.by;t.appendChild(s)}
  d.appendChild(t);qs.appendChild(d);
});
document.getElementById("check").onclick=function(){
  var ok=0;
  sels.forEach(function(s){
    var r=s.value===s.dataset.ans;if(r)ok++;
    s.classList.toggle("ok",r);s.classList.toggle("no",!r&&s.value!=="");
  });
  document.getElementById("score").textContent=ok+" / "+sels.length+" correct";
};
document.getElementById("reset").onclick=function(){
  sels.forEach(function(s){s.value="";s.classList.remove("ok","no")});
  document.getElementById("score").textContent="";
};
var adj=document.getElementById("adj");
ADJ.forEach(function(a){
  var d=document.createElement("div");
  d.innerHTML='<label>'+a[0]+' <i>'+a[1]+'</i></label><input type="text" placeholder="e.g. food…"><small class="vb-pa" hidden>'+a[2]+'</small>';
  adj.appendChild(d);
});
var conv=document.getElementById("conv"),ins=[];
for(var i=1;i<=6;i++){
  var r=document.createElement("div");r.className="conv";
  r.innerHTML='<span>'+i+'</span>';
  var inp=document.createElement("input");inp.type="text";inp.placeholder="adjective + food phrase";
  if(i===1){inp.value="raw beetroot";inp.readOnly=true;inp.classList.add("ok")}
  ins.push(inp);r.appendChild(inp);conv.appendChild(r);
}
/* Answer key for exercise e: fill in after the audio is added, e.g. ["raw beetroot","fresh bread",...] */
var KEY=["raw beetroot","spicy prawns|hot food","fresh tuna","low-fat yogurts|low-fat yoghurts|low-fat yogurt|low-fat yoghurt","tinned red peppers","frozen raspberries"];window.EF1A_KEY=KEY;
document.getElementById("check2").onclick=function(){
  var out=document.getElementById("score2");
  if(!KEY.length){out.textContent="Answer key not added yet.";return}
  var ok=0;
  ins.forEach(function(x,k){
    var nz=function(t){return String(t).toLowerCase().replace(/[-\s]+/g," ").trim()},r=String(KEY[k]).split("|").some(function(a){return nz(a)===nz(x.value)});if(r)ok++;
    x.classList.toggle("ok",r);x.classList.toggle("no",!r&&x.value!=="");
  });
  out.textContent=ok+" / "+ins.length+" correct";
};
var aud=document.getElementById("aud"),file=document.getElementById("file");
document.getElementById("pick").onclick=function(){file.click()};
file.onchange=function(){
  if(file.files[0]){aud.src=URL.createObjectURL(file.files[0]);aud.load()}
};

var VG={m1:[
 ["Fish and seafood",[1,2,3,4,5,6,7],[["crab","/kræb/",1,1],["lobster","/ˈlɒbstə/",7],["mussels","/ˈmʌslz/",5],["prawns","/prɔːnz/",6],["salmon","/ˈsæmən/",2],["squid","/skwɪd/",3],["tuna","/ˈtjuːnə/",4]]],
 ["Meat",[8,9,10,11,12],[["beef","/biːf/",11],["chicken","/ˈtʃɪkɪn/",12],["duck","/dʌk/",9],["lamb","/læm/",10],["pork","/pɔːk/",8]]],
 ["Fruit and vegetables",[13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28],[["aubergine (AmE eggplant)","/ˈəʊbəʒiːn/",20],["avocado","/ˌævəˈkɑːdəʊ/",14],["beetroot","/ˈbiːtruːt/",25],["cabbage","/ˈkæbɪdʒ/",13],["cherries","/ˈtʃeriz/",24],["courgette (AmE zucchini)","/kɔːˈʒet/",22],["cucumber","/ˈkjuːkʌmbə/",18],["grapes","/ɡreɪps/",23],["green beans","/ɡriːn ˈbiːnz/",27],["lemon","/ˈlemən/",26],["mango","/ˈmæŋɡəʊ/",19],["melon","/ˈmelən/",15],["peach","/piːtʃ/",21],["pear","/peə/",16],["raspberries","/ˈrɑːzbəriz/",28],["red pepper","/red ˈpepə/",17]]]],
 m2:[["Cooking methods",[1,2,3,4,5,6],[["baked","/beɪkt/",6],["boiled","/bɔɪld/",5],["fried","/fraɪd/",1,1],["grilled","/ɡrɪld/",2],["roast","/rəʊst/",4],["steamed","/stiːmd/",3]]]]};
var VS={};
Object.keys(VG).forEach(function(id){
  var box=document.getElementById(id);VS[id]=[];
  VG[id].forEach(function(g){
    var h=document.createElement("h4");h.textContent=g[0];box.appendChild(h);
    var gr=document.createElement("div");gr.className="wgrid";
    g[2].forEach(function(it){
      var r=document.createElement("div");r.className="wr";
      r.innerHTML="<span>"+it[0]+" <i>"+it[1]+"</i></span>";
      var s=document.createElement("select");
      s.innerHTML='<option value="">—</option>'+g[1].map(function(n){return"<option>"+n+"</option>"}).join("");
      s.dataset.ans=it[2];
      if(it[3]){s.value=String(it[2]);s.disabled=true;s.classList.add("ok");r.insertAdjacentHTML("beforeend",'<span class="ex">example</span>')}
      else VS[id].push(s);
      r.insertBefore(s,r.querySelector(".ex"));gr.appendChild(r);
    });
    box.appendChild(gr);
  });
});
document.querySelectorAll("[data-chk]").forEach(function(b){b.onclick=function(){
  var id=b.dataset.chk,ok=0;
  VS[id].forEach(function(s){var r=s.value===s.dataset.ans;if(r)ok++;s.classList.toggle("ok",r);s.classList.toggle("no",!r&&s.value!=="")});
  document.getElementById("s_"+id).textContent=ok+" / "+VS[id].length+" correct";
}});
document.querySelectorAll("[data-rst]").forEach(function(b){b.onclick=function(){
  var id=b.dataset.rst;VS[id].forEach(function(s){s.value="";s.classList.remove("ok","no")});
  document.getElementById("s_"+id).textContent="";
}});
var PV=[["I eat ",["out"]," a lot because I often don’t have time to cook. Luckily, there are lots of good restaurants near where I live."],
 ["I’m trying to cut ",["down","on"]," coffee at the moment. I’m only having one cup at breakfast."],
 ["The doctor told me that I should completely cut ",["out"]," all cheese and dairy products from my diet."]];
var pvS=[],pb=document.getElementById("pvs");
PV.forEach(function(p,n){
  var d=document.createElement("p");d.className="pv";d.appendChild(document.createTextNode((n+1)+". "+p[0]));
  p[1].forEach(function(a){
    var s=document.createElement("select");s.innerHTML='<option value="">—</option><option>down</option><option>on</option><option>out</option>';
    s.dataset.ans=a;pvS.push(s);d.appendChild(s);
  });
  d.appendChild(document.createTextNode(p[2]));pb.appendChild(d);
});
document.getElementById("pvChk").onclick=function(){
  var ok=0;pvS.forEach(function(s){var r=s.value===s.dataset.ans;if(r)ok++;s.classList.toggle("ok",r);s.classList.toggle("no",!r&&s.value!=="")});
  document.getElementById("s_pv").textContent=ok+" / "+pvS.length+" correct";
};
document.getElementById("pvRst").onclick=function(){
  pvS.forEach(function(s){s.value="";s.classList.remove("ok","no")});document.getElementById("s_pv").textContent="";
};
document.querySelectorAll(".audio.vb").forEach(function(b){
  var btn=b.querySelector("button"),f=b.querySelector("input"),a=b.querySelector("audio");
  btn.onclick=function(){f.click()};
  f.onchange=function(){if(f.files[0]){a.src=URL.createObjectURL(f.files[0]);a.load()}};
});

}

function initPron(){
var SY=["/ɪ/","/iː/","/æ/","/ɑː/","/ɒ/","/ɔː/","/ʊ/","/uː/"];
var WD=[["fish"],["tree"],["cat"],["car"],["clock"],["horse"],["bull","cow","ox"],["boot"]];
var CI=["unit1-007.jpg","unit1-008.jpg","unit1-009.jpg","unit1-010.jpg","unit1-011.jpg","unit1-012.jpg","unit1-013.jpg","unit1-014.jpg"];
var cb=document.getElementById("cards"),cin=[];
CI.forEach(function(s,n){
  var d=document.createElement("div");d.className="cd";
  d.innerHTML='<img alt="Sound '+(n+1)+'" src="'+s+'">';
  var i=document.createElement("input");i.type="text";i.placeholder="word";if(n<2){i.value=WD[n][0];i.readOnly=true;i.classList.add("ok");d.insertAdjacentHTML("beforeend","<small class=\"vb-ex\">example</small>")}cin.push(i);d.appendChild(i);cb.appendChild(d);
});
document.getElementById("chkP").onclick=function(){
  var ok=0;cin.forEach(function(x,k){
    if(k<2)return;var v=x.value.trim().toLowerCase(),r=WD[k].indexOf(v)>-1;if(r)ok++;
    x.classList.toggle("ok",r);x.classList.toggle("no",!r&&v!=="");
  });
  document.getElementById("scP").textContent=ok+" / 6 correct";
};
document.getElementById("ansP").onclick=function(){
  var b=document.getElementById("ansBox");b.style.display=b.style.display==="block"?"none":"block";
};
var PH=[["<span class=\"hl\">cra</span>b s<span class=\"hl\">a</span>lad",3],["gr<span class=\"hl\">i</span>lled squ<span class=\"hl\">i</span>d",1],["a j<span class=\"hl\">ar</span> of r<span class=\"hl\">a</span>spberry jam",4],["st<span class=\"hl\">ea</span>med gr<span class=\"hl\">ee</span>n b<span class=\"hl\">ea</span>ns",2],["a g<span class=\"hl\">oo</span>d c<span class=\"hl\">oo</span>k",7],["h<span class=\"hl\">o</span>t s<span class=\"hl\">au</span>sages",5],["r<span class=\"hl\">aw</span> p<span class=\"hl\">or</span>k",6],["t<span class=\"hl\">u</span>na with beetr<span class=\"hl\">oo</span>t",8]];
var ml=document.getElementById("mlist"),msel=[];
PH.forEach(function(p){
  var r=document.createElement("div");r.className="mrow";
  var sp=document.createElement("span");sp.innerHTML=p[0];sp.dataset.ph=p[0].replace(/<[^>]+>/g,"");r.appendChild(sp);
  var s=document.createElement("select");
  s.innerHTML='<option value="">—</option>'+SY.map(function(y,k){return'<option value="'+(k+1)+'">'+(k+1)+'  '+WD[k][0]+' '+y+'</option>'}).join("");
  s.dataset.ans=p[1];msel.push(s);r.appendChild(s);ml.appendChild(r);
});
document.getElementById("chkM").onclick=function(){
  var ok=0;msel.forEach(function(s){
    var r=s.value===s.dataset.ans;if(r)ok++;
    s.classList.toggle("ok",r);s.classList.toggle("no",!r&&s.value!=="");
  });
  document.getElementById("scM").textContent=ok+" / 8 correct";
};
document.getElementById("rstM").onclick=function(){
  msel.forEach(function(s){s.value="";s.classList.remove("ok","no")});
  document.getElementById("scM").textContent="";
};
var vr=document.getElementById("vbRep");if(vr)vr.innerHTML=PH.slice().sort(function(a,b){return a[1]-b[1]}).map(function(p){return "<div class=\"vb-rp\"><b>"+SY[p[1]-1]+"</b><span>"+p[0]+"</span><button type=\"button\" class=\"vb-say\" data-say=\""+p[0].replace(/<[^>]+>/g,"")+"\" aria-label=\"Listen\">🔊</button></div>"}).join("");
window.EF_PW=WD.map(function(w){return w[0]});
var aud2=document.getElementById("aud2"),file2=document.getElementById("file2");
document.getElementById("pick2").onclick=function(){file2.click()};
file2.onchange=function(){if(file2.files[0]){aud2.src=URL.createObjectURL(file2.files[0]);aud2.load()}};


}

CONTENT["1a-ls"]=`<div class="lq">
<section class="card inner lqs"><div class="step"><b class="l">a</b><p>Read the <i>Your food profile</i> questionnaire. What do you think the <b>bold</b> words and phrases mean?</p></div>
<div class="fp"><h3>Your food profile</h3><ol>
<li>What’s your favourite…?<ul><li style="margin:0">a snack</li><li style="margin:0">b pizza <b>topping</b></li><li style="margin:0">c sandwich <b>filling</b></li></ul></li>
<li>Do you ever have…?<ul><li style="margin:0">a <b>ready-made</b> food</li><li style="margin:0">b <b>takeaway</b> food</li><li style="margin:0">c very hot / spicy food</li></ul><small>Give examples.</small></li>
<li>Are you <b>allergic</b> or <b>intolerant</b> to any food? How long have you had the problem?</li>
<li>What food do you usually eat…?<ul><li style="margin:0">a to <b>cheer yourself up</b> when you’re feeling sad</li><li style="margin:0">b when you’re tired and don’t want to cook</li></ul></li>
<li>When you’re away from home, is there any food or drink that you really <b>miss</b>?</li>
<li>Is there any food or drink that you couldn’t live without? How often do you eat / drink it?</li></ol></div>
<textarea rows="3" style="margin-top:12px" placeholder="What do you think the bold words mean?"></textarea>
<div class="row"><button class="btn-o" type="button" id="lsMean">Show meanings</button></div>
<div class="means" id="lsMeans"><div><b>topping</b> /ˈtɒpɪŋ/ <button type="button" class="vb-say" data-say="topping" aria-label="Listen: topping">🔊</button> = a layer of food that you put on top of a dish, to add flavour <span class="vb-vi">(thứ phủ lên trên món ăn, vd. pizza)</span></div><div><b>filling</b> /ˈfɪlɪŋ/ <button type="button" class="vb-say" data-say="filling" aria-label="Listen: filling">🔊</button> = food put inside a sandwich <span class="vb-vi">(nhân bên trong bánh sandwich)</span></div><div><b>ready-made</b> /ˌredi ˈmeɪd/ <button type="button" class="vb-say" data-say="ready-made" aria-label="Listen: ready-made">🔊</button> = prepared in advance so that you can eat it immediately or after heating it <span class="vb-vi">(đồ ăn làm sẵn)</span></div><div><b>takeaway</b> /ˈteɪkəweɪ/ <button type="button" class="vb-say" data-say="takeaway" aria-label="Listen: takeaway">🔊</button> = a meal that you buy in a restaurant that cooks and sells food that you take away and eat somewhere else, usually at home <span class="vb-vi">(đồ ăn mua mang về)</span></div><div><b>allergic</b> /əˈlɜːdʒɪk/ <button type="button" class="vb-say" data-say="allergic" aria-label="Listen: allergic">🔊</button> = when you react badly or feel sick when you eat sth <span class="vb-vi">(dị ứng)</span></div><div><b>intolerant</b> /ɪnˈtɒlərənt/ <button type="button" class="vb-say" data-say="intolerant" aria-label="Listen: intolerant">🔊</button> = not able to eat particular foods without becoming ill <span class="vb-vi">(không dung nạp)</span></div><div><b>cheer yourself up</b>  <button type="button" class="vb-say" data-say="cheer yourself up" aria-label="Listen: cheer yourself up">🔊</button> = to make yourself happier <span class="vb-vi">(làm mình vui lên)</span></div><div><b>miss</b> /mɪs/ <button type="button" class="vb-say" data-say="miss" aria-label="Listen: miss">🔊</button> = feel sad because you can’t have sth <span class="vb-vi">(nhớ, thấy thiếu)</span></div></div>
<details class="vb-tn"><summary>Teacher’s notes</summary><p>Focus on the questionnaire and give Sts time, in pairs, to guess what the words and phrases in bold mean. Check answers (use <b>Show meanings</b>), then model and drill pronunciation.</p></details></section>
<section class="card inner lqs"><div class="step"><b class="l">b</b><p>🎧 1.7 Listen to six people each answering one question from <i>Your food profile</i>. Match each speaker to the question he or she is answering.</p></div>
<div class="audio"><!-- AUDIO 1.7: put the file link in the src of <audio id="aud17"> --><button class="btn-o" type="button" id="lsPick">Attach audio 1.7</button><input type="file" id="lsFile" accept="audio/*" hidden><audio id="aud17" controls preload="none" src=""></audio></div>
<div id="lsm"></div>
<div class="row"><button class="btn" type="button" id="lsChk">Check</button><button class="btn-o" type="button" id="lsRst">Reset</button><button class="btn-o" type="button" data-showls="b">Show answers</button><span class="score" id="lsSc"></span></div>
<details class="vb-tn"><summary>Teacher’s notes</summary>
<p>Give Sts time to quickly read all the questions in <i>Your food profile</i> again, and make sure they understand them. Point out that the first one (Emma) has been done for them.</p>
<p>Play the audio once the whole way through, just to listen. Then play it again, pausing after each speaker for Sts to match each one to a question. Play again if necessary, then check answers.</p>
<p><b>Extra support.</b> Read through the script and decide if you need to pre-teach any new lexis before Sts listen. <span class="vb-hint">(Suggested: <i>pesto, curry, caffeine, pepperoni</i>.)</span></p>
</details></section>
<section class="card inner lqs"><div class="step"><b class="l">c</b><p>Listen again and write down the food or drink each speaker mentions. Compare with a partner.</p></div>
<div class="lsc"><span>Emma</span><textarea rows="2"></textarea><small class="vb-pa" hidden>tea</small></div><div class="lsc"><span>Sarah</span><textarea rows="2"></textarea><small class="vb-pa" hidden>pasta</small></div><div class="lsc"><span>John</span><textarea rows="2"></textarea><small class="vb-pa" hidden>curries, Indonesian food, Thai food</small></div><div class="lsc"><span>Rob</span><textarea rows="2"></textarea><small class="vb-pa" hidden>chocolate, ice cream</small></div><div class="lsc"><span>James</span><textarea rows="2"></textarea><small class="vb-pa" hidden>caffeine / coffee</small></div><div class="lsc"><span>Sean</span><textarea rows="2"></textarea><small class="vb-pa" hidden>meat / pepperoni</small></div>
<div class="row"><button class="btn-o" type="button" data-showpa="lsc">Show answers</button></div>
<details class="vb-tn"><summary>Teacher’s notes</summary><p>Tell Sts they are going to listen to the six speakers again and this time must write down the food or drink each speaker mentions. Play the audio, pausing after each speaker to give Sts time to write. Get Sts to compare with a partner, and then check answers.</p></details></section>
<section class="card inner lqs"><div class="step"><b class="l">d</b><p>Ask and answer the questions in <i>Your food profile</i> with a partner. Give as much information as possible. Do you have anything in common?</p></div>
<textarea rows="3" placeholder="We both… / Neither of us…"></textarea><details class="vb-tn"><summary>Sample answer</summary><p>My favourite snack is popcorn, and my favourite pizza topping is mushrooms. I sometimes have takeaway food, e.g. pizza, but I don’t often eat very spicy food. I’m not allergic to anything. To cheer myself up I eat chocolate, and when I’m tired I have instant noodles. When I’m away from home I miss my mum’s cooking. I couldn’t live without rice – I eat it every day.</p><p><i>Both of us like chocolate. Neither of us is allergic to any food.</i></p></details>
<div class="vb-rule" style="margin-top:12px"><b>Showing what you have in common</b><p><b>Both of us</b> + <u>plural</u> verb: <i>Both of us like spicy food.</i></p><p><b>Neither of us</b> + <u>singular</u> verb: <i>Neither of us eats meat.</i></p></div>
<details class="vb-tn"><summary>Teacher’s notes</summary>
<p>Put Sts in pairs to ask and answer the questions, giving as much information as possible, and see if they have anything in common.</p>
<p><b>Extra support.</b> Demonstrate the activity by answering one or two of the questions yourself before putting Sts in pairs. Monitor and help with any food vocabulary.</p>
<p><b>Extra challenge.</b> Before Sts give feedback, teach them <b>Both of us…</b> and <b>Neither of us…</b>. Highlight that the verb is <b>plural</b> after <i>Both of us</i> and <b>singular</b> after <i>Neither of us</i>. Get feedback from different pairs to find out if they have anything in common.</p>
</details></section>
<section class="card inner lqs"><h3 class="as-t">Check the audioscript</h3>
<details class="vb-as"><summary>Audioscript 1.7 (read it after you have listened twice)</summary>
<p class="as-lg"><b>Speakers:</b> Emma · Sarah · John · Rob · James · Sean</p>
<button class="btn-o" type="button" data-ashl="1" style="margin:4px 0 8px">Hide / show key words</button>
<div class="as-body"><h5 class="as-h">Extract 1</h5><p><b>Emma:</b> Definitely <mark class="as-c"><sup>C</sup>tea</mark>. I went to Slovenia on holiday recently, and I was staying in a hotel and they didn’t have any real English breakfast <mark class="as-c"><sup>C</sup>tea</mark>. <mark class="as-b"><sup>B · 5</sup>I really missed it in the mornings.</mark></p><h5 class="as-h">Extract 2</h5><p><b>Sarah:</b> I absolutely love <mark class="as-c"><sup>C</sup>pasta</mark>, and I try and eat it whenever I can, so <mark class="as-b"><sup>B · 6</sup>I would find it really difficult to… to live without pasta.</mark> Pasta and pesto is my favourite meal, and I have it at least twice a week, normally when my husband’s away, because he’s always telling me not to eat so much pasta.</p><h5 class="as-h">Extract 3</h5><p><b>John:</b> Yes, er, quite often. My wife’s from Asia, from Indonesia, so <mark class="as-b"><sup>B · 2c</sup>we often… we often eat hot food.</mark> Erm, I love hot food, er, <mark class="as-c"><sup>C</sup>curries</mark>, any <mark class="as-c"><sup>C</sup>Indonesian food</mark>. I also love <mark class="as-c"><sup>C</sup>Thai food</mark>, like a good green curry.</p><h5 class="as-h">Extract 4</h5><p><b>Rob:</b> I guess, like a lot of people, <mark class="as-b"><sup>B · 4a</sup>I tend to eat</mark> <mark class="as-c"><sup>C</sup>chocolate</mark> <mark class="as-b">in that situation</mark> – chocolate or <mark class="as-c"><sup>C</sup>ice cream</mark>, maybe. Definitely something sweet.</p><h5 class="as-h">Extract 5</h5><p><b>James:</b> Only <mark class="as-c"><sup>C</sup>caffeine</mark>, actually, which I didn’t use to be. I used to drink a lot of <mark class="as-c"><sup>C</sup>coffee</mark>, but a few years ago I started noticing that it was… <mark class="as-b"><sup>B · 3</sup>it was affecting me quite badly</mark> when I drank coffee. I was getting headaches and, er, I’ve never been tested for it, but, er, I’ve stopped drinking caffeine – caffeine in coffee – and I think… I think I feel better.</p><h5 class="as-h">Extract 6</h5><p><b>Sean:</b> I like spicy ones, and I like them with <mark class="as-c"><sup>C</sup>meat</mark>, so maybe <mark class="as-c"><sup>C</sup>pepperoni</mark>. <mark class="as-b"><sup>B · 1b</sup>That’s what I always end up ordering in an Italian restaurant.</mark></p></div></details></section></div>`;

function initLs(){
  var sp=["Emma","Sarah","John","Rob","James","Sean"],KEY={Emma:"5",Sarah:"6",John:"2c",Rob:"4a",James:"3",Sean:"1b"};window.EF_LSKEY=KEY,sels=[],box=document.getElementById("lsm");
  sp.forEach(function(n){
    var r=document.createElement("div");r.className="mrow";r.innerHTML="<span>"+n+"</span>";
    var s=document.createElement("select");s.innerHTML='<option value="">—</option>'+["1a","1b","1c","2a","2b","2c","3","4a","4b","5","6"].map(function(k){return"<option>"+k+"</option>"}).join("");
    if(n==="Emma"){s.value="5";s.disabled=true;s.classList.add("ok");r.appendChild(s);r.insertAdjacentHTML("beforeend",'<span class="ex">example</span>')}
    else{sels.push([n,s]);r.appendChild(s)}
    box.appendChild(r);
  });
  document.getElementById("lsChk").onclick=function(){
    var out=document.getElementById("lsSc");
    if(sels.some(function(x){return !KEY[x[0]]})){out.textContent="Answer key not added yet.";return}
    var ok=0;sels.forEach(function(x){var r=x[1].value===String(KEY[x[0]]);if(r)ok++;x[1].classList.toggle("ok",r);x[1].classList.toggle("no",!r&&x[1].value!=="")});
    out.textContent=ok+" / "+sels.length+" correct";
  };
  document.getElementById("lsRst").onclick=function(){sels.forEach(function(x){x[1].value="";x[1].classList.remove("ok","no")});document.getElementById("lsSc").textContent=""};
  document.getElementById("lsMean").onclick=function(){var m=document.getElementById("lsMeans");m.style.display=m.style.display==="block"?"none":"block"};
  var f=document.getElementById("lsFile"),a=document.getElementById("aud17");
  document.getElementById("lsPick").onclick=function(){f.click()};
  f.onchange=function(){if(f.files[0]){a.src=URL.createObjectURL(f.files[0]);a.load()}};
}

function initRead(){
  var tabs=document.getElementById("rdTabs");
  tabs.addEventListener("click",function(e){var b=e.target.closest("[data-rt]");if(!b)return;
    tabs.querySelectorAll(".tab").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
    document.querySelectorAll("#rdPanels [data-p]").forEach(function(p){p.hidden=p.dataset.p!==b.dataset.rt})});
  document.getElementById("rdAns").onclick=function(){var m=document.getElementById("rdAnsBox");m.style.display=m.style.display==="block"?"none":"block"};
  var B=window.EF_RB=[["he","heart","a"],["st","stomach","a"],["li","liver","a"],["br","brain","a"],["mu","muscles","c"],["lu","lungs","b"]],rows=[],box=document.getElementById("rdBody");
  B.forEach(function(x,n){
    var r=document.createElement("div");r.className="rd-d";
    r.innerHTML='<b>'+(n+1)+'</b><span class="pf">'+x[0]+'___</span><div class="in"><input type="text" placeholder="word"><select><option value="">—</option><option value="a">a one</option><option value="b">b two</option><option value="c">c more than two</option></select></div>';
    box.appendChild(r);rows.push([x,r.querySelector("input"),r.querySelector("select")]);
  });
  document.getElementById("rdChk").onclick=function(){
    var w=0,g=0;rows.forEach(function(z){
      var v=z[1].value.trim().toLowerCase(),full=z[0][1],okw=v===full||v===full.slice(z[0][0].length)||v===full.replace(/s$/,"");
      var okg=z[2].value===z[0][2];if(okw)w++;if(okg)g++;
      z[1].classList.toggle("ok",okw);z[1].classList.toggle("no",!okw&&v!=="");
      z[2].classList.toggle("ok",okg);z[2].classList.toggle("no",!okg&&z[2].value!=="");
    });
    document.getElementById("rdSc").textContent="Words "+w+" / 6 · Groups "+g+" / 6";
  };
  document.getElementById("rdRst").onclick=function(){rows.forEach(function(z){z[1].value="";z[2].value="";[z[1],z[2]].forEach(function(e){e.classList.remove("ok","no")})});document.getElementById("rdSc").textContent=""};
}

var DK=null;

document.addEventListener("keydown",function(e){
  if(!DK||lib.hidden||e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))return;
  if(e.key==="ArrowRight")DK.go(1);else if(e.key==="ArrowLeft")DK.go(-1);
});

function makeDeck(){
  DK=null;
  var lq=lib.querySelector(".lq");if(!lq)return;
  var x=LS().L.filter(function(y){return y.id===sec})[0],kick=x?x.t:"Lesson",sl=[];
  function add(el,k){el.classList.add("lqs");sl.push([el,k])}
  Array.prototype.slice.call(lq.children).forEach(function(s){
    var b=s.querySelector(".step b.l"),d=s.querySelector("details.vbank");
    add(s,kick+(b&&!s.classList.contains("rd")?" · "+b.textContent.toUpperCase():""));
    if(!d)return;
    var kids=Array.prototype.slice.call(d.children).filter(function(k){return k.tagName!=="SUMMARY"}),cur=null,t="";
    d.remove();
    kids.forEach(function(k){
      var kb=k.classList.contains("step")&&k.querySelector("b.l"),isb=kb&&kb.textContent==="b";
      if(k.tagName==="H3"||(isb&&cur)){
        if(k.tagName==="H3")t=k.textContent;
        cur=document.createElement("section");cur.className="card inner";add(cur,"Vocabulary Bank · "+t);
      }
      if(cur)cur.appendChild(k);
    });
  });
  var stage=document.createElement("div");stage.className="dk-stage";
  sl.forEach(function(z){var k=document.createElement("div");k.className="dk-k";k.textContent=z[1];z[0].insertBefore(k,z[0].firstChild);stage.appendChild(z[0])});
  lq.classList.add("deck");
  var bar=document.createElement("div");bar.className="dk-bar";
  bar.innerHTML='<span class="dk-t"></span><span class="dk-c"></span><button type="button" class="dk-fs" aria-label="Fullscreen" title="Fullscreen">⛶</button>';
  var nav=document.createElement("div");nav.className="dk-nav";
  nav.innerHTML='<button type="button" class="dk-p" aria-label="Previous slide">‹</button><div class="dk-dots"></div><button type="button" class="dk-n" aria-label="Next slide">›</button>';
  lq.appendChild(bar);lq.appendChild(stage);lq.appendChild(nav);
  var i=0,dots=nav.querySelector(".dk-dots"),p=nav.querySelector(".dk-p"),n=nav.querySelector(".dk-n");
  function show(j){
    i=Math.max(0,Math.min(sl.length-1,j));
    sl.forEach(function(z,m){z[0].classList.toggle("dk-on",m===i);dots.children[m].classList.toggle("on",m===i)});
    bar.querySelector(".dk-t").textContent=kick;bar.querySelector(".dk-c").textContent=(i+1)+" / "+sl.length;
    p.disabled=i===0;n.disabled=i===sl.length-1;
  }
  sl.forEach(function(z,j){var d=document.createElement("i");d.onclick=function(){show(j)};dots.appendChild(d)});
  p.onclick=function(){show(i-1)};n.onclick=function(){show(i+1)};
  bar.querySelector(".dk-fs").onclick=function(){
    try{var r=document.fullscreenElement?document.exitFullscreen():lq.requestFullscreen();if(r&&r.catch)r.catch(function(){})}catch(e){}
  };
  DK={go:function(d){show(i+d)}};show(0);if(sl.length<2)lq.classList.add("solo");
}

CONTENT["1a-list"]=`<div class="lq" id="ltRoot">
<section class="card inner lqs"><div class="step"><b class="l">a</b><p>Read the text about Marianna. Then look at the five photos and extracts from an interview with her. With a partner, say how you think she finishes each sentence.</p></div>
<div class="lt-prof"><div class="ltph ph"><span>📷 Click to add photo<br>Portrait – Marianna</span></div><div class="tx"><h3>Marianna Leivaditaki</h3><p>is the head chef at Morito, a very popular restaurant on Hackney Road, in London. She was born on the island of Crete, in Greece. Her father was a Cretan fisherman and her mother was Scottish. Together they ran a seafood restaurant, which is where Marianna spent most of her childhood.</p></div></div>
<div class="lt-photos" id="ltPhotos" style="margin-top:14px">
<div class="lt-p"><b class="n">1</b><div class="ltph ph has" role="img" aria-label="Photo 1" style="background-image:url(unit1-015.jpg)"><span>📷 Click to add photo<br>Photo 1 – fish</span></div><div class="cap"><q>We ate fish every day, which <input type="text" class="gap" aria-label="Gap 1">.</q></div></div>
<div class="lt-p"><b class="n">2</b><div class="ltph ph has" role="img" aria-label="Photo 2" style="background-image:url(unit1-016.jpg)"><span>📷 Click to add photo<br>Photo 2 – lobster</span></div><div class="cap"><q>We boiled it and ate it with <input type="text" class="gap" aria-label="Gap 2">.</q></div></div>
<div class="lt-p"><b class="n">3</b><div class="ltph ph has" role="img" aria-label="Photo 3" style="background-image:url(unit1-017.jpg)"><span>📷 Click to add photo<br>Photo 3 – notebook</span></div><div class="cap"><q>I wrote down recipes which I wanted to cook for the family in <input type="text" class="gap" aria-label="Gap 3">.</q></div></div>
<div class="lt-p"><b class="n">4</b><div class="ltph ph has" role="img" aria-label="Photo 4" style="background-image:url(unit1-018.jpg)"><span>📷 Click to add photo<br>Photo 4 – grapes & olive trees</span></div><div class="cap"><q>My aunt, Thia Koula, had <input type="text" class="gap" aria-label="Gap 4">.</q></div></div>
<div class="lt-p"><b class="n">5</b><div class="ltph ph has" role="img" aria-label="Photo 5" style="background-image:url(unit1-019.jpg)"><span>📷 Click to add photo<br>Photo 5 – souvlaki</span></div><div class="cap"><q>Occasionally, my mum used to buy me and my brother souvlaki for lunch, a sort of <input type="text" class="gap" aria-label="Gap 5">.</q></div></div>
</div>
<details class="vb-tn"><summary>Teacher’s notes</summary>
<p>Focus on the introduction and read it as a class. You may want to elicit that <b>Cretan</b> is the adjective used for someone from <b>Crete</b>, a Greek island.</p>
<p>Put Sts in pairs to look at the photos and tell each other how they think each extract finishes. Get some ideas from the class, but <b>don’t tell Sts if they are correct</b>.</p>
</details>
<div data-rv><p class="gb-lab" style="margin-top:12px">Extra support · comprehension questions</p>
<div class="lt-cq"><p><b>Where is Marianna’s mother from?</b> <span class="vb-pa" hidden>Scotland.</span></p><p><b>Who owned a seafood restaurant?</b> <span class="vb-pa" hidden>Marianna’s parents.</span></p><p><b>Where does Marianna work now?</b> <span class="vb-pa" hidden>At Morito, in London.</span></p></div>
<div class="row"><button class="btn-o" type="button" data-reveal="1">Show answers</button></div></div></section>
<section class="card inner lqs"><div class="step"><b class="l">b</b><p>🎧 1.8 Listen to Part 1 of an interview with Marianna and check your answers to a.</p></div><div class="audio ltaud"><button class="btn-o" type="button">Attach audio 1.8</button><audio controls preload="none" src=""></audio></div>
<div class="row"><button class="btn" type="button" data-lt="chk">Check answers to a</button><button class="btn-o" type="button" data-lt="show">Show answers</button><button class="btn-o" type="button" data-lt="rst">Reset</button><span class="score" id="ltSc"></span></div>
<details class="vb-tn"><summary>Teacher’s notes</summary>
<p>Tell Sts they are going to listen to Part 1 of an interview with Marianna and must check their answers to a. Play the audio once the whole way through. Get Sts to compare with their partner, then play again if necessary and check answers.</p>
<p><b>Extra support.</b> Read through the script (below) and decide if you need to pre-teach any new lexis before Sts listen.</p>
<p><b>Answers:</b> 1 my dad caught · 2 lemon and olive oil · 3 a small blue notebook · 4 animals, a garden, olive trees, and grapes · 5 Greek sandwich with pitta bread.</p></details></section>
<section class="card inner lqs"><div class="step"><b class="l">c</b><p>Listen again. With a partner, say anything else you can remember about each photo.</p></div><textarea rows="3" placeholder="Photo 1 … Photo 2 …"></textarea>
<div data-rv><div class="lt-cq"><p><b>Photo 1 – fish</b> <span class="vb-pa" hidden>Fish is expensive, even on an island, so they were lucky to eat it every day. Her dad still goes fishing every night.</span></p><p><b>Photo 2 – lobster</b> <span class="vb-pa" hidden>Her dad never sold the lobsters he caught – they were always for the family. She still cooks lobster this way at Morito: just lemon and olive oil when it’s really fresh.</span></p><p><b>Photo 3 – notebook</b> <span class="vb-pa" hidden>She spent every evening in the restaurant and, instead of playing with other children, usually helped in the kitchen.</span></p><p><b>Photo 4 – aunt’s farm</b> <span class="vb-pa" hidden>Her aunt Thia Koula knew everything about wild food in Crete and only ate what she had grown, found, or made herself. Marianna often spent all day with her in summer.</span></p><p><b>Photo 5 – souvlaki</b> <span class="vb-pa" hidden>They never ate out in the evening because the restaurant was open for dinner every day. Souvlaki has pork, tomato, red onion, and lots of thick yogurt.</span></p></div><div class="row"><button class="btn-o" type="button" data-reveal="1">Show suggested notes</button></div></div>
<details class="vb-tn"><summary>Teacher’s notes</summary><p>Tell Sts to listen again and write down anything else about each photo. Get Sts to compare with their partner, then check answers (see script 1.8 below).</p><p><b>Extra support.</b> Play the audio again, pausing after Marianna mentions each photo to give Sts time to make notes.</p></details></section>
<section class="card inner lqs"><div class="step"><b class="l">d</b><p>🎧 1.9 Now listen to Part 2 and answer the questions.</p></div><div class="audio ltaud"><button class="btn-o" type="button">Attach audio 1.9</button><audio controls preload="none" src=""></audio></div><div id="ltQd"><div class="lt-q"><label>1. What three things did Marianna do before becoming a chef in London?</label><textarea rows="2"></textarea></div><div class="lt-q"><label>2. What was her first connection with the restaurant Moro? Why did she go back to it later?</label><textarea rows="2"></textarea></div><div class="lt-q"><label>3. What happened seven years later?</label><textarea rows="2"></textarea></div><div class="lt-q"><label>4. How is her restaurant, Morito, different from Moro?</label><textarea rows="2"></textarea></div><div class="lt-q"><label>5. How often does she go back to Crete? What happens when she has lunch with her old friends there?</label><textarea rows="2"></textarea></div></div><div data-rv class="lt-ans"><div class="row"><button class="btn-o" type="button" data-reveal="1">Show answers</button></div><p class="vb-pa" hidden><b>1</b> She studied psychology at Kent University. She travelled round southern Europe and South America. She went back to Crete and worked in the family restaurant.</p><p class="vb-pa" hidden><b>2</b> When she was a student, she used to save money and go and eat there. Because she wanted to work there.</p><p class="vb-pa" hidden><b>3</b> She became head chef.</p><p class="vb-pa" hidden><b>4</b> It has more Cretan dishes on the menu.</p><p class="vb-pa" hidden><b>5</b> Four or five times a year. They share all the food and always order too much.</p></div><details class="vb-tn"><summary>Teacher’s notes</summary><p>Tell Sts they are now going to listen to Part 2 of the interview. Focus on the questions and quickly go through them. Play the audio once the whole way through (you could pause after each question is answered to give Sts time to make notes). Play again if necessary, get Sts to compare with a partner, and then check answers.</p><p><b>Extra support.</b> If there’s time, get Sts to listen again with the two scripts below (p.125), so they can see exactly what they understood / didn’t understand. Translate or explain any new words or phrases.</p></details></section>
<section class="card inner lqs"><div class="step"><b class="l">e</b><p>What about you? Answer the questions with a partner.</p></div><div id="ltQe"><div class="lt-q"><label>1. What was your favourite food when you were a child?</label><textarea rows="2"></textarea><details class="vb-tn"><summary>Sample answer</summary><p>When I was a child, my favourite food was fried chicken. I used to ask my mum to cook it every weekend.</p></details></div><div class="lt-q"><label>2. What kind of things did your mother or father cook? Do you still eat them?</label><textarea rows="2"></textarea><details class="vb-tn"><summary>Sample answer</summary><p>My mother usually cooked rice with fish and vegetables, and my father made noodle soup on Sundays. I still eat them, but I don’t eat as much as before.</p></details></div><div class="lt-q"><label>3. Do you have a favourite restaurant? What do you like most about it – the food, the atmosphere, the service, or the price?</label><textarea rows="2"></textarea><details class="vb-tn"><summary>Sample answer</summary><p>Yes, I have a small restaurant near my university. I love the atmosphere – it’s cosy – and the food is cheap and delicious, so I go there with friends twice a month.</p></details></div></div><details class="vb-tn"><summary>Teacher’s notes</summary><p>Put Sts in pairs and get them to tell each other about the three questions. Get feedback from various pairs, or simply ask the whole class. You could also tell them about yourself.</p></details></section>
<section class="card inner lqs"><h3 class="as-t">Check the audioscript</h3>
<p class="as-lg"><b>I</b> = interviewer &nbsp; <b>M</b> = Marianna Leivaditaki</p>
<button class="btn-o" type="button" data-ashl="1" style="margin:0 0 8px">Hide / show key words</button>
<details class="vb-as"><summary>Audioscript 1.8 · Part 1 (read it after you have listened twice)</summary><h5 class="as-h">Part 1</h5><div class="as-body"><p><b>I:</b> With me today I have Marianna Leivaditaki, head chef of the Morito restaurant in Hackney. Marianna, what was your favourite food when you were a child?</p><p><b>M:</b> At home we ate a funny mixture because of my parents. Fresh fish, bacon and eggs for breakfast on Sundays, and traditional apple pies. But my favourite was fish. <mark class="as-b"><sup>Photo 1</sup>We ate fish every day, which my dad caught.</mark> In fact, my dad still goes fishing every night!</p><p><b>I:</b> Wow!</p><p><b>M:</b> Yes, we were very lucky because not all families could do that – could eat fish every day. Even on an island, fish is expensive, unfortunately.</p><p><b>I:</b> Did your dad catch fish for the family or for the restaurant?</p><p><b>M:</b> For both. Except for lobsters. When he caught a lobster, he never sold it; it was always for us. <mark class="as-b"><sup>Photo 2</sup>We boiled it and ate it with lemon and olive oil.</mark> You don’t need anything except lemon and olive oil when fish and seafood is really fresh. That’s how I cook lobsters nowadays in the restaurant, in Morito.</p><p><b>I:</b> Were you interested in cooking when you were a child?</p><p><b>M:</b> Oh yes. I spent every evening in our restaurant, and instead of playing with the other children, I usually helped in the kitchen. <mark class="as-b"><sup>Photo 3</sup>I wrote down recipes which I wanted to cook for the family in a small blue notebook.</mark></p><p><b>I:</b> So your love of food and cooking came from your parents?</p><p><b>M:</b> From my parents and also from my aunt, and from many inspiring ladies who surrounded me when I was growing up. <mark class="as-b"><sup>Photo 4</sup>My aunt, Thia Koula, had animals, a garden, olive trees, and grapes.</mark> In the summer, I often spent all day with her. She knew everything about wild food in Crete. She only ate what she had grown or found or made herself. It’s such a beautiful way to eat.</p><p><b>I:</b> Did you ever eat out as a child?</p><p><b>M:</b> Never in the evening, because our restaurant was open for dinner seven days a week, but occasionally my mum used to buy me and my brother souvlaki for lunch, <mark class="as-b"><sup>Photo 5</sup>a sort of Greek sandwich with pitta bread.</mark> Inside it has pork, tomato, red onion, and lots of thick yogurt.</p></div></details>
<details class="vb-as" style="margin-top:8px"><summary>Audioscript 1.9 · Part 2 (read it after you have listened twice)</summary><h5 class="as-h">Part 2</h5><div class="as-body"><p><b>I:</b> So did you always want to be a chef, to have your own restaurant?</p><p><b>M:</b> No, not at all. <mark class="as-b"><sup>Q1</sup>I wanted to be a psychologist, and when I was eighteen, I came to the UK to study at Kent University.</mark> Then I decided I didn’t want to be a psychologist after all, and I went travelling for a bit – I’d saved some money at university because I worked in the evenings. <mark class="as-b">I went all around southern Europe and also to South America, to Ecuador.</mark> I tried all sorts of different dishes and fell in love with food again, so <mark class="as-b">I went back to Crete and worked in our family restaurant for two years.</mark></p><p><b>I:</b> Why did you come back to the UK?</p><p><b>M:</b> Well, I wanted to continue working as a chef, but I needed a bigger challenge. And <mark class="as-b"><sup>Q2</sup>when I was a student in the UK and I missed good food, I used to save money and go to London to have dinner in the restaurant called Moro.</mark> It wasn’t Greek food, but it was Mediterranean, Spanish, North African, and I loved it. So when I came back to London, I went to Moro and I said, ‘I want a job’ – and they gave me one.</p><p><b>I:</b> And what happened then?</p><p><b>M:</b> Well, really slowly, through hard work, and after seven years, <mark class="as-b"><sup>Q3</sup>I became head chef.</mark> It was magic. And then the owners of Moro, Samantha and Samuel Clark, suggested that I help them open Morito.</p><p><b>I:</b> How is Morito different from Moro?</p><p><b>M:</b> It’s the same inspiration, and many of the dishes are similar, but because I run the kitchen, <mark class="as-b"><sup>Q4</sup>I have been able to have more Cretan dishes on the menu</mark> – dishes from my childhood. This week, for example, I’m making ntakos, a Cretan salad made with fresh goat’s cheese, tomato, and bread.</p><p><b>I:</b> Do you go back to Crete much?</p><p><b>M:</b> Yes, <mark class="as-b"><sup>Q5</sup>I go to Crete maybe four or five times a year.</mark> My family’s restaurant is closed now, but I go out for lunch with my friends, the people I miss when I’m in London. Food comes, and we share everything. <mark class="as-b">We always order too much,</mark> and by the end of it we feel incredibly full.</p><p><b>I:</b> Well, Marianna, it’s been great chatting to you, and thanks for coming in.</p><p><b>M:</b> Thank you very much for having me.</p></div></details></section></div>`;

function initListen(){
  document.querySelectorAll(".ltph").forEach(function(p){if(p._b)return;p._b=1;
    p.onclick=function(){var i=document.createElement("input");i.type="file";i.accept="image/*";
      i.onchange=function(){var f=i.files[0];if(!f)return;p.style.backgroundImage="url("+URL.createObjectURL(f)+")";p.classList.add("has")};i.click()}});
  document.querySelectorAll(".ltaud").forEach(function(d){var b=d.querySelector("button");if(b._b)return;b._b=1;
    b.onclick=function(){var i=document.createElement("input");i.type="file";i.accept="audio/*";
      i.onchange=function(){var f=i.files[0],a=d.querySelector("audio");if(f){a.src=URL.createObjectURL(f);a.load()}};i.click()}});
}

CONTENT["1a-gram-p"]=`<div class="lq" id="gpRoot">
<section class="card inner lqs"><div class="step"><b class="l">a</b><p>Look at three sentences from the interview. Circle the correct verb form.</p></div><div id="gpItems"><p class="gp-s" data-k="0"><b>1.</b> You <span class="o"><button type="button">don’t need</button><button type="button">aren’t needing</button></span> anything except lemon and olive oil when fish and seafood is really fresh.</p><p class="gp-s" data-k="1"><b>2.</b> This week, for example, <span class="o"><button type="button">I make</button><button type="button">I’m making</button></span> ‘ntakos’, a Cretan salad…</p><p class="gp-s" data-k="0"><b>3.</b> <span class="o"><button type="button">I go</button><button type="button">I’m going</button></span> to Crete maybe four or five times a year.</p></div><div class="row"><button class="btn-o" type="button" data-showgp="gpItems">Show answers</button></div><details class="vb-tn"><summary>Teacher’s notes</summary><p>Give Sts time to circle the correct form in each sentence. Then get them to compare with a partner.</p></details></section>
<section class="card inner lqs"><div class="step"><b class="l">b</b><p>🎧 1.10 Listen and check. With a partner, say why you think she uses each form.</p></div><div class="audio ltaud"><button class="btn-o" type="button">Attach audio 1.10</button><audio controls preload="none" src=""></audio></div><textarea rows="3" placeholder="1 … 2 … 3 …"></textarea><div data-rv><div class="lt-ans" style="margin-top:10px"><div class="row"><button class="btn-o" type="button" data-reveal="1">Show reasons</button></div>
<p class="vb-pa" hidden><b>1</b> <i>don’t need</i> – it’s a non-action verb, not normally used in the continuous.</p>
<p class="vb-pa" hidden><b>2</b> <i>I’m making</i> – it’s a temporary action which is only happening this week.</p>
<p class="vb-pa" hidden><b>3</b> <i>I go</i> – it’s a habitual action.</p></div></div><details class="vb-as" style="margin-top:10px"><summary>Audioscript 1.10</summary><div class="as-body"><p><b>1</b> You don’t need anything except lemon and olive oil when fish and seafood is <mark class="as-b"><sup>non-action</sup>really fresh</mark>.</p><p><b>2</b> This week, for example, <mark class="as-b"><sup>temporary</sup>I’m making</mark> ntakos, a Cretan salad made with fresh goat’s cheese, tomato and bread…</p><p><b>3</b> <mark class="as-b"><sup>habitual</sup>I go to Crete maybe four or five times a year.</mark></p></div></details><details class="vb-tn"><summary>Teacher’s notes</summary><p>Play the audio for Sts to listen and check. Give Sts time, in their pairs, to say <b>why</b> they think each form is used. Check answers, getting Sts to explain why (in their L1 if necessary) the other form is wrong.</p><p>For 1, they may simply “feel” that <i>need</i> is correct without being able to explain why. This would be a good moment to explain about <b>action / non-action verbs</b> (see Grammar notes in the Grammar Bank).</p><p>Then tell Sts to go to <b>Grammar Bank 1A</b> on p.132. If your Sts haven’t used the English File series before, explain that all the grammar rules and exercises are in this part of the book.</p></details></section>
<section class="card inner lqs"><div class="step"><b class="l">c</b><p>Go to <b>Grammar Bank 1A</b> – p.132</p></div><button class="note" type="button" data-s="gram" style="width:100%;border:0;cursor:pointer;text-align:left;font:inherit;font-weight:600">📘 Grammar Bank 1A · p.132 →</button></section>
<section class="card inner lqs"><div class="step"><b class="l">d</b><p>Make questions to ask your partner with the present simple or continuous. Ask for more information.</p></div><div class="vb-rule" style="margin:0 0 10px"><b>Which tense?</b><p><b>On a typical day</b> → habitual actions → <b>present simple</b> (add <i>do you</i>).</p><p><b>At the moment / Nowadays</b> → things in progress → <b>present continuous</b> if the verb is an <b>action</b> verb; <b>present simple</b> if it is a <b>non-action</b> verb.</p><p>Meaning of <b>diet</b> here: the food that you eat and drink regularly <button type="button" class="vb-say" data-say="diet" aria-label="Listen">🔊</button> /ˈdaɪət/.</p></div><div id="gpQ"><div class="gp-q"><span class="gp-gt">On a typical day</span><small>What / usually have for breakfast?</small><input type="text" placeholder="Write the question…"><button class="btn-o gp-sk" type="button">Show suggested question</button><div class="gp-k">What do you <u>usually</u> have for <u>breakfast</u>?</div></div><div class="gp-q"><span class="gp-gt">On a typical day</span><small>/ drink fizzy drinks, e.g. Coke? How many glasses / drink a day?</small><input type="text" placeholder="Write the question…"><button class="btn-o gp-sk" type="button">Show suggested question</button><div class="gp-k">Do you <u>drink</u> <u>fizzy</u> <u>drinks</u>, e.g. <u>Coke</u>? How <u>many</u> <u>glasses</u> do you <u>drink</u> a <u>day</u>?</div></div><div class="gp-q"><span class="gp-gt">On a typical day</span><small>Where / normally have lunch?</small><input type="text" placeholder="Write the question…"><button class="btn-o gp-sk" type="button">Show suggested question</button><div class="gp-k"><u>Where</u> do you <u>normally</u> have <u>lunch</u>?</div></div><div class="gp-q"><span class="gp-gt">On a typical day</span><small>What / usually have for lunch during the week?</small><input type="text" placeholder="Write the question…"><button class="btn-o gp-sk" type="button">Show suggested question</button><div class="gp-k"><u>What</u> do you <u>usually</u> have for <u>lunch</u> during the <u>week</u>?</div></div><div class="gp-q"><span class="gp-gt">On a typical day</span><small>/ ever cook? What / make?</small><input type="text" placeholder="Write the question…"><button class="btn-o gp-sk" type="button">Show suggested question</button><div class="gp-k">Do you <u>ever</u> <u>cook</u>? <u>What</u> do you <u>make</u>?</div></div><div class="gp-q"><span class="gp-gt">On a typical day</span><small>/ prefer eating at home or eating out?</small><input type="text" placeholder="Write the question…"><button class="btn-o gp-sk" type="button">Show suggested question</button><div class="gp-k">Do you <u>prefer</u> <u>eating</u> at <u>home</u> or eating <u>out</u>?</div></div><div class="gp-q"><span class="gp-gt">At the moment / Nowadays</span><small>/ take vitamins or food supplements at the moment?</small><input type="text" placeholder="Write the question…"><button class="btn-o gp-sk" type="button">Show suggested question</button><div class="gp-k">Are you <u>taking</u> <u>vitamins</u> or food <u>supplements</u> at the <u>moment</u>?</div></div><div class="gp-q"><span class="gp-gt">At the moment / Nowadays</span><small>/ try to cut down on anything at the moment?</small><input type="text" placeholder="Write the question…"><button class="btn-o gp-sk" type="button">Show suggested question</button><div class="gp-k">Are you <u>trying</u> to cut <u>down</u> on <u>anything</u> at the <u>moment</u>?</div></div><div class="gp-q"><span class="gp-gt">At the moment / Nowadays</span><small>/ need to buy any food today?</small><input type="text" placeholder="Write the question…"><button class="btn-o gp-sk" type="button">Show suggested question</button><div class="gp-k">Do you <u>need</u> to <u>buy</u> any <u>food</u> to<u>day</u>?</div></div><div class="gp-q"><span class="gp-gt">At the moment / Nowadays</span><small>/ want anything to eat right now?</small><input type="text" placeholder="Write the question…"><button class="btn-o gp-sk" type="button">Show suggested question</button><div class="gp-k">Do you <u>want</u> <u>anything</u> to <u>eat</u> right <u>now</u>?</div></div><div class="gp-q"><span class="gp-gt">At the moment / Nowadays</span><small>/ the diet in your country / get better or worse?</small><input type="text" placeholder="Write the question…"><button class="btn-o gp-sk" type="button">Show suggested question</button><div class="gp-k">Is the <u>diet</u> in your <u>country</u> getting <u>better</u> or <u>worse</u>?</div></div></div><div class="row"><button class="btn-o" type="button" data-stress="1">Show stressed words</button></div><details class="vb-tn"><summary>Teacher’s notes</summary><p>Focus on the question prompts and elicit / explain the meaning of <b>diet</b> (= the food that you eat and drink regularly). Model and drill its pronunciation.</p><p>Elicit that the prompts under <i>On a typical day</i> are habitual actions, so should be present simple, and Sts must add <i>do you</i>. The ones under <i>At the moment / Nowadays</i> are things in progress: if the verbs are action verbs they should be present continuous; if they are non-action they should be present simple.</p><p>Elicit the questions from the class to check that they are forming them correctly and using the correct rhythm, i.e. <b>stressing the “information” words</b>.</p><p><b>Extra support.</b> Write the full questions on the board and underline the stressed words to help Sts get the rhythm correct (use the button above).</p><p>Monitor as Sts work in pairs, making sure they are using the present simple and continuous correctly. The focus here should be on <b>accurate practice of the grammar</b>. Get some feedback from various pairs.</p></details></section></div>`;

function initGp(){
  var r=document;
  r.querySelectorAll(".gp-s").forEach(function(p){var bs=p.querySelectorAll(".o button"),k=+p.dataset.k;
    bs.forEach(function(b,i){b.onclick=function(){bs.forEach(function(x){x.classList.remove("on","ok","no")});b.classList.add("on",i===k?"ok":"no")}})});
  r.querySelectorAll(".gp-q").forEach(function(q){var bt=q.querySelector(".gp-sk"),k=q.querySelector(".gp-k");
    bt.onclick=function(){var on=!k.classList.contains("show");k.classList.toggle("show",on);bt.textContent=on?"Hide":"Show suggested question"}});
  initListen();
}

CONTENT["1a-speak"]=`<div class="lq" id="spRoot">
<section class="card inner lqs"><div class="step"><b class="l">a</b><p>Read statements 1–6 and decide if you agree or disagree. Think of reasons and examples.</p></div><h3 style="margin:0 0 4px">Do you <span style="color:var(--g1)">agree</span>?</h3><div id="spItems"><div class="sp-st"><b>1</b><p>Good service is more important than good food.</p><div class="v"><button type="button">Agree</button><button type="button" class="d">Disagree</button><button type="button">It depends</button></div><textarea rows="2" placeholder="Three reasons or examples…"></textarea><details class="vb-tn"><summary>Sample answer</summary><p><b>I disagree.</b></p><ul style="margin:6px 0 0 18px;padding:0"><li>You go to a restaurant to eat, so the food is the main thing.</li><li>Bad service is annoying, but you can forgive it if the food is great.</li><li>Good service can’t make bad food taste better.</li></ul></details></div><div class="sp-st"><b>2</b><p>The best chefs are usually men.</p><div class="v"><button type="button">Agree</button><button type="button" class="d">Disagree</button><button type="button">It depends</button></div><textarea rows="2" placeholder="Three reasons or examples…"></textarea><details class="vb-tn"><summary>Sample answer</summary><p><b>I disagree.</b></p><ul style="margin:6px 0 0 18px;padding:0"><li>Many famous TV chefs are men, but that doesn’t make them better.</li><li>In many homes, women cook every day, so they have a lot of experience.</li><li>Being a great chef depends on training and passion, not gender.</li></ul></details></div><div class="sp-st"><b>3</b><p>Everybody should learn to cook at school.</p><div class="v"><button type="button">Agree</button><button type="button" class="d">Disagree</button><button type="button">It depends</button></div><textarea rows="2" placeholder="Three reasons or examples…"></textarea><details class="vb-tn"><summary>Sample answer</summary><p><b>I completely agree.</b></p><ul style="margin:6px 0 0 18px;padding:0"><li>Cooking is an important life skill.</li><li>Cooking at home is healthier and cheaper than eating out.</li><li>It teaches teamwork and creativity.</li></ul></details></div><div class="sp-st"><b>4</b><p>Cheap restaurants always serve bad food.</p><div class="v"><button type="button">Agree</button><button type="button" class="d">Disagree</button><button type="button">It depends</button></div><textarea rows="2" placeholder="Three reasons or examples…"></textarea><details class="vb-tn"><summary>Sample answer</summary><p><b>I don’t agree – “always” is too strong.</b></p><ul style="margin:6px 0 0 18px;padding:0"><li>Many street food stalls are cheap but delicious.</li><li>Cheap food can be fresh if the restaurant uses local ingredients.</li><li>Expensive restaurants sometimes charge for the name, not the food.</li></ul></details></div><div class="sp-st"><b>5</b><p>Waiters should earn a good salary and tips should be banned.</p><div class="v"><button type="button">Agree</button><button type="button" class="d">Disagree</button><button type="button">It depends</button></div><textarea rows="2" placeholder="Three reasons or examples…"></textarea><details class="vb-tn"><summary>Sample answer</summary><p><b>I agree up to a point.</b></p><ul style="margin:6px 0 0 18px;padding:0"><li>A good salary is fair because the work is hard.</li><li>However, tips can motivate waiters to give better service.</li><li>In some countries tipping isn’t common, so a fixed salary works better there.</li></ul></details></div><div class="sp-st"><b>6</b><p>Italian food is the best in the world.</p><div class="v"><button type="button">Agree</button><button type="button" class="d">Disagree</button><button type="button">It depends</button></div><textarea rows="2" placeholder="Three reasons or examples…"></textarea><details class="vb-tn"><summary>Sample answer</summary><p><b>I disagree.</b></p><ul style="margin:6px 0 0 18px;padding:0"><li>“Best” is a matter of taste.</li><li>Many other cuisines are amazing, e.g. Vietnamese, Thai, and Japanese.</li><li>Italian food is very popular, but it’s not everybody’s favourite.</li></ul></details></div></div></section>
<section class="card inner lqs"><div class="step"><b class="l">b</b><p>In pairs or groups, discuss each statement for at least two minutes. Say if you agree with the statements or not, and why. Use the language from the <i>Agreeing and disagreeing</i> box.</p></div>
<div class="sp-box"><h4>🔍 Agreeing and disagreeing</h4>
<div class="sp-r"><div class="l"><div>I agree</div><div>I don’t agree</div><div>I disagree</div></div><div class="r"><div>with that.</div><div>with you.</div></div></div>
<div class="sp-r"><div class="l"><div>I think</div><div>I don’t think</div></div><div class="r"><div>that’s true.</div><div>you’re right.</div></div></div>
<div style="font-style:italic">I think it depends.</div>
<details class="vb-tn" style="margin-top:10px"><summary>Extra challenge – more sophisticated language</summary><div class="bank" style="margin-top:8px"><span class="chip">I completely agree.</span><span class="chip">I totally agree.</span><span class="chip">I completely disagree.</span><span class="chip">I totally disagree.</span><span class="chip">I agree up to a point.</span><span class="chip">I couldn’t agree more.</span></div></details></div>
<div class="sp-tm"><span class="t">2:00</span><button class="btn" type="button" data-a="go">Start</button><button class="btn-o" type="button" data-a="rs">Reset</button></div><details class="vb-tn"><summary>Teacher’s notes</summary><p><b>a</b> Focus on the instructions and go through statements 1–6, making sure Sts understand each one. Give Sts time to decide whether they agree with each statement and to think of <b>three reasons or examples</b> for each one.</p><p><b>b</b> Focus on the <i>Agreeing and disagreeing</i> box and go through it with the class. Put Sts in pairs or small groups and tell them to spend <b>at least two minutes</b> discussing each topic.</p><p>Monitor and encourage Sts to use the phrases for agreeing and disagreeing. <b>Don’t over-correct</b>, but make a note of any errors that you may want to focus on when they finish speaking. Get some feedback from various pairs or groups.</p><p><b>Extra challenge.</b> If your Sts are confident, give them more sophisticated language: <i>I completely / totally (dis)agree, I agree up to a point, I couldn’t agree more.</i></p></details></section></div>`;

function initSp(){
  var r=document;
  r.querySelectorAll(".sp-st").forEach(function(q){var bs=q.querySelectorAll(".v button");
    bs.forEach(function(b){b.onclick=function(){var was=b.classList.contains("on");bs.forEach(function(x){x.classList.remove("on")});if(!was)b.classList.add("on")}})});
  var t=r.querySelector(".sp-tm .t"),go=r.querySelector("[data-a=go]"),rs=r.querySelector("[data-a=rs]"),left=120,iv=null;
  function show(){t.textContent=Math.floor(left/60)+":"+("0"+left%60).slice(-2);t.classList.toggle("end",left===0)}
  function stop(){clearInterval(iv);iv=null;go.textContent="Start"}
  go.onclick=function(){if(iv){stop();return}if(left===0)left=120;show();go.textContent="Pause";
    iv=setInterval(function(){left--;show();if(left<=0){stop()}},1000)};
  rs.onclick=function(){stop();left=120;show()};
}

CONTENT["1a-gram-a"]=`<div class="lq"><section class="card inner lqs"><h3 style="margin:0 0 10px">Present simple: <i>I live, he works</i>, etc.</h3><div class="gb-ex"><div class="audio ltaud"><button class="btn-o" type="button">Attach audio 1.11</button><audio controls preload="none" src=""></audio></div><p><span class="n">1</span>I <b>live</b> in London. She <b>works</b> in a restaurant.</p><p style="margin-left:20px">We <b>don’t eat</b> meat. Jack <b>doesn’t wear</b> glasses.</p><p style="margin-left:20px">Where <b>do</b> you <b>live</b>? <b>Does</b> the supermarket <b>open</b> on Sundays?</p><p style="margin-top:8px"><span class="n">2</span>She <b>usually has</b> cereal for breakfast.</p><p style="margin-left:20px">I’m <b>never</b> late for work.</p><p style="margin-left:20px">We only <b>eat out</b> about <b>once a month</b>.</p></div></section><section class="card inner lqs"><p class="step" style="display:block"><b>1</b>&nbsp; We use the present simple for things that are <b>always true</b>, or happen <b>regularly</b>.</p><ul class="gb-ul"><li>Remember the spelling rules for third person singular, e.g. <i>lives, studies, watches</i>.</li><li>Use <b>ASI</b> (<u>A</u>uxiliary, <u>S</u>ubject, <u>I</u>nfinitive) or <b>QuASI</b> (<u>Qu</u>estion word, <u>A</u>uxiliary, <u>S</u>ubject, <u>I</u>nfinitive) to help you with word order in questions.<br><i>Do you know David? What time does the film start?</i></li></ul><p class="step" style="display:block;margin-top:14px"><b>2</b>&nbsp; We often use the present simple with <b>adverbs of frequency</b>, e.g. <i>usually, never</i>, or <b>expressions of frequency</b>, e.g. <i>every day, once a week</i>.</p><ul class="gb-ul"><li>Adverbs of frequency go <b>before</b> the main verb and <b>after</b> <i>be</i>.</li><li>Expressions of frequency usually go at the end of the sentence or verb phrase.</li></ul></section><section class="card inner lqs"><div class="step"><b class="l">★</b><p><b>Third person -s</b> – pronunciation. Listen and repeat.</p></div>
<div class="gb-sfx"><div><b>/s/</b><span>after an unvoiced consonant</span><p>cooks <button type="button" class="vb-say" data-say="cooks">🔊</button> eats <button type="button" class="vb-say" data-say="eats">🔊</button></p></div>
<div><b>/z/</b><span>after a vowel sound or voiced consonant</span><p>plays <button type="button" class="vb-say" data-say="plays">🔊</button> has <button type="button" class="vb-say" data-say="has">🔊</button></p></div>
<div><b>/ɪz/</b><span>when you add -es</span><p>watches <button type="button" class="vb-say" data-say="watches">🔊</button> finishes <button type="button" class="vb-say" data-say="finishes">🔊</button></p></div>
<div><b>irregular</b><span>he / she / it</span><p>says /sez/ <button type="button" class="vb-say" data-say="says">🔊</button> does /dʌz/ <button type="button" class="vb-say" data-say="does">🔊</button></p></div></div>
<details class="vb-tn"><summary>Teacher’s notes</summary><p><b>Present simple.</b> At this level, Sts should be clear about the form and use of the present simple. Remind Sts of the difference in pronunciation of the third person <i>-s</i>: /s/ (verbs ending in an unvoiced consonant, e.g. <i>cooks, eats</i>), /z/ (verbs ending in a vowel sound or voiced consonant, e.g. <i>plays, has</i>), and /ɪz/ (verbs where you have added <i>-es</i>, e.g. <i>watches, finishes</i>). Remind them too of the irregular pronunciation of <i>(he / she / it) says</i> /sez/ and <i>does</i> /dʌz/.</p><p>The present simple is also occasionally used to refer to the future, e.g. <i>The next train leaves at 7.30.</i> This use is not dealt with here.</p><p><b>Procedure.</b> Focus on the example sentences and play audio 1.11 for Sts to listen and repeat. Encourage them to copy the rhythm. Then go through the rules with the class.</p></details></section></div>`;

function initGb(){
  function norm(x){return x.toLowerCase().replace(/[’‘`]/g,"'").replace(/\s+/g," ").trim()}
  document.querySelectorAll("#gbA,.gbxA").forEach(function(A){
    A.querySelectorAll(".gp-s").forEach(function(p){var bs=p.querySelectorAll(".o button"),k=+p.dataset.k;
      bs.forEach(function(b,i){b.onclick=function(){bs.forEach(function(x){x.classList.remove("on","ok","no")});b.classList.add("on",i===k?"ok":"no")}})});
  });
  document.querySelectorAll("#gbB,.gbxB").forEach(function(B){
    var rows=B.querySelectorAll(".gb-b");
    rows.forEach(function(r){var ans=r.dataset.a.split(";"),ins=r.querySelectorAll("input");
      ins.forEach(function(i){i.addEventListener("change",function(){
        if(Array.prototype.some.call(ins,function(x){return norm(x.value)===""}))return;
        ins.forEach(function(x,k){var g=ans[k].split("|").some(function(a){return norm(a)===norm(x.value)});x.classList.toggle("ok",g);x.classList.toggle("no",!g)})})})});
    function clear(){rows.forEach(function(r){r.querySelectorAll("input").forEach(function(i){i.classList.remove("ok","no")})});B.querySelector(".score").textContent=""}
    B.querySelector("[data-g=chk]").onclick=function(){var ok=0;
      rows.forEach(function(r){var ans=r.dataset.a.split(";"),ins=r.querySelectorAll("input"),all=true;
        ins.forEach(function(i,k){var g=norm(i.value)!==""&&ans[k].split("|").some(function(a){return norm(a)===norm(i.value)});i.classList.toggle("ok",g);i.classList.toggle("no",!g&&norm(i.value)!=="");if(!g)all=false});if(all)ok++});
      B.querySelector(".score").textContent=ok+" / "+rows.length+" correct"};
    B.querySelector("[data-g=show]").onclick=function(){rows.forEach(function(r){var ans=r.dataset.a.split(";");r.querySelectorAll("input").forEach(function(i,k){i.value=ans[k].split("|")[0];i.classList.add("ok");i.classList.remove("no")})});B.querySelector(".score").textContent="Answers shown"};
    B.querySelector("[data-g=rst]").onclick=function(){rows.forEach(function(r){r.querySelectorAll("input").forEach(function(i){i.value=""})});clear()};
  });
}

function initLq(){makeDeck();if(lib.querySelector("#quotes"))initVocab();if(lib.querySelector("#cards"))initPron();if(lib.querySelector("#lsm"))initLs();if(lib.querySelector("#rdTabs"))initRead();if(lib.querySelector("#ltRoot"))initListen();if(lib.querySelector("#gpRoot"))initGp();if(lib.querySelector("#spRoot"))initSp();if(lib.querySelector("#gbA,#gbB,.gbxA,.gbxB"))initGb();if(lib.querySelector(".ltaud,.ltph"))initListen()}


var L1A=[
 {id:"vocab",t:"Vocabulary",s:"Food and Cooking"},
 {id:"pron",t:"Pronunciation",s:"Short and Long Vowel Sounds"},
 {id:"gram",t:"Grammar",s:"Present Simple and Present Continuous",sub:[["p","Practice – Exercise 6"],["a","A. Present Simple – Thì hiện tại đơn"],["b","B. Present Continuous – Thì hiện tại tiếp diễn"],["c","C. So sánh Present Simple và Present Continuous"],["d","D. Action and Non-action verbs"],["e","E. Exercises a & b"]]},
 {id:"read",t:"Reading",s:"Eat and Drink: But at the Right Time!"},
 {id:"ls",t:"Listening & Speaking",s:"Food Profile"},
 {id:"list",t:"Listening",s:"Marianna Leivaditaki"},
 {id:"speak",t:"Speaking",s:"Agreeing and Disagreeing"}
];

// === UNIT 1 · LESSON 1B: khung nội dung ===
// Điền nội dung: gán HTML vào CONTENT theo id (CONTENT["1b-fam"]="<div class=\"lq\">...</div>";)
// id: 1b-fam, 1b-gramb-a, 1b-gramb-b, 1b-gramb-c, 1b-pronb, 1b-adj, 1b-readb, 1b-lsb, 1b-write
var L1B=[
 {id:"fam",t:"Vocabulary",s:"Family Members"},
 {id:"gramb",t:"Grammar",s:"Present Continuous, Be going to, Will / Won't",sub:[["p","Practice – Exercise 2"],["a","A. Be going to + infinitive"],["b","B. Present continuous"],["c","C. Will / shall + infinitive"],["d","D. Exercises a & b"]]},
 {id:"pronb",t:"Pronunciation",s:"Sentence Stress"},
 {id:"adj",t:"Vocabulary",s:"Adjectives of Personality",sub:[["p","Practice – Exercise 4"],["a","Vocabulary Bank · 1 What are they like?"],["b","Vocabulary Bank · 2 Negative prefixes"]]},
 {id:"pronw",t:"Pronunciation",s:"Word Stress"},
 {id:"readb",t:"Reading",s:"Birth Order and Personality"},
 {id:"lsb",t:"Listening & Speaking",s:"Family Stories"},
 {id:"write",t:"Writing",s:"A Self-Portrait Poem"}
];

function LS(){if(cur===11){var q=tabi-1;return {L:[LIA,LIB,LIC,LID,LIE][q]||[],p:"i"+"abcde"[q]+"-",n:"Lesson "+"ABCDE"[q]}}if(cur===10)return tabi===2?{L:L3B,p:"3b-",n:"Lesson 3B"}:{L:L3A,p:"3a-",n:"Lesson 3A"};return tabi===2?{L:L1B,p:"1b-",n:"Lesson 1B"}:{L:L1A,p:"1a-",n:"Lesson 1A"}}

CONTENT["1b-gramb-a"]=`<div class="lq"><section class="card inner lqs"><h3 style="margin:0 0 10px">Be going to + infinitive</h3><div class="gb-ex">
<p class="gb-lab">Future plans and intentions</p>
<p><span class="n">1</span>My sister’s <b>going to adopt</b> a child.</p>
<p style="margin-left:20px">Are you <b>going to buy</b> a new car or a second-hand one?</p>
<p style="margin-left:20px">I’m <b>not going to go</b> home for the holidays. It’s too far.</p>
<p class="gb-lab" style="margin-top:12px">Predictions</p>
<p><span class="n">2</span>Barcelona <b>are going to win</b>. They’re playing really well.</p>
<p style="margin-left:20px">Look at those black clouds. I think it’s <b>going to rain</b>.</p>
</div></section><section class="card inner lqs"><ul class="gb-ul">
<li>We use <i>be going to</i> (<b style="color:var(--red)">NOT</b> <i>will / won’t</i>) when we have <b>already decided</b> to do something.<br><b style="color:var(--red)">NOT</b> <s>My sister will adopt a child.</s></li>
<li>We also use <i>be going to</i> to make a <b>prediction</b> about the future, especially when we have some <b>evidence</b> (e.g. we can see black clouds).</li>
</ul></section></div>`;

CONTENT["1b-gramb-b"]=`<div class="lq"><section class="card inner lqs"><h3 style="margin:0 0 10px">Present continuous</h3><p class="gb-form">be + verb + -ing</p><div class="gb-ex">
<p class="gb-lab">Future arrangements</p>
<p><span class="n">1</span>Lorna and Jamie <b>are getting</b> married in October.</p>
<p style="margin-left:20px">We’<b>re meeting</b> at 10.00 tomorrow in Richard’s office.</p>
<p style="margin-left:20px">Jane’s <b>leaving</b> on Friday and <b>coming back</b> next Tuesday.</p>
</div></section><section class="card inner lqs"><ul class="gb-ul">
<li>We often use the present continuous for <b>future arrangements</b>.</li>
<li>There is very little difference between the present continuous and <i>be going to</i> for future plans / arrangements and often you can use either.</li>
</ul>
<div class="gb-box"><p><b>Be going to</b> shows that you have made a <b>decision</b>.</p><p><i>We’re going to get married next year.</i></p></div>
<div class="gb-box"><p>The <b>present continuous</b> emphasizes that you have made the <b>arrangements</b>.</p><p><i>We’re getting married on October 12th.</i> (= we’ve booked the church)</p></div>
<ul class="gb-ul" style="margin-top:12px"><li>We often use the present continuous with verbs relating to <b>travel arrangements</b>, e.g. <i>go, come, arrive, leave</i>, etc.<br><i>He’s arriving tomorrow and leaving on Thursday.</i></li></ul>
</section></div>`;

CONTENT["1b-gramb-c"]=`<div class="lq"><section class="card inner lqs"><h3 style="margin:0 0 10px">Will / shall + infinitive</h3><div class="gb-split">
<img class="gb-cart" alt="A waiter takes an order: I’ll have the steak." src="unit1-020.jpg">
<div class="gb-ex"><div class="audio ltaud"><button class="btn-o" type="button">Attach audio 1.19</button><audio controls preload="none" src=""></audio></div>
<p class="gb-lab">Instant decisions, promises, offers, predictions, future facts</p>
<p><span class="n">1</span>I’<b>ll have</b> the steak. <span class="gb-tag">instant decision</span></p>
<p style="margin-left:20px">I <b>won’t tell</b> anybody who you are. <span class="gb-tag">promise</span></p>
<p style="margin-left:20px">I’<b>ll carry</b> that bag for you. <span class="gb-tag">offer</span></p>
<p style="margin-left:20px">You’<b>ll love</b> New York! <span class="gb-tag">prediction</span></p>
<p style="margin-left:20px">Next year Christmas Day <b>will be</b> on a Thursday. <span class="gb-tag">future fact</span></p>
<p class="gb-lab" style="margin-top:12px">Offers and suggestions</p>
<p><span class="n">2</span><b>Shall</b> I help you with your homework? <span class="gb-tag">offer</span></p>
<p style="margin-left:20px"><b>Shall</b> we eat out tonight? <span class="gb-tag">suggestion</span></p>
</div></div></section><section class="card inner lqs"><ul class="gb-ul">
<li>We use <i>will / won’t</i> (<b style="color:var(--red)">NOT</b> the present simple) for <b>instant decisions, promises</b>, and <b>offers</b>.<br><b style="color:var(--red)">NOT</b> <s>I carry that bag for you.</s></li>
<li>We can also use <i>will / won’t</i> for <b>predictions</b>, e.g. <i>I think Barcelona will win</i>, and to talk about <b>future facts</b>, e.g. <i>The election will be on 1st March.</i></li>
<li>We use <i>shall</i> (<b style="color:var(--red)">NOT</b> <i>will</i>) with <b>I</b> and <b>we</b> for <b>offers</b> and <b>suggestions</b> when they are questions.</li>
</ul></section></div>`;

CONTENT["1b-lsb"]=`<div class="lq" id="lsbRoot">
<section class="card inner lqs"><div class="step"><b class="l">a</b><p>You’re going to hear two people talking about a time when they or one of their siblings behaved badly. Look at some words from each story. With a partner, try to predict what happened.</p></div>
<img class="lsb-cloud" alt="Word clouds for James’s story and Marilyn’s story" src="unit1-021.jpg">
<textarea rows="2" placeholder="I think James’s story is about… I think Marilyn’s story is about…"></textarea>
<details class="vb-tn"><summary>Teacher’s notes</summary><p>Focus on the instructions and the words, making sure Sts understand all the lexis. Put Sts in pairs to tell each other what they think the two stories are about.</p><p>Elicit some ideas for each story, but <b>don’t tell Sts if they are correct</b>.</p></details></section>
<section class="card inner lqs"><h3>Vocabulary help</h3><p class="fam-sub">words from the two stories</p><div data-rv><div class="lt-cq"><p><b>teenagers</b> <span class="vb-pa" hidden>= people between 13 and 19 years old <span class="vb-vi">(thanh thiếu niên)</span></span></p><p><b>stab</b> <span class="vb-pa" hidden>= to push a knife or sharp object into sb <span class="vb-vi">(đâm)</span></span></p><p><b>penknife</b> <span class="vb-pa" hidden>= a small knife that folds into a handle <span class="vb-vi">(dao nhíp)</span></span></p><p><b>horrified</b> <span class="vb-pa" hidden>= very shocked and upset by sth <span class="vb-vi">(kinh hoàng)</span></span></p><p><b>let out</b> <span class="vb-pa" hidden>= to let an animal go out of its cage <span class="vb-vi">(thả ra)</span></span></p><p><b>cage</b> <span class="vb-pa" hidden>= a box made of wire or bars for birds or animals <span class="vb-vi">(cái lồng)</span></span></p><p><b>cupboard</b> <span class="vb-pa" hidden>= a piece of furniture with doors, for keeping things in <span class="vb-vi">(cái tủ)</span></span></p><p><b>hidden (hide)</b> <span class="vb-pa" hidden>= to put sth where no one can find it <span class="vb-vi">(giấu)</span></span></p><p><b>frightened</b> <span class="vb-pa" hidden>= afraid, scared <span class="vb-vi">(sợ hãi)</span></span></p><p><b>sibling</b> <span class="vb-pa" hidden>= a brother or a sister <span class="vb-vi">(anh / chị / em ruột)</span></span></p></div><div class="row"><button class="btn-o" type="button" data-reveal="1">Show meanings</button></div></div></section>
<section class="card inner lqs"><div class="step"><b class="l">b</b><p>🎧 1.25 Listen to the stories. Were your predictions correct?</p></div><div class="audio ltaud"><button class="btn-o" type="button">Attach audio 1.25</button><audio controls preload="none" src=""></audio></div>
<div data-rv class="lt-ans"><div class="row"><button class="btn-o" type="button" data-reveal="1">Show the two stories</button></div>
<p class="vb-pa" hidden><b>James:</b> When James and his twin brother were about fifteen, they were fighting in their bedroom. James was holding a penknife and he accidentally stabbed his brother in the finger. His brother said he was going to tell their mum. She was angry, but it was only a small cut. His brother still tells people about it.</p>
<p class="vb-pa" hidden><b>Marilyn:</b> When Marilyn was about ten, she let her pet parrot, Charlie, out of his cage. Then she couldn’t find him and thought he had flown out of the window. She cried, but her sister admitted that she had hidden him in a cupboard. Marilyn still hides her sister’s things to remind her of it.</p></div>
<details class="vb-tn"><summary>Teacher’s notes</summary><p>Play the audio for Sts to listen and check their predictions in <b>a</b>. Elicit each story. See the audioscript at the end of this section.</p><p><b>Extra support.</b> Read through the script and decide if you need to pre-teach any new lexis before Sts listen.</p></details></section>
<section class="card inner lqs"><div class="step"><b class="l">c</b><p>Listen again and answer the questions for James and Marilyn. Who do you think behaved worse, James or Marilyn’s sister?</p></div>
<div id="lsbQ"><div class="lt-q"><label>1. How old were they?</label><div class="lsb-two"><div><b>James</b><textarea rows="2"></textarea></div><div><b>Marilyn</b><textarea rows="2"></textarea></div></div><div data-rv class="lt-ans"><div class="row"><button class="btn-o" type="button" data-reveal="1">Show answers</button></div><p class="vb-pa" hidden><b>James:</b> 15</p><p class="vb-pa" hidden><b>Marilyn:</b> Ten</p></div></div><div class="lt-q"><label>2. Where were they?</label><div class="lsb-two"><div><b>James</b><textarea rows="2"></textarea></div><div><b>Marilyn</b><textarea rows="2"></textarea></div></div><div data-rv class="lt-ans"><div class="row"><button class="btn-o" type="button" data-reveal="1">Show answers</button></div><p class="vb-pa" hidden><b>James:</b> In their bedroom.</p><p class="vb-pa" hidden><b>Marilyn:</b> She was in her bedroom.</p></div></div><div class="lt-q"><label>3. What bad thing did they or their sibling do?</label><div class="lsb-two"><div><b>James</b><textarea rows="2"></textarea></div><div><b>Marilyn</b><textarea rows="2"></textarea></div></div><div data-rv class="lt-ans"><div class="row"><button class="btn-o" type="button" data-reveal="1">Show answers</button></div><p class="vb-pa" hidden><b>James:</b> James accidentally stabbed his brother in the finger with a penknife.</p><p class="vb-pa" hidden><b>Marilyn:</b> Her sister hid her parrot in a cupboard. Marilyn and her parents looked for it everywhere and she was very upset.</p></div></div><div class="lt-q"><label>4. What happened in the end?</label><div class="lsb-two"><div><b>James</b><textarea rows="2"></textarea></div><div><b>Marilyn</b><textarea rows="2"></textarea></div></div><div data-rv class="lt-ans"><div class="row"><button class="btn-o" type="button" data-reveal="1">Show answers</button></div><p class="vb-pa" hidden><b>James:</b> Their mother was very angry with James, but it was a very small cut.</p><p class="vb-pa" hidden><b>Marilyn:</b> Her sister showed them where the parrot was, in the cupboard.</p></div></div><div class="lt-q"><label>5. How do James’s brother and Marilyn show that they’ve never forgotten what happened?</label><div class="lsb-two"><div><b>James</b><textarea rows="2"></textarea></div><div><b>Marilyn</b><textarea rows="2"></textarea></div></div><div data-rv class="lt-ans"><div class="row"><button class="btn-o" type="button" data-reveal="1">Show answers</button></div><p class="vb-pa" hidden><b>James:</b> James’s brother still tells other people about when James stabbed him.</p><p class="vb-pa" hidden><b>Marilyn:</b> Marilyn sometimes hides her sister’s things to remind her of the parrot incident.</p></div></div>
<div class="lt-q"><label>★ Who do you think behaved worse, James or Marilyn’s sister? Why?</label><textarea rows="3" placeholder="I think … behaved worse because…"></textarea></div></div>
<details class="vb-tn"><summary>Teacher’s notes</summary><p>Tell Sts they are going to listen to the two stories again and this time they must answer questions <b>1–5</b>. Give them time to read the questions.</p><p>Play the audio again, pausing after the first story to give Sts time to answer the questions. Check answers. Now play the second story and check answers.</p><p>Finally, ask the class who they think behaved worse, James or Marilyn’s sister.</p><p><b>Extra support.</b> If there’s time, get Sts to listen again with the script on p.125, so they can see exactly what they understood / didn’t understand. Translate or explain any new words or phrases.</p></details></section>
<section class="card inner lqs"><div class="step"><b class="l">d</b><p>Work in pairs. A, you are James’s brother. B, you are Marilyn’s sister. Retell the two stories from your point of view.</p></div>
<div class="vb-rule"><b>Example</b><p><i>I have a twin brother called James, and we used to fight a lot when we were teenagers. One day,…</i></p></div>
<div class="lsb-two" style="margin-top:12px"><div><b>A · James’s brother</b><textarea rows="3"></textarea></div><div><b>B · Marilyn’s sister</b><textarea rows="3"></textarea></div></div>
<details class="vb-tn"><summary>Sample answer</summary><p><b>A:</b> I have a twin brother called James, and we used to fight a lot when we were teenagers. One day, when we were fifteen, we were fighting in our bedroom. James was holding a penknife and he accidentally stabbed me in the finger. There was blood and I was shocked, so I said, ‘I’m going to tell Mum!’ and I ran downstairs. Mum was very angry with James, but it was only a small cut. Thirty years later, I still tell people about it!</p><p><b>B:</b> When I was fourteen, my little sister Marilyn had a pet parrot called Charlie. One day she let him out of his cage and forgot about him. I decided to hide him in a cupboard. She looked everywhere and cried a lot. After a while I felt bad, so I opened the cupboard and showed everyone where he was. It was a horrible thing to do, but now we get on really well.</p></details>
<details class="vb-tn"><summary>Teacher’s notes</summary><p>Put Sts in pairs, A and B. Tell Sts A that they are James’s brother and Sts B that they are Marilyn’s sister. They must retell the story from their point of view.</p><p>Monitor and help with vocabulary if necessary. You could get a couple of Sts A and B to tell the class their story.</p></details></section>
<section class="card inner lqs"><div class="step"><b class="l">e</b><p>Can you remember a time when you were young and you behaved very badly to a sibling or a friend, or they did to you? Tell the story, answering the questions in <b>c</b>.</p></div>
<textarea rows="4" placeholder="When I was about … I … My … It happened in … In the end …"></textarea>
<details class="vb-tn"><summary>Sample answer</summary><p>When I was about eight, my older brother and I were playing in the garden and he broke my favourite toy car on purpose. I was very upset and I cried. He didn’t say sorry, so I told my mum. She was angry with him and he had to buy me a new one. Now we laugh about it.</p></details>
<details class="vb-tn"><summary>Teacher’s notes</summary><p>Focus on the instructions and give Sts time to think of a time when they were young and they or a sibling / friend behaved badly.</p><p>Put Sts in pairs or small groups and get them to tell each other their stories. Remind them to use the questions in <b>c</b> to help them. Monitor and help if necessary.</p><p>Get some feedback from various pairs or groups. If you have a story, you could tell it to the class.</p></details></section>
<section class="card inner lqs lsb-as"><h3 class="as-t">Check the audioscript</h3>
<p class="as-lg"><span class="as-c" style="padding:1px 6px;border-radius:4px">blue</span> = words from <b>a</b> &nbsp; <span class="as-b" style="padding:1px 6px;border-radius:4px">pink</span> = answers to <b>c</b></p>
<details class="vb-as" data-who="James"><summary>Audioscript 1.25 · James (read it after you have listened twice)</summary><button class="btn-o" type="button" data-ashl="1" style="margin:4px 0 8px">Hide / show key words</button><div class="as-body"><p>Well, I can remember one terrible thing I did to my <mark class="as-c">brother</mark> when we were <mark class="as-c">teenagers</mark> – I have a twin brother. Um, so we used to <mark class="as-c">fight</mark> and argue a lot, as… as kids and <mark class="as-c">teenagers</mark>. And one time, <mark class="as-b"><sup>c1</sup>when we were about fifteen</mark>, we were <mark class="as-c">fighting</mark>, arguing – <mark class="as-b"><sup>c2</sup>we shared a bedroom, so we were in our room</mark>, um, <mark class="as-c">fighting</mark> each other, and <mark class="as-b"><sup>c3</sup>I accidentally <mark class="as-c">stabbed</mark> him in the <mark class="as-c">finger</mark> with a <mark class="as-c">penknife</mark></mark> that I was holding in my hand. And it was… it was a total <mark class="as-c">accident</mark>, and I was holding it and I was kind of threatening him, but I didn’t really mean to… to stab him, obviously, um, but I did, and I was absolutely <mark class="as-c">horrified</mark> at what I’d done.</p><p>And of course, he – my brother – he looked down at his <mark class="as-c">finger</mark>, with this <mark class="as-c">blood</mark> coming out from where I’d <mark class="as-c">stabbed</mark> him, and he looked up at me, and he said, ‘I’m going to tell Mum!’, which sort of made me laugh because, you know, we were both fifteen at the time, and it was a very childish thing to say. And he ran downstairs to tell our mum, and I was absolutely terrified that she was going to be really <mark class="as-c">angry</mark> with me. <mark class="as-b"><sup>c4</sup>Which she was, of course.</mark> But, um, he was fine, by the way – <mark class="as-b"><sup>c4</sup>it was a very small cut</mark>. He didn’t have to go to <mark class="as-c">hospital</mark> or anything; it was absolutely fine, but, um, <mark class="as-b"><sup>c5</sup>he still now – and this is, you know, we’re in our late forties now, so this is thirty years ago – but he still sometimes tells people, when we meet them, about when I stabbed him</mark>. But yeah, it wasn’t a very nice thing to do to him!</p></div></details>
<details class="vb-as" data-who="Marilyn" style="margin-top:8px"><summary>Audioscript 1.25 · Marilyn</summary><button class="btn-o" type="button" data-ashl="1" style="margin:4px 0 8px">Hide / show key words</button><div class="as-body"><p>Well, my <mark class="as-c">sister</mark> was four years older than me. She still is, actually. Um, I remember once when I was <mark class="as-b"><sup>c1</sup>about ten years old</mark>, I had a pet, a bird. Um, it was a small green <mark class="as-c">parrot</mark> called Charlie, and I really loved him. He lived in a <mark class="as-c">cage</mark>, but I sometimes <mark class="as-c">let</mark> him <mark class="as-c">out</mark> to <mark class="as-c">fly</mark> around the house, you know, so, so he could have some freedom. And one day, <mark class="as-b"><sup>c2</sup>I was in my <mark class="as-c">bedroom</mark></mark> and I let him out, but then something happened – I can’t remember what – and I forgot about him for a, for a while, and then suddenly I couldn’t see him anymore. And, well, I <mark class="as-c">looked everywhere</mark> for him – I looked all over the house and I couldn’t find him anywhere. Oh, I <mark class="as-c">cried</mark> and I cried because I was sure that he had flown out of the <mark class="as-c">window</mark>. <mark class="as-b"><sup>c3</sup>And my parents started to help me because they felt awful about it as well.</mark></p><p>And just when I was completely hysterical, my sister admitted that, in reality, she had <mark class="as-c">hidden</mark> him: <mark class="as-b"><sup>c3</sup>she had shut him inside a <mark class="as-c">cupboard</mark></mark> – can you believe? Well, <mark class="as-b"><sup>c4</sup>she opened the cupboard and poor Charlie was there</mark>; he was so <mark class="as-c">frightened</mark>, but we were all really relieved to find him. My sister was so <mark class="as-c">horrible</mark> that day. Of course, now we get on really well, but I still remember what she did to poor Charlie, and <mark class="as-b"><sup>c5</sup>sometimes when she comes to see me, I hide her car keys or her purse or something just to remind her of it</mark>. Is that bad?</p></div></details></section>
</div>
`;

CONTENT["1b-write"]=`<div class="lq" id="wrRoot">
<section class="card inner lqs wr-sec"><div class="step"><b class="l">a</b><p>Read Alice’s ‘self-portrait’ poem. Then write your own poem using the instructions below.</p></div>
<div class="pm" role="img" aria-label="Alice’s self-portrait poem"><div class="pm-r"><i>1</i><span class="pm-t k">Alice</span></div><div class="pm-r"><i>2</i><span class="pm-t">affectionate, honest, imaginative, moody</span></div><div class="pm-r"><i>3</i><span class="pm-t">oldest daughter of Richard and Billie</span></div><div class="pm-r"><i>4</i><span class="pm-t">likes music, Diet Coke, and sunny days</span></div><div class="pm-r"><i>5</i><span class="pm-t">afraid of lifts and other small spaces</span></div><div class="pm-r"><i>6</i><span class="pm-t">would like to see elephants in the wild</span></div><div class="pm-r"><i>7</i><span class="pm-t k">Williams</span></div></div>
<details class="vb-tn"><summary>Teacher’s notes</summary><p>Focus on the instructions and make sure Sts know what a <b>self-portrait</b> is (= a painting, etc. that you do of yourself).</p><p>Read the poem together or give Sts time to read it alone.</p></details></section>
<section class="card inner lqs wr-sec"><h3>Your self-portrait poem</h3><p class="fam-sub">follow the instructions for lines 1–7</p>
<div class="wr-two"><div><p class="gb-lab" style="margin:0 0 6px">Instructions</p><ol class="wr-ins"><li><b>line 1</b> – your first name</li><li><b>line 2</b> – four adjectives that describe you</li><li><b>line 3</b> – where you are in your family, and your parents’ names</li><li><b>line 4</b> – three things you like</li><li><b>line 5</b> – something you are afraid of</li><li><b>line 6</b> – something you would like to do</li><li><b>line 7</b> – your last name</li></ol></div><div><div class="pm pm-own"><div class="pm-r"><i>1</i><input type="text" class="pm-in k" placeholder="first name" aria-label="Line 1" autocomplete="off" spellcheck="false"></div><div class="pm-r"><i>2</i><input type="text" class="pm-in" placeholder="adjective, adjective, adjective, adjective" aria-label="Line 2" autocomplete="off" spellcheck="false"></div><div class="pm-r"><i>3</i><input type="text" class="pm-in" placeholder="oldest / middle / youngest child of … and …" aria-label="Line 3" autocomplete="off" spellcheck="false"></div><div class="pm-r"><i>4</i><input type="text" class="pm-in" placeholder="likes …, …, and …" aria-label="Line 4" autocomplete="off" spellcheck="false"></div><div class="pm-r"><i>5</i><input type="text" class="pm-in" placeholder="afraid of …" aria-label="Line 5" autocomplete="off" spellcheck="false"></div><div class="pm-r"><i>6</i><input type="text" class="pm-in" placeholder="would like to …" aria-label="Line 6" autocomplete="off" spellcheck="false"></div><div class="pm-r"><i>7</i><input type="text" class="pm-in k" placeholder="last name" aria-label="Line 7" autocomplete="off" spellcheck="false"></div></div><div class="row"><button class="btn-o" type="button" data-pmclr="1">Clear poem</button></div></div></div>
<details class="vb-tn"><summary>Sample answer</summary><div class="pm pm-s"><div class="pm-r"><i>1</i><span class="pm-t k">Minh</span></div><div class="pm-r"><i>2</i><span class="pm-t">hard-working, curious, shy, cheerful</span></div><div class="pm-r"><i>3</i><span class="pm-t">youngest son of Nam and Lan</span></div><div class="pm-r"><i>4</i><span class="pm-t">likes coffee, football, and rainy days</span></div><div class="pm-r"><i>5</i><span class="pm-t">afraid of spiders and the dark</span></div><div class="pm-r"><i>6</i><span class="pm-t">would like to travel around Europe</span></div><div class="pm-r"><i>7</i><span class="pm-t k">Nguyen</span></div></div></details>
<details class="vb-tn"><summary>Teacher’s notes</summary><p>Now focus on the instructions for lines <b>1–7</b> and give Sts time to write their own poems. Monitor and help if necessary.</p><p>Get Sts to read their poems to each other. You could also display them around the classroom and get Sts to read them.</p></details></section>
<section class="card inner lqs wr-sec"><div class="step"><b class="l">b</b><p><span class="wr-ref">p.115</span> <b>Writing</b> – A description of a person. Write an email describing a friend.</p></div>
<div class="wr-info"><b>Student’s Book p.115</b><span>Read the model emails, do exercises a–f, then write your own email.</span></div>
<textarea rows="8" placeholder="Dear Angela,&#10;&#10;Thank you for your email. I’d like to tell you about my friend …"></textarea>
<details class="vb-tn"><summary>Teacher’s notes</summary><p>This is the first time Sts are sent to the Writing section at the back of the Student’s Book. In this section, Sts will find model texts, with exercises and language notes, and then a writing task. We suggest that you go through the model and do the exercise(s) in class, but set the actual writing (the last activity) for homework.</p><p><b>1</b> Tell Sts to go to <b>Writing A description of a person</b> on p.115. Before Sts read the two emails, you might want to check they know what an <b>au pair</b> is. You could explain that the word is French. Model and drill its English pronunciation /ˌəʊ ˈpeə/.</p><p><b>2 a</b> Focus on <b>a</b> and give Sts time to read the two emails and answer the questions. Check answers.</p><p><b>3 b</b> Tell Sts to read Sofia’s email again and to correct the five spelling mistakes. Check answers by getting Sts to spell the correct version and write it on the board.</p><p><b>4 c</b> Tell Sts to read Sofia’s email again and answer questions 1–4. Get Sts to compare with a partner, and then check answers.</p><p><b>5 d</b> Tell Sts to look at all the highlighted expressions in the second email and explain that they are all expressions that modify adjectives. Point out that the sentences in the chart should go from very positive to negative. Show Sts that the first one (<i>very</i>) has been done for them. Give Sts time to complete the other sentences in the chart. Check answers. Highlight that we normally only use <b>a bit</b> (or <b>a little</b>) with negative adjectives. Focus on the <b>Describing a person</b> box and go through it with the class.</p><p><b>6 e</b> Tell Sts to imagine they received the email from Angela and they need to write back. Focus on the plan and go through it with the class. Remind them to use the language in the <b>Describing a person</b> box as well as the <b>Vocabulary Bank Personality</b> on p.153. You may like to get Sts to do the writing in class, or you could set it as homework. If you do it in class, set a time limit for Sts to write their description, e.g. 15–20 minutes.</p><p><b>7 f</b> Finally, focus on <b>f</b> and get Sts to check their work for mistakes before giving it in.</p></details>
<details class="vb-tn"><summary>Answer key – p.115</summary><p><b>a</b> Because she is looking for an au pair and Sofia’s friend, Kasia, told Angela she might be interested in working in England as an au pair. · Yes, she does.</p><p><b>b</b> interrested → <b>interested</b> · responsable → <b>responsible</b> · forgetfull → <b>forgetful</b> · fotography → <b>photography</b> · independant → <b>independent</b></p><p><b>c</b> <b>1</b> intelligent, hard-working, mature, responsible, friendly, independent · <b>2</b> She likes going to the cinema, listening to music, and taking photos. · <b>3</b> She’s quite shy, a bit forgetful, and her English isn’t very good. · <b>4</b> Yes, she does.</p><p><b>d</b> Kasia is <b>incredibly</b> / <b>really</b> / <b>very</b> / <b>quite</b> forgetful. (<i>a bit</i> / <i>a little</i> is normally only used with negative adjectives.)</p></details></section>
</div>
`;

var L3A=[
 {id:"vocab",t:"Vocabulary",s:"Films and TV Programmes"},
 {id:"adj",t:"Vocabulary",s:"Adjectives to Describe Films and TV"},
 {id:"asp",t:"Vocabulary",s:"Aspects of Films"},
 {id:"art",t:"Grammar",s:"Recycle! Articles"},
 {id:"speak",t:"Speaking",s:"Giving Opinions"},
 {id:"quiz",t:"Quiz",s:"Film and TV Quiz"}
];

var L3B=[
 {id:"vg",t:"Vocabulary",s:"Kinds of Video Games"},
 {id:"qa",t:"Grammar",s:"Quantity: some and any"},
 {id:"rd",t:"Reading",s:"Anno 2070"},
 {id:"qb",t:"Grammar",s:"Quantity: a few, a little, much, many…"},
 {id:"qc",t:"Speaking",s:"Describing a video game setting"}
];


var LIA=[{id:"lead",t:"Speaking",s:"Describe the photo"},{id:"dlg",t:"Dialogue",s:"Read, listen and answer true / false"},{id:"vocab",t:"Vocabulary",s:"Sports and hobbies · School subjects"},{id:"vb",t:"Vocabulary Builder",s:"Sports and hobbies · page 117"},{id:"key",t:"Key phrases",s:"Likes and dislikes"},{id:"speak",t:"Speaking",s:"Talk about school subjects, sports and hobbies"}];

var LIB=[{id:"lead",t:"Speaking",s:"Describe the photo"},{id:"msg",t:"Messages",s:"Read · Why does Adam change his mind?"},{id:"learn",t:"Learn this!",s:"Present tense contrast"},{id:"match",t:"Match the rules",s:"Examples and rules a–f"},{id:"diff",t:"What’s the difference?",s:"Compare sentences a and b"},{id:"dlg",t:"Dialogue",s:"Complete the phone dialogue (1.03)"},{id:"speak",t:"Speaking",s:"What do you usually do? What are you doing?"},{id:"gb",t:"Grammar Builder",s:"1B · page 122"}],LIC=[{id:"photos",t:"Film characters",s:"Look at the photos · match with the names"},{id:"match",t:"Match",s:"Sentence beginnings and endings"},{id:"hair",t:"Vocabulary",s:"Describing hair"},{id:"clothes",t:"Clothes",s:"Top half and bottom half · page 117"},{id:"write",t:"Writing",s:"Describe the other two characters"},{id:"wear",t:"Speaking",s:"What clothes do you usually wear?"},{id:"guess",t:"Speaking",s:"Describe someone in the class"}],LID=[{id:"soon",t:"Grammar",s:"Articles · there is / are"}],LIE=[{id:"all",t:"Lesson E",s:"Pronunciation and everyday English",sub:[["start","Lesson 1","My Daily Life"],["goals","Objectives","Learning objectives"],["spell","Spelling","Names, phone numbers, emails"],["ipa","Introduction to IPA","The phonemic chart"],["vowels","Vowels","/ɪ/ /iː/ /æ/ /e/"],["pairs","Minimal pairs","Ship / sheep · bad / bed · think / sink · very / wary"],["cons","Consonants","/θ/ /s/ /v/ /w/"],["tongue","Tongue twisters","Mirror practice"],["guess","Guess the sound","Listen and choose the sound"],["greet","Greetings","Everyday situations"],["intro","Self-introduction","Habits and the -s ending"],["read","Daily routines","Reading and wrap-up"],["listen","Speaking practice","Listening and interviews"]]}];

var SEC0=[{k:"Lesson A",t:"Likes and dislikes",p:4,l:[["Vocabulary","sports and hobbies, school subjects"],["Vocabulary Builder","sports and hobbies (p. 117)"],["Key phrases","likes and dislikes"],["Speaking","discussing school subjects, sports and hobbies"]]},{k:"Lesson B",t:"Contrast: present simple and present continuous",p:5,l:[["Grammar","present tense contrast"],["Messages","reading and finding examples"],["Dialogue","complete a phone dialogue"],["Speaking","everyday activities: usual and current"],["Grammar Builder","1B · page 122"]]},{k:"Lesson C",t:"Describing people",p:6,l:[["Vocabulary","describing hair"],["Vocabulary Builder","clothes (p. 117)"],["Writing","describing film characters"],["Speaking","describing people and clothes"]]},{k:"Lesson D",t:"Articles",p:7,l:[["Grammar","there is / are"],["Vocabulary","in school"],["Status","Content coming soon"]]},{k:"Lesson E",t:"Pronunciation and everyday English",p:"Lesson plan 1",l:[["Pronunciation","IPA: /ɪ/ /iː/ /æ/ /e/ and /θ/ /s/ /v/ /w/"],["Spelling","names, phone numbers, emails"],["Speaking","greetings and self-introduction"],["Listening and reading","daily routines"]]}];

U[11]=[["Likes and dislikes",4],["Contrast: present tenses",5],["Describing people",6]];

function isL(c,t){return (c===0&&(t===1||t===2))||(c===10&&(t===1||t===2))||(c===11&&t>=1&&t<=5)}

var SEC11=[
 {k:"Lesson A",t:"Films and TV programmes",p:30,l:[["Vocabulary","films and TV programmes, adjectives to describe them, aspects of films"],["Grammar","articles: general and specific (Recycle!)"],["Speaking","giving opinions and reasons"]]},
 {k:"Lesson B",t:"Quantity · Advertising",p:32,l:[["Grammar","quantity; must, mustn’t and needn’t / don’t have to"],["Skills","Listening: Advertising · Reading: Video games and health"],["Status","Vocabulary · Grammar · Quantity is ready · more coming soon"]]},
 {k:"Culture",t:"Screen exports",p:"–",l:[["Speaking","Reaching an agreement"],["Writing","An informal letter"],["Status","Content coming soon"]]}
];

function lbody(k){return CONTENT[k]||'<div class="soon">Content will be added here.</div>'}

function lsum(n,t,s){return '<summary>'+(n?'<span class="n">'+n+'</span>':'')+'<span class="tt"><b>'+esc(t)+'</b>'+(s?'<small>'+esc(s)+'</small>':'')+'</span><svg class="cv"><use href="#i-chev"/></svg></summary>'}

var sec=null;

function lcard(n,t,s,target){return '<button class="lc" type="button" data-s="'+target+'">'+(n?'<span class="n">'+n+'</span>':'')+'<span class="tt"><b>'+esc(t)+'</b>'+(s?'<small>'+esc(s)+'</small>':'')+'</span><svg class="cv"><use href="#i-chev"/></svg></button>'}

function lesson1A(){
  if(!sec)return '<div class="card ovp"><h2>'+LS().n+' content</h2><p>'+LS().L.length+' sections to work through, in order.</p>'+LS().L.map(function(x,i){return lcard(i+1,x.t,x.s,x.id)}).join("")+'</div>';
  var p=sec.split("-"),i=LS().L.findIndex(function(x){return x.id===p[0]}),x=LS().L[i],isSub=p.length>1,sib,j,t,s,back,body;
  if(isSub){sib=x.sub.map(function(y){return x.id+"-"+y[0]});j=sib.indexOf(sec);t=x.sub[j][1];s=x.t+" · "+x.s;back=x.id}
  else{sib=LS().L.map(function(y){return y.id});j=i;t=x.t;s=x.s;back=""}
  body=x.sub&&!isSub?x.sub.map(function(y){return lcard("",y[1],"",x.id+"-"+y[0])}).join(""):lbody(LS().p+sec);
  var pv=sib[j-1],nx=sib[j+1];
  return '<div class="card ovp"><button class="bk" type="button" data-s="'+back+'"><svg><use href="#i-chev"/></svg>'+(isSub?esc(x.t):LS().n)+'</button><div class="sh2">'+(isSub?'':'<span class="n">'+(i+1)+'</span>')+'<h2>'+esc(t)+'</h2></div><p>'+esc(s)+'</p>'+(sec&&!(x.sub&&!isSub)||isSub||x.sub?'<button class="btn present" type="button" data-pr="'+sec+'" style="margin:4px 0 14px">▶ Present as slides</button>':'')+body+'<div class="pn" style="margin-top:18px"><button class="btn-o" type="button" data-s="'+(pv||'')+'"'+(pv?'':' disabled')+'>Previous</button><button class="btn" type="button" data-s="'+(nx||'')+'"'+(nx?'':' disabled')+'>Next</button></div></div>';
}

function lesson1AOld(){
  return '<div class="card ovp"><h2>Lesson 1A content</h2><p>Seven sections to work through, in order.</p>'+L1A.map(function(x,i){
    var k="1a-"+x.id,body=x.sub?x.sub.map(function(y){return '<details class="ls" id="'+k+'-'+y[0]+'">'+lsum("",y[1])+'<div class="lb">'+lbody(k+"-"+y[0])+'</div></details>'}).join(""):lbody(k);
    return '<details class="ls" id="'+k+'">'+lsum(i+1,x.t,x.s)+'<div class="lb">'+body+'</div></details>';
  }).join("")+'</div>';
}

function goFrame(h){location.href="../edu/index.html"+location.search+"#"+h}
function route(){
  var isU=true,on=true;
  mainEls.forEach(function(e){e.hidden=!!on});lib.hidden=!on;
  var links=document.querySelectorAll(".nav a");
  links.forEach(function(x){x.classList.remove("on");x.removeAttribute("aria-current")});
  links[on?2:0].classList.add("on");links[on?2:0].setAttribute("aria-current","page");
  if(!on)return;
  cur=0;tabi=0;sec=null;unitView();
  window.scrollTo(0,0);
}

lib.addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b)return;
  if(b.dataset.pr){presentUnit(b.dataset.pr);return}
  if(b.dataset.h){goFrame(b.dataset.h);return}
  if(b.dataset.u)goFrame("unit-"+b.dataset.u);
  else if(b.classList.contains("back"))goFrame("library");
  else if(b.dataset.s!==undefined){sec=b.dataset.s||null;unitView();window.scrollTo(0,0)}
  else if(b.dataset.d){sec=null;tabi=+b.dataset.d;unitView(b.classList.contains("utab"))}
  else if(b.classList.contains("pv")&&tabi){tabi--;unitView()}
  else if(b.classList.contains("nx")){if(tabi<secs(cur).length){tabi++;unitView()}else goFrame("unit-2")}
});

// === PRESENT MODE: cả Unit thành slide, mỗi lần 1 slide, tự co vừa màn hình ===
var PRS=null;

function presentUnit(ps){
  if(PRS)return;
  var only=ps&&ps!=="1"?ps:null,oo=only?only.split("-"):null,keepSec=sec;
  var i=cur,n=(i===10?3:i+1),S=secs(i),sl=[];
  DK=null;sec=null;unitView();
  function mk(label,html,cls,nochip){
    var e=document.createElement("section");e.className="card inner pr-s"+(cls?" "+cls:"");
    e.innerHTML=(label&&!nochip?'<div class="dk-k">'+esc(label)+'</div>':'')+html;sl.push([e,label||""]);return e;
  }
  function rows(s){return '<div class="pr-info">'+s.l.map(function(x){return '<div><b>'+x[0]+'</b><span>'+esc(x[1])+'</span></div>'}).join("")+'</div>'}
  function lessonSlide(s){mk(s.k,'<h2 class="pr-h">'+esc(s.t)+'</h2><p class="pr-sub">p. '+s.p+'</p>'+rows(s))}

  // === Pronunciation (Lesson E): slide trình chiếu chữ to, từng phần một ===
  var PNS={};
  (function(){
    function sp(t){return '<button type="button" class="pn-say" data-ia-say="'+esc(t)+'" aria-label="Listen">\u25b6</button>'}
    function parse(h){var d=document.createElement("div");d.innerHTML=h;return d}
    function head(h,sub){return '<h2 class="pn-h">'+h+'</h2>'+(sub?'<p class="pn-sub">'+sub+'</p>':'')}
    function figs(d){return [].map.call(d.querySelectorAll("figure.ie-fig"),function(f){var i=f.querySelector("img"),c=f.querySelector("figcaption");return{src:i.getAttribute("src"),alt:i.getAttribute("alt")||"",cap:c?c.textContent:""}})}
    function imgSlide(f,title){return ['<h2 class="pn-h pn-h2">'+esc(title||f.cap)+'</h2><figure class="pn-img"><img src="'+f.src+'" alt="'+esc(f.alt)+'">'+(title&&f.cap&&f.cap!==title?'<figcaption>'+esc(f.cap)+'</figcaption>':'')+'</figure>',"pn-imgs"]}
    function rowsOf(d){return [].slice.call(d.querySelectorAll("table.ie-t tr")).slice(1).map(function(r){var td=r.children,b=td[1].querySelector("[data-ia-say]");return{ipa:td[0].textContent.trim(),w:b?b.getAttribute("data-ia-say"):td[1].textContent.trim(),m:td[2].textContent.trim()}})}
    function tws(d){return [].map.call(d.querySelectorAll(".ie-tw"),function(t){var b=t.querySelector("[data-ia-say]"),h=t.querySelector(".ib-h"),c=t.cloneNode(true);[].forEach.call(c.querySelectorAll("button,label,br,.ib-h"),function(x){x.remove()});return{html:c.innerHTML.trim(),say:b?b.getAttribute("data-ia-say"):c.textContent.trim(),h:h?h.textContent:""}})}
    function emit(label,list){list.forEach(function(x,i){mk(label+" \u00b7 "+(i+1)+" / "+list.length,x[0],"pn "+(x[1]||""))})}
    function tiles(r){return '<div class="pn-tiles">'+r.map(function(x){return '<div class="pn-tile"><span class="pn-ipa">'+esc(x.ipa)+'</span><span class="pn-w">'+esc(x.w)+sp(x.w)+'</span></div>'}).join("")+'</div>'}
    function soundSlide(x){
      var ls=x.m.split(/\s*\u00b7\s*/).map(function(t){return '<li>'+esc(t)+'</li>'}).join("");
      return ['<div class="pn-one"><div class="pn-big"><span class="pn-ipa">'+esc(x.ipa)+'</span></div><div><div class="pn-word"><span>'+esc(x.w)+'</span>'+sp(x.w)+'</div><ul class="pn-mouth">'+ls+'</ul><span class="pn-chip">Listen \u00b7 say it 3 times</span></div></div>',"pn-snd"];
    }
    var PAIRS=[["ship","/\u026a/","sheep","/i\u02d0/"],["bad","/\u00e6/","bed","/e/"],["think","/\u03b8/","sink","/s/"],["very","/v/","wary","/w/"]];

    PNS["ie-all-ipa"]=function(h,label){
      var d=parse(h),f=figs(d),V=rowsOf(parse(CONTENT["ie-vowels"]||"")),C=rowsOf(parse(CONTENT["ie-cons"]||""));
      function mini(r){return '<div class="pn-mt"><span class="pn-ipa">'+esc(r.ipa)+'</span><span>'+esc(r.w)+'</span></div>'}
      var L=[[head("The IPA chart","International Phonetic Alphabet \u00b7 the sounds of English")+'<div class="pn-grp2"><div><h3 class="pn-gh">Today\u2019s vowels</h3><div class="pn-mini">'+V.map(mini).join("")+'</div></div><div><h3 class="pn-gh">Today\u2019s consonants</h3><div class="pn-mini">'+C.map(mini).join("")+'</div></div></div>',"pn-ipa1"]];
      if(f[0])L.push(imgSlide(f[0],"Phonemic chart \u00b7 44 sounds"));
      if(f[1])L.push(imgSlide(f[1],"Vowel quadrilateral"));
      emit(label,L);
    };

    PNS["ie-all-vowels"]=function(h,label){
      var d=parse(h),f=figs(d),R=rowsOf(d),q=d.querySelector(".ia-q"),bar=d.querySelector(".ia-bar");
      var L=[[head("Vowels","Watch your mouth in a mirror. Listen, then say each word.")+tiles(R),"pn-ov"]];
      if(f.length)L.push(['<h2 class="pn-h pn-h2">Mouth shapes</h2><div class="pn-img2">'+f.map(function(x){return '<figure class="pn-img"><img src="'+x.src+'" alt="'+esc(x.alt)+'"><figcaption>'+esc(x.cap)+'</figcaption></figure>'}).join("")+'</div>',"pn-imgs"]);
      R.forEach(function(x){L.push(soundSlide(x))});
      if(q)L.push([head("Guess the sound","Listen to the word. Choose its vowel.")+q.outerHTML+(bar?bar.outerHTML:""),"pn-quiz"]);
      emit(label,L);
    };

    PNS["ie-all-pairs"]=function(h,label){
      var d=parse(h),f=figs(d),T=tws(d);
      var L=[[head("Minimal pairs","Two words. Only one sound is different.")+'<div class="pn-pgrid">'+PAIRS.map(function(p){return '<div class="pn-pc"><div class="pn-pw">'+p[0]+' <i>\u2260</i> '+p[2]+'</div><div class="pn-pi">'+p[1]+' \u2260 '+p[3]+'</div></div>'}).join("")+'</div>',"pn-ov"]];
      PAIRS.forEach(function(p,i){
        var t=T[i];
        L.push(['<div class="pn-pair"><div class="pn-side"><div class="pn-word"><span>'+p[0]+'</span>'+sp(p[0])+'</div><div class="pn-ipa">'+p[1]+'</div></div><div class="pn-ne">\u2260</div><div class="pn-side"><div class="pn-word"><span>'+p[2]+'</span>'+sp(p[2])+'</div><div class="pn-ipa">'+p[3]+'</div></div></div>'+(t?'<div class="pn-sent"><span>'+t.html+'</span>'+sp(t.say)+'</div><div class="pn-x3"><span>Say it 3 times:</span><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div>':''),"pn-pr"]);
      });
      if(f[1])L.push(imgSlide(f[1],"More minimal pairs"));
      emit(label,L);
    };

    PNS["ie-all-cons"]=function(h,label){
      var d=parse(h),f=figs(d),R=rowsOf(d);
      var L=[[head("Consonants","Look at where your tongue and lips go.")+tiles(R),"pn-ov"]];
      R.forEach(function(x){L.push(soundSlide(x))});
      if(f[0])L.push(imgSlide(f[0],"Place of articulation"));
      if(f[1])L.push(imgSlide(f[1],"How to say /\u03b8/"));
      emit(label,L);
    };

    PNS["ie-all-tongue"]=function(h,label){
      var d=parse(h),f=figs(d),T=tws(d),qq=d.querySelector("p.ia-t");
      var L=[['<div class="pn-mir">'+(f[0]?'<img src="'+f[0].src+'" alt="'+esc(f[0].alt)+'">':'')+'<div>'+head("Tongue twisters","")+'<ol class="pn-steps"><li>Use a mirror.<small>Watch your tongue and lips.</small></li><li>Read slowly, then faster.</li><li>Say each one 3 times.</li></ol></div></div>',"pn-imgs"]];
      T.forEach(function(t,i){L.push(['<div class="pn-tth">'+(t.h?'<span class="pn-chip">'+esc(t.h)+'</span>':'')+'</div><p class="pn-tt">'+t.html+'</p><div class="pn-ttr">'+sp(t.say)+'<div class="pn-x3"><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div></div>',"pn-tws"])});
      if(qq)L.push(['<p class="pn-big-q">'+esc(qq.textContent)+'</p>',"pn-end"]);
      emit(label,L);
    };
  })();
  function addSec(key,label,title,sub){
    if(PNS[key]&&CONTENT[key]){PNS[key](CONTENT[key],label);return}
    if(!CONTENT[key]){mk(label,'<h2 class="pr-h">'+esc(title)+'</h2><p class="pr-sub">'+esc(sub)+'</p><div class="soon" style="margin-top:18px">Content will be added here.</div>');return}
    var tmp=document.createElement("div");tmp.innerHTML=CONTENT[key];
    var lq=tmp.querySelector(".lq");if(!lq)return;
    function adopt(el,lab){
      el.classList.add("pr-s");
      var k=document.createElement("div");k.className="dk-k";k.textContent=lab;el.insertBefore(k,el.firstChild);sl.push([el,lab]);
    }
    Array.prototype.slice.call(lq.children).forEach(function(s){
      var b=s.querySelector(".step b.l"),d=s.querySelector("details.vbank");
      adopt(s,label+(b&&!s.classList.contains("rd")?" · "+b.textContent.toUpperCase():""));
      if(!d)return;
      var kids=Array.prototype.slice.call(d.children).filter(function(k){return k.tagName!=="SUMMARY"}),cu=null,t="";
      d.remove();
      kids.forEach(function(k){
        var kb=k.classList.contains("step")&&k.querySelector("b.l"),isb=kb&&kb.textContent==="b";
        if(k.tagName==="H3"||(isb&&cu)){
          if(k.tagName==="H3")t=k.textContent;
          cu=document.createElement("section");cu.className="card inner";adopt(cu,"Vocabulary Bank · "+t);
        }
        if(cu)cu.appendChild(k);
      });
    });
  }
  if(!only){
  mk("",'<div class="pr-hero"><span class="pr-tag">'+(i===10?"On screen":i===11?"Introduction":"Solutions")+'</span><h1>Unit '+n+'</h1><h2>'+esc(U[i][0][0])+' · '+esc(U[i][1][0])+'</h2><p>'+esc(U[i][2][0])+' · '+range(i)+'</p></div>',"pr-title",true);
  sl[0][1]="Unit "+n;
  mk("Unit "+n+" overview",'<h2 class="pr-h">What you will learn</h2><div class="pr-ov">'+S.map(function(s){return '<div class="pr-oc"><span class="pr-tag" style="align-self:flex-start">'+s.k+'</span><b>'+esc(s.t)+'</b><small>'+(typeof s.p==="number"?"p. ":"")+s.p+'</small>'+rows(s)+'</div>'}).join("")+'</div>');
  if(i===10){var um=document.createElement('div');um.innerHTML=UM11();var us=um.firstChild;us.classList.add('pr-s');var uk=document.createElement('div');uk.className='dk-k';uk.textContent='Unit map';us.insertBefore(uk,us.firstChild);sl.push([us,'Unit map'])}
  lessonSlide(S[0]);
  }
    function introLessonA(){
    var LB="Lesson A",RC={Ryan:"#3b82c4",Izzy:"#e2557a",Becky:"#2e9e6b"},PT={Ryan:.8,Izzy:1.25,Becky:1.05},tok=0;
    function ia(k){var d=document.createElement("div");d.innerHTML=CONTENT["ia-"+k]||"";return d}
    function cap(t){return t?t.charAt(0).toUpperCase()+t.slice(1):""}
    function tx(n){return n?n.textContent.replace(/\s+/g," ").trim():""}
    function say(t){try{var u=new SpeechSynthesisUtterance(t);u.lang="en-GB";u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
    function slide(label,html,cls){return mk(label,'<div class="tz-b">'+html+'</div>',"tz"+(cls?" "+cls:""))}
    function hero(tag,t,s){mk(LB,'<div class="pr-hero"><span class="pr-tag">'+tag+'</span><h1>'+esc(t)+'</h1><h2>'+esc(s)+'</h2></div>',"pr-title",true)}
    function task(label,n,html,extra){return slide(label,'<div class="tz-num">'+n+'</div><p class="tz-task">'+html+'</p>'+(extra||""))}
    function on(e,sel,fn){[].slice.call(e.querySelectorAll(sel)).forEach(function(b){b.addEventListener("click",function(){fn(b,e)})})}
    function sayAll(e){on(e,"[data-say]",function(b){say(b.getAttribute("data-say"))})}
    function reveal(e,sel,target,txt){on(e,sel,function(b){var t=e.querySelector(target);if(t)t.classList.toggle("show");if(txt)b.textContent=t&&t.classList.contains("show")?txt[1]:txt[0]})}
    function chip(t){return '<button type="button" class="tz-chip" data-say="'+esc(t)+'">'+esc(t)+'</button>'}

    function sLead(){
      var d=ia("lead"),goal=tx(d.querySelector(".ia-t")).replace(/^Goals?:\s*/,""),L=LB+" \u00b7 Speaking";
      slide(L+" \u00b7 Goal",'<span class="tz-tag">Goal</span><p class="tz-task">'+esc(goal)+'</p>');
      task(L+" \u00b7 1",1,"Look at the photo.<br>Describe it.");
      slide(L+" \u00b7 1",'<span class="tz-tag">Question 1</span><p class="tz-q">Where are the people?</p>');
      slide(L+" \u00b7 1",'<span class="tz-tag">Question 2</span><p class="tz-q">What are they doing?</p>');
    }

    function sDlg(){
      var d=ia("dlg"),L=LB+" \u00b7 Dialogue";
      var lines=[].slice.call(d.querySelectorAll(".ia-ln")).map(function(p){var sp=p.querySelector("span");return{n:p.querySelector("b").textContent,h:sp.innerHTML,t:tx(sp)}});
      var e=task(L+" \u00b7 2",2,"Read and listen to the dialogue.<br>Find the names of the people in the photo.",'<div class="tz-row"><button type="button" class="tz-btn" data-p="1">\u25b6 Play dialogue</button><button type="button" class="tz-btn o" data-p="0">\u25a0 Stop</button></div>');
      on(e,"[data-p]",function(b){
        tok++;var my=tok;try{speechSynthesis.cancel()}catch(x){}
        if(b.getAttribute("data-p")!=="1")return;
        var i=0;(function next(){if(my!==tok||i>=lines.length)return;
          try{var u=new SpeechSynthesisUtterance(lines[i].t);u.lang="en-GB";u.rate=.9;u.pitch=PT[lines[i].n]||1;u.onend=function(){i++;next()};u.onerror=function(){};speechSynthesis.speak(u)}catch(x){}})();
      });
      var G=[[0,1],[2,3],[4,5],[6],[7,8],[9,10],[11,12],[13],[14,15],[16,17]];
      G.forEach(function(g,m){
        var h=g.map(function(ix){var l=lines[ix];if(!l)return"";return '<div class="tz-ln"><b style="--c:'+(RC[l.n]||"#666")+'">'+esc(l.n)+'</b><span>'+l.h+'</span><button type="button" class="tz-say" data-say="'+esc(l.t)+'" aria-label="Listen">\u25b6</button></div>'}).join("");
        var s=slide(L+" \u00b7 "+(m+1)+" / "+G.length,h,"tz-dlg");sayAll(s);
      });
      var q=[].slice.call(d.querySelectorAll(".ia-q .ia-r")).map(function(r){return{t:tx(r.querySelector("span")).replace(/^\d+\s*/,""),a:r.querySelector("select").getAttribute("data-ans")}});
      var key=tx(d.querySelector("details.vb-tn p")),notes={};
      key.replace(/(\d)\s+([TF])(?:\s*\(([^)]*)\))?/g,function(m,n,a,w){notes[n]=w||""});
      task(L+" \u00b7 3",3,"Are the sentences true or false?<br>Choose T or F.");
      q.forEach(function(it,m){
        var lab=L+" \u00b7 3 \u00b7 "+(m+1)+" / "+q.length;
        var s=slide(lab,'<span class="tz-tag">Statement '+(m+1)+'</span><p class="tz-q">'+esc(it.t)+'</p><div class="tz-row"><button type="button" class="tz-tf" data-v="T">T<small>True</small></button><button type="button" class="tz-tf" data-v="F">F<small>False</small></button></div><p class="tz-fb"></p><div class="tz-row"><button type="button" class="tz-btn o" data-sa="1">Show answer</button></div>');
        var fb=s.querySelector(".tz-fb");
        function mark(v,final){
          [].forEach.call(s.querySelectorAll(".tz-tf"),function(b){b.classList.remove("ok","no");var bv=b.getAttribute("data-v");if(final&&bv===it.a)b.classList.add("ok");else if(v&&bv===v&&v!==it.a)b.classList.add("no")});
        }
        on(s,".tz-tf",function(b){var v=b.getAttribute("data-v");
          if(v===it.a){mark(v,true);fb.className="tz-fb ok";fb.textContent="\u2713 Correct!"+(notes[m+1]?" "+cap(notes[m+1])+".":"")}
          else{mark(v,false);fb.className="tz-fb no";fb.textContent="\u2717 Not quite \u2014 try again."}});
        on(s,"[data-sa]",function(){mark(null,true);fb.className="tz-fb ok";fb.textContent="Answer: "+(it.a==="T"?"True":"False")+(notes[m+1]?" \u2014 "+cap(notes[m+1])+".":"")});
      });
    }

    function sVocab(){
      var d=ia("vocab"),L=LB+" \u00b7 Vocabulary",secs=d.querySelectorAll("section.lqs");
      task(L+" \u00b7 4",4,"Add three words from the dialogue in exercise 2 to each list.");
      [].slice.call(secs[0].querySelectorAll(".ia-col")).forEach(function(c,m,arr){
        var head=tx(c.querySelector("h4")),given=[].map.call(c.querySelectorAll(".ia-g"),tx),ans=tx(c.querySelector(".ia-ans")).split(/\s*\u00b7\s*/);
        var s=slide(L+" \u00b7 4 \u00b7 "+(m+1)+" / "+arr.length,'<span class="tz-tag">'+esc(head)+'</span><div class="tz-row">'+given.map(function(g){return '<span class="tz-chip st">'+esc(g)+'</span>'}).join("")+'</div><p class="tz-sub">Find 3 more words in the dialogue</p><div class="tz-row tz-slots">'+ans.map(function(a){return '<span class="tz-slot"><i>?</i><b>'+esc(a)+'</b></span>'}).join("")+'</div><div class="tz-row"><button type="button" class="tz-btn o" data-rv="1">Show answers</button></div>');
        on(s,"[data-rv]",function(b){var on_=s.classList.toggle("rv");b.textContent=on_?"Hide answers":"Show answers"});
      });
      var s5=task(L+" \u00b7 5",5,"Work in pairs. How many more words can you add to the lists in three minutes?",'<div class="tz-clock">3:00</div><div class="tz-row"><button type="button" class="tz-btn" data-t="1">\u23f1 Start</button><button type="button" class="tz-btn o" data-t="0">Reset</button></div>');
      var clk=s5.querySelector(".tz-clock"),iv=null,left=180;
      function draw(){clk.textContent=Math.floor(left/60)+":"+("0"+(left%60)).slice(-2);clk.classList.toggle("end",left===0)}
      on(s5,"[data-t]",function(b){clearInterval(iv);iv=null;
        if(b.getAttribute("data-t")==="0"){left=180;draw();return}
        if(left===0)left=180;draw();
        iv=setInterval(function(){if(!s5.classList.contains("on")){clearInterval(iv);iv=null;return}left--;draw();if(left<=0){clearInterval(iv);iv=null}},1000)});
      var pa=tx(secs[1].querySelector("details.vb-tn p")).split(/\s*\u00b7\s*/);
      slide(L+" \u00b7 5 \u00b7 Answers",'<span class="tz-tag">Possible answers</span><div class="tz-two">'+pa.map(function(x){var p=x.split(/:\s*/);return '<div class="tz-card"><b>'+esc(p[0])+'</b><span>'+esc(p[1]||"")+'</span></div>'}).join("")+'</div>');
    }

    function sVb(){
      var d=ia("vb"),L=LB+" \u00b7 Vocabulary Builder",secs=d.querySelectorAll("section.lqs");
      var words=[].map.call(secs[0].querySelectorAll(".row .ia-say"),function(b){return b.getAttribute("data-ia-say")||tx(b)});
      var s=task(L+" \u00b7 1",1,"Match the icons with eight of the sports and hobbies below.");
      var wb=slide(L+" \u00b7 1 \u00b7 Word bank",'<span class="tz-tag">Sports and hobbies \u00b7 page 117</span><div class="tz-row tz-bank">'+words.map(chip).join("")+'</div><p class="tz-sub">Click a word to listen</p>');sayAll(wb);
      var ics=[].slice.call(secs[0].querySelectorAll(".ia-ic"));
      ics.forEach(function(c,m){
        var img=c.querySelector("img"),a=c.querySelector("select").getAttribute("data-ans");
        var e=slide(L+" \u00b7 1 \u00b7 "+(m+1)+" / "+ics.length,'<div class="tz-ico"><span class="tz-n">'+(m+1)+'</span><img src="'+img.getAttribute("src")+'" alt="Icon '+(m+1)+'"></div><button type="button" class="tz-ans-w" data-say="'+esc(a)+'"><span class="tz-ans">'+esc(a)+' \u25b6</span></button><div class="tz-row"><button type="button" class="tz-btn o" data-rv="1">Show answer</button></div>');
        on(e,"[data-rv]",function(b){var t=e.querySelector(".tz-ans"),sh=t.classList.toggle("show");b.textContent=sh?"Hide answer":"Show answer";if(sh)say(a)});
        on(e,".tz-ans-w",function(){say(a)});
      });
      var rows=[].slice.call(secs[1].querySelectorAll("tbody tr")).map(function(tr){var td=tr.children;return{w:tx(td[0]),s:[1,2,3].map(function(k){return td[k].querySelector("input").getAttribute("data-sg")==="1"})}});
      task(L+" \u00b7 2",2,"Which sports and hobbies from exercise 1 can you do \u2026?",'<div class="tz-three"><div class="tz-card"><b>a</b><span>on your own?</span></div><div class="tz-card"><b>b</b><span>at home?</span></div><div class="tz-card"><b>c</b><span>in a team?</span></div></div>');
      var N=Math.ceil(rows.length/6);
      for(var p=0;p<N;p++){(function(p){
        var part=rows.slice(p*6,p*6+6);
        var t=slide(L+" \u00b7 2 \u00b7 "+(p+1)+" / "+N,'<table class="tz-tbl"><thead><tr><th></th><th>a \u00b7 on your own</th><th>b \u00b7 at home</th><th>c \u00b7 in a team</th></tr></thead><tbody>'+part.map(function(r){return '<tr><td><button type="button" class="tz-w" data-say="'+esc(r.w)+'">'+esc(r.w)+'</button></td>'+r.s.map(function(y){return '<td'+(y?' class="y"':'')+'><span>\u2713</span></td>'}).join("")+'</tr>'}).join("")+'</tbody></table><div class="tz-row"><button type="button" class="tz-btn o" data-rv="1">Show suggested answers</button></div>'+(p===N-1?'<p class="tz-sub">Answers are open: many hobbies fit more than one group. Discuss with your partner and give a reason.</p>':''));
        sayAll(t);on(t,"[data-rv]",function(b){var sh=t.classList.toggle("rv");b.textContent=sh?"Hide suggested answers":"Show suggested answers"});
      })(p)}
    }

    function sKey(){
      var d=ia("key"),L=LB+" \u00b7 Key phrases";
      var rows=[].slice.call(d.querySelectorAll(".ia-r")).map(function(r){return{t:tx(r.querySelector("b")),a:r.querySelector("select").getAttribute("data-ans"),dl:!!r.querySelector(".ia-in-d")}});
      var NM={A:"like",B:"OK",C:"don\u2019t like"};
      task(L+" \u00b7 6",6,"Label the phrases A, B or C.<br>Which phrases are in the dialogue?",'<div class="tz-three"><div class="tz-card ca"><b>A</b><span>like</span></div><div class="tz-card cb"><b>B</b><span>OK</span></div><div class="tz-card cc"><b>C</b><span>don\u2019t like</span></div></div>');
      rows.forEach(function(it,m){
        var s=slide(L+" \u00b7 6 \u00b7 "+(m+1)+" / "+rows.length,'<p class="tz-q tz-ph">'+esc(it.t)+'</p><div class="tz-row"><button type="button" class="tz-tf ca" data-v="A">A<small>like</small></button><button type="button" class="tz-tf cb" data-v="B">B<small>OK</small></button><button type="button" class="tz-tf cc" data-v="C">C<small>don\u2019t like</small></button></div><p class="tz-fb"></p><div class="tz-row"><button type="button" class="tz-btn o" data-sa="1">Show answer</button><button type="button" class="tz-btn o" data-say="'+esc(it.t.replace(/\u2026/g,""))+'">\u25b6 Listen</button></div>');
        var fb=s.querySelector(".tz-fb");
        function mark(v,final){[].forEach.call(s.querySelectorAll(".tz-tf"),function(b){b.classList.remove("ok","no");var bv=b.getAttribute("data-v");if(final&&bv===it.a)b.classList.add("ok");else if(v&&bv===v&&v!==it.a)b.classList.add("no")})}
        function tag(){return it.dl?" \u00b7 in the dialogue":""}
        on(s,".tz-tf",function(b){var v=b.getAttribute("data-v");
          if(v===it.a){mark(v,true);fb.className="tz-fb ok";fb.textContent="\u2713 "+it.a+" ("+NM[it.a]+")"+tag()}
          else{mark(v,false);fb.className="tz-fb no";fb.textContent="\u2717 Not quite \u2014 try again."}});
        on(s,"[data-sa]",function(){mark(null,true);fb.className="tz-fb ok";fb.textContent="Answer: "+it.a+" ("+NM[it.a]+")"+tag()});
        sayAll(s);
      });
      var col=function(k){return rows.filter(function(r){return r.a===k}).map(function(r){return '<li>'+esc(r.t)+(r.dl?' <em>\u2605</em>':'')+'</li>'}).join("")};
      slide(L+" \u00b7 Summary",'<span class="tz-tag">Likes and dislikes</span><div class="tz-three tz-sum"><div class="tz-card ca"><b>A \u00b7 like</b><ul>'+col("A")+'</ul></div><div class="tz-card cb"><b>B \u00b7 OK</b><ul>'+col("B")+'</ul></div><div class="tz-card cc"><b>C \u00b7 don\u2019t like</b><ul>'+col("C")+'</ul></div></div><p class="tz-sub">\u2605 = in the dialogue</p>');
    }

    function sSpeak(){
      var d=ia("speak"),L=LB+" \u00b7 Speaking",secs=d.querySelectorAll("section.lqs");
      function bubbles(sec){return [].map.call(sec.querySelectorAll(".flm-sb p.sb"),function(p){return '<p class="tz-bub '+(p.classList.contains("r")?"r":"l")+'">'+esc(tx(p))+'</p>'}).join("")}
      task(L+" \u00b7 7",7,"Work in pairs, taking turns to be A and B.");
      slide(L+" \u00b7 7 \u00b7 Roles",'<div class="tz-two"><div class="tz-card ca"><b>Student A</b><span>Find out your partner\u2019s opinion of school subjects. Put them into groups A, B and C from exercise 6.</span></div><div class="tz-card cc"><b>Student B</b><span>Answer A\u2019s questions using phrases from exercise 6.</span></div></div>');
      slide(L+" \u00b7 7 \u00b7 Model",'<span class="tz-tag">Example</span><div class="tz-bubs">'+bubbles(secs[0])+'</div>');
      var chips=[].map.call(secs[0].querySelectorAll(".row .ia-say"),function(b){return b.getAttribute("data-ia-say")||tx(b)});
      var s=slide(L+" \u00b7 7 \u00b7 Useful answers",'<span class="tz-tag">Useful answers</span><div class="tz-row tz-bank c2">'+chips.map(chip).join("")+'</div><p class="tz-sub">Click a phrase to listen</p>');sayAll(s);
      task(L+" \u00b7 8",8,"Work in pairs.<br>Find three sports or hobbies which you and your partner both like.");
      slide(L+" \u00b7 8 \u00b7 Model",'<span class="tz-tag">Example</span><div class="tz-bubs">'+bubbles(secs[1])+'</div>');
      slide(L+" \u00b7 8 \u00b7 Your turn",'<span class="tz-tag">Your turn</span><p class="tz-sub">We both like \u2026</p><div class="tz-lines"><div><b>1</b><i></i></div><div><b>2</b><i></i></div><div><b>3</b><i></i></div></div>');
    }

    var FN=[sLead,sDlg,sVocab,sVb,sKey,sSpeak];
    LIA.forEach(function(x,j){
      if(only&&x.id!==oo[0])return;
      hero(LB+" \u00b7 Section "+(j+1),x.t,x.s);
      FN[j]();
    });
  }
  function lesLoop(LL,pf,nm){
    var merge=(pf==="ie-"&&!only),SB=(LL[0]&&LL[0].sub)||[];
    if(merge)mk(nm+" \u00b7 Sections",'<div class="pr-hero"><span class="pr-tag">'+nm+' \u00b7 '+SB.length+' sections</span><h1>Pronunciation and everyday English</h1></div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 18px;margin-top:22px;text-align:left">'+SB.map(function(y,j){return '<div style="display:flex;gap:10px;align-items:baseline"><b style="color:var(--c,#e2557a);min-width:1.6em">'+(j+1)+'</b><span><b>'+esc(y[1])+'</b><br><small style="opacity:.7">'+esc(y[2]||"")+'</small></span></div>'}).join("")+'</div>',"pr-title",true);
    LL.forEach(function(x,j){
    if(only&&x.id!==oo[0])return;
    var has=!x.sub&&CONTENT[pf+x.id];
    if(!merge)mk(nm,'<div class="pr-hero"><span class="pr-tag">'+nm+' · Section '+(j+1)+'</span><h1>'+esc(x.t)+'</h1><h2>'+esc(x.s)+'</h2>'+(x.sub||has?'':'<div class="soon">Content will be added here.</div>')+'</div>',"pr-title",true);
    if(x.sub)x.sub.forEach(function(y){if(only&&oo.length>1&&y[0]!==oo[1])return;addSec(pf+x.id+"-"+y[0],pf==="ie-"?y[1]:x.t+" · "+y[0].toUpperCase(),y[1],pf==="ie-"?(y[2]||x.s):x.s)});
    else if(has){if(pf==="1a-"&&x.id==="vocab")mk("Lesson 1A · Vocabulary · Goals",'<h2 class="pr-h">Food and Cooking</h2><p class="pr-sub">Words to talk about what we eat and how we cook it</p><div class="vx-cards"><div class="vx-c"><b>1</b><strong>Food</strong><p>fish and seafood · meat · fruit and vegetables</p></div><div class="vx-c"><b>2</b><strong>Cooking</strong><p>baked · roast · grilled · fried · boiled · steamed</p></div><div class="vx-c"><b>3</b><strong>Phrasal verbs</strong><p>eat out · cut down on · cut out</p></div></div><div class="vx-can"><span>By the end you can</span>talk about food you love and hate · say how you like it cooked · describe food with adjectives</div>',"vx-goal");addSec(pf+x.id,x.t,x.t,x.s)}
  })}
  if(i===0)lesLoop(L1A,"1a-","Lesson 1A");
  if(i===10)lesLoop(L3A,"3a-","Lesson 3A");if(i===11)introLessonA();
  if(!only)lessonSlide(S[1]);if(i===11)lesLoop(LIB,"ib-","Lesson B");
  if(i===0)lesLoop(L1B,"1b-","Lesson 1B");
  if(i===10)lesLoop(L3B,"3b-","Lesson 3B");
  if(!only)lessonSlide(S[2]);if(i===11){lesLoop(LIC,"ic-","Lesson C");if(!only)lessonSlide(S[3]);lesLoop(LID,"id-","Lesson D");if(!only)lessonSlide(S[4]);lesLoop(LIE,"ie-","Lesson E")}

  var ov=document.createElement("div");ov.className="pres";ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Unit "+n+" slides");
  ov.innerHTML='<div class="pr-top"><b class="pr-k"></b><span class="pr-c"></span><button type="button" class="pr-fs" aria-label="Fullscreen" title="Fullscreen">⛶</button><button type="button" class="pr-x" aria-label="Close" title="Close (Esc)">✕</button></div><div class="pr-stage lq"></div><div class="pr-bot"><button type="button" class="pr-p" aria-label="Previous slide">‹</button><div class="pr-bar"><i></i></div><select class="pr-sel" aria-label="Jump to slide"></select><button type="button" class="pr-n" aria-label="Next slide">›</button></div>';
  var stage=ov.querySelector(".pr-stage"),bar=ov.querySelector(".pr-bar"),sel=ov.querySelector(".pr-sel"),pb=ov.querySelector(".pr-p"),nb=ov.querySelector(".pr-n");
  function wrap(e){
    var clip=document.createElement("div"),inn=document.createElement("div");clip.className="pr-clip";inn.className="pr-in";
    while(e.firstChild)inn.appendChild(e.firstChild);
    clip.appendChild(inn);e.appendChild(clip);stage.appendChild(e);
  }
  sl.forEach(function(z){wrap(z[0])});
  document.body.appendChild(ov);document.body.style.overflow="hidden";
  [["quotes",initVocab],["cards",initPron],["lsm",initLs],["rdTabs",initRead],["ltRoot",initListen],["gpRoot",initGp],["spRoot",initSp],["gbA",initGb]].forEach(function(p){
    if(document.getElementById(p[0])){try{p[1]()}catch(e){}}
  });
  try{initListen()}catch(e){}
  try{initGp()}catch(e){}try{initSp()}catch(e){}try{initGb()}catch(e){}
  // === Tách bài tập thành từng câu: 1 slide = 1 câu ===
  [["ltPhotos",null],["ltQd",null],["ltQe",null],["gpItems",null],["gpQ",null],["gbAi",null],["gbBi",null],["gbAi2",null],["gbBi2",null],["adjb",null],["vbq",null],["spItems",null],["quotes","check"],["conv","check2"],["adj",null],["cards","chkP"],["mlist","chkM"],["lsm","lsChk"],["pvs","pvChk"]].forEach(function(p){
    var c=document.getElementById(p[0]);if(!c)return;
    var e=c.closest(".pr-s"),pos=-1;
    sl.forEach(function(z,m){if(z[0]===e)pos=m});
    if(pos<0)return;
    var par=c.parentNode,items=Array.prototype.slice.call(c.children),foot=[],nx=c.nextSibling,label=sl[pos][1],made=[];
    while(nx){if(nx.nodeType===1)foot.push(nx);nx=nx.nextSibling}
    var heads=Array.prototype.slice.call(par.children).filter(function(h){return h.classList.contains("step")||h.classList.contains("bank")});
    items.forEach(function(it,m){
      var lab=label+" · "+(m+1)+" / "+items.length,s=document.createElement("section"),kk=document.createElement("div");
      s.className="card inner pr-s pr-one";kk.className="dk-k";kk.textContent=lab;s.appendChild(kk);
      heads.forEach(function(h){s.appendChild(h.cloneNode(true))});
      s.appendChild(it);
      var fields=Array.prototype.slice.call(it.querySelectorAll("select:not(:disabled),input[type=text]:not([readonly])"));
      if(p[1]&&fields.length){
        var row=document.createElement("div"),bt=document.createElement("button"),fb=document.createElement("span");
        row.className="row";fb.className="pr-fb";row.appendChild(fb);s.appendChild(row);
        var run=function(){
          var g=document.getElementById(p[1]);if(g)g.click();
          var all=fields.every(function(f){return f.value.trim()!==""}),any=fields.some(function(f){return f.value.trim()!==""});
          if(!any)fb.textContent="Choose an answer first.";
          else if(!all)fb.textContent="Fill in all the gaps.";
          else if(fields.every(function(f){return f.classList.contains("ok")}))fb.textContent="✓ Correct!";
          else if(fields.some(function(f){return f.classList.contains("no")}))fb.textContent="✗ Not quite — try again.";
          else{var sc=foot.map(function(x){return x.querySelector(".score")}).filter(Boolean)[0];fb.textContent=sc?sc.textContent:""}
          setTimeout(fit,0);
        };
        it.addEventListener("change",run);
      }
      wrap(s);made.push([s,lab]);
    });
    c.remove();
    var hid=ov.querySelector(".pr-hid")||ov.appendChild(Object.assign(document.createElement("div"),{className:"pr-hid"}));
    foot.forEach(function(f){hid.appendChild(f)});
    Array.prototype.splice.apply(sl,[pos+1,0].concat(made));
  });
  // === Vocabulary Bank: mỗi ảnh + câu hỏi của ảnh đó = 1 slide ===
  ["m1","m2"].forEach(function(id){
    var c=document.getElementById(id);if(!c)return;
    var e=c.closest(".pr-s"),pos=-1;
    sl.forEach(function(z,m){if(z[0]===e)pos=m});
    if(pos<0)return;
    var label=sl[pos][1],imgs=Array.prototype.slice.call(e.querySelectorAll(".vimgs img,img.vcook")),h3=e.querySelector("h3"),st=e.querySelector(".step"),
      hs=Array.prototype.filter.call(c.children,function(x){return x.tagName==="H4"}),gs=Array.prototype.filter.call(c.children,function(x){return x.classList.contains("wgrid")}),foot=[],nx=c.nextSibling,made=[];
    while(nx){if(nx.nodeType===1)foot.push(nx);nx=nx.nextSibling}
    var ng=[],nh=[],ni=[];
    gs.forEach(function(g,m){
      var rows=Array.prototype.slice.call(g.children),np=Math.ceil(rows.length/6),per=Math.ceil(rows.length/np);
      for(var q=0;q<np;q++){
        var gg=g.cloneNode(false),hh=hs[m].cloneNode(true);
        rows.slice(q*per,(q+1)*per).forEach(function(r){gg.appendChild(r)});
        if(np>1)hh.textContent=hs[m].textContent+" · "+(q+1)+"/"+np;
        ng.push(gg);nh.push(hh);ni.push(q?(imgs[m]?imgs[m].cloneNode(true):null):imgs[m]);
      }
    });
    gs=ng;hs=nh;imgs=ni;
    var G2=[],H2=[],I2=[];
    gs.forEach(function(g,m){
      var w=Array.prototype.slice.call(g.children),tot=Math.ceil(w.length/8);
      for(var q=0;q<w.length;q+=8){
        var ng=document.createElement("div");ng.className=g.className;
        w.slice(q,q+8).forEach(function(x){ng.appendChild(x)});
        var hh=hs[m].cloneNode(true);if(tot>1)hh.textContent=hs[m].textContent+" ("+(q/8+1)+"/"+tot+")";
        G2.push(ng);H2.push(hh);I2.push(imgs[m]?(q===0?imgs[m]:imgs[m].cloneNode(true)):null);
      }
    });
    gs=G2;hs=H2;imgs=I2;
    gs.forEach(function(g,m){
      var lab=label+" · "+hs[m].textContent,s=document.createElement("section"),kk=document.createElement("div"),two=document.createElement("div"),r=document.createElement("div");
      s.className="card inner pr-s pr-one";kk.className="dk-k";kk.textContent=lab;s.appendChild(kk);
      if(h3)s.appendChild(h3.cloneNode(true));
      if(st)s.appendChild(st.cloneNode(true));
      two.className="pr-two"+(g.children.length>8?" big":"");
      if(imgs[m])two.appendChild(imgs[m]);
      r.appendChild(hs[m]);r.appendChild(g);
      var fields=Array.prototype.slice.call(g.querySelectorAll("select:not(:disabled)")),row=document.createElement("div"),bt=document.createElement("button"),fb=document.createElement("span");
      row.className="row";fb.className="pr-fb";row.appendChild(fb);r.appendChild(row);
      var run=function(){
        var b=document.querySelector('[data-chk="'+id+'"]');if(b)b.click();
        var ok=fields.filter(function(f){return f.classList.contains("ok")}).length;
        fb.textContent=ok+" / "+fields.length+" correct";
        setTimeout(fit,0);
      };
      g.addEventListener("change",run);
      two.appendChild(r);s.appendChild(two);
      wrap(s);made.push([s,lab]);
    });
    var hid2=ov.querySelector(".pr-hid")||ov.appendChild(Object.assign(document.createElement("div"),{className:"pr-hid"}));
    foot.forEach(function(f){hid2.appendChild(f)});
    e.remove();
    Array.prototype.splice.apply(sl,[pos,1].concat(made));
  });
  // === Reading: bài đọc tách thành slide cỡ thật ===
  (function(){
    var g=document.querySelector(".rd-grid");if(!g)return;
    var e=g.closest(".pr-s"),pos=-1;
    sl.forEach(function(z,m){if(z[0]===e)pos=m});
    if(pos<0)return;
    var base=sl[pos][1],made=[],hidR=ov.querySelector(".pr-hid")||ov.appendChild(Object.assign(document.createElement("div"),{className:"pr-hid"}));
    function mkS(lab,cls){var s=document.createElement("section"),kk=document.createElement("div");s.className="card inner pr-s "+(cls||"pr-one");kk.className="dk-k";kk.textContent=lab;s.appendChild(kk);return s}
    function fin(s,lab){wrap(s);made.push([s,lab])}
    function cc(a,b){return (a||[]).concat(b||[])}
    var det=g.querySelector(".rd-art details"),ttl=det.querySelector("summary").textContent,
      kids=Array.prototype.slice.call(det.children).filter(function(k){return k.tagName!=="SUMMARY"}),gr=[[]];
    kids.forEach(function(k){if(k.tagName==="H4")gr.push([]);gr[gr.length-1].push(k)});
    [gr[0],cc(gr[1],gr[2]),cc(gr[3],gr[4]),cc(gr[5],gr[6])].forEach(function(pt,m){
      if(!pt.length)return;
      var lab=base+" · Article "+(m+1)+" / 4",s=mkS(lab,"pr-art"),h=document.createElement("h3");
      h.textContent=ttl;s.appendChild(h);
      if(m===0){
        var two=document.createElement("div"),r=document.createElement("div");two.className="pr-two";
        pt.forEach(function(k){if(k.tagName==="IMG")two.appendChild(k);else r.appendChild(k)});
        two.appendChild(r);s.appendChild(two);
      }else pt.forEach(function(k){s.appendChild(k)});
      fin(s,lab);
    });
    var P={};
    Array.prototype.slice.call(g.querySelectorAll("#rdPanels>[data-p]")).forEach(function(p){P[p.dataset.p]=p});
    function stepOf(p){return p.querySelector(".step")}
    if(P.a){
      var sa=mkS(base+" · A"),rw=document.createElement("div");rw.className="pr-rows";
      sa.appendChild(stepOf(P.a));
      Array.prototype.slice.call(P.a.querySelectorAll(".rd-r")).forEach(function(r){rw.appendChild(r)});
      sa.appendChild(rw);fin(sa,base+" · A");
    }
    if(P.b){
      var sb=mkS(base+" · B"),tb=P.b.querySelector("textarea");
      sb.appendChild(stepOf(P.b));if(tb){tb.rows=6;sb.appendChild(tb)}fin(sb,base+" · B");
    }
    if(P.c){
      var stc=stepOf(P.c),qc=Array.prototype.slice.call(P.c.querySelectorAll(".rd-q")),
        A=Array.prototype.slice.call(P.c.querySelectorAll(".ans>div")).map(function(d){return d.innerHTML});
      qc.forEach(function(q,m){
        var lab=base+" · C · "+(m+1)+" / "+qc.length,s=mkS(lab),row=document.createElement("div"),bt=document.createElement("button"),box=document.createElement("div");
        s.appendChild(stc.cloneNode(true));s.appendChild(q);
        row.className="row";bt.type="button";bt.className="btn-o";bt.textContent="Show answer";row.appendChild(bt);s.appendChild(row);
        box.className="pr-ans";box.style.display="none";box.innerHTML=A[m]||"";s.appendChild(box);
        bt.onclick=function(){var on=box.style.display==="none";box.style.display=on?"block":"none";bt.textContent=on?"Hide answer":"Show answer";setTimeout(fit,0)};
        fin(s,lab);
      });
      Array.prototype.slice.call(P.c.querySelectorAll(".row,.ans")).forEach(function(x){hidR.appendChild(x)});
    }
    if(P.d){
      var std=stepOf(P.d),bodyD=document.getElementById("rdBody"),itd=Array.prototype.slice.call(bodyD.children);
      itd.forEach(function(it,m){
        var lab=base+" · D · "+(m+1)+" / "+itd.length,s=mkS(lab),row=document.createElement("div"),fb=document.createElement("span"),inp=it.querySelector("input"),se=it.querySelector("select");
        s.appendChild(std.cloneNode(true));s.appendChild(it);
        row.className="row";fb.className="pr-fb";row.appendChild(fb);s.appendChild(row);
        it.addEventListener("change",function(){
          var b=document.getElementById("rdChk");if(b)b.click();
          if(!inp.value.trim()||!se.value)fb.textContent="Write the word and choose a group.";
          else if(inp.classList.contains("ok")&&se.classList.contains("ok"))fb.textContent="✓ Correct!";
          else fb.textContent="✗ Not quite — try again.";
          setTimeout(fit,0);
        });
        fin(s,lab);
      });
      Array.prototype.slice.call(P.d.querySelectorAll(".row")).forEach(function(x){hidR.appendChild(x)});
    }
    if(P.e){
      var ste=stepOf(P.e),qe=Array.prototype.slice.call(P.e.querySelectorAll(".rd-q"));
      qe.forEach(function(q,m){
        var lab=base+" · E · "+(m+1)+" / "+qe.length,s=mkS(lab);
        s.appendChild(ste.cloneNode(true));s.appendChild(q);fin(s,lab);
      });
    }
    e.remove();
    Array.prototype.splice.apply(sl,[pos,1].concat(made));
  })();
  // === 1B Reading: tách thành slide như 1A (không cuộn) ===
  (function(){
    var pos=-1;
    sl.forEach(function(z,m){if(pos<0&&z[0].querySelector(".br-art"))pos=m});
    if(pos<0)return;
    var e=sl[pos][0],base=sl[pos][1],made=[];
    function mkS(lab,cls){var s=document.createElement("section"),kk=document.createElement("div");s.className="card inner pr-s "+(cls||"pr-one");kk.className="dk-k";kk.textContent=lab;s.appendChild(kk);return s}
    function fin(s,lab){wrap(s);made.push([s,lab])}
    var steps=e.querySelectorAll(".step"),stC=steps[0],stD=steps[1],art=e.querySelector(".br-art"),
      hero=art.querySelector(".br-hero"),tt=art.querySelector(".br-t"),reas=e.querySelector(".br-re"),vocab=null,intro=null,G=[],cur=null;
    if(!stC||!stD||!hero||!tt||!reas)return;
    var ttl=tt.textContent,nC=null,nD=null,nK=null;
    function addNotes(s,ds,row){
      var okd=ds.filter(Boolean);if(!okd.length)return;
      var bt=document.createElement("button"),box=document.createElement("div");
      bt.type="button";bt.className="btn-o";bt.textContent="Teacher\u2019s notes";
      box.className="vb-tn";box.style.display="none";
      okd.forEach(function(d){Array.prototype.slice.call(d.children).filter(function(k){return k.tagName!=="SUMMARY"}).forEach(function(k){box.appendChild(k.cloneNode(true))})});
      bt.onclick=function(){var on=box.style.display==="none";box.style.display=on?"block":"none";bt.classList.toggle("on",on);setTimeout(fit,0)};
      if(!row){row=document.createElement("div");row.className="row";s.appendChild(row)}
      row.appendChild(bt);s.appendChild(box);
    }
    Array.prototype.forEach.call(e.querySelectorAll("details"),function(d){var sm=d.querySelector("summary");if(!sm)return;var tx=sm.textContent.trim();if(/^Vocabulary/.test(tx))vocab=d;else if(/^Teacher.*c$/.test(tx))nC=d;else if(/^Teacher.*d$/.test(tx))nD=d;else if(/^Answer key/.test(tx))nK=d});
    Array.prototype.slice.call(art.children).forEach(function(k){
      if(k.tagName==="H5"){cur={h:k,p:null};G.push(cur)}
      else if(k.tagName==="P"){if(cur){if(!cur.p)cur.p=k}else if(!intro)intro=k}
    });
    if(G.length<4||!G[0].p||!G[1].p||!G[2].p||!G[3].p)return;
    function h3(){var h=document.createElement("h3");h.textContent=ttl;return h}
    function blanked(p){var c=p.cloneNode(true);Array.prototype.forEach.call(c.querySelectorAll("select"),function(s){var b=document.createElement("span");b.className="br-blank";s.parentNode.replaceChild(b,s)});return c}
    function AL(i){return base+" · Article "+i+" / 5"}
    // C · slide 1: hướng dẫn + ảnh
    var s1=mkS(AL(1),"pr-art br-hs");
    s1.appendChild(stC.cloneNode(true));s1.appendChild(h3());s1.appendChild(hero);addNotes(s1,[nC]);fin(s1,AL(1));
    // Từ vựng
    if(vocab){
      var ul=vocab.querySelector("ul");
      if(ul){var sv=mkS(base+" · Vocabulary","pr-one"),hh=document.createElement("h3");hh.textContent="Vocabulary help";sv.appendChild(hh);ul.className="br-voc";ul.removeAttribute("style");sv.appendChild(ul);fin(sv,base+" · Vocabulary")}
    }
    // C · 4 slide bài báo (gap để trống)
    G.forEach(function(g,m){
      var lab=AL(m+2),s=mkS(lab,"pr-art");
      s.appendChild(h3());
      if(m===0&&intro)s.appendChild(blanked(intro));
      s.appendChild(g.h.cloneNode(true));s.appendChild(blanked(g.p));fin(s,lab);
    });
    // D · 4 slide: đoạn văn + danh sách lý do A–H (bấm lý do để điền vào ô trống)
    var R=Array.prototype.map.call(reas.querySelectorAll("li"),function(li){return [li.querySelector("b").textContent.trim(),li.querySelector("span").textContent.trim()]});
    var dBase=base.replace(/ · C$/," · D");
    G.forEach(function(g,m){
      var lab=dBase+" · "+(m+1)+" / "+G.length,s=mkS(lab,"br-d");
      s.appendChild(stD.cloneNode(true));
      var two=document.createElement("div"),Lc=document.createElement("div"),Rc=document.createElement("div");
      two.className="br-dtwo";Lc.className="br-dl";Rc.className="bd-re";
      Array.prototype.forEach.call(g.p.querySelectorAll("select"),function(sel){
        var b=document.createElement("button");b.type="button";b.className="bd-gap";b.dataset.k=sel.dataset.k;
        if(sel.dataset.fixed){b.classList.add("fx");b.textContent=sel.dataset.k}else b.textContent="\u00a0";
        sel.parentNode.replaceChild(b,sel);
      });
      Lc.appendChild(g.h);Lc.appendChild(g.p);
      var gaps=Array.prototype.slice.call(g.p.querySelectorAll(".bd-gap:not(.fx)")),fx=g.p.querySelector(".bd-gap.fx"),act=gaps[0]||null,rb=[];
      R.forEach(function(r){
        var b=document.createElement("button"),sp=document.createElement("span"),bb=document.createElement("b");
        b.type="button";b.className="bd-rb";b.dataset.l=r[0];bb.textContent=r[0];sp.textContent=r[1];b.appendChild(bb);b.appendChild(sp);
        if(fx&&fx.dataset.k===r[0])b.classList.add("ex");
        Rc.appendChild(b);rb.push(b);
      });
      two.appendChild(Lc);two.appendChild(Rc);s.appendChild(two);
      var row=document.createElement("div"),sc;
      row.className="row";
      row.innerHTML='<button class="btn" type="button" data-bd="chk">Check</button><button class="btn-o" type="button" data-bd="show">Show answers</button><button class="btn-o" type="button" data-bd="rst">Reset</button><span class="score"></span>';
      sc=row.querySelector(".score");s.appendChild(row);
      function setAct(x){gaps.forEach(function(y){y.classList.toggle("act",y===x)});act=x}
      function nextEmpty(){return gaps.filter(function(y){return !y.dataset.v})[0]||null}
      function mark(){var used={};gaps.forEach(function(y){if(y.dataset.v)used[y.dataset.v]=1});rb.forEach(function(b){b.classList.toggle("used",!!used[b.dataset.l])})}
      gaps.forEach(function(x){x.onclick=function(){
        if(x.dataset.v){x.dataset.v="";x.textContent="\u00a0"}
        x.classList.remove("ok","no");setAct(x);mark()}});
      rb.forEach(function(b){b.onclick=function(){
        if(!act)act=nextEmpty();
        if(!act)return;
        act.dataset.v=b.dataset.l;act.textContent=b.dataset.l;act.classList.remove("ok","no");
        setAct(nextEmpty());mark();setTimeout(fit,0)}});
      row.addEventListener("click",function(ev){
        var t=ev.target.closest&&ev.target.closest("[data-bd]");if(!t)return;
        var md=t.dataset.bd,ok=0;
        gaps.forEach(function(x){
          x.classList.remove("ok","no");
          if(md==="rst"){x.dataset.v="";x.textContent="\u00a0"}
          else if(md==="show"){x.dataset.v=x.dataset.k;x.textContent=x.dataset.k;x.classList.add("ok");ok++}
          else if(x.dataset.v===x.dataset.k){x.classList.add("ok");ok++}
          else if(x.dataset.v)x.classList.add("no");
        });
        setAct(md==="rst"?(gaps[0]||null):null);
        sc.textContent=md==="rst"?"":(md==="show"?"Answers shown":ok+" / "+gaps.length);
        mark();setTimeout(fit,0);
      });
      setAct(act);
      addNotes(s,[nD,nK],row);
      fin(s,lab);
    });
    e.remove();
    Array.prototype.splice.apply(sl,[pos,1].concat(made));
  })();
  // === 1B Listening & Speaking: c tách từng câu + audioscript, có nút Teacher's notes ===
  (function(){
    function mkS(lab,cls){var s=document.createElement("section"),kk=document.createElement("div");s.className="card inner pr-s "+(cls||"pr-one");kk.className="dk-k";kk.textContent=lab;s.appendChild(kk);return s}
    function fin(s,lab,at){wrap(s);made.push([s,lab])}
    var made;
    function find(sel){var p=-1;sl.forEach(function(z,m){if(p<0&&(z[0].matches(sel)||z[0].querySelector(sel)))p=m});return p}
    function addNotes(s,ds){
      var okd=ds.filter(Boolean);if(!okd.length)return;
      var row=document.createElement("div"),bt=document.createElement("button"),box=document.createElement("div");
      var ex=s.querySelector(".lt-ans .row");if(ex)row=ex;else row.className="row";bt.type="button";bt.className="btn-o";bt.textContent="Teacher\u2019s notes";
      box.className="vb-tn";box.style.display="none";
      okd.forEach(function(d){Array.prototype.slice.call(d.children).filter(function(k){return k.tagName!=="SUMMARY"}).forEach(function(k){box.appendChild(k.cloneNode(true))})});
      bt.onclick=function(){var on=box.style.display==="none";box.style.display=on?"block":"none";bt.classList.toggle("on",on);setTimeout(fit,0)};
      row.appendChild(bt);if(!ex)s.appendChild(row);s.appendChild(box);
    }
    function noteOf(e){var r=null;Array.prototype.forEach.call(e.querySelectorAll("details.vb-tn"),function(d){var sm=d.querySelector("summary");if(sm&&/^Teacher/.test(sm.textContent.trim()))r=d});return r}
    // c: mỗi câu hỏi 1 slide
    var pos=find("#lsbQ");
    if(pos>=0){
      var e=sl[pos][0],base=sl[pos][1],q=e.querySelector("#lsbQ"),st=e.querySelector(".step"),nt=noteOf(e),items=Array.prototype.slice.call(q.children);
      made=[];
      items.forEach(function(it,m){
        var lab=base+" \u00b7 "+(m+1)+" / "+items.length,s=mkS(lab,"pr-one lsb-q");
        if(st)s.appendChild(st.cloneNode(true));
        s.appendChild(it);addNotes(s,[nt]);fin(s,lab);
      });
      e.remove();Array.prototype.splice.apply(sl,[pos,1].concat(made));
    }
    // audioscript: mỗi người 1 slide
    pos=find(".lsb-as");
    if(pos>=0){
      var e2=sl[pos][0],b2=sl[pos][1],ds=Array.prototype.slice.call(e2.querySelectorAll("details.vb-as")),lg=e2.querySelector(".as-lg");
      made=[];
      ds.forEach(function(d,m){
        var body=d.querySelector(".as-body"),bt=d.querySelector("button[data-ashl]"),ps=body?Array.prototype.slice.call(body.children):[];
        ps.forEach(function(pp,n){
          var lab="Audioscript 1.25 \u00b7 "+(d.dataset.who||(m+1))+" \u00b7 "+(n+1)+" / "+ps.length,s=mkS(lab,"pr-one lsb-asl"),w=document.createElement("div"),h=document.createElement("h3"),bd=document.createElement("div");
          h.textContent="Check the audioscript \u2013 "+(d.dataset.who||"");s.appendChild(h);
          w.className="vb-as";
          if(lg)w.appendChild(lg.cloneNode(true));
          if(bt)w.appendChild(bt.cloneNode(true));
          bd.className="as-body";bd.appendChild(pp);w.appendChild(bd);
          s.appendChild(w);fin(s,lab);
        });
      });
      e2.remove();Array.prototype.splice.apply(sl,[pos,1].concat(made));
    }
  })();
  // === 1B Writing: Teacher's notes thành nút + khung nổi (không làm slide dài ra) ===
  (function(){
    sl.forEach(function(z){
      var e=z[0];if(!e.classList.contains("wr-sec"))return;
      var inn=e.querySelector(".pr-in"),ds=Array.prototype.slice.call(e.querySelectorAll("details.vb-tn"));
      if(!inn||!ds.length)return;
      var box=document.createElement("div"),row=document.createElement("div"),bt=document.createElement("button");
      box.className="wr-nbox";
      ds.forEach(function(d){
        var sm=d.querySelector("summary"),h=document.createElement("h4");
        h.textContent=sm?sm.textContent:"";box.appendChild(h);
        Array.prototype.slice.call(d.children).filter(function(k){return k.tagName!=="SUMMARY"}).forEach(function(k){box.appendChild(k.cloneNode(true))});
        d.remove();
      });
      row.className="row";bt.type="button";bt.className="btn-o wr-nbtn";bt.textContent="Teacher\u2019s notes";
      bt.onclick=function(){var on=box.style.display!=="block";box.style.display=on?"block":"none";bt.classList.toggle("on",on)};
      row.appendChild(bt);inn.appendChild(row);e.appendChild(box);
    });
  })();
  (function(){var a=-1,b=sl.length,m,e;for(m=0;m<sl.length;m++){e=sl[m][0];if(!e.classList.contains("pr-title"))continue;if(a<0){if(/Lesson 1A · Section 1(?!\d)/.test(e.textContent))a=m}else{b=m;break}}if(a<0)return;mk("Lesson 1A · Vocabulary · Recap",'<h2 class="pr-h">Quick recap</h2><p class="pr-sub">Say it to your partner</p><div class="vx-say"><div><b>1</b><span>I love … but I hate …</span></div><div><b>2</b><span>I prefer chicken … (roast / grilled / fried)</span></div><div><b>3</b><span>I eat out … / I am trying to cut down on …</span></div><div><b>4</b><span>I like food that is … (fresh / spicy / low-fat / plain)</span></div></div>',"vx-rec");var z=sl.pop();wrap(z[0]);sl.splice(b,0,z);b++;for(m=a;m<b;m++){var s=sl[m][0];s.classList.add("vx");Array.prototype.forEach.call(s.querySelectorAll("details.vb-tn"),function(d){var sm=d.querySelector("summary"),tx=sm?sm.textContent.trim():"";if(/^(Vocabulary notes|Teacher|Extra support)/i.test(tx)){d.classList.add("vx-hide");d.removeAttribute("open")}})}})();
  sl.forEach(function(z,j){var o=document.createElement("option");o.value=j;o.textContent=(j+1)+". "+z[1];sel.appendChild(o)});
  var k=0;
  function rescale(){stage.style.setProperty("--ps",Math.min(stage.clientWidth/1280,stage.clientHeight/720))}
  function fit(){
    rescale();
    var e=sl[k][0],clip=e.firstChild,inn=clip.firstChild,cs=getComputedStyle(e);
    var avail=e.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-2,s=1.4,h;
    clip.style.overflowY="hidden";
    for(var t=0;t<14;t++){
      inn.style.transform=s!==1?"scale("+s+")":"";inn.style.width=(100/s)+"%";
      h=inn.offsetHeight;
      if(h*s<=avail||s<=0.5)break;
      s=Math.max(0.5,Math.min(s-0.04,avail/h*0.99));
    }
    if(h*s>avail){clip.style.height=avail+"px";clip.style.overflowY="auto"}else clip.style.height=Math.ceil(h*s)+"px";
  }
  function show(j){
    k=Math.max(0,Math.min(sl.length-1,j));
    sl.forEach(function(z,m){z[0].classList.toggle("on",m===k)});
    ov.querySelector(".pr-k").textContent=sl[k][1]||"Unit "+n;
    ov.querySelector(".pr-c").textContent=(k+1)+" / "+sl.length;
    bar.firstChild.style.width=((k+1)/sl.length*100)+"%";sel.value=k;
    pb.disabled=k===0;nb.disabled=k===sl.length-1;
    fit();
  }
  function close(){
    document.removeEventListener("keydown",kd,true);window.removeEventListener("resize",fit);window.removeEventListener("hashchange",close);
    ov.remove();document.body.style.overflow="";PRS=null;
    try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}
    if(!lib.hidden){if(only)sec=keepSec;unitView()}
  }
  function kd(e){
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    var typing=/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName);
    if(e.key==="Escape"&&!document.fullscreenElement){e.stopImmediatePropagation();close();return}
    if(typing)return;
    var d=e.key==="ArrowRight"||e.key==="PageDown"?1:e.key==="ArrowLeft"||e.key==="PageUp"?-1:0;
    if(d){e.preventDefault();e.stopImmediatePropagation();show(k+d)}
    else if(e.key==="Home"){show(0)}else if(e.key==="End"){show(sl.length-1)}
  }
  pb.onclick=function(){show(k-1)};nb.onclick=function(){show(k+1)};
  sel.onchange=function(){show(+sel.value);sel.blur()};
  bar.onclick=function(e){var r=bar.getBoundingClientRect();show(Math.floor((e.clientX-r.left)/r.width*sl.length))};
  ov.querySelector(".pr-x").onclick=close;
  ov.querySelector(".pr-fs").onclick=function(){try{var r=document.fullscreenElement?document.exitFullscreen():ov.requestFullscreen();if(r&&r.catch)r.catch(function(){})}catch(e){}};
  stage.addEventListener("click",function(){setTimeout(fit,60)});
  stage.addEventListener("change",function(){setTimeout(fit,60)});
  stage.addEventListener("load",fit,true);
  var tx=null;
  stage.addEventListener("touchstart",function(e){tx=/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)?null:e.touches[0].clientX},{passive:true});
  stage.addEventListener("touchend",function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>70)show(k+(dx<0?1:-1))});
  document.addEventListener("keydown",kd,true);window.addEventListener("resize",fit);window.addEventListener("hashchange",close);
  PRS={close:close};show(0);
}
function UM11(){return ""}

route();

})();

;

(function(){var C=5,q=0;
function idx(s){var b=s.querySelector('.step b.l');if(b){var c=b.textContent.trim().toLowerCase(),n=parseInt(c,10);if(!isNaN(n))return (n-1+C*20)%C;if(c)return (c.charCodeAt(0)-97+C*20)%C}return null}
function chips(){document.querySelectorAll('.lq select:not([data-chips]),.pres .pr-s select:not([data-chips])').forEach(function(s){var sc=s.closest('section'),typed=sc&&sc.querySelector('.bank');if(!typed&&!s.closest('.pres'))return;s.dataset.chips=1;if(typed){var w=document.createElement('span');w.className='chips-sel';w.dataset.typed=1;var inp=document.createElement('input');inp.type='text';inp.className='gap-in';inp.placeholder='type here';inp.autocomplete='off';inp.spellcheck=false;inp.oninput=function(){var v=inp.value.trim().toLowerCase(),m='';Array.prototype.forEach.call(s.options,function(o){if(o.value!==''&&o.textContent.trim().toLowerCase()===v)m=o.value});inp.dataset.m=m?'1':'';s.value=m;s.dispatchEvent(new Event('change',{bubbles:true}));sync()};w.appendChild(inp);s.insertAdjacentElement('afterend',w);return}var box=document.createElement('div');box.className='chips-sel';Array.prototype.forEach.call(s.options,function(o){if(o.value==='')return;var b=document.createElement('button');b.type='button';b.textContent=o.textContent.replace(/\s+/g,' ').trim();b.dataset.v=o.value;b.onclick=function(){if(s.disabled)return;s.value=(s.value===o.value)?'':o.value;s.dispatchEvent(new Event('change',{bubbles:true}));sync()};box.appendChild(b)});s.insertAdjacentElement('afterend',box);if(Array.prototype.every.call(box.children,function(b){return b.textContent.length<=3}))box.dataset.short=1})}
function sync(){document.querySelectorAll('.chips-sel').forEach(function(box){var s=box.previousElementSibling;if(!s||s.tagName!=='SELECT')return;box.className='chips-sel'+(s.classList.contains('ok')?' ok':'')+(s.classList.contains('no')?' no':'')+(s.disabled?' dis':'');var ti=box.querySelector('input.gap-in');if(ti){if(s.value!==''){var oo=s.options[s.selectedIndex];if(oo&&ti.value.trim().toLowerCase()!==oo.textContent.trim().toLowerCase())ti.value=oo.textContent.trim();ti.dataset.m='1'}else if(ti.dataset.m==='1'){ti.value='';ti.dataset.m=''}ti.disabled=s.disabled;return}Array.prototype.forEach.call(box.children,function(b){b.classList.toggle('on',s.value===b.dataset.v)})})}
document.addEventListener('click',function(){setTimeout(sync,0)},true);
function scan(){q=0;document.querySelectorAll('.lq .lqs:not(.mag),.pres .pr-s:not(.mag):not(.pr-title)').forEach(function(s,i){var k=idx(s);if(k===null)k=i%C;s.classList.add('mag','k'+k)});chips();sync()}
try{new MutationObserver(function(){if(!q){q=1;requestAnimationFrame(scan)}}).observe(document.body,{childList:true,subtree:true});scan()}catch(e){}
})();

;

(function(){function norm(s){return String(s||'').replace(/[\s%]/g,'').toLowerCase()}
document.addEventListener('click',function(e){var pb=e.target.closest&&e.target.closest('[data-pos]');if(pb){Array.prototype.forEach.call(pb.parentNode.children,function(c){c.classList.remove('on')});pb.classList.add('on');return}
  var t=e.target.closest&&e.target.closest('[data-br]');if(!t)return;var box=t.closest('.br-box');if(!box)return;var m=t.dataset.br,ok=0,n=0;
  Array.prototype.forEach.call(box.querySelectorAll('select[data-k]'),function(x){if(x.dataset.fixed)return;n++;
    if(m==='rst'){x.value='';x.classList.remove('ok','no')}
    else if(m==='show'){x.value=x.dataset.k;x.classList.remove('no');x.classList.add('ok');ok++}
    else{x.classList.remove('ok','no');if(x.value===x.dataset.k){x.classList.add('ok');ok++}else if(x.value){x.classList.add('no')}}});
  var o=t.parentNode.querySelector('.br-score');if(o)o.textContent=m==='rst'?'':(m==='show'?'Answers shown':ok+' / '+n)});
document.addEventListener('change',function(e){var x=e.target;if(x.matches&&x.matches('.br-box select'))x.classList.remove('ok','no')});
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.ws-syl,[data-ws]');if(!t)return;var root=t.closest('.lq')||document;
  if(t.classList.contains('ws-syl')){var w=t.parentNode;Array.prototype.forEach.call(w.children,function(c){c.classList.remove('on')});t.classList.add('on');w.classList.remove('ok','no');return}
  var m=t.dataset.ws,ok=0,ws=Array.prototype.slice.call(root.querySelectorAll('.ws-w'));
  ws.forEach(function(w){var k=+w.dataset.k,ch=Array.prototype.slice.call(w.children),sel=ch.findIndex(function(c){return c.classList.contains('on')});
    if(m==='rst'){ch.forEach(function(c){c.classList.remove('on')});w.classList.remove('ok','no')}
    else if(m==='show'){ch.forEach(function(c,i){c.classList.toggle('on',i===k)});w.classList.remove('no');w.classList.add('ok');ok++}
    else{w.classList.remove('ok','no');if(sel===k){w.classList.add('ok');ok++}else if(sel>=0){w.classList.add('no')}}});
  var o=root.querySelector('.ws-score');if(o)o.textContent=m==='rst'?'':(m==='show'?'Answers shown':ok+' / '+ws.length)});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-fam]');if(!b)return;var k=b.dataset.fam,root=b.closest('section')||document;
if(k==='audio'){var a=b.closest('.audio').querySelector('audio'),f=document.createElement('input');f.type='file';f.accept='audio/*';f.onchange=function(){if(f.files[0]){a.src=URL.createObjectURL(f.files[0]);a.play&&a.play().catch(function(){})}};f.click();return}
var gs=root.querySelectorAll('.mf .gap'),sc=root.querySelector('.fam-score');
if(k==='check'){var n=0;gs.forEach(function(g){var r=norm(g.value)===norm(g.dataset.ans);if(r)n++;g.classList.toggle('ok',r);g.classList.toggle('no',!r&&g.value.trim()!=='')});if(sc)sc.textContent=n+' / '+gs.length+' correct'}
else if(k==='reset'){gs.forEach(function(g){g.value='';g.classList.remove('ok','no')});if(sc)sc.textContent=''}
else if(k==='show'){gs.forEach(function(g){g.value=g.dataset.ans;g.classList.add('ok');g.classList.remove('no')});if(sc)sc.textContent=''}
});})();

;

(function(){
function rowSel(r,v,show){var bs=r.querySelectorAll("[data-vp]");bs.forEach(function(b){b.classList.toggle("on",b.dataset.vp===v);b.classList.remove("ok","no")});r.dataset.sel=v||""; r.querySelector(".vp-res").textContent=show?r.dataset.w:""}
document.addEventListener("click",function(e){
  var t=e.target;if(!t.closest)return;
  var b=t.closest("[data-vp]");
  if(b){var r=b.closest(".vp-r");if(r.dataset.ex)return;rowSel(r,b.dataset.vp,false);return}
  var c=t.closest("[data-vpc]");
  if(c){var root=c.closest(".vpx")||document,rows=Array.prototype.slice.call(root.querySelectorAll(".vp-r:not(.ex)")),sc=root.querySelector(".score"),k=c.dataset.vpc;
    if(k==="chk"){var n=0;rows.forEach(function(r){var s=r.dataset.sel;if(!s)return;var ok=s===r.dataset.k,sb=r.querySelector('[data-vp="'+s+'"]');sb.classList.remove("on");sb.classList.add(ok?"ok":"no");r.querySelector(".vp-res").textContent=ok?r.dataset.w:"";if(ok)n++});sc.textContent=n+" / "+rows.length+" correct"}
    else if(k==="show"){rows.forEach(function(r){rowSel(r,r.dataset.k,true);r.querySelector('[data-vp="'+r.dataset.k+'"]').classList.add("ok");r.querySelector('[data-vp="'+r.dataset.k+'"]').classList.remove("on")});sc.textContent="Answers shown"}
    else{rows.forEach(function(r){rowSel(r,"",false)});sc.textContent=""}
    return}
  var w=t.closest(".vb-w");if(w){w.classList.toggle("pos");return}
  var sy=t.closest("[data-say]");if(sy){try{var u=new SpeechSynthesisUtterance(sy.dataset.say);u.lang="en-GB";u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(x){}}
});
})();

;

(function(){
function ok(e){e.classList.add("ok");e.classList.remove("no")}
document.addEventListener("click",function(e){
  var t=e.target;if(!t.closest)return;
  var b=t.closest("[data-show]");
  if(b){var id=b.dataset.show,sc=b.closest(".pr-s")||document.getElementById(id)||document,sc2=document.getElementById(id);
    var sel=(b.closest(".pr-s")?sc:(sc2||sc)).querySelectorAll("select[data-ans]");
    sel.forEach(function(x){if(!x.disabled){x.value=x.dataset.ans;ok(x)}});
    var out=document.getElementById({quotes:"score",m1:"s_m1",m2:"s_m2",pvs:"s_pv"}[id]);if(out)out.textContent="Answers shown";return}
  b=t.closest("[data-showpa]");
  if(b){var sc=b.closest(".pr-s")||document;sc.querySelectorAll(".vb-pa").forEach(function(x){x.hidden=false});return}
  b=t.closest("[data-showkey]");
  if(b){var sc=b.closest(".pr-s")||document,ins=sc.querySelectorAll("#conv input,.conv input");
    ins.forEach(function(x,k){var a=window.EF1A_KEY&&window.EF1A_KEY[k];if(a&&!x.readOnly){x.value=a.split("|")[0];ok(x)}});
    var o=sc.querySelector("#score2")||document.getElementById("score2");if(o)o.textContent="Answers shown"}
});
})();

;

document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-showp]");if(!b)return;
  var sc=b.closest(".pr-s")||document,id=b.dataset.showp;
  if(id==="cards"){sc.querySelectorAll("#cards input,.cd input").forEach(function(x,k){var w=(window.EF_PW||[])[k];if(w&&!x.readOnly){x.value=w;x.classList.add("ok");x.classList.remove("no")}});var o=document.getElementById("scP");if(o)o.textContent="Answers shown"}
  else{sc.querySelectorAll("#mlist select,.mrow select").forEach(function(x){x.value=x.dataset.ans;x.classList.add("ok");x.classList.remove("no")});var o=document.getElementById("scM");if(o)o.textContent="Answers shown"}
});

;

document.addEventListener("click",function(e){
  var t=e.target;if(!t.closest)return;
  var b=t.closest("[data-showls]");
  if(b){var sc=b.closest(".pr-s")||document;sc.querySelectorAll("#lsm select,.mrow select").forEach(function(x){if(x.disabled)return;var n=x.parentNode.firstChild&&x.parentNode.firstChild.textContent.trim(),k=window.EF_LSKEY&&window.EF_LSKEY[n];if(k){x.value=k;x.classList.add("ok");x.classList.remove("no")}});var o=document.getElementById("lsSc");if(o)o.textContent="Answers shown";return}
  b=t.closest("[data-ashl]");
  if(b){var d=b.closest(".vb-as"),sc=b.closest("section")||document;(d?[d]:Array.prototype.slice.call(sc.querySelectorAll(".vb-as"))).forEach(function(x){x.classList.toggle("off")})}
});

;

(function(){
var HW=["","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
var MW={5:"five",10:"ten",20:"twenty",25:"twenty-five"};
var DG={0:"",5:"oh five",10:"ten",15:"fifteen",20:"twenty",25:"twenty-five",30:"thirty",35:"thirty-five",40:"forty",45:"forty-five",50:"fifty",55:"fifty-five"};
function clk(root){
  var h=+root.querySelector('[data-clk="h"]').value,m=+root.querySelector('[data-clk="m"]').value,nx=h%12+1,w1,w2;
  w1=m===0?HW[h]+" o’clock":HW[h]+" "+DG[m];
  if(m===0)w2=HW[h]+" o’clock";else if(m===15)w2="a quarter past "+HW[h];else if(m===30)w2="half past "+HW[h];else if(m===45)w2="a quarter to "+HW[nx];
  else if(m<30)w2=MW[m]+" past "+HW[h];else w2=MW[60-m]+" to "+HW[nx];
  root.querySelector(".clk-1").textContent=w1;root.querySelector(".clk-2").textContent=w2;
  var b=root.querySelectorAll(".vb-say");b[0].dataset.say=w1;b[1].dataset.say=w2;
  root.querySelector(".clk-h").setAttribute("transform","rotate("+((h%12)*30+m*.5)+" 60 60)");
  root.querySelector(".clk-m").setAttribute("transform","rotate("+(m*6)+" 60 60)");
}
document.addEventListener("change",function(e){
  var t=e.target;if(!t.closest)return;
  var c=t.closest(".clk");if(c&&t.dataset.clk){clk(c);return}
  var k=t.closest(".rd-chks");if(k){var box=k.parentNode,n=k.querySelectorAll("input:checked").length;box.querySelector(".rd-cnt b").textContent=n}
});
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-showrd]");if(!b)return;
  var sc=b.closest(".pr-s")||document;
  sc.querySelectorAll("#rdBody .rd-d,.rd-d").forEach(function(r,n){var x=(window.EF_RB||[])[n];if(!x)return;var i=r.querySelector("input"),sl=r.querySelector("select");i.value=x[1];sl.value=x[2];i.classList.add("ok");sl.classList.add("ok");i.classList.remove("no");sl.classList.remove("no")});
  var o=document.getElementById("rdSc");if(o)o.textContent="Answers shown";
});
})();

;

(function(){
var K=[["dad|father","caught"],["lemon","olive oil"],["notebook"],["animals","garden","olive trees","grapes"],["sandwich","pitta"]],
    A=["my dad caught","lemon and olive oil","a small blue notebook","animals, a garden, olive trees, and grapes","Greek sandwich with pitta bread"];
function gaps(){return Array.prototype.slice.call(document.querySelectorAll("#ltPhotos .gap,.lt-p .gap"))}
document.addEventListener("click",function(e){
  var t=e.target;if(!t.closest)return;
  var b=t.closest("[data-reveal]");
  if(b){var sc=b.closest("[data-rv]")||b.closest(".pr-s")||document;sc.querySelectorAll(".vb-pa").forEach(function(x){x.hidden=false});return}
  b=t.closest("[data-lt]");
  if(b){var g=gaps(),o=document.getElementById("ltSc"),k=b.dataset.lt;
    if(k==="chk"){var n=0;g.forEach(function(x,i){var v=x.value.trim().toLowerCase();var ok=v&&K[i].every(function(w){return w.split("|").some(function(a){return v.indexOf(a)>-1})});if(ok)n++;x.classList.toggle("ok",!!ok);x.classList.toggle("no",!ok&&v!=="")});if(o)o.textContent=n+" / "+g.length+" correct"}
    else if(k==="show"){g.forEach(function(x,i){x.value=A[i];x.classList.add("ok");x.classList.remove("no")});if(o)o.textContent="Answers shown"}
    else{g.forEach(function(x){x.value="";x.classList.remove("ok","no")});if(o)o.textContent=""}
  }
});
})();

;

document.addEventListener("click",function(e){
  var t=e.target;if(!t.closest)return;
  var b=t.closest("[data-showgp]");
  if(b){var sc=b.closest(".pr-s")||document.getElementById(b.dataset.showgp)||document;
    sc.querySelectorAll(".gp-s").forEach(function(p){var bs=p.querySelectorAll(".o button"),k=+p.dataset.k;if(!bs[k])return;bs.forEach(function(x){x.classList.remove("on","ok","no")});bs[k].classList.add("on","ok")});return}
  b=t.closest("[data-stress]");
  if(b){var q=document.getElementById("gpQ"),on;if(q){on=q.classList.toggle("st-on")}var sl=b.closest(".pr-s");if(sl){sl.classList.toggle("st-on")}
    document.querySelectorAll(".pres #gpQ,.pres .gp-q").forEach(function(x){x.classList.toggle("st-on")})}
});

;
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-pmclr]");if(!b)return;var r=b.closest(".wr-two")||document;Array.prototype.forEach.call(r.querySelectorAll("input.pm-in"),function(i){i.value=""})});
;

(function(){
function show(r,i){var cs=r.querySelectorAll(".fc-card");i=Math.max(0,Math.min(cs.length-1,i));
 cs.forEach(function(c,k){c.classList.toggle("on",k===i);c.classList.remove("flip")});
 r.dataset.i=i;r.querySelector(".fc-cnt").textContent=(i+1)+" / "+cs.length;
 r.querySelector(".fc-bar i").style.width=((i+1)/cs.length*100)+"%";
 r.querySelector("[data-fc=prev]").disabled=i===0;r.querySelector("[data-fc=next]").disabled=i===cs.length-1;
 try{speechSynthesis.cancel()}catch(e){}}
function flip(r){var c=r.querySelector(".fc-card.on");if(c)c.classList.toggle("flip")}
function go(r,d){show(r,(+r.dataset.i||0)+d)}
document.addEventListener("click",function(e){
 var b=e.target.closest("[data-fc]");
 if(b){var s=b.closest(".fc-s"),r=s&&s.querySelector(".fc"),k=b.dataset.fc;if(!r)return;
  if(k==="next")go(r,1);else if(k==="prev")go(r,-1);else if(k==="flip")flip(r);
  else if(k==="view"){var l=s.querySelector(".fc-list"),on=l.hidden;l.hidden=!on;r.hidden=on;b.textContent=on?"Flashcards":"List view"}
  return}
 var c=e.target.closest(".fc-card");
 if(c&&!e.target.closest("button")&&c.classList.contains("on"))c.classList.toggle("flip")});
document.addEventListener("keydown",function(e){
 var r=e.target.closest&&e.target.closest(".fc");if(!r)return;
 var k=e.key;
 if(k==="ArrowRight"){e.preventDefault();e.stopPropagation();go(r,1)}
 else if(k==="ArrowLeft"){e.preventDefault();e.stopPropagation();go(r,-1)}
 else if((k===" "||k==="Enter")&&!e.target.closest("button")){e.preventDefault();e.stopPropagation();flip(r)}
},true);
})();

;

(function(){
var drag=null,sel=null,sup=0;
function sec(el){return el&&el.closest('section')}
function isDnd(box){var c=sec(box);return !!(c&&c.querySelector('.bank.dnd'))}
function blanks(c){return [].slice.call(c.querySelectorAll('.chips-sel[data-typed]'))}
function val(b){var i=b.querySelector('input.gap-in');return i?i.value.trim():''}
function mark(c){var used=blanks(c).map(val).filter(Boolean).map(function(v){return v.toLowerCase()});
 [].forEach.call(c.querySelectorAll('.bank.dnd .chip'),function(h){h.classList.toggle('used',used.indexOf(h.textContent.trim().toLowerCase())>-1)})}
function put(box,text){
 var inp=box.querySelector('input.gap-in'),s=box.previousElementSibling,c=sec(box);
 if(!inp||!s||s.tagName!=='SELECT'||s.disabled)return;
 if(text)blanks(c).forEach(function(b){if(b!==box&&val(b).toLowerCase()===text.toLowerCase())put(b,'')});
 inp.value=text;inp.dispatchEvent(new Event('input',{bubbles:true}));
 setTimeout(function(){mark(c)},0);
}
function clrSel(){if(sel){sel.classList.remove('sel');sel=null}}
function under(x,y,c){var el=document.elementFromPoint(x,y),b=el&&el.closest&&el.closest('.chips-sel[data-typed]');return b&&sec(b)===c?b:null}
function hover(b){[].forEach.call(document.querySelectorAll('.chips-sel.dz'),function(x){if(x!==b)x.classList.remove('dz')});if(b)b.classList.add('dz')}
document.addEventListener('pointerdown',function(e){
 if(e.button>0)return;
 var ch=e.target.closest('.bank.dnd .chip'),bx=e.target.closest('.chips-sel[data-typed]'),src=null;
 if(ch)src={el:ch,text:ch.textContent.trim(),from:null};
 else if(bx&&isDnd(bx)&&val(bx))src={el:bx,text:val(bx),from:bx};
 if(!src)return;
 drag={src:src,x:e.clientX,y:e.clientY,moved:false,ghost:null,c:sec(src.el)};
 if(ch)e.preventDefault();
});
document.addEventListener('pointermove',function(e){
 if(!drag)return;
 if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6){
  drag.moved=true;clrSel();
  var g=document.createElement('span');g.className='chip dnd-ghost';g.textContent=drag.src.text;
  var ref=drag.c&&drag.c.querySelector('.bank.dnd .chip');if(ref){var cs=getComputedStyle(ref);g.style.fontSize=cs.fontSize;g.style.padding=cs.padding;g.style.borderRadius=cs.borderRadius;g.style.background='var(--gsoft)';g.style.border='2px solid var(--g1)';g.style.color='var(--ink)';g.style.fontWeight='700'}
  document.body.appendChild(g);drag.ghost=g;
  if(!drag.src.from)drag.src.el.classList.add('dragging');
 }
 if(drag.moved){drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';hover(under(e.clientX,e.clientY,drag.c))}
});
function end(e,cancel){
 if(!drag)return;var d=drag;drag=null;
 if(d.ghost)d.ghost.remove();hover(null);d.src.el.classList&&d.src.el.classList.remove('dragging');
 if(d.moved){
  if(cancel)return;
  var t=under(e.clientX,e.clientY,d.c);
  if(t){put(t,d.src.text)}else if(d.src.from){put(d.src.from,'')}
  d.moved='done';sup=Date.now();
 } else if(!d.src.from){ // tap on a bank chip
  if(sel===d.src.el)clrSel();else{clrSel();sel=d.src.el;sel.classList.add('sel')}
 }
}
document.addEventListener('pointerup',function(e){end(e,false)});
document.addEventListener('pointercancel',function(e){end(e,true)});
document.addEventListener('click',function(e){
 if(Date.now()-sup<80)return;
 var b=e.target.closest('.chips-sel[data-typed]');
 if(b&&isDnd(b)){
  if(sel&&sec(sel)===sec(b)){put(b,sel.textContent.trim());clrSel()}
  else if(val(b)){put(b,'')}
  return;
 }
 if(e.target.closest('[data-flm]')){var c=sec(e.target);if(c)setTimeout(function(){mark(c)},60)}
});
document.addEventListener('dragstart',function(e){if(e.target.closest&&e.target.closest('.bank.dnd'))e.preventDefault()});
})();

;
(function(){var D=document;function root(e){return e.closest(".pr-s")||e.closest("section")||D}
function say(t,done){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang="en-GB";u.rate=.9;if(done)u.onend=done;speechSynthesis.speak(u)}catch(x){if(done)done()}}
var tm=null,playing=0;
D.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-ia],[data-ia-say],[data-ia-play],[data-ia-timer]");if(!t)return;var r=root(t),d=t.dataset;
if(d.iaSay!==undefined){say(d.iaSay);return}
if(d.iaPlay!==undefined){playing=0;try{speechSynthesis.cancel()}catch(x){}if(d.iaPlay==="1"){var ls=[].slice.call((t.closest(".lq")||D).querySelectorAll(".ia-say[data-ia-say]")).filter(function(b){return b.closest(".ia-ln")}),i=0;playing=1;(function nx(){if(!playing||i>=ls.length)return;var b=ls[i++];ls.forEach(function(x){x.closest(".ia-ln").style.outline=""});b.closest(".ia-ln").style.outline="2px solid var(--g1)";say(b.dataset.iaSay,nx)})()}return}
if(d.iaTimer){clearInterval(tm);var s=+d.iaTimer,o=r.querySelector(".ia-time");function f(){o.textContent=Math.floor(s/60)+":"+("0"+s%60).slice(-2)}f();tm=setInterval(function(){s--;f();if(s<=0){clearInterval(tm);o.textContent="Time’s up!"}},1000);return}
var m=d.ia;
if(m==="words"){r.querySelectorAll(".ia-ans").forEach(function(x){x.hidden=!x.hidden});return}
if(m==="sug"){r.querySelectorAll("input[data-sg]").forEach(function(x){x.checked=x.dataset.sg==="1"});return}if(m==="clr"){r.querySelectorAll("input[data-sg]").forEach(function(x){x.checked=false});return}if(m==="dlg"){r.querySelectorAll(".ia-in-d").forEach(function(x){x.hidden=!x.hidden});return}
var sels=[].slice.call(r.querySelectorAll("select.ia-s")),ok=0;
sels.forEach(function(x){x.classList.remove("ok","no");if(m==="rst")x.value="";else if(m==="show"){x.value=x.dataset.ans;x.classList.add("ok");ok++}else if(x.value===x.dataset.ans){x.classList.add("ok");ok++}else if(x.value)x.classList.add("no")});
var sc=r.querySelector(".score");if(sc)sc.textContent=m==="rst"?"":m==="show"?"Answers shown":ok+" / "+sels.length+" correct"})})();
;(function(){var n=document.querySelectorAll(".nav a");
 function go(h){return function(ev){ev.preventDefault();location.href="../edu/index.html"+location.search+"#"+h}}
 if(n[0])n[0].onclick=go("dashboard");if(n[2])n[2].onclick=go("library");
 document.querySelectorAll(".nav a").forEach(function(a){var t=a.textContent.trim();a.title=t;a.setAttribute("aria-label",t)});
})();
