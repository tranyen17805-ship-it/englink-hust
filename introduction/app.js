function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
(function(){
var FLM_PH={},FC_IMG=[],FC_ADJ=[],FC_ASP=[],FC_VG=[];
function initVocab(){}function initPron(){}function initLs(){}function initRead(){}function initListen(){}function initGp(){}function initSp(){}function initGb(){}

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

var LIB=[{id:"lead",t:"Speaking",s:"Describe the photo"},{id:"msg",t:"Messages",s:"Read · Why does Adam change his mind?"},{id:"learn",t:"Learn this!",s:"Present tense contrast"},{id:"match",t:"Match the rules",s:"Examples and rules a–f"},{id:"diff",t:"What’s the difference?",s:"Compare sentences a and b"},{id:"dlg",t:"Dialogue",s:"Complete the phone dialogue (1.03)"},{id:"speak",t:"Speaking",s:"What do you usually do? What are you doing?"},{id:"gb",t:"Grammar Builder",s:"1B · page 122"}],LIC=[{id:"photos",t:"Film characters",s:"Look at the photos · match with the names"},{id:"match",t:"Match",s:"Sentence beginnings and endings"},{id:"hair",t:"Vocabulary",s:"Describing hair"},{id:"clothes",t:"Clothes",s:"Top half and bottom half · page 117"},{id:"write",t:"Writing",s:"Describe the other two characters"},{id:"wear",t:"Speaking",s:"What clothes do you usually wear?"},{id:"guess",t:"Speaking",s:"Describe someone in the class"}],LID=[{id:"soon",t:"Grammar",s:"Articles · there is / are"}],LIE=[{id:"all",t:"Lesson E",s:"Pronunciation and everyday English",sub:[["start","Lesson 1","My Daily Life"],["goals","Objectives","Learning objectives"],["spell","Spelling","Names, phone numbers, emails"],["ipa","Introduction to IPA","The phonemic chart"],["vowels","Vowels","/ɪ/ /iː/ /æ/ /e/"],["pairs","Minimal pairs","Ship / sheep · bad / bed · think / sink · very / wary"],["cons","Consonants","/θ/ /s/ /v/ /w/"],["tongue","Tongue twisters","Mirror practice"],["guess","Guess the sound","Listen and choose the sound"],["web","Pronunciation practice","Luyện phát âm trực tuyến"],["greet","Greetings","Everyday situations"],["intro","Self-introduction","Habits and the -s ending"],["read","Daily routines","Reading and wrap-up"],["listen","Speaking practice","Listening and interviews"]]}];

var SEC0=[{k:"Lesson A",t:"Likes and dislikes",p:4,l:[["Vocabulary","sports and hobbies, school subjects"],["Vocabulary Builder","sports and hobbies (p. 117)"],["Key phrases","likes and dislikes"],["Speaking","discussing school subjects, sports and hobbies"]]},{k:"Lesson B",t:"Contrast: present simple and present continuous",p:5,l:[["Grammar","present tense contrast"],["Messages","reading and finding examples"],["Dialogue","complete a phone dialogue"],["Speaking","everyday activities: usual and current"],["Grammar Builder","1B · page 122"]]},{k:"Lesson C",t:"Describing people",p:6,l:[["Vocabulary","describing hair"],["Vocabulary Builder","clothes (p. 117)"],["Writing","describing film characters"],["Speaking","describing people and clothes"]]},{k:"Lesson D",t:"Articles",p:7,l:[["Grammar","there is / are"],["Vocabulary","in school"],["Status","Content coming soon"]]},{k:"Lesson E",t:"Pronunciation and everyday English",p:"Lesson plan 1",l:[["Pronunciation","IPA: /ɪ/ /iː/ /æ/ /e/ and /θ/ /s/ /v/ /w/"],["Spelling","names, phone numbers, emails"],["Speaking","greetings and self-introduction"],["Listening and reading","daily routines"]]}];

U[11]=[["Likes and dislikes",4],["Contrast: present tenses",5],["Describing people",6]];

function isL(c,t){return (c===0&&(t===1||t===2))||(c===10&&(t===1||t===2))||(c===11&&t>=1&&t<=5)}

CONTENT["ib-lead"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">1</b><p><b>SPEAKING</b> Describe the photo. What are the people doing? Use the verbs below.</p></div><div class="bank"><span class="chip">laugh</span><span class="chip">play</span><span class="chip">sit</span><span class="chip">smile</span><span class="chip">wear</span></div><div class="ia-ph">Photo · ảnh minh hoạ sẽ được thêm</div><div class="row"><button type="button" class="flm-chip ia-say" data-ia-say="The girl on the left is playing the guitar.">The girl on the left is playing the guitar.</button></div><p class="ia-t"><b>Goals:</b> I can distinguish the use of the present simple and present continuous.</p><details class="vb-tn"><summary>Teacher’s notes</summary><p>Elicit sentences in the present continuous: <i>The girl on the left is playing the guitar. They are sitting on the grass. Everybody is smiling.</i> Do not explain the grammar yet – students will notice it in the messages.</p></details></section></div>`;

CONTENT["ib-msg"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">2</b><p>Read the messages below. Why does Adam change his mind about going to the park?</p></div><div class="ib-scene"><div class="ib-phone"><div class="ib-top"><i></i><i></i><u></u></div><div class="ib-screen"><div class="ib-sig"><svg viewBox="0 0 18 14" aria-hidden="true"><rect x="0" y="9" width="3" height="5"/><rect x="5" y="6" width="3" height="8"/><rect x="10" y="3" width="3" height="11"/><rect x="15" y="0" width="3" height="14"/></svg><svg class="bat" viewBox="0 0 12 18" aria-hidden="true"><rect x="3" y="0" width="6" height="2.4" rx="1"/><rect x="0.8" y="2.4" width="10.4" height="15" rx="1.6"/></svg></div><p class="ib-m t">Hi, Adam. <mark class="ib-pc">I’m</mark> in the park with some friends. <mark class="ib-ps">Do you want</mark> to join us? <button type="button" class="ib-say" data-ia-say="Hi, Adam. I’m in the park with some friends. Do you want to join us?" aria-label="Listen">▶</button></p><p class="ib-m a">What <mark class="ib-pc">are you doing</mark>? <button type="button" class="ib-say" data-ia-say="What are you doing?" aria-label="Listen">▶</button></p><p class="ib-m t">At the moment, <mark class="ib-pc">we’re listening</mark> to Sue. <mark class="ib-pc">She’s playing</mark> the guitar. <button type="button" class="ib-say" data-ia-say="At the moment, we’re listening to Sue. She’s playing the guitar." aria-label="Listen">▶</button></p><p class="ib-m a">Is she good? <button type="button" class="ib-say" data-ia-say="Is she good?" aria-label="Listen">▶</button></p><p class="ib-m t">She’s OK. <mark class="ib-pc">She’s getting</mark> better. <mark class="ib-ps">She has</mark> guitar lessons every week. So <mark class="ib-pc">are you coming</mark>? <button type="button" class="ib-say" data-ia-say="She’s OK. She’s getting better. She has guitar lessons every week. So are you coming?" aria-label="Listen">▶</button></p><p class="ib-m a"><mark class="ib-ps">I don’t know</mark>. <mark class="ib-pc">We’re moving</mark> house next weekend, so <mark class="ib-ps">I need</mark> to help my parents. <mark class="ib-pc">We’re packing</mark> boxes today. <button type="button" class="ib-say" data-ia-say="I don’t know. We’re moving house next weekend, so I need to help my parents. We’re packing boxes today." aria-label="Listen">▶</button></p><p class="ib-m t">That’s a shame. <mark class="ib-pc">We’re playing</mark> volleyball later. <button type="button" class="ib-say" data-ia-say="That’s a shame. We’re playing volleyball later." aria-label="Listen">▶</button></p><p class="ib-m a"><mark class="ib-ps">I love</mark> volleyball! Maybe just for an hour … <button type="button" class="ib-say" data-ia-say="I love volleyball! Maybe just for an hour." aria-label="Listen">▶</button></p><p class="ib-m t">Sure. A game of volleyball <mark class="ib-ps">doesn’t take</mark> long. See you later! 🙂 <button type="button" class="ib-say" data-ia-say="Sure. A game of volleyball doesn’t take long. See you later!" aria-label="Listen">▶</button></p></div></div></div><div class="ib-leg"><span class="s"><i></i>present simple</span><span class="c"><i></i>present continuous</span><button type="button" class="btn-o" data-ib="hl">Highlight the verbs</button></div><details class="vb-tn"><summary>Answer</summary><p>Because he <b>loves volleyball</b>, and Toby and his friends are playing volleyball later. He can go for an hour – a game of volleyball doesn’t take long, so he can still help his parents.</p></details></section></div>`;

CONTENT["ib-learn"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">3</b><p>Find examples of the present simple and present continuous in the messages in exercise 2. Then read the <b>Learn this!</b> box and complete the rules.</p></div><div class="ib-learn"><div class="ib-lb"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg></div><p class="ib-lt"><b>LEARN THIS!</b><b>Present tense contrast</b></p><p class="ib-lw">We use:</p><div class="ib-li"><b>a</b><span>the <sup>1</sup><span class="ex">present simple</span> for something that happens regularly, always or never.</span></div><div class="ib-li"><b>b</b><span>the <sup>2</sup><select class="ia-s" data-ans="present continuous"><option value="">–</option><option>present simple</option><option>present continuous</option></select> for something happening at this moment.</span></div><div class="ib-li"><b>c</b><span>the <sup>3</sup><select class="ia-s" data-ans="present continuous"><option value="">–</option><option>present simple</option><option>present continuous</option></select> for something happening around this time.</span></div><div class="ib-li"><b>d</b><span>the <sup>4</sup><select class="ia-s" data-ans="present simple"><option value="">–</option><option>present simple</option><option>present continuous</option></select> for stating a fact.</span></div><div class="ib-li"><b>e</b><span>the <sup>5</sup><select class="ia-s" data-ans="present simple"><option value="">–</option><option>present simple</option><option>present continuous</option></select> with certain verbs that we do not usually use in continuous tenses: <i>believe, know, like, love, need, understand, want,</i> etc.</span></div><div class="ib-li"><b>f</b><span>the <sup>6</sup><select class="ia-s" data-ans="present continuous"><option value="">–</option><option>present simple</option><option>present continuous</option></select> for future arrangements.</span></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Check</button><button class="btn-o" type="button" data-ia="show">Show answers</button><button class="btn-o" type="button" data-ia="rst">Reset</button><span class="score"></span></div><details class="vb-tn"><summary>Examples from the messages</summary><p><b>Present simple:</b> <i>Do you want to join us? · She has guitar lessons every week. · I don’t know. · I need to help my parents. · I love volleyball! · A game of volleyball doesn’t take long.</i></p><p><b>Present continuous:</b> <i>What are you doing? · We’re listening to Sue. · She’s playing the guitar. · She’s getting better. · So are you coming? · We’re moving house next weekend. · We’re packing boxes today. · We’re playing volleyball later.</i></p></details><p class="ia-t">Grammar Builder 1B · page 122</p></section></div>`;

CONTENT["ib-match"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">4</b><p>Match each example you found in the messages with the correct rule (<b>a–f</b>) in the Learn this! box.</p></div><div class="ib-key"><span><b>a</b> regularly, always, never</span><span><b>b</b> at this moment</span><span><b>c</b> around this time</span><span><b>d</b> stating a fact</span><span><b>e</b> verbs we don’t use in continuous tenses</span><span><b>f</b> future arrangements</span></div><div class="ia-q ia-two"><div class="ia-r"><span><b>1</b> She has guitar lessons every week. <button type="button" class="flm-chip ia-say ib-st" aria-label="Listen" data-ia-say="She has guitar lessons every week.">▶</button></span><select class="ia-s" data-ans="a"><option value="">–</option><option>a</option><option>b</option><option>c</option><option>d</option><option>e</option><option>f</option></select></div><div class="ia-r"><span><b>2</b> What are you doing? <button type="button" class="flm-chip ia-say ib-st" aria-label="Listen" data-ia-say="What are you doing?">▶</button></span><select class="ia-s" data-ans="b"><option value="">–</option><option>a</option><option>b</option><option>c</option><option>d</option><option>e</option><option>f</option></select></div><div class="ia-r"><span><b>3</b> She’s getting better. <button type="button" class="flm-chip ia-say ib-st" aria-label="Listen" data-ia-say="She’s getting better.">▶</button></span><select class="ia-s" data-ans="c"><option value="">–</option><option>a</option><option>b</option><option>c</option><option>d</option><option>e</option><option>f</option></select></div><div class="ia-r"><span><b>4</b> A game of volleyball doesn’t take long. <button type="button" class="flm-chip ia-say ib-st" aria-label="Listen" data-ia-say="A game of volleyball doesn’t take long.">▶</button></span><select class="ia-s" data-ans="d"><option value="">–</option><option>a</option><option>b</option><option>c</option><option>d</option><option>e</option><option>f</option></select></div><div class="ia-r"><span><b>5</b> I love volleyball! <button type="button" class="flm-chip ia-say ib-st" aria-label="Listen" data-ia-say="I love volleyball!">▶</button></span><select class="ia-s" data-ans="e"><option value="">–</option><option>a</option><option>b</option><option>c</option><option>d</option><option>e</option><option>f</option></select></div><div class="ia-r"><span><b>6</b> We’re moving house next weekend. <button type="button" class="flm-chip ia-say ib-st" aria-label="Listen" data-ia-say="We’re moving house next weekend.">▶</button></span><select class="ia-s" data-ans="f"><option value="">–</option><option>a</option><option>b</option><option>c</option><option>d</option><option>e</option><option>f</option></select></div><div class="ia-r"><span><b>7</b> We’re listening to Sue. <button type="button" class="flm-chip ia-say ib-st" aria-label="Listen" data-ia-say="We’re listening to Sue.">▶</button></span><select class="ia-s" data-ans="b"><option value="">–</option><option>a</option><option>b</option><option>c</option><option>d</option><option>e</option><option>f</option></select></div><div class="ia-r"><span><b>8</b> I don’t know. <button type="button" class="flm-chip ia-say ib-st" aria-label="Listen" data-ia-say="I don’t know.">▶</button></span><select class="ia-s" data-ans="e"><option value="">–</option><option>a</option><option>b</option><option>c</option><option>d</option><option>e</option><option>f</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Check</button><button class="btn-o" type="button" data-ia="show">Show answers</button><button class="btn-o" type="button" data-ia="rst">Reset</button><span class="score"></span></div></section></div>`;

CONTENT["ib-diff"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">5</b><p>Work in pairs. Explain the difference between sentences <b>a</b> and <b>b</b> in each pair.</p></div><div class="ib-pair"><b>1</b><p><span>a</span>I’m doing my homework after school. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="I’m doing my homework after school.">▶</button></p><p><span>b</span>I do my homework after school. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="I do my homework after school.">▶</button></p><details class="vb-tn"><summary>Explanation</summary><p><b>a</b> – a plan or arrangement for today after school (or it is happening now). <b>b</b> – a habit: I do it every day after school.</p></details></div><div class="ib-pair"><b>2</b><p><span>a</span>Joe is learning to drive. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="Joe is learning to drive.">▶</button></p><p><span>b</span>Many teenagers learn to drive when they are seventeen. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="Many teenagers learn to drive when they are seventeen.">▶</button></p><details class="vb-tn"><summary>Explanation</summary><p><b>a</b> – Joe is learning around this time (it is in progress now). <b>b</b> – a general fact about teenagers.</p></details></div><div class="ib-pair"><b>3</b><p><span>a</span>Mark plays the guitar. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="Mark plays the guitar.">▶</button></p><p><span>b</span>Mark is playing the guitar. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="Mark is playing the guitar.">▶</button></p><details class="vb-tn"><summary>Explanation</summary><p><b>a</b> – he plays regularly / it is something he can do. <b>b</b> – he is playing it at this moment.</p></details></div><div class="ib-pair"><b>4</b><p><span>a</span>We aren’t going on holiday in August. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="We aren’t going on holiday in August.">▶</button></p><p><span>b</span>We don’t go on holiday in August. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="We don’t go on holiday in August.">▶</button></p><details class="vb-tn"><summary>Explanation</summary><p><b>a</b> – a future arrangement: we have decided not to go this August. <b>b</b> – a habit: we never go on holiday in August.</p></details></div><p class="ia-t">Grammar Builder 1B · page 122</p></section></div>`;

CONTENT["ib-dlg"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">6</b><p>Complete the phone dialogue. Use the correct present simple or present continuous form of the verbs in brackets. Then listen and check.</p></div><div class="row"><button class="btn" type="button" data-ia-play="1">▶ Listen and check (1.03)</button><button class="btn-o" type="button" data-ia-play="0">■ Stop</button></div><div class="ia-dlg"><p class="ia-ln r1"><b>Leia</b> <span>Hi, Toby. What <span class="ib-n">1</span><b class="ib-exf">are you doing</b> <span class="ib-h">(you/do)</span>?</span> <button type="button" class="flm-chip ia-say" data-ia-say="Hi, Toby. What are you doing?" aria-label="Listen">▶</button></p><p class="ia-ln r0"><b>Toby</b> <span>I’m at the sports centre. I <span class="ib-n">2</span><input type="text" class="ib-in" data-ans="’m waiting|am waiting" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 2"> <span class="ib-h">(wait)</span> for Tom.</span> <button type="button" class="flm-chip ia-say" data-ia-say="I’m at the sports centre. I’m waiting for Tom." aria-label="Listen">▶</button></p><p class="ia-ln r1"><b>Leia</b> <span><span class="ib-n">3</span><input type="text" class="ib-in" data-ans="Are you going" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 3"> <span class="ib-h">(you/go)</span> swimming?</span> <button type="button" class="flm-chip ia-say" data-ia-say="Are you going swimming?" aria-label="Listen">▶</button></p><p class="ia-ln r0"><b>Toby</b> <span>No, we <span class="ib-n">4</span><input type="text" class="ib-in" data-ans="’re playing|are playing" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 4"> <span class="ib-h">(play)</span> table tennis. We <span class="ib-n">5</span><input type="text" class="ib-in" data-ans="play" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 5"> <span class="ib-h">(play)</span> every Saturday morning. But he’s really late!</span> <button type="button" class="flm-chip ia-say" data-ia-say="No, we’re playing table tennis. We play every Saturday morning. But he’s really late!" aria-label="Listen">▶</button></p><p class="ia-ln r1"><b>Leia</b> <span>What <span class="ib-n">6</span><input type="text" class="ib-in" data-ans="is he doing|’s he doing" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 6"> <span class="ib-h">(he/do)</span>?</span> <button type="button" class="flm-chip ia-say" data-ia-say="What is he doing?" aria-label="Listen">▶</button></p><p class="ia-ln r0"><b>Toby</b> <span>I <span class="ib-n">7</span><input type="text" class="ib-in" data-ans="don’t know|do not know" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 7"> <span class="ib-h">(not know)</span>. He <span class="ib-n">8</span><input type="text" class="ib-in" data-ans="isn’t answering|is not answering" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 8"> <span class="ib-h">(not answer)</span> his phone. Anyway, where are you?</span> <button type="button" class="flm-chip ia-say" data-ia-say="I don’t know. He isn’t answering his phone. Anyway, where are you?" aria-label="Listen">▶</button></p><p class="ia-ln r1"><b>Leia</b> <span>I’m at the shopping centre, but I <span class="ib-n">9</span><input type="text" class="ib-in" data-ans="’m not buying|am not buying" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 9"> <span class="ib-h">(not buy)</span> anything today. I <span class="ib-n">10</span><input type="text" class="ib-in" data-ans="’m just looking|am just looking" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 10"> <span class="ib-h">(just/look)</span>.</span> <button type="button" class="flm-chip ia-say" data-ia-say="I’m at the shopping centre, but I’m not buying anything today. I’m just looking." aria-label="Listen">▶</button></p><p class="ia-ln r0"><b>Toby</b> <span><span class="ib-n">11</span><input type="text" class="ib-in" data-ans="Do you like" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 11"> <span class="ib-h">(you/like)</span> table tennis? <span class="ib-n">12</span><input type="text" class="ib-in" data-ans="Do you want" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 12"> <span class="ib-h">(you/want)</span> to play?</span> <button type="button" class="flm-chip ia-say" data-ia-say="Do you like table tennis? Do you want to play?" aria-label="Listen">▶</button></p><p class="ia-ln r1"><b>Leia</b> <span>Sure! But I <span class="ib-n">13</span><input type="text" class="ib-in" data-ans="’m not wearing|am not wearing" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 13"> <span class="ib-h">(not wear)</span> sports clothes.</span> <button type="button" class="flm-chip ia-say" data-ia-say="Sure! But I’m not wearing sports clothes." aria-label="Listen">▶</button></p><p class="ia-ln r0"><b>Toby</b> <span><span class="ib-n">14</span><input type="text" class="ib-in" data-ans="Are you wearing" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 14"> <span class="ib-h">(you/wear)</span> trainers?</span> <button type="button" class="flm-chip ia-say" data-ia-say="Are you wearing trainers?" aria-label="Listen">▶</button></p><p class="ia-ln r1"><b>Leia</b> <span>Yes, I am – with jeans and a T-shirt.</span> <button type="button" class="flm-chip ia-say" data-ia-say="Yes, I am, with jeans and a T-shirt." aria-label="Listen">▶</button></p><p class="ia-ln r0"><b>Toby</b> <span>That’s fine. You <span class="ib-n">15</span><input type="text" class="ib-in" data-ans="don’t need|do not need" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 15"> <span class="ib-h">(not need)</span> sports clothes. See you soon!</span> <button type="button" class="flm-chip ia-say" data-ia-say="That’s fine. You don’t need sports clothes. See you soon!" aria-label="Listen">▶</button></p></div><div class="row ia-bar"><button class="btn" type="button" data-ib="chk">Check</button><button class="btn-o" type="button" data-ib="show">Show answers</button><button class="btn-o" type="button" data-ib="rst">Reset</button><span class="score ib-score"></span></div><details class="vb-tn"><summary>Answer key</summary><p>1 are you doing · 2 ’m waiting · 3 Are you going · 4 ’re playing · 5 play · 6 is he doing · 7 don’t know · 8 isn’t answering · 9 ’m not buying · 10 ’m just looking · 11 Do you like · 12 Do you want · 13 ’m not wearing · 14 Are you wearing · 15 don’t need</p></details></section></div>`;

CONTENT["ib-speak"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">7</b><p><b>SPEAKING</b> Work in pairs. Ask and answer questions 1–6. Use the activities below or your own ideas.</p></div><div class="ib-sbs"><p class="ib-sb l">What do you usually do after school?</p><p class="ib-sb r">I listen to music at home.</p></div><div class="row"><button type="button" class="flm-chip ia-say" data-ia-say="What do you usually do after school?">What do you usually do after school?</button><button type="button" class="flm-chip ia-say" data-ia-say="I listen to music at home.">I listen to music at home.</button></div><ol class="ib-qs"><li><span>What do you usually do after school?</span> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="What do you usually do after school?">▶</button></li><li><span>What are you doing after school today?</span> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="What are you doing after school today?">▶</button></li><li><span>What do you usually do at the weekend?</span> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="What do you usually do at the weekend?">▶</button></li><li><span>What are you doing this weekend?</span> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="What are you doing this weekend?">▶</button></li><li><span>What do you usually do during the school holidays?</span> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="What do you usually do during the school holidays?">▶</button></li><li><span>What are you doing next school holiday?</span> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="What are you doing next school holiday?">▶</button></li></ol><div class="ib-act"><h4>Everyday activities</h4><div class="flm-chips"><button type="button" class="flm-chip ia-say" data-ia-say="do my homework">do [my] homework</button><button type="button" class="flm-chip ia-say" data-ia-say="go shopping">go shopping</button><button type="button" class="flm-chip ia-say" data-ia-say="go for a walk / a bike ride">go for a walk / a bike ride</button><button type="button" class="flm-chip ia-say" data-ia-say="have a picnic">have a picnic</button><button type="button" class="flm-chip ia-say" data-ia-say="listen to music">listen to music</button><button type="button" class="flm-chip ia-say" data-ia-say="play football / tennis / video games">play football / tennis / video games</button><button type="button" class="flm-chip ia-say" data-ia-say="read a book">read a book</button><button type="button" class="flm-chip ia-say" data-ia-say="visit friends / relatives">visit friends / relatives</button><button type="button" class="flm-chip ia-say" data-ia-say="watch a film / TV">watch a film / TV</button></div></div><details class="vb-tn"><summary>Sample answers</summary><p>1 I usually do my homework and listen to music. · 2 I’m visiting my grandparents today. · 3 I usually go shopping with my friends. · 4 I’m having a picnic with my family. · 5 I usually visit relatives in the countryside. · 6 I’m going to the beach with my cousins.</p></details></section></div>`;

CONTENT["ib-gb"]=`<div class="lq"><section class="card inner lqs"><div class="ib-gbh"><div class="tab">I</div><h3>Grammar Builder</h3></div><p class="ib-gbt"><b>IB</b> Contrast: present simple and continuous</p><div class="step"><b class="l">1</b><p><b>Complete the sentences with the present simple affirmative form of the verbs below.</b><span class="ib-ref">➽ I.1, I.2</span></p></div><div class="ib-verbs"><span>go</span><span>have</span><span>live</span><span>miss</span><span>play</span><span>study</span><span>visit</span><span>watch</span></div><div class="ib-gr"><b>1</b>My aunt <input type="text" class="ib-in s" data-ans="lives" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer"> in Scotland.</div><div class="ib-gr"><b>2</b>Carl <input type="text" class="ib-in s" data-ans="visits" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer"> his grandparents every weekend.</div><div class="ib-gr"><b>3</b>Audrey <input type="text" class="ib-in s" data-ans="watches" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer"> TV in her bedroom every evening.</div><div class="ib-gr"><b>4</b>My mum’s a scientist: she <input type="text" class="ib-in s" data-ans="studies" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer"> climate change.</div><div class="ib-gr"><b>5</b>Brooklyn <input type="text" class="ib-in s" data-ans="plays" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer"> the piano really well.</div><div class="ib-gr"><b>6</b>My cousin <input type="text" class="ib-in s" data-ans="goes" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer"> to school in Switzerland.</div><div class="ib-gr"><b>7</b>Now that she’s at secondary school, she <input type="text" class="ib-in s" data-ans="misses" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer"> her old teachers from primary school.</div><div class="ib-gr"><b>8</b>Grace <input type="text" class="ib-in s" data-ans="has" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer"> double maths every Tuesday.</div><div class="row ia-bar"><button class="btn" type="button" data-ib="chk">Check</button><button class="btn-o" type="button" data-ib="show">Show answers</button><button class="btn-o" type="button" data-ib="rst">Reset</button><span class="score ib-score"></span></div><details class="vb-tn"><summary>Answer key</summary><p>1 lives · 2 visits · 3 watches · 4 studies · 5 plays · 6 goes · 7 misses · 8 has</p></details></section><section class="card inner lqs"><div class="step"><b class="l">2</b><p><b>Make the sentences negative.</b><span class="ib-ref">➽ I.1</span></p></div><div class="ib-gr"><b>1</b>Sophie has a guitar lesson every Saturday.<br><span class="ib-hw" style="margin-left:1.4em">Sophie doesn’t have a guitar lesson every Saturday.</span></div><div class="ib-gr"><b>2</b>My cat likes cheese.<input type="text" class="ib-in w" data-lax="1" data-ans="My cat doesn’t like cheese.|My cat does not like cheese." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Negative sentence"></div><div class="ib-gr"><b>3</b>Jack and Ellie live near the city centre.<input type="text" class="ib-in w" data-lax="1" data-ans="Jack and Ellie don’t live near the city centre.|Jack and Ellie do not live near the city centre." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Negative sentence"></div><div class="ib-gr"><b>4</b>Maya goes bowling every weekend.<input type="text" class="ib-in w" data-lax="1" data-ans="Maya doesn’t go bowling every weekend.|Maya does not go bowling every weekend." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Negative sentence"></div><div class="ib-gr"><b>5</b>My next-door neighbours work in London.<input type="text" class="ib-in w" data-lax="1" data-ans="My next-door neighbours don’t work in London.|My next-door neighbours do not work in London." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Negative sentence"></div><div class="ib-gr"><b>6</b>Amelia wears sports clothes at home.<input type="text" class="ib-in w" data-lax="1" data-ans="Amelia doesn’t wear sports clothes at home.|Amelia does not wear sports clothes at home." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Negative sentence"></div><div class="row ia-bar"><button class="btn" type="button" data-ib="chk">Check</button><button class="btn-o" type="button" data-ib="show">Show answers</button><button class="btn-o" type="button" data-ib="rst">Reset</button><span class="score ib-score"></span></div><details class="vb-tn"><summary>Answer key</summary><p>2 My cat doesn’t like cheese. · 3 Jack and Ellie don’t live near the city centre. · 4 Maya doesn’t go bowling every weekend. · 5 My next-door neighbours don’t work in London. · 6 Amelia doesn’t wear sports clothes at home.</p></details></section><section class="card inner lqs"><div class="step"><b class="l">3</b><p><b>Look at the picture and correct the sentences. Use the verbs in brackets.</b><span class="ib-ref">➽ I.3, I.4</span></p></div><div class="flm-ph"><img src="intro-001.jpg" alt="A garden party: a man barbecues, a woman eats a burger, two girls read magazines at a table, an old man sleeps in a deckchair, a dog plays and two boys chat with a volleyball."></div><div class="ib-gr"><b>1</b>The woman in a dress is cooking. (eat)<br><span class="ib-hw" style="margin-left:1.4em">She isn’t cooking. She’s eating.</span></div><div class="ib-gr"><b>2</b>The old man is reading. (sleep)<input type="text" class="ib-in w" data-lax="1" data-ans="He isn’t reading. He’s sleeping.|He is not reading. He is sleeping." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Corrected sentence"></div><div class="ib-gr"><b>3</b>The two girls are skateboarding. (read)<input type="text" class="ib-in w" data-lax="1" data-ans="They aren’t skateboarding. They’re reading.|They are not skateboarding. They are reading." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Corrected sentence"></div><div class="ib-gr"><b>4</b>The dog is drinking water. (play)<input type="text" class="ib-in w" data-lax="1" data-ans="It isn’t drinking water. It’s playing.|It is not drinking water. It is playing." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Corrected sentence"></div><div class="ib-gr"><b>5</b>The man with the hat is washing. (cook)<input type="text" class="ib-in w" data-lax="1" data-ans="He isn’t washing. He’s cooking.|He is not washing. He is cooking." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Corrected sentence"></div><div class="ib-gr"><b>6</b>The two boys are playing volleyball. (chat)<input type="text" class="ib-in w" data-lax="1" data-ans="They aren’t playing volleyball. They’re chatting.|They are not playing volleyball. They are chatting." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Corrected sentence"></div><div class="row ia-bar"><button class="btn" type="button" data-ib="chk">Check</button><button class="btn-o" type="button" data-ib="show">Show answers</button><button class="btn-o" type="button" data-ib="rst">Reset</button><span class="score ib-score"></span></div><details class="vb-tn"><summary>Answer key</summary><p>2 He isn’t reading. He’s sleeping. · 3 They aren’t skateboarding. They’re reading. · 4 It isn’t drinking water. It’s playing. · 5 He isn’t washing. He’s cooking. · 6 They aren’t playing volleyball. They’re chatting.</p></details></section><section class="card inner lqs"><div class="step"><b class="l">4</b><p><b>Circle the correct tense.</b><span class="ib-ref">➽ I.5, I.6, I.7</span></p></div><div class="ib-gr"><b>1</b>Cats <select class="ia-s" data-ans="sleep"><option value="">–</option><option>sleep</option><option>are sleeping</option></select> for about sixteen hours a day.</div><div class="ib-gr"><b>2</b>Mason <select class="ia-s" data-ans="walks"><option value="">–</option><option>walks</option><option>is walking</option></select> to school every day.</div><div class="ib-gr"><b>3</b>Jack and Emily <select class="ia-s" data-ans="don’t belong"><option value="">–</option><option>don’t belong</option><option>aren’t belonging</option></select> to our sports club.</div><div class="ib-gr"><b>4</b>Don’t forget your scarf – <select class="ia-s" data-ans="it’s snowing"><option value="">–</option><option>it snows</option><option>it’s snowing</option></select> </div><div class="ib-gr"><b>5</b> <select class="ia-s" data-ans="I’m meeting"><option value="">–</option><option>I meet</option><option>I’m meeting</option></select> Paul for a coffee this afternoon.</div><div class="ib-gr"><b>6</b>Why <select class="ia-s" data-ans="are you wearing"><option value="">–</option><option>do you wear</option><option>are you wearing</option></select> shorts? It’s cold today!</div><div class="ib-gr"><b>7</b>He’s laughing, but he <select class="ia-s" data-ans="doesn’t understand"><option value="">–</option><option>doesn’t understand</option><option>isn’t understanding</option></select> the joke.</div><div class="ib-gr"><b>8</b>Let’s continue with the game. <select class="ia-s" data-ans="I’m having"><option value="">–</option><option>I have</option><option>I’m having</option></select> fun!</div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Check</button><button class="btn-o" type="button" data-ia="show">Show answers</button><button class="btn-o" type="button" data-ia="rst">Reset</button><span class="score"></span></div><details class="vb-tn"><summary>Answer key</summary><p>1 sleep · 2 walks · 3 don’t belong · 4 it’s snowing · 5 I’m meeting · 6 are you wearing · 7 doesn’t understand · 8 I’m having</p></details></section><section class="card inner lqs"><div class="step"><b class="l">5</b><p><b>Complete the dialogue. Use the correct present simple or present continuous form of the verbs in brackets.</b><span class="ib-ref">➽ I.5, I.6, I.7</span></p></div><p class="ib-ln"><b>Ryan</b>Hi, Ava. What <span class="ib-n">1</span><input type="text" class="ib-in s" data-ans="are you doing" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 1"> <span class="ib-h">(you / do)</span>?</p><p class="ib-ln"><b>Ava</b>I <span class="ib-n">2</span><input type="text" class="ib-in s" data-ans="’m looking|am looking" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 2"> <span class="ib-h">(look)</span> for a present for Laura.</p><p class="ib-ln"><b></b>I <span class="ib-n">3</span><input type="text" class="ib-in s" data-ans="’m going|am going" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 3"> <span class="ib-h">(go)</span> to her party tomorrow night.</p><p class="ib-ln"><b>Ryan</b>Me too. But I <span class="ib-n">4</span><input type="text" class="ib-in s" data-ans="don’t|do not" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 4a"> usually <input type="text" class="ib-in s" data-ans="buy" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 4b"> <span class="ib-h">(not buy)</span> her a birthday present.</p><p class="ib-ln"><b>Ava</b>I <span class="ib-n">5</span><input type="text" class="ib-in s" data-ans="want" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 5"> <span class="ib-h">(want)</span> to get her something.</p><p class="ib-ln"><b></b><span class="ib-n">6</span><input type="text" class="ib-in s" data-ans="Does she like|Does she like" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 6"> <span class="ib-h">(she / like)</span> DVDs?</p><p class="ib-ln"><b>Ryan</b>She <span class="ib-n">7</span><input type="text" class="ib-in s" data-ans="prefers" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 7"> <span class="ib-h">(prefer)</span> books, I think. She <span class="ib-n">8</span><input type="text" class="ib-in s" data-ans="’s reading|is reading" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap 8"> <span class="ib-h">(read)</span> the <i>Twilight</i> novels at the moment. Maybe she would like a new one.</p><p class="ib-ln"><b>Ava</b>Great idea. Thanks!</p><div class="row ia-bar"><button class="btn" type="button" data-ib="chk">Check</button><button class="btn-o" type="button" data-ib="show">Show answers</button><button class="btn-o" type="button" data-ib="rst">Reset</button><span class="score ib-score"></span></div><details class="vb-tn"><summary>Answer key</summary><p>1 are you doing · 2 ’m looking · 3 ’m going · 4 don’t … buy · 5 want · 6 Does she like · 7 prefers · 8 ’s reading</p></details></section></div>`;

CONTENT["ic-photos"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">1</b><p>Look at the photos of famous film characters. Match them with the names below. What films do they appear in? Do you know who the actors are?</p></div><div class="bank"><span class="chip">James Bond</span><span class="chip">Edward Cullen</span><span class="chip">Black Widow</span><span class="chip">Javert</span><span class="chip">Galadriel</span><span class="chip">Katniss Everdeen</span></div><div class="ic-ph6"><div class="ic-pc"><span class="k">A</span><div class="box">Ảnh A<br>sẽ được thêm</div><select class="ic-sel" aria-label="Name for photo A"><option value="">Name?</option><option>James Bond</option><option>Edward Cullen</option><option>Black Widow</option><option>Javert</option><option>Galadriel</option><option>Katniss Everdeen</option></select></div><div class="ic-pc"><span class="k">B</span><div class="box">Ảnh B<br>sẽ được thêm</div><select class="ic-sel" aria-label="Name for photo B"><option value="">Name?</option><option>James Bond</option><option>Edward Cullen</option><option>Black Widow</option><option>Javert</option><option>Galadriel</option><option>Katniss Everdeen</option></select></div><div class="ic-pc"><span class="k">C</span><div class="box">Ảnh C<br>sẽ được thêm</div><select class="ic-sel" aria-label="Name for photo C"><option value="">Name?</option><option>James Bond</option><option>Edward Cullen</option><option>Black Widow</option><option>Javert</option><option>Galadriel</option><option>Katniss Everdeen</option></select></div><div class="ic-pc"><span class="k">D</span><div class="box">Ảnh D<br>sẽ được thêm</div><select class="ic-sel" aria-label="Name for photo D"><option value="">Name?</option><option>James Bond</option><option>Edward Cullen</option><option>Black Widow</option><option>Javert</option><option>Galadriel</option><option>Katniss Everdeen</option></select></div><div class="ic-pc"><span class="k">E</span><div class="box">Ảnh E<br>sẽ được thêm</div><select class="ic-sel" aria-label="Name for photo E"><option value="">Name?</option><option>James Bond</option><option>Edward Cullen</option><option>Black Widow</option><option>Javert</option><option>Galadriel</option><option>Katniss Everdeen</option></select></div><div class="ic-pc"><span class="k">F</span><div class="box">Ảnh F<br>sẽ được thêm</div><select class="ic-sel" aria-label="Name for photo F"><option value="">Name?</option><option>James Bond</option><option>Edward Cullen</option><option>Black Widow</option><option>Javert</option><option>Galadriel</option><option>Katniss Everdeen</option></select></div></div><p class="ia-t"><b>Goals:</b> I can describe people’s appearance.</p><details class="vb-tn"><summary>Films and actors</summary><p><b>Katniss Everdeen</b> – <i>The Hunger Games</i> (Jennifer Lawrence) · <b>Edward Cullen</b> – <i>Twilight</i> (Robert Pattinson) · <b>Black Widow</b> – <i>The Avengers</i> films (Scarlett Johansson) · <b>Javert</b> – <i>Les Misérables</i> (Russell Crowe, 2012) · <b>Galadriel</b> – <i>The Lord of the Rings</i> (Cate Blanchett) · <b>James Bond</b> – the Bond films (played by several actors). Check the actors against the photos you add.</p></details></section></div>`;

CONTENT["ic-match"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">2</b><p>Match the sentence beginnings (1–4) with the endings (a–d). Then match the descriptions with four of the characters in exercise 1.</p></div><div class="ic-end"><p><b>a</b>a black jacket and black trousers.</p><p><b>b</b>a brown jacket and a black T-shirt.</p><p><b>c</b>a coat and a hat.</p><p><b>d</b>a grey coat, a blue shirt and dark jeans.</p></div><div class="ia-q"><div class="ia-r" style="flex-wrap:wrap"><span><b>1</b> She has got long brown hair. She’s wearing</span><span><select class="ia-s" data-ans="b"><option value="">–</option><option>a</option><option>b</option><option>c</option><option>d</option></select>  <span class="ib-h">→</span> <select class="ia-s" data-ans="Katniss Everdeen"><option value="">–</option><option>James Bond</option><option>Edward Cullen</option><option>Black Widow</option><option>Javert</option><option>Galadriel</option><option>Katniss Everdeen</option></select></span></div><div class="ia-r" style="flex-wrap:wrap"><span><b>2</b> She has got long wavy red hair. She’s wearing</span><span><select class="ia-s" data-ans="a"><option value="">–</option><option>a</option><option>b</option><option>c</option><option>d</option></select>  <span class="ib-h">→</span> <select class="ia-s" data-ans="Black Widow"><option value="">–</option><option>James Bond</option><option>Edward Cullen</option><option>Black Widow</option><option>Javert</option><option>Galadriel</option><option>Katniss Everdeen</option></select></span></div><div class="ia-r" style="flex-wrap:wrap"><span><b>3</b> He has got short dark hair. He’s wearing</span><span><select class="ia-s" data-ans="d"><option value="">–</option><option>a</option><option>b</option><option>c</option><option>d</option></select>  <span class="ib-h">→</span> <select class="ia-s" data-ans="Edward Cullen"><option value="">–</option><option>James Bond</option><option>Edward Cullen</option><option>Black Widow</option><option>Javert</option><option>Galadriel</option><option>Katniss Everdeen</option></select></span></div><div class="ia-r" style="flex-wrap:wrap"><span><b>4</b> He has got a beard and moustache. He’s wearing</span><span><select class="ia-s" data-ans="c"><option value="">–</option><option>a</option><option>b</option><option>c</option><option>d</option></select>  <span class="ib-h">→</span> <select class="ia-s" data-ans="Javert"><option value="">–</option><option>James Bond</option><option>Edward Cullen</option><option>Black Widow</option><option>Javert</option><option>Galadriel</option><option>Katniss Everdeen</option></select></span></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Check</button><button class="btn-o" type="button" data-ia="show">Show answers</button><button class="btn-o" type="button" data-ia="rst">Reset</button><span class="score"></span></div><details class="vb-tn"><summary>Answer key</summary><p>1 b – Katniss Everdeen · 2 a – Black Widow · 3 d – Edward Cullen · 4 c – Javert</p></details><div class="row"><button type="button" class="flm-chip ia-say" data-ia-say="She has got long brown hair. She’s wearing a brown jacket and a black T-shirt.">She has got long brown hair. She’s wearing a brown jacket and a black T-shirt.</button></div></section></div>`;

CONTENT["ic-hair"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">3</b><p><b>VOCABULARY</b> Add the adjectives below to the table. Note the order of the adjectives.</p></div><p class="ic-lab"><b>Describing hair</b><span>black</span><span>brown</span><span>fair</span><span>red</span><span>long</span><span>medium-length</span><span>straight</span><span>wavy</span></p><div class="ic-tw"><table class="ic-tbl"><thead><tr><th class="e"></th><th>length</th><th>style</th><th>colour</th><th class="e"></th></tr></thead><tbody><tr><td class="hl l" rowspan="5">He/She’s got</td><td>short</td><td>curly</td><td>dark</td><td class="hl l" rowspan="5">hair.</td></tr><tr><td><span class="rv">long</span></td><td><span class="rv">straight</span></td><td><span class="rv">black</span></td></tr><tr><td><span class="rv">medium-length</span></td><td><span class="rv">wavy</span></td><td><span class="rv">brown</span></td></tr><tr><td></td><td></td><td><span class="rv">fair</span></td></tr><tr><td></td><td></td><td><span class="rv">red</span></td></tr></tbody></table></div><div class="row"><button type="button" class="btn-o" data-ib="tbl">Show completed table</button></div><p class="ia-t">Which column does each adjective belong to?</p><div class="ia-q ia-two"><div class="ia-r"><span><b>black</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="black" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="colour"><option value="">–</option><option>length</option><option>style</option><option>colour</option></select></div><div class="ia-r"><span><b>brown</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="brown" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="colour"><option value="">–</option><option>length</option><option>style</option><option>colour</option></select></div><div class="ia-r"><span><b>fair</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="fair" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="colour"><option value="">–</option><option>length</option><option>style</option><option>colour</option></select></div><div class="ia-r"><span><b>red</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="red" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="colour"><option value="">–</option><option>length</option><option>style</option><option>colour</option></select></div><div class="ia-r"><span><b>long</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="long" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="length"><option value="">–</option><option>length</option><option>style</option><option>colour</option></select></div><div class="ia-r"><span><b>medium-length</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="medium-length" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="length"><option value="">–</option><option>length</option><option>style</option><option>colour</option></select></div><div class="ia-r"><span><b>straight</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="straight" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="style"><option value="">–</option><option>length</option><option>style</option><option>colour</option></select></div><div class="ia-r"><span><b>wavy</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="wavy" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="style"><option value="">–</option><option>length</option><option>style</option><option>colour</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Check</button><button class="btn-o" type="button" data-ia="show">Show answers</button><button class="btn-o" type="button" data-ia="rst">Reset</button><span class="score"></span></div><div class="row"><button type="button" class="flm-chip ia-say" data-ia-say="She’s got long wavy red hair.">She’s got long wavy red hair.</button><button type="button" class="flm-chip ia-say" data-ia-say="He’s got short dark hair.">He’s got short dark hair.</button></div><p class="ia-t"><b>Order:</b> length → style → colour + <i>hair</i> (She’s got <b>long wavy red</b> hair).</p></section></div>`;

CONTENT["ic-clothes"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">4</b><p>Work in pairs. How many different items of clothing can you write down? Include all the ones in exercise 2. Put them into groups A and B below.</p></div><div class="ic-grp"><div><h4>A · Top half</h4><p class="ia-t">jacket, shirt, …</p><textarea class="ic-ta" placeholder="Add more items…"></textarea></div><div><h4>B · Bottom half</h4><p class="ia-t">trousers, shoes, …</p><textarea class="ic-ta" placeholder="Add more items…"></textarea></div></div><p class="ia-t">Items from exercise 2 – A (top half) or B (bottom half)?</p><div class="ia-q ia-two"><div class="ia-r"><span><b>jacket</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="jacket" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="A"><option value="">–</option><option>A</option><option>B</option></select></div><div class="ia-r"><span><b>trousers</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="trousers" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="B"><option value="">–</option><option>A</option><option>B</option></select></div><div class="ia-r"><span><b>T-shirt</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="T-shirt" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="A"><option value="">–</option><option>A</option><option>B</option></select></div><div class="ia-r"><span><b>coat</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="coat" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="A"><option value="">–</option><option>A</option><option>B</option></select></div><div class="ia-r"><span><b>hat</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="hat" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="A"><option value="">–</option><option>A</option><option>B</option></select></div><div class="ia-r"><span><b>shirt</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="shirt" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="A"><option value="">–</option><option>A</option><option>B</option></select></div><div class="ia-r"><span><b>jeans</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="jeans" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="B"><option value="">–</option><option>A</option><option>B</option></select></div><div class="ia-r"><span><b>trainers</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="trainers" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="B"><option value="">–</option><option>A</option><option>B</option></select></div><div class="ia-r"><span><b>sweatshirt</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="sweatshirt" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="A"><option value="">–</option><option>A</option><option>B</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Check</button><button class="btn-o" type="button" data-ia="show">Show answers</button><button class="btn-o" type="button" data-ia="rst">Reset</button><span class="score"></span></div><p class="ia-t">Vocabulary Builder · Clothes · page 117</p></section></div>`;

CONTENT["ic-write"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">5</b><p>In your notebook, write a description of the other two characters in exercise 1.</p></div><p><b>Galadriel</b> has got … She’s wearing …</p><textarea class="ic-ta" placeholder="Galadriel has got… She’s wearing…"></textarea><p><b>James Bond</b> has got … He’s wearing …</p><textarea class="ic-ta" placeholder="James Bond has got… He’s wearing…"></textarea><details class="vb-tn"><summary>Sample answers (adjust to your photos)</summary><p>Galadriel has got long wavy fair hair. She’s wearing a long white dress.</p><p>James Bond has got short fair hair and blue eyes. He’s wearing a dark suit, a white shirt and a black tie.</p></details><div class="row"><button type="button" class="flm-chip ia-say" data-ia-say="Galadriel has got long wavy fair hair. She’s wearing a long white dress.">Galadriel has got long wavy fair hair. She’s wearing a long white dress.</button><button type="button" class="flm-chip ia-say" data-ia-say="James Bond has got short fair hair. He’s wearing a dark suit and a white shirt.">James Bond has got short fair hair. He’s wearing a dark suit and a white shirt.</button></div></section></div>`;

CONTENT["ic-wear"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">6</b><p><b>SPEAKING</b> Tell your partner what clothes you usually wear when:</p></div><div class="ib-gr" style="border:0"><p class="ib-ln"><b style="min-width:1.6em">a</b>you are at school.</p><p class="ib-ln"><b style="min-width:1.6em">b</b>you go out with friends.</p><p class="ib-ln"><b style="min-width:1.6em">c</b>you are relaxing at home.</p><p class="ib-ln"><b style="min-width:1.6em">d</b>you do sport.</p></div><div class="ic-sbs"><p class="ic-sb l">When I’m at school, I usually wear …</p></div><div class="row"><button type="button" class="flm-chip ia-say" data-ia-say="When I’m at school, I usually wear a white shirt, dark trousers and trainers.">When I’m at school, I usually wear a white shirt, dark trousers and trainers.</button><button type="button" class="flm-chip ia-say" data-ia-say="When I go out with friends, I usually wear jeans and a T-shirt.">When I go out with friends, I usually wear jeans and a T-shirt.</button></div><details class="vb-tn"><summary>Sample answers</summary><p>a When I’m at school, I usually wear a white shirt, dark trousers and trainers. · b When I go out with friends, I usually wear jeans, a T-shirt and a jacket. · c When I’m relaxing at home, I usually wear a sweatshirt and comfortable trousers. · d When I do sport, I usually wear shorts, a T-shirt and trainers.</p></details></section></div>`;

CONTENT["ic-guess"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">7</b><p><b>SPEAKING</b> Work in pairs. Describe someone in the class. Can your partner guess who it is?</p></div><div class="ic-sbs"><p class="ic-sb l">She’s got curly fair hair and blue eyes. She’s wearing a red sweatshirt, jeans and black trainers.</p><p class="ic-sb r">Is it Anna?</p></div><div class="row"><button type="button" class="flm-chip ia-say" data-ia-say="She’s got curly fair hair and blue eyes. She’s wearing a red sweatshirt, jeans and black trainers.">She’s got curly fair hair and blue eyes. She’s wearing a red sweatshirt, jeans and black trainers.</button><button type="button" class="flm-chip ia-say" data-ia-say="Is it Anna?">Is it Anna?</button></div><p class="ia-t">Useful: <i>He/She’s got … hair. He/She’s wearing … Is it …?</i></p></section></div>`;

CONTENT["ie-start"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">★</b><p><b>LESSON 1</b> My Daily Life</p></div><p class="ia-t"><b>Topic:</b> myself and everyday life · 90 minutes</p><figure class="ie-fig"><img src="intro-002.jpg" alt="A smiling teacher and students in an English class"></figure></section></div>`;

CONTENT["ie-goals"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">✓</b><p><b>LEARNING OBJECTIVES</b> By the end of the lesson you can:</p></div><ul class="ie-obj"><li><span>🔤</span><b>Spell names, phone numbers and email addresses with the English alphabet.</b></li><li><span>🔈</span><b>Read the phonemic symbols of 4 vowels and 4 consonants.</b></li><li><span>👂</span><b>Tell apart and say 4 confusing pairs of sounds in words and full sentences.</b></li><li><span>👋</span><b>Use greetings and introduce yourself in everyday situations.</b></li></ul><p class="ia-t"><b>Final goal:</b> say 6–8 sentences about yourself without reading.</p></section></div>`;

CONTENT["ie-spell"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">1</b><p><b>SPELLING</b> Practise the letters that sound similar. Listen, repeat, then spell over the phone.</p></div><div class="ie-figs"><figure class="ie-fig"><img src="intro-003.jpg" alt="The English alphabet with phonetic symbols"><figcaption>The English alphabet</figcaption></figure><figure class="ie-fig"><img src="intro-004.jpg" alt="A man writes while talking on the phone"><figcaption>Spell it over the phone</figcaption></figure></div><p class="ia-t"><b>Warm-up:</b> say your name and one thing you do at the weekend.</p><div class="ie-grp"><div><h4>Group 1 · /iː/ sound</h4><div class="ie-sm"><button type="button" class="flm-chip ia-say" data-ia-say="B.">B</button><button type="button" class="flm-chip ia-say" data-ia-say="C.">C</button><button type="button" class="flm-chip ia-say" data-ia-say="D.">D</button><button type="button" class="flm-chip ia-say" data-ia-say="E.">E</button><button type="button" class="flm-chip ia-say" data-ia-say="G.">G</button><button type="button" class="flm-chip ia-say" data-ia-say="P.">P</button><button type="button" class="flm-chip ia-say" data-ia-say="T.">T</button><button type="button" class="flm-chip ia-say" data-ia-say="V.">V</button><button type="button" class="flm-chip ia-say" data-ia-say="Z.">Z</button></div></div><div><h4>Group 2 · /eɪ/ sound</h4><div class="ie-sm"><button type="button" class="flm-chip ia-say" data-ia-say="A.">A</button><button type="button" class="flm-chip ia-say" data-ia-say="H.">H</button><button type="button" class="flm-chip ia-say" data-ia-say="J.">J</button><button type="button" class="flm-chip ia-say" data-ia-say="K.">K</button></div></div></div><p class="ia-t">Listen and type what you hear.</p><div class="ib-gr"><b>1</b><button type="button" class="flm-chip ia-say ib-st" data-ia-say="W, E, N, D, Y" aria-label="Listen">▶</button> <span class="ib-h">Name</span> <input type="text" class="ib-in s" data-ans="wendy" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Name"></div><div class="ib-gr"><b>2</b><button type="button" class="flm-chip ia-say ib-st" data-ia-say="zero, nine, eight, three, two, one, seven, four, six, five" aria-label="Listen">▶</button> <span class="ib-h">Phone number</span> <input type="text" class="ib-in s" data-ans="0983217465|0983 217 465" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Phone number"></div><div class="ib-gr"><b>3</b><button type="button" class="flm-chip ia-say ib-st" data-ia-say="T, O, M, dot, V, U, at, M, A, I, L, dot, C, O, M" aria-label="Listen">▶</button> <span class="ib-h">Email</span> <input type="text" class="ib-in s" data-ans="tom.vu@mail.com" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Email"></div><div class="row ia-bar"><button class="btn" type="button" data-ib="chk">Check</button><button class="btn-o" type="button" data-ib="show">Show answers</button><button class="btn-o" type="button" data-ib="rst">Reset</button><span class="score ib-score"></span></div><details class="vb-tn"><summary>Pair work</summary><p>Student A spells a name, a phone number and an email by “phone”. Student B writes them down, then they swap.</p></details></section></div>`;

CONTENT["ie-ipa"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">2</b><p><b>INTRODUCTION TO IPA</b> The IPA chart shows the sounds of English. Find today’s sounds: /ɪ/ /iː/ /æ/ /e/ and /θ/ /s/ /v/ /w/.</p></div><div class="ie-figs"><figure class="ie-fig"><img src="intro-005.jpg" alt="Phonemic chart of 44 English sounds"><figcaption>Phonemic chart</figcaption></figure><figure class="ie-fig"><img src="intro-006.jpg" alt="Vowel quadrilateral with example words"><figcaption>Vowel quadrilateral</figcaption></figure></div></section></div>`;

CONTENT["ie-vowels"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">3</b><p><b>VOWELS</b> Look at the IPA table. Watch your mouth in a mirror or phone camera, then say each word.</p></div><div class="ie-figs"><figure class="ie-fig"><img src="intro-007.jpg" alt="Mouth shapes for English vowels"><figcaption>Mouth placement</figcaption></figure><figure class="ie-fig"><img src="intro-008.jpg" alt="Mouth shapes for /i/ /ɪ/ /e/"><figcaption>Mouth shapes</figcaption></figure></div><table class="ie-t"><tr><th>Sound</th><th>Word</th><th>Mouth</th></tr><tr><td class="ie-ipa">/ɪ/</td><td>ship <button type="button" class="flm-chip ia-say ib-st" data-ia-say="ship" aria-label="Listen">▶</button></td><td>short · lips relaxed</td></tr><tr><td class="ie-ipa">/iː/</td><td>sheep <button type="button" class="flm-chip ia-say ib-st" data-ia-say="sheep" aria-label="Listen">▶</button></td><td>long · lips spread like a smile</td></tr><tr><td class="ie-ipa">/æ/</td><td>bad <button type="button" class="flm-chip ia-say ib-st" data-ia-say="bad" aria-label="Listen">▶</button></td><td>mouth wide open · jaw down</td></tr><tr><td class="ie-ipa">/e/</td><td>bed <button type="button" class="flm-chip ia-say ib-st" data-ia-say="bed" aria-label="Listen">▶</button></td><td>mouth half open · shorter than /æ/</td></tr></table><p class="ia-t">Guess the sound: read each word and choose its vowel.</p><div class="ia-q ia-two"><div class="ia-r"><span><b>bad</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="bad" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="/æ/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option></select></div><div class="ia-r"><span><b>ship</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="ship" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="/ɪ/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option></select></div><div class="ia-r"><span><b>bed</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="bed" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="/e/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option></select></div><div class="ia-r"><span><b>sheep</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="sheep" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="/iː/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Check</button><button class="btn-o" type="button" data-ia="show">Show answers</button><button class="btn-o" type="button" data-ia="rst">Reset</button><span class="score"></span></div></section></div>`;

CONTENT["ie-pairs"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">4</b><p><b>MINIMAL PAIRS</b> Look at the cards. Say each pair, then say the pair in a sentence 3 times.</p></div><div class="ie-figs"><figure class="ie-fig"><img src="intro-009.jpg" alt="Cards: ship sheep, bad bed, think sink, very wary"><figcaption>Today’s pairs</figcaption></figure><figure class="ie-fig"><img src="intro-010.jpg" alt="Chart of English minimal pairs"><figcaption>More minimal pairs</figcaption></figure></div><div class="ie-tw">The <b>ship</b> is next to the <b>sheep</b>. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="The ship is next to the sheep." aria-label="Listen">▶</button><br><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div><div class="ie-tw">The <b>bad</b> cat sat on the <b>bed</b>. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="The bad cat sat on the bed." aria-label="Listen">▶</button><br><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div><div class="ie-tw">I <b>think</b> the boat will <b>sink</b>. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="I think the boat will sink." aria-label="Listen">▶</button><br><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div><div class="ie-tw">She is <b>very</b> <b>wary</b> of the <b>vet</b>. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="She is very wary of the vet." aria-label="Listen">▶</button><br><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div><details class="vb-tn"><summary>Teacher’s notes</summary><p>Note which students still mix /θ/ – /s/ and /v/ – /w/ and review them in the next lesson.</p></details></section></div>`;

CONTENT["ie-cons"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">5</b><p><b>CONSONANTS</b> Practise /θ/, /s/, /v/ and /w/. Look at where your tongue and lips go.</p></div><table class="ie-t"><tr><th>Sound</th><th>Word</th><th>Mouth</th></tr><tr><td class="ie-ipa">/θ/</td><td>think <button type="button" class="flm-chip ia-say ib-st" data-ia-say="think" aria-label="Listen">▶</button></td><td>tongue tip between the teeth</td></tr><tr><td class="ie-ipa">/s/</td><td>sink <button type="button" class="flm-chip ia-say ib-st" data-ia-say="sink" aria-label="Listen">▶</button></td><td>tongue behind the teeth · air hisses</td></tr><tr><td class="ie-ipa">/v/</td><td>very <button type="button" class="flm-chip ia-say ib-st" data-ia-say="very" aria-label="Listen">▶</button></td><td>top teeth touch lower lip · voice on</td></tr><tr><td class="ie-ipa">/w/</td><td>wary <button type="button" class="flm-chip ia-say ib-st" data-ia-say="wary" aria-label="Listen">▶</button></td><td>lips rounded · teeth do not touch</td></tr></table><div class="ie-figs"><figure class="ie-fig"><img src="intro-011.jpg" alt="Place of articulation diagram"><figcaption>Place of articulation</figcaption></figure><figure class="ie-fig"><img src="intro-012.jpg" alt="How to pronounce th"><figcaption>/θ/ · tongue tip between the teeth</figcaption></figure></div></section></div>`;

CONTENT["ie-tongue"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">6</b><p><b>TONGUE TWISTERS</b> Use a mirror and watch your tongue and lips. Read slowly, then faster. Say each one 3 times.</p></div><figure class="ie-fig"><img src="intro-013.jpg" alt="A student practises the th sound in a mirror"></figure><div class="ie-tw"><b>Six thick thistle sticks</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="Six thick thistle sticks" aria-label="Listen">▶</button> <span class="ib-h">/θ/ and /s/</span><br><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div><div class="ie-tw"><b>Very well, Wendy, we will wait</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="Very well, Wendy, we will wait" aria-label="Listen">▶</button> <span class="ib-h">/v/ and /w/</span><br><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div><p class="ia-t">Which word was the hardest for you?</p></section></div>`;

CONTENT["ie-guess"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">7</b><p><b>GUESS THE SOUND</b> Listen to each word. Choose the target sound: the vowel in ship / sheep / bad / bed, or the first consonant in think / sink / very / wary.</p></div><div class="ia-q ia-two"><div class="ia-r"><span><b>1</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="sheep" aria-label="Listen">▶ listen</button></span><select class="ia-s" data-ans="/iː/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>2</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="bed" aria-label="Listen">▶ listen</button></span><select class="ia-s" data-ans="/e/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>3</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="think" aria-label="Listen">▶ listen</button></span><select class="ia-s" data-ans="/θ/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>4</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="very" aria-label="Listen">▶ listen</button></span><select class="ia-s" data-ans="/v/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>5</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="ship" aria-label="Listen">▶ listen</button></span><select class="ia-s" data-ans="/ɪ/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>6</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="wary" aria-label="Listen">▶ listen</button></span><select class="ia-s" data-ans="/w/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>7</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="sink" aria-label="Listen">▶ listen</button></span><select class="ia-s" data-ans="/s/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>8</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="bad" aria-label="Listen">▶ listen</button></span><select class="ia-s" data-ans="/æ/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Check</button><button class="btn-o" type="button" data-ia="show">Show answers</button><button class="btn-o" type="button" data-ia="rst">Reset</button><span class="score"></span></div><details class="vb-tn"><summary>Words (for the teacher)</summary><p>1 sheep /iː/ · 2 bed /e/ · 3 think /θ/ · 4 very /v/ · 5 ship /ɪ/ · 6 wary /w/ · 7 sink /s/ · 8 bad /æ/</p></details></section></div>`;

CONTENT["ie-greet"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">8</b><p><b>GREETINGS</b> Match each situation with the best greeting. Then practise with a partner.</p></div><figure class="ie-fig"><img src="intro-014.jpg" alt="Two people shake hands and smile"></figure><div class="ia-q"><div class="ia-r" style="flex-wrap:wrap"><span><b>1</b> You meet your new neighbour in the morning.</span><select class="ia-s" data-ans="Good morning! How are you doing?"><option value="">–</option><option>Good morning! How are you doing?</option><option>Nice to meet you. I work in …</option><option>Long time no see! What have you been up to?</option><option>Hello, I’d like to order … please.</option></select></div><div class="ia-r" style="flex-wrap:wrap"><span><b>2</b> You meet a new colleague.</span><select class="ia-s" data-ans="Nice to meet you. I work in …"><option value="">–</option><option>Good morning! How are you doing?</option><option>Nice to meet you. I work in …</option><option>Long time no see! What have you been up to?</option><option>Hello, I’d like to order … please.</option></select></div><div class="ia-r" style="flex-wrap:wrap"><span><b>3</b> You meet an old friend.</span><select class="ia-s" data-ans="Long time no see! What have you been up to?"><option value="">–</option><option>Good morning! How are you doing?</option><option>Nice to meet you. I work in …</option><option>Long time no see! What have you been up to?</option><option>Hello, I’d like to order … please.</option></select></div><div class="ia-r" style="flex-wrap:wrap"><span><b>4</b> You order food by phone.</span><select class="ia-s" data-ans="Hello, I’d like to order … please."><option value="">–</option><option>Good morning! How are you doing?</option><option>Nice to meet you. I work in …</option><option>Long time no see! What have you been up to?</option><option>Hello, I’d like to order … please.</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Check</button><button class="btn-o" type="button" data-ia="show">Show answers</button><button class="btn-o" type="button" data-ia="rst">Reset</button><span class="score"></span></div><div class="row"><button type="button" class="flm-chip ia-say" data-ia-say="Good morning! How are you doing?">Good morning! How are you doing?</button><button type="button" class="flm-chip ia-say" data-ia-say="Nice to meet you. I work in …">Nice to meet you. I work in …</button><button type="button" class="flm-chip ia-say" data-ia-say="Long time no see! What have you been up to?">Long time no see! What have you been up to?</button><button type="button" class="flm-chip ia-say" data-ia-say="Hello, I’d like to order … please.">Hello, I’d like to order … please.</button></div></section></div>`;

CONTENT["ie-intro"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">9</b><p><b>SELF-INTRODUCTION</b> Read the model. Then say 6–8 sentences about yourself. Watch the -s with he / she.</p></div><figure class="ie-fig"><img src="intro-015.jpg" alt="Two students talk to each other in class"></figure><div class="ie-tw">My name is … · I’m … years old. · I live in … · On weekdays, I usually wake up at … · I go to … by … · In my free time, I like …<br><button type="button" class="flm-chip ia-say" data-ia-say="My name is Lan. I’m twenty years old. I live in Hanoi. On weekdays, I usually wake up at six.">My name is Lan. I’m twenty years old. I live in Hanoi. On weekdays, I usually wake up at six.</button></div><p class="ia-t">Change the sentence: I → she / he.</p><div class="ib-gr"><b>1</b>I wake up at six. → She <input type="text" class="ib-in s" data-ans="wakes" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="verb"> up at six.</div><div class="ib-gr"><b>2</b>I go to work by bus. → He <input type="text" class="ib-in s" data-ans="goes" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="verb"> to work by bus.</div><div class="ib-gr"><b>3</b>I watch TV in the evening. → She <input type="text" class="ib-in s" data-ans="watches" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="verb"> TV in the evening.</div><div class="ib-gr"><b>4</b>I study English. → He <input type="text" class="ib-in s" data-ans="studies" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="verb"> English.</div><div class="row ia-bar"><button class="btn" type="button" data-ib="chk">Check</button><button class="btn-o" type="button" data-ib="show">Show answers</button><button class="btn-o" type="button" data-ib="rst">Reset</button><span class="score ib-score"></span></div><details class="vb-tn"><summary>Teacher’s notes</summary><p>Point to the IPA in the handout when you correct pronunciation.</p></details></section></div>`;

CONTENT["ie-read"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">10</b><p><b>READING</b> Underline the verbs, then read. Answer the questions.</p></div><figure class="ie-fig"><img src="intro-016.jpg" alt="A man’s daily routine: waking up, running, eating, studying"></figure><div class="ie-tw">Maria works in an office in the city centre. Every morning she wakes up at six thirty and takes the bus to work. She starts at eight o’clock. At twelve, she has lunch with her colleagues in the office. After work, she goes home and cooks dinner. In the evening, she does exercise: she runs in the park near her house for thirty minutes. Then she watches a film or reads a book. She goes to bed at ten thirty. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="Maria works in an office in the city centre. Every morning she wakes up at six thirty and takes the bus to work. She starts at eight o’clock. At twelve, she has lunch with her colleagues in the office. After work, she goes home and cooks dinner. In the evening, she does exercise: she runs in the park near her house for thirty minutes. Then she watches a film or reads a book. She goes to bed at ten thirty." aria-label="Listen">▶</button></div><div class="ia-q"><div class="ia-r"><span><b>1</b> How does Maria go to work?</span><select class="ia-s" data-ans="by bus"><option value="">–</option><option>by bus</option><option>by bike</option><option>on foot</option></select></div><div class="ia-r"><span><b>2</b> Where does she have lunch?</span><select class="ia-s" data-ans="in the office"><option value="">–</option><option>at home</option><option>in the office</option><option>in a café</option></select></div><div class="ia-r"><span><b>3</b> What does she do in the evening?</span><select class="ia-s" data-ans="She runs in the park"><option value="">–</option><option>She runs in the park</option><option>She goes shopping</option><option>She plays football</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Check</button><button class="btn-o" type="button" data-ia="show">Show answers</button><button class="btn-o" type="button" data-ia="rst">Reset</button><span class="score"></span></div><p class="ia-t"><b>Check yourself:</b></p><div class="ie-tw"><label><input type="checkbox"> I can spell my name, phone number and email.</label><br><label><input type="checkbox"> I can say /ɪ/ /iː/ /æ/ /e/ and /θ/ /s/ /v/ /w/.</label><br><label><input type="checkbox"> I can say 6 sentences about myself without reading.</label></div><details class="vb-tn"><summary>Teacher’s checklist</summary><p>Can the student read the IPA correctly? Mix up /θ/–/s/ or /v/–/w/? Say the 4 pairs in full sentences? Introduce themselves in 6+ sentences? Note who needs review for lesson 2.</p></details></section></div>`;

CONTENT["ie-listen"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">11</b><p><b>LISTENING</b> Listen to two new neighbours. Listen again and choose the answers.</p></div><figure class="ie-fig"><img src="intro-017.jpg" alt="Students interview each other in pairs"></figure><div class="row"><button class="btn" type="button" data-ia-play="1">▶ Play</button><button class="btn-o" type="button" data-ia-play="0">■ Stop</button></div><div class="ia-dlg"><p class="ia-ln r1"><b>Anna</b> <span>Hi! I’m Anna. I just moved in next door.</span> <button type="button" class="flm-chip ia-say" data-ia-say="Hi! I’m Anna. I just moved in next door." aria-label="Listen">▶</button></p><p class="ia-ln r0"><b>Ben</b> <span>Nice to meet you, Anna. I’m Ben. What do you do?</span> <button type="button" class="flm-chip ia-say" data-ia-say="Nice to meet you, Anna. I’m Ben. What do you do?" aria-label="Listen">▶</button></p><p class="ia-ln r1"><b>Anna</b> <span>I work in a hospital. I usually start at eight and finish at five.</span> <button type="button" class="flm-chip ia-say" data-ia-say="I work in a hospital. I usually start at eight and finish at five." aria-label="Listen">▶</button></p><p class="ia-ln r0"><b>Ben</b> <span>That’s early! I’m a designer, so I work from home. I start at nine.</span> <button type="button" class="flm-chip ia-say" data-ia-say="That’s early! I’m a designer, so I work from home. I start at nine." aria-label="Listen">▶</button></p><p class="ia-ln r1"><b>Anna</b> <span>Lucky you! What do you do in your free time?</span> <button type="button" class="flm-chip ia-say" data-ia-say="Lucky you! What do you do in your free time?" aria-label="Listen">▶</button></p><p class="ia-ln r0"><b>Ben</b> <span>I play badminton on Saturdays, and I’m gonna join a gym next week. How about you?</span> <button type="button" class="flm-chip ia-say" data-ia-say="I play badminton on Saturdays, and I’m gonna join a gym next week. How about you?" aria-label="Listen">▶</button></p><p class="ia-ln r1"><b>Anna</b> <span>I love cooking, and I wanna try yoga.</span> <button type="button" class="flm-chip ia-say" data-ia-say="I love cooking, and I wanna try yoga." aria-label="Listen">▶</button></p></div><div class="ia-q"><div class="ia-r"><span><b>1</b> Anna starts work at …</span><select class="ia-s" data-ans="eight"><option value="">–</option><option>seven</option><option>eight</option><option>nine</option></select></div><div class="ia-r"><span><b>2</b> Ben’s job is …</span><select class="ia-s" data-ans="designer"><option value="">–</option><option>doctor</option><option>designer</option><option>teacher</option></select></div><div class="ia-r"><span><b>3</b> Ben plays badminton on …</span><select class="ia-s" data-ans="Saturdays"><option value="">–</option><option>Saturdays</option><option>Sundays</option><option>Fridays</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Check</button><button class="btn-o" type="button" data-ia="show">Show answers</button><button class="btn-o" type="button" data-ia="rst">Reset</button><span class="score"></span></div><p class="ia-t"><b>Fast speech:</b> gonna = going to · wanna = want to · did you → “didja”</p><p class="ia-t"><b>Speaking:</b> interview your partner, then tell the class 2–3 sentences with He / She + verb-s.</p><div class="row"><button type="button" class="flm-chip ia-say" data-ia-say="What do you do?">What do you do?</button><button type="button" class="flm-chip ia-say" data-ia-say="What time do you usually get up?">What time do you usually get up?</button><button type="button" class="flm-chip ia-say" data-ia-say="How do you get to work or school?">How do you get to work or school?</button><button type="button" class="flm-chip ia-say" data-ia-say="What do you like to do in your free time?">What do you like to do in your free time?</button></div></section></div>`;

;

CONTENT["ie-all-web"]="<div class=\"lq\"><section class=\"card inner lqs\"><div class=\"step\"><b class=\"l\">\u2605</b><p><b>PRONUNCIATION PRACTICE</b> Luy\u1ec7n ph\u00e1t \u00e2m tr\u1ef1c tuy\u1ebfn. N\u1ebfu trang kh\u00f4ng hi\u1ec7n b\u00ean d\u01b0\u1edbi, b\u1ea5m n\u00fat \u0111\u1ec3 m\u1edf trong tab m\u1edbi.</p></div><div class=\"row\"><a class=\"btn\" href=\"https://tranyen17805-ship-it.github.io/englink-pronunciation/\" target=\"_blank\" rel=\"noopener\">Open in new tab</a></div><iframe src=\"https://tranyen17805-ship-it.github.io/englink-pronunciation/\" title=\"Englink Pronunciation\" loading=\"lazy\" allow=\"microphone; autoplay; fullscreen\" style=\"width:100%;height:min(78vh,720px);min-height:480px;border:1px solid var(--line);border-radius:14px;margin-top:12px;background:#fff\"></iframe></section></div>";
(function(){var a=["start", "goals", "spell", "ipa", "vowels", "pairs", "cons", "tongue", "guess", "greet", "intro", "read", "listen"];a.forEach(function(k){if(CONTENT["ie-"+k]!==undefined)CONTENT["ie-all-"+k]=CONTENT["ie-"+k]})})();

CONTENT["ia-lead"]="<div class=\"lq\"><section class=\"card inner lqs\"><div class=\"step\"><b class=\"l\">1</b><p><b>SPEAKING</b> Describe the photo. Where are the people? What are they doing?</p></div><div class=\"ia-ph\">Photo · ảnh minh hoạ sẽ được thêm</div><p class=\"ia-t\"><b>Goals:</b> I can talk about likes and dislikes.</p><details class=\"vb-tn\"><summary>Teacher’s notes</summary><p>Elicit: <i>They are in a school canteen / corridor. They are talking.</i> Preview names Ryan, Izzy and Becky before listening.</p></details></section></div>";

CONTENT["ia-dlg"]="<div class=\"lq\"><section class=\"card inner lqs\"><div class=\"step\"><b class=\"l\">2</b><p>Read and listen to the dialogue. Find the names of the people in the photo.</p></div><div class=\"row\"><button class=\"btn\" type=\"button\" data-ia-play=\"1\">▶ Play dialogue (2.02)</button><button class=\"btn-o\" type=\"button\" data-ia-play=\"0\">■ Stop</button></div><div class=\"ia-dlg\"><p class=\"ia-ln r0\"><b>Ryan</b> <span>Hi, Izzy. Can I sit here?</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Hi, Izzy. Can I sit here?\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r1\"><b>Izzy</b> <span>Yes, of course. This is Becky. She’s new.</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Yes, of course. This is Becky. She’s new.\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r0\"><b>Ryan</b> <span>Hi, Becky. I’m Ryan, Izzy’s brother.</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Hi, Becky. I’m Ryan, Izzy’s brother.\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r2\"><b>Becky</b> <span>Hi. Nice to meet you!</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Hi. Nice to meet you!\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r0\"><b>Ryan</b> <span>Where are you from, Becky?</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Where are you from, Becky?\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r2\"><b>Becky</b> <span>I’m from London. I moved here two weeks ago.</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I’m from London. I moved here two weeks ago.\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r0\"><b>Ryan</b> <span><mark class=\"dh\">I love</mark> London. I’ve got friends there. I sometimes visit them and we go skateboarding.</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I love London. I’ve got friends there. I sometimes visit them and we go skateboarding.\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r1\"><b>Izzy</b> <span>Do you like skateboarding, Becky?</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Do you like skateboarding, Becky?\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r2\"><b>Becky</b> <span>Not really. But <mark class=\"dh\">I like</mark> ice skating.</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Not really. But I like ice skating.\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r1\"><b>Izzy</b> <span>Me too! Let’s go ice skating after school.</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Me too! Let’s go ice skating after school.\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r2\"><b>Becky</b> <span>Great idea!</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Great idea!\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r0\"><b>Ryan</b> <span><mark class=\"dh\">I’m not very keen on</mark> ice skating. What do you think of bowling?</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I’m not very keen on ice skating. What do you think of bowling?\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r2\"><b>Becky</b> <span>Bowling? <mark class=\"dh\">I hate</mark> it.</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Bowling? I hate it.\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r0\"><b>Ryan</b> <span>Oh. Actually, <mark class=\"dh\">I don’t mind</mark> ice skating…</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Oh. Actually, I don’t mind ice skating…\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r1\"><b>Izzy</b> <span>There’s the bell. I’ve got maths, then history.</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"There’s the bell. I’ve got maths, then history.\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r2\"><b>Becky</b> <span>I’ve got PE now. <mark class=\"dh\">I love</mark> PE! See you after school, Izzy!</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I’ve got PE now. I love PE! See you after school, Izzy!\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r1\"><b>Izzy</b> <span>Bye, Becky.</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Bye, Becky.\" aria-label=\"Listen\">▶</button></p><p class=\"ia-ln r0\"><b>Ryan</b> <span>Yeah … Bye…</span> <button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"Yeah … Bye…\" aria-label=\"Listen\">▶</button></p></div><p class=\"ia-t\">Key phrases in the dialogue are highlighted. Click ▶ on a line to hear it.</p></section><section class=\"card inner lqs\"><div class=\"step\"><b class=\"l\">3</b><p>Are the sentences true or false? Choose T or F.</p></div><div class=\"ia-q\"><div class=\"ia-r\"><span><b>1</b> This is the first time Izzy and Ryan meet.</span><select class=\"ia-s\" data-ans=\"F\"><option value=\"\">–</option><option>T</option><option>F</option></select></div><div class=\"ia-r\"><span><b>2</b> This is the first time Becky and Ryan meet.</span><select class=\"ia-s\" data-ans=\"T\"><option value=\"\">–</option><option>T</option><option>F</option></select></div><div class=\"ia-r\"><span><b>3</b> Ryan sometimes goes skateboarding in London.</span><select class=\"ia-s\" data-ans=\"T\"><option value=\"\">–</option><option>T</option><option>F</option></select></div><div class=\"ia-r\"><span><b>4</b> Becky does not like skateboarding or bowling.</span><select class=\"ia-s\" data-ans=\"T\"><option value=\"\">–</option><option>T</option><option>F</option></select></div><div class=\"ia-r\"><span><b>5</b> Ryan and Becky agree to go ice skating after school.</span><select class=\"ia-s\" data-ans=\"T\"><option value=\"\">–</option><option>T</option><option>F</option></select></div><div class=\"ia-r\"><span><b>6</b> Izzy and Becky have got PE next.</span><select class=\"ia-s\" data-ans=\"F\"><option value=\"\">–</option><option>T</option><option>F</option></select></div></div><div class=\"row ia-bar\"><button class=\"btn\" type=\"button\" data-ia=\"chk\">Check</button><button class=\"btn-o\" type=\"button\" data-ia=\"show\">Show answers</button><button class=\"btn-o\" type=\"button\" data-ia=\"rst\">Reset</button><span class=\"score\"></span></div><details class=\"vb-tn\"><summary>Answer key</summary><p>1 F (they are brother and sister) · 2 T · 3 T · 4 T · 5 T · 6 F (Izzy has maths, then history; Becky has PE)</p></details></section></div>";

CONTENT["ia-vocab"]="<div class=\"lq\"><section class=\"card inner lqs\"><div class=\"step\"><b class=\"l\">4</b><p><b>VOCABULARY</b> Add three words from the dialogue in exercise 2 to each list.</p></div><div class=\"ia-cols\"><div class=\"ia-col\"><h4>Sports and hobbies</h4><span class=\"ia-g\">board games</span><span class=\"ia-g\">drawing</span><div class=\"ia-fill\"><input type=\"text\" class=\"ia-in\" placeholder=\"…\" aria-label=\"Sports and hobbies\"><input type=\"text\" class=\"ia-in\" placeholder=\"…\" aria-label=\"Sports and hobbies\"><input type=\"text\" class=\"ia-in\" placeholder=\"…\" aria-label=\"Sports and hobbies\"></div><p class=\"ia-ans\" hidden>skateboarding · ice skating · bowling</p></div><div class=\"ia-col\"><h4>School subjects</h4><span class=\"ia-g\">drama</span><span class=\"ia-g\">IT (information technology)</span><div class=\"ia-fill\"><input type=\"text\" class=\"ia-in\" placeholder=\"…\" aria-label=\"School subjects\"><input type=\"text\" class=\"ia-in\" placeholder=\"…\" aria-label=\"School subjects\"><input type=\"text\" class=\"ia-in\" placeholder=\"…\" aria-label=\"School subjects\"></div><p class=\"ia-ans\" hidden>maths · history · PE</p></div></div><div class=\"row\"><button class=\"btn-o\" type=\"button\" data-ia=\"words\">Show answers</button></div><p class=\"ia-t\">→ Vocabulary Builder · Sports and hobbies: page 117</p></section><section class=\"card inner lqs\"><div class=\"step\"><b class=\"l\">5</b><p>Work in pairs. How many more words can you add to the lists in exercise 4 in three minutes? Use the pictures and your own ideas.</p></div><div class=\"ia-ph\">Pictures · Subjects and Hobbies (ảnh sẽ được thêm)</div><div class=\"row\"><button class=\"btn\" type=\"button\" data-ia-timer=\"180\">⏱ Start 3:00</button><b class=\"ia-time\">3:00</b></div><div class=\"ia-cols\"><div class=\"ia-col\"><h4>Subjects</h4><textarea class=\"ia-ta\" rows=\"4\" placeholder=\"e.g. chemistry, geography, music…\"></textarea></div><div class=\"ia-col\"><h4>Hobbies</h4><textarea class=\"ia-ta\" rows=\"4\" placeholder=\"e.g. gymnastics, chess, dancing…\"></textarea></div></div><details class=\"vb-tn\"><summary>Possible answers</summary><p><b>Subjects:</b> chemistry / science, geography, music · <b>Hobbies:</b> gymnastics, chess, dancing</p></details></section></div>";

CONTENT["ia-key"]="<div class=\"lq\"><section class=\"card inner lqs\"><div class=\"step\"><b class=\"l\">6</b><p><b>KEY PHRASES</b> Label the phrases A (like), B (OK) or C (don’t like). Which phrases are in the dialogue in exercise 2?</p></div><h3>Likes and dislikes</h3><div class=\"ia-q ia-two\"><div class=\"ia-r\"><span><b>I can’t stand…</b></span><select class=\"ia-s\" data-ans=\"C\"><option value=\"\">–</option><option>A</option><option>B</option><option>C</option></select></div><div class=\"ia-r\"><span><b>I love…</b> <em class=\"ia-in-d\" hidden>· in the dialogue</em></span><select class=\"ia-s\" data-ans=\"A\"><option value=\"\">–</option><option>A</option><option>B</option><option>C</option></select></div><div class=\"ia-r\"><span><b>… isn’t bad.</b></span><select class=\"ia-s\" data-ans=\"B\"><option value=\"\">–</option><option>A</option><option>B</option><option>C</option></select></div><div class=\"ia-r\"><span><b>I don’t mind…</b> <em class=\"ia-in-d\" hidden>· in the dialogue</em></span><select class=\"ia-s\" data-ans=\"B\"><option value=\"\">–</option><option>A</option><option>B</option><option>C</option></select></div><div class=\"ia-r\"><span><b>I (quite) like…</b> <em class=\"ia-in-d\" hidden>· in the dialogue</em></span><select class=\"ia-s\" data-ans=\"A\"><option value=\"\">–</option><option>A</option><option>B</option><option>C</option></select></div><div class=\"ia-r\"><span><b>… is great.</b></span><select class=\"ia-s\" data-ans=\"A\"><option value=\"\">–</option><option>A</option><option>B</option><option>C</option></select></div><div class=\"ia-r\"><span><b>I hate…</b> <em class=\"ia-in-d\" hidden>· in the dialogue</em></span><select class=\"ia-s\" data-ans=\"C\"><option value=\"\">–</option><option>A</option><option>B</option><option>C</option></select></div><div class=\"ia-r\"><span><b>I’m really keen on…</b></span><select class=\"ia-s\" data-ans=\"A\"><option value=\"\">–</option><option>A</option><option>B</option><option>C</option></select></div><div class=\"ia-r\"><span><b>… is terrible.</b></span><select class=\"ia-s\" data-ans=\"C\"><option value=\"\">–</option><option>A</option><option>B</option><option>C</option></select></div></div><div class=\"row ia-bar\"><button class=\"btn\" type=\"button\" data-ia=\"chk\">Check</button><button class=\"btn-o\" type=\"button\" data-ia=\"show\">Show answers</button><button class=\"btn-o\" type=\"button\" data-ia=\"rst\">Reset</button><span class=\"score\"></span></div><div class=\"row\"><button class=\"btn-o\" type=\"button\" data-ia=\"dlg\">Show phrases in the dialogue</button></div><div class=\"row\"><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I can’t stand\">I can’t stand…</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I love\">I love…</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\" isn’t bad.\">… isn’t bad.</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I don’t mind\">I don’t mind…</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I quite like\">I (quite) like…</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\" is great.\">… is great.</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I hate\">I hate…</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I’m really keen on\">I’m really keen on…</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\" is terrible.\">… is terrible.</button></div><details class=\"vb-tn\"><summary>Answer key</summary><p><b>A (like):</b> I love…, I (quite) like…, … is great, I’m really keen on… · <b>B (OK):</b> … isn’t bad, I don’t mind… · <b>C (don’t like):</b> I can’t stand…, I hate…, … is terrible. · In the dialogue: I love, I (quite) like, I don’t mind, I hate.</p></details></section></div>";

CONTENT["ia-speak"]="<div class=\"lq\"><section class=\"card inner lqs\"><div class=\"step\"><b class=\"l\">7</b><p><b>SPEAKING</b> Work in pairs, taking turns to be A and B.</p></div><p><b>Student A:</b> Find out your partner’s opinion of school subjects. Put them into groups A, B and C from exercise 6.<br><b>Student B:</b> Answer A’s questions using phrases from exercise 6.</p><div class=\"flm-sb\"><p class=\"sb l\">What do you think of PE?</p><p class=\"sb r\">I don’t mind it.</p></div><div class=\"row\"><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"What do you think of PE?\">What do you think of PE?</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I don’t mind it.\">I don’t mind it.</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I love maths!\">I love maths!</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"I can’t stand history.\">I can’t stand history.</button></div></section><section class=\"card inner lqs\"><div class=\"step\"><b class=\"l\">8</b><p><b>SPEAKING</b> Work in pairs. Try to find three sports or hobbies which you and your partner both like.</p></div><div class=\"ia-ph\">Photo · hội thoại mẫu (ảnh sẽ được thêm)</div><div class=\"flm-sb\"><p class=\"sb l\">Do you like drawing?</p><p class=\"sb r\">No, I don’t. But I like board games.</p><p class=\"sb l\">Me too! Do you like …?</p></div><div class=\"ia-fill\"><input class=\"ia-in\" placeholder=\"1\"><input class=\"ia-in\" placeholder=\"2\"><input class=\"ia-in\" placeholder=\"3\"></div></section></div>";


CONTENT["ia-vb"]="<div class=\"lq\"><section class=\"card inner lqs\"><div class=\"step\"><b class=\"l\">1</b><p><b>VOCABULARY BUILDER</b> Introduction 1A · Sports and hobbies. Match the icons with eight of the sports and hobbies below.</p></div><div class=\"row\"><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"basketball\">basketball</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"board games\">board games</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"bowling\">bowling</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"chess\">chess</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"cycling\">cycling</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"dancing\">dancing</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"drama\">drama</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"drawing\">drawing</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"football\">football</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"gymnastics\">gymnastics</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"ice hockey\">ice hockey</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"ice skating\">ice skating</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"listening to music\">listening to music</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"skateboarding\">skateboarding</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"swimming\">swimming</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"video games\">video games</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"volleyball\">volleyball</button><button type=\"button\" class=\"flm-chip ia-say\" data-ia-say=\"watching films\">watching films</button></div><div class=\"ia-icons\"><div class=\"ia-ic\"><span class=\"ia-n\">1</span><img src=\"intro-018.jpg\" alt=\"Icon 1\" width=\"110\" height=\"110\"><select class=\"ia-s\" data-ans=\"basketball\"><option value=\"\">–</option><option>basketball</option><option>board games</option><option>bowling</option><option>chess</option><option>cycling</option><option>dancing</option><option>drama</option><option>drawing</option><option>football</option><option>gymnastics</option><option>ice hockey</option><option>ice skating</option><option>listening to music</option><option>skateboarding</option><option>swimming</option><option>video games</option><option>volleyball</option><option>watching films</option></select></div><div class=\"ia-ic\"><span class=\"ia-n\">2</span><img src=\"intro-019.jpg\" alt=\"Icon 2\" width=\"110\" height=\"110\"><select class=\"ia-s\" data-ans=\"chess\"><option value=\"\">–</option><option>basketball</option><option>board games</option><option>bowling</option><option>chess</option><option>cycling</option><option>dancing</option><option>drama</option><option>drawing</option><option>football</option><option>gymnastics</option><option>ice hockey</option><option>ice skating</option><option>listening to music</option><option>skateboarding</option><option>swimming</option><option>video games</option><option>volleyball</option><option>watching films</option></select></div><div class=\"ia-ic\"><span class=\"ia-n\">3</span><img src=\"intro-020.jpg\" alt=\"Icon 3\" width=\"110\" height=\"110\"><select class=\"ia-s\" data-ans=\"ice hockey\"><option value=\"\">–</option><option>basketball</option><option>board games</option><option>bowling</option><option>chess</option><option>cycling</option><option>dancing</option><option>drama</option><option>drawing</option><option>football</option><option>gymnastics</option><option>ice hockey</option><option>ice skating</option><option>listening to music</option><option>skateboarding</option><option>swimming</option><option>video games</option><option>volleyball</option><option>watching films</option></select></div><div class=\"ia-ic\"><span class=\"ia-n\">4</span><img src=\"intro-021.jpg\" alt=\"Icon 4\" width=\"110\" height=\"110\"><select class=\"ia-s\" data-ans=\"video games\"><option value=\"\">–</option><option>basketball</option><option>board games</option><option>bowling</option><option>chess</option><option>cycling</option><option>dancing</option><option>drama</option><option>drawing</option><option>football</option><option>gymnastics</option><option>ice hockey</option><option>ice skating</option><option>listening to music</option><option>skateboarding</option><option>swimming</option><option>video games</option><option>volleyball</option><option>watching films</option></select></div><div class=\"ia-ic\"><span class=\"ia-n\">5</span><img src=\"intro-022.jpg\" alt=\"Icon 5\" width=\"110\" height=\"110\"><select class=\"ia-s\" data-ans=\"ice skating\"><option value=\"\">–</option><option>basketball</option><option>board games</option><option>bowling</option><option>chess</option><option>cycling</option><option>dancing</option><option>drama</option><option>drawing</option><option>football</option><option>gymnastics</option><option>ice hockey</option><option>ice skating</option><option>listening to music</option><option>skateboarding</option><option>swimming</option><option>video games</option><option>volleyball</option><option>watching films</option></select></div><div class=\"ia-ic\"><span class=\"ia-n\">6</span><img src=\"intro-023.jpg\" alt=\"Icon 6\" width=\"110\" height=\"110\"><select class=\"ia-s\" data-ans=\"listening to music\"><option value=\"\">–</option><option>basketball</option><option>board games</option><option>bowling</option><option>chess</option><option>cycling</option><option>dancing</option><option>drama</option><option>drawing</option><option>football</option><option>gymnastics</option><option>ice hockey</option><option>ice skating</option><option>listening to music</option><option>skateboarding</option><option>swimming</option><option>video games</option><option>volleyball</option><option>watching films</option></select></div><div class=\"ia-ic\"><span class=\"ia-n\">7</span><img src=\"intro-024.jpg\" alt=\"Icon 7\" width=\"110\" height=\"110\"><select class=\"ia-s\" data-ans=\"cycling\"><option value=\"\">–</option><option>basketball</option><option>board games</option><option>bowling</option><option>chess</option><option>cycling</option><option>dancing</option><option>drama</option><option>drawing</option><option>football</option><option>gymnastics</option><option>ice hockey</option><option>ice skating</option><option>listening to music</option><option>skateboarding</option><option>swimming</option><option>video games</option><option>volleyball</option><option>watching films</option></select></div><div class=\"ia-ic\"><span class=\"ia-n\">8</span><img src=\"intro-025.jpg\" alt=\"Icon 8\" width=\"110\" height=\"110\"><select class=\"ia-s\" data-ans=\"drama\"><option value=\"\">–</option><option>basketball</option><option>board games</option><option>bowling</option><option>chess</option><option>cycling</option><option>dancing</option><option>drama</option><option>drawing</option><option>football</option><option>gymnastics</option><option>ice hockey</option><option>ice skating</option><option>listening to music</option><option>skateboarding</option><option>swimming</option><option>video games</option><option>volleyball</option><option>watching films</option></select></div></div><div class=\"row ia-bar\"><button class=\"btn\" type=\"button\" data-ia=\"chk\">Check</button><button class=\"btn-o\" type=\"button\" data-ia=\"show\">Show answers</button><button class=\"btn-o\" type=\"button\" data-ia=\"rst\">Reset</button><span class=\"score\"></span></div><details class=\"vb-tn\"><summary>Answer key</summary><p>1 basketball · 2 chess · 3 ice hockey · 4 video games · 5 ice skating · 6 listening to music · 7 cycling · 8 drama</p></details></section><section class=\"card inner lqs\"><div class=\"step\"><b class=\"l\">2</b><p>Which sports and hobbies from exercise 1 can you do …?</p></div><p><b>a</b> on your own? &nbsp; <b>b</b> at home? &nbsp; <b>c</b> in a team?</p><div class=\"ul-w\"><table class=\"ul ia-tb\"><thead><tr><th>Sport or hobby</th><th>a · on your own</th><th>b · at home</th><th>c · in a team</th></tr></thead><tbody><tr><td><b>basketball</b></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"basketball – on your own\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"basketball – at home\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"basketball – in a team\"></td></tr><tr><td><b>board games</b></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"board games – on your own\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"board games – at home\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"board games – in a team\"></td></tr><tr><td><b>bowling</b></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"bowling – on your own\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"bowling – at home\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"bowling – in a team\"></td></tr><tr><td><b>chess</b></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"chess – on your own\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"chess – at home\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"chess – in a team\"></td></tr><tr><td><b>cycling</b></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"cycling – on your own\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"cycling – at home\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"cycling – in a team\"></td></tr><tr><td><b>dancing</b></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"dancing – on your own\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"dancing – at home\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"dancing – in a team\"></td></tr><tr><td><b>drama</b></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"drama – on your own\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"drama – at home\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"drama – in a team\"></td></tr><tr><td><b>drawing</b></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"drawing – on your own\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"drawing – at home\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"drawing – in a team\"></td></tr><tr><td><b>football</b></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"football – on your own\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"football – at home\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"football – in a team\"></td></tr><tr><td><b>gymnastics</b></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"gymnastics – on your own\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"gymnastics – at home\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"gymnastics – in a team\"></td></tr><tr><td><b>ice hockey</b></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"ice hockey – on your own\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"ice hockey – at home\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"ice hockey – in a team\"></td></tr><tr><td><b>ice skating</b></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"ice skating – on your own\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"ice skating – at home\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"ice skating – in a team\"></td></tr><tr><td><b>listening to music</b></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"listening to music – on your own\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"listening to music – at home\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"listening to music – in a team\"></td></tr><tr><td><b>skateboarding</b></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"skateboarding – on your own\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"skateboarding – at home\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"skateboarding – in a team\"></td></tr><tr><td><b>swimming</b></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"swimming – on your own\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"swimming – at home\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"swimming – in a team\"></td></tr><tr><td><b>video games</b></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"video games – on your own\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"video games – at home\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"video games – in a team\"></td></tr><tr><td><b>volleyball</b></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"volleyball – on your own\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"volleyball – at home\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"volleyball – in a team\"></td></tr><tr><td><b>watching films</b></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"watching films – on your own\"></td><td><input type=\"checkbox\" data-sg=\"1\" aria-label=\"watching films – at home\"></td><td><input type=\"checkbox\" data-sg=\"0\" aria-label=\"watching films – in a team\"></td></tr></tbody></table></div><div class=\"row\"><button class=\"btn-o\" type=\"button\" data-ia=\"sug\">Show suggested answers</button><button class=\"btn-o\" type=\"button\" data-ia=\"clr\">Clear</button></div><p class=\"ia-t\">Answers are open: many hobbies fit more than one group. Discuss with your partner and give a reason.</p></section></div>";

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
  cur=11;tabi=0;sec=null;unitView();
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
  else if(b.classList.contains("nx")){if(tabi<secs(cur).length){tabi++;unitView()}else goFrame("unit-1")}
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
