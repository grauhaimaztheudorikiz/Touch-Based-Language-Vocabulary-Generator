
    const THIGEMES = [
      {r:'i', desc:'a single tap', kind:'tap', count:1, mora:1},
      {r:'a', desc:'two taps', kind:'tap', count:2, mora:2},
      {r:'n', desc:'three taps', kind:'tap', count:3, mora:3},
      {r:'m', desc:'four taps', kind:'tap', count:4, mora:4},
      {r:'l', desc:'a single stroke', kind:'stroke', count:1, mora:1},
      {r:'v', desc:'two strokes back and forth', kind:'stroke', count:2, mora:2},
      {r:'s', desc:'three strokes back and forth', kind:'stroke', count:3, mora:3},
      {r:'w', desc:'four strokes back and forth', kind:'stroke', count:4, mora:4},
      {r:'g', desc:'a counterclockwise motion', kind:'spiral', direction:'counterclockwise', count:1, mora:2},
      {r:'p', desc:'a clockwise motion', kind:'spiral', direction:'clockwise', count:1, mora:2},
      {r:'x', desc:'two strokes in the same direction', kind:'cross', count:2, mora:2},
      {r:'f', desc:'three strokes in the same direction', kind:'cross', count:3, mora:3},
      {r:'e', desc:'four strokes in the same direction', kind:'cross', count:4, mora:4}
    ];
    const BY_ROMAN = Object.fromEntries(THIGEMES.map(t=>[t.r,t]));
    const GLYPH_CACHE={};
    const ORIGINS = {
      native:{label:'Of native origin', set:'ianmlvswgp', min:3, max:4, mora:9, className:''},
      sub1:{label:'From Substrate 1', set:'ianmlvswgxfe', min:3, max:4, mora:8, className:'sub1'},
      sub2:{label:'From Substrate 2', set:'ianlvs', min:4, max:5, mora:9, className:'sub2'}
    };
    const STORAGE_KEY='nerisian-a-vocabulary-v1';
    let vocabulary = loadVocabulary();
    let generated = [];
    let generatedNames = [];
    let generatedMorphemes = [];
    const DISPLAY_KEY='nerisian-a-horizontal-v1';
    const DISPLAY_SIZE_KEY='nerisian-a-display-size-v1';
    let displayHorizontally=false,displaySize=22;
    try {
      displayHorizontally=localStorage.getItem(DISPLAY_KEY)==='on';
      const savedSize=Number(localStorage.getItem(DISPLAY_SIZE_KEY));
      if(savedSize>=12&&savedSize<=40)displaySize=savedSize;
    } catch {}

    function loadVocabulary(){
      try { const value=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'); return Array.isArray(value)?value.filter(x=>x&&typeof x.word==='string').map(x=>({word:x.word.toLowerCase(),translation:String(x.translation||''),origin:String(x.origin||'unknown'),kind:String(x.kind||(x.origin==='human'?'human':'root')),ambiguous:!!x.ambiguous,parts:Array.isArray(x.parts)?x.parts:null})):[]; }
      catch { return []; }
    }
    function saveVocabulary(){ localStorage.setItem(STORAGE_KEY,JSON.stringify(vocabulary)); renderVocabulary(); updateCounts(); renderGenerated(); renderNames(); renderMorphemes(); }
    function archimedeanSpiral(clockwise){
      const cx=50,cy=50,startRadius=36,endRadius=7,turn=clockwise?1:-1;
      const drop=startRadius-endRadius, theta0=-Math.PI/2, angle=turn*Math.PI*2;
      const point=u=>{
        const theta=theta0+angle*u, radius=startRadius-drop*u;
        return [cx+radius*Math.cos(theta),cy+radius*Math.sin(theta)];
      };
      const tangent=u=>{
        const theta=theta0+angle*u, radius=startRadius-drop*u;
        return [-drop*Math.cos(theta)-radius*Math.sin(theta)*angle,
                -drop*Math.sin(theta)+radius*Math.cos(theta)*angle];
      };
      const fmt=p=>p.map(v=>v.toFixed(2)).join(' ');
      let d=`M ${fmt(point(0))}`;
      for(let i=0;i<4;i++){
        const u0=i/4,u1=(i+1)/4,from=point(u0),to=point(u1),t0=tangent(u0),t1=tangent(u1),step=(u1-u0)/3;
        const c1=[from[0]+t0[0]*step,from[1]+t0[1]*step];
        const c2=[to[0]-t1[0]*step,to[1]-t1[1]*step];
        d+=` C ${fmt(c1)} ${fmt(c2)} ${fmt(to)}`;
      }
      return d;
    }
    function glyphBounds(drawing){
      let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
      const point=(x,y)=>{minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);};
      const numbers=s=>(s.match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi)||[]).map(Number);
      function cubic(p0,p1,p2,p3){
        const evaluate=(a,b,c,d,t)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d;
        function extrema(a,b,c,d){
          const A=-a+3*b-3*c+d,B=2*(a-2*b+c),C=b-a;
          if(Math.abs(A)<1e-10)return Math.abs(B)<1e-10?[]:[-C/B];
          const discriminant=B*B-4*A*C;
          if(discriminant<0)return [];
          return [(-B+Math.sqrt(discriminant))/(2*A),(-B-Math.sqrt(discriminant))/(2*A)];
        }
        point(...p0);point(...p3);
        const ts=[...extrema(p0[0],p1[0],p2[0],p3[0]),...extrema(p0[1],p1[1],p2[1],p3[1])];
        for(const t of ts)if(t>0&&t<1)point(evaluate(p0[0],p1[0],p2[0],p3[0],t),evaluate(p0[1],p1[1],p2[1],p3[1],t));
      }
      for(const match of drawing.matchAll(/<(line|polyline|path)\b([^>]*)>/g)){
        const attrs=Object.fromEntries([...match[2].matchAll(/([\w-]+)="([^"]*)"/g)].map(m=>[m[1],m[2]]));
        if(match[1]==='line') {point(+attrs.x1,+attrs.y1);point(+attrs.x2,+attrs.y2);}
        else if(match[1]==='polyline'){
          const values=numbers(attrs.points);for(let i=0;i<values.length;i+=2)point(values[i],values[i+1]);
        } else {
          const values=numbers(attrs.d);let from=values.slice(0,2);
          for(let i=2;i+5<values.length;i+=6){
            const end=values.slice(i+4,i+6);
            cubic(from,values.slice(i,i+2),values.slice(i+2,i+4),end);from=end;
          }
        }
      }
      // Include the round stroke caps and joins in the visual bounds.
      return {minX:minX-3,minY:minY-3,maxX:maxX+3,maxY:maxY+3};
    }
    function svgGlyph(letter){
      if(GLYPH_CACHE[letter])return GLYPH_CACHE[letter].markup;
      const t=BY_ROMAN[letter]; if(!t) return '';
      const common='fill="none" stroke="#352e39" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';
      let drawing='';
      if(t.kind==='tap'){
        const pts=[]; const n=t.count+1; for(let i=0;i<n;i++) pts.push(t.r==='i'?(i===0?'25 75':'75 25'):`${20+i*(60/t.count)} ${i%2===0?73:23}`);
        drawing=`<polyline points="${pts.join(' ')}" ${common}/>`;
      } else if(t.kind==='stroke'){
        const pts=[]; for(let i=0;i<=t.count;i++) pts.push(t.r==='l'?(i===0?'25 25':'75 75'):`${25+i*(50/t.count)} ${i%2===0?23:73}`);
        drawing=`<polyline points="${pts.join(' ')}" ${common}/>`;
      } else if(t.kind==='spiral'){
        const path=archimedeanSpiral(t.direction==='clockwise');
        drawing=`<path d="${path}" ${common}/>`;
      } else {
        if(t.r==='x'){
          drawing=`<line x1="20" y1="20" x2="80" y2="80" ${common}/><line x1="20" y1="80" x2="80" y2="20" ${common}/>`;
        } else {
          const x1=25,y1=23,x2=75,y2=73;
          const slash=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${common}/>`;
          const bars=[]; const n=t.count-1;
          for(let i=0;i<n;i++){
            const fraction=(i+1)/t.count, x=x1+(x2-x1)*fraction, y=y1+(y2-y1)*fraction;
            const halfLength=Math.hypot(x2-x1,y2-y1)*(t.r==='f'?2/3:1/2)/2;
            bars.push(`<line x1="${x-halfLength/Math.sqrt(2)}" y1="${y+halfLength/Math.sqrt(2)}" x2="${x+halfLength/Math.sqrt(2)}" y2="${y-halfLength/Math.sqrt(2)}" ${common}/>`);
          }
          drawing=slash+bars.join('');
        }
      }
      const b=glyphBounds(drawing),scale=68/Math.max(b.maxX-b.minX,b.maxY-b.minY);
      const tx=50-scale*(b.minX+b.maxX)/2,ty=50-scale*(b.minY+b.maxY)/2;
      const evenStroke=drawing.replaceAll('stroke-width="6"',`stroke-width="${6/scale}"`);
      const markup=`<svg viewBox="0 0 100 100" role="img" aria-label="${t.r} thigeme"><g transform="translate(${tx} ${ty}) scale(${scale})">${evenStroke}</g></svg>`;
      GLYPH_CACHE[letter]={markup,scale,tx,ty,bounds:b};
      return markup;
    }
    function script(word){
      const letters=[...word];
      if(displayHorizontally)return `<span class="script-word rotated" aria-label="Nerisian A script ${word}">${letters.map(c=>svgGlyph(c)).join('')}</span>`;
      const columns=[],perColumn=Math.max(1,Math.floor(132/(displaySize+2)));
      for(let i=0;i<letters.length;i+=perColumn)columns.push(`<span class="script-column">${letters.slice(i,i+perColumn).map(c=>svgGlyph(c)).join('')}</span>`);
      return `<span class="script-word vertical-script" aria-label="Nerisian A script ${word}">${columns.join('')}</span>`;
    }
    function moraCount(word){ return [...word].reduce((n,c)=>n+(BY_ROMAN[c]?.mora||0),0); }
    function longestRun(word){
      let longest=0,run=0,last='';
      for(const c of word){run=c===last?run+1:1;last=c;longest=Math.max(longest,run);}
      return longest;
    }
    function validFor(word,key){ const o=ORIGINS[key]; return [...word].every(c=>o.set.includes(c)) && word.length>=o.min && word.length<=o.max && moraCount(word)<=o.mora && longestRun(word)<=originSettings[key].repetition; }
    function eligibleOrigins(word){ return Object.keys(ORIGINS).filter(k=>validFor(word,k)); }
    function labelFor(word,trueOrigin){ const fits=eligibleOrigins(word); return document.getElementById('unknown-toggle').checked && fits.length>1 ? 'unknown' : (trueOrigin||fits[0]||'unknown'); }
    function originBadge(key){ const label=key==='human'?'Of human origin':key==='unknown'?'Unknown origin':(ORIGINS[key]?.label||'Unknown origin'); return `<span class="origin ${key==='human'?'human':key==='unknown'?'unknown':(ORIGINS[key]?.className||'')}">${label}</span>`; }
    function displayRoman(item){ return item.kind==='name' ? item.word[0].toUpperCase()+item.word.slice(1) : item.word; }
    const UTULA={i:"'",a:'g',n:'d',m:'b',l:'h',v:'k',s:'t',w:'p',g:'n',p:'m',x:'y',f:'l',e:'w'};
    const WILLIAMS={i:['a',true],a:['ka',false],n:['ta',false],m:['na',false],l:['e',true],v:['ke',false],s:['te',false],w:['ne',false],g:['i',true],p:['u',true],x:['ko',false],f:['to',false],e:['no',false]};
    function utulaRoman(word){
      // Treat the apostrophe as a consonant marker when inserting the vowel.
      // Omit it at word edges, where it cannot appear in this spelling.
      return [...word].map(letter=>UTULA[letter]).join('a').replace(/^'|'$/g,'')||'a';
    }
    function williamsRoman(word){
      let result='', previous='';
      for(const letter of word){
        const [syllable,optionalL]=WILLIAMS[letter], vowel=syllable.at(-1);
        result+=(optionalL&&previous===vowel?'l':'')+syllable; previous=vowel;
      }
      return result;
    }
    function romanValues(word,capitalize=false){
      const values=[word,utulaRoman(word),williamsRoman(word)];
      return capitalize?values.map(v=>v.charAt(0).toUpperCase()+v.slice(1)):values;
    }
    function romanLines(word,capitalize=false,alternatesOnly=false){
      const labels=['Nguyen-Reclamación','Utula-Schmid','Williams-Nakamura'];
      return '<span class="romanizations">'+romanValues(word,capitalize).map((value,i)=>
        alternatesOnly&&i===0?'':`<span class="roman-line"><small>${labels[i]}</small><b>${escapeHtml(value)}</b></span>`
      ).join('')+'</span>';
    }
    function validMorpheme(word){ return word.length>=1&&word.length<=2&&[...word].every(c=>ORIGINS.native.set.includes(c))&&longestRun(word)<=originSettings.native.repetition; }
    function validCompound(word){ return word.length>=6&&word.length<=10&&[...word].every(c=>BY_ROMAN[c]); }
    function touchText(word){ return [...word].map(c=>BY_ROMAN[c].desc).join(', '); }
    function setNotice(text){ const n=document.getElementById('notice'); n.textContent=text; n.classList.add('show'); clearTimeout(setNotice.timer); setNotice.timer=setTimeout(()=>n.classList.remove('show'),4500); }
    function updateCounts(){ document.getElementById('hero-count').textContent=vocabulary.length; document.getElementById('tab-count').textContent=vocabulary.length; }
    function renderGenerated(){
      const root=document.getElementById('generated-list');
      if(!generated.length){ root.innerHTML='<div class="empty"><div><div class="empty-mark">✳</div><strong>Your next roots will appear here</strong>Choose a batch size and generate a fresh set.</div></div>'; return; }
      root.innerHTML=generated.map((item,i)=>{
        const already=vocabulary.some(v=>v.word===item.word);
        const label=labelFor(item.word,item.origin);
        return `<article class="word-row">${script(item.word)}${romanLines(item.word)}${originBadge(label)}<span class="touch">${touchText(item.word)}</span><button class="add-word" data-add="${i}" ${already?'disabled':''}>${already?'In vocabulary':'Add to vocabulary'}</button></article>`;
      }).join('');
      root.querySelectorAll('[data-add]').forEach(button=>button.addEventListener('click',()=>{
        const item=generated[Number(button.dataset.add)]; if(!item||vocabulary.some(v=>v.word===item.word)) return;
        vocabulary.unshift({word:item.word,translation:'',origin:item.origin,kind:item.kind||'root',ambiguous:!!item.ambiguous,parts:item.parts||null}); saveVocabulary(); renderGenerated(); renderNames(); setNotice(`${displayRoman(item)} added to your vocabulary.`);
      }));
    }
    function renderNames(){
      const root=document.getElementById('name-list');
      if(!generatedNames.length){ root.innerHTML='<div class="empty"><div><div class="empty-mark">✧</div><strong>Your names will appear here</strong>Choose how roots may combine, then generate a batch.</div></div>'; return; }
      root.innerHTML=generatedNames.map((item,i)=>{
        const already=vocabulary.some(v=>v.word===item.word);
        const origin=item.origin==='unknown'||(document.getElementById('unknown-toggle').checked&&item.ambiguous)?'unknown':item.origin;
        return `<article class="word-row name-row">${script(item.word)}${romanLines(item.word,true)}${originBadge(origin)}<span class="touch">${touchText(item.word)}</span><button class="add-word" data-add-name="${i}" ${already?'disabled':''}>${already?'In vocabulary':'Add to vocabulary'}</button></article>`;
      }).join('');
      root.querySelectorAll('[data-add-name]').forEach(button=>button.addEventListener('click',()=>{
        const item=generatedNames[Number(button.dataset.addName)]; if(!item||vocabulary.some(v=>v.word===item.word))return;
        vocabulary.unshift({word:item.word,translation:'',origin:item.origin,kind:'name',ambiguous:item.ambiguous,parts:item.parts});
        saveVocabulary(); renderGenerated(); renderNames(); setNotice(`${displayRoman(item)} added to your vocabulary.`);
      }));
    }
    function renderMorphemes(){
      const root=document.getElementById('morpheme-list');
      if(!generatedMorphemes.length){
        root.innerHTML='<div class="empty"><div><div class="empty-mark">◇</div><strong>No morphemes to display</strong>Generate a batch using the native thigeme settings.</div></div>';
        return;
      }
      root.innerHTML=generatedMorphemes.map((word,i)=>{
        const saved=vocabulary.some(v=>v.word===word);
        return `<article class="word-row morpheme-row">${script(word)}${romanLines(word)}<span class="touch">${touchText(word)}</span><button class="add-word" data-add-morpheme="${i}" ${saved?'disabled':''}>${saved?'In vocabulary':'Add to vocabulary'}</button></article>`;
      }).join('');
      root.querySelectorAll('[data-add-morpheme]').forEach(button=>button.addEventListener('click',()=>{
        const word=generatedMorphemes[Number(button.dataset.addMorpheme)];
        if(!word||vocabulary.some(v=>v.word===word))return;
        vocabulary.unshift({word,translation:'',origin:'native',kind:'morpheme'});
        saveVocabulary();
        document.getElementById('morpheme-summary').textContent='Morpheme added to vocabulary.';
      }));
    }
    function generateMorphemes(){
      const size=Math.max(1,Math.min(500,Math.floor(Number(document.getElementById('morpheme-count').value)||20)));
      document.getElementById('morpheme-count').value=size;
      const pool=candidatePool('native',new Set(vocabulary.map(v=>v.word)),1,2);
      generatedMorphemes=[];
      while(pool.length&&generatedMorphemes.length<size)generatedMorphemes.push(pickFromPool(pool,true));
      renderMorphemes();
      document.getElementById('morpheme-summary').textContent=`${generatedMorphemes.length} native morphemes · one or two thigemes${generatedMorphemes.length<size?' · available sequences exhausted':''}`;
    }
    function renderVocabulary(){
      const root=document.getElementById('vocab-list');
      if(!vocabulary.length){ root.innerHTML='<div class="empty"><div><div class="empty-mark">▤</div><strong>Your vocabulary is ready to grow</strong>Add a generated root or enter a romanized word above.</div></div>'; return; }
      root.innerHTML=vocabulary.map((item,i)=>{
        const inferred=eligibleOrigins(item.word); const origin=item.kind==='human'||item.origin==='human'?'human':item.kind==='name'?(item.origin==='unknown'||(document.getElementById('unknown-toggle').checked&&item.ambiguous)?'unknown':item.origin):(item.origin==='manual'?(inferred.length>1?'unknown':(inferred[0]||'unknown')):labelFor(item.word,item.origin));
        return `<article class="vocab-row">${script(item.word)}<span class="roman-edit-group"><small>Nguyen-Reclamación</small><input class="roman-edit" data-word="${i}" value="${escapeHtml(displayRoman(item))}" aria-label="Edit Nguyen-Reclamación romanization" spellcheck="false">${romanLines(item.word,item.kind==='name',true)}</span><span class="origin-wrap">${item.kind==='morpheme'?'<span class="origin">Morpheme</span>':originBadge(origin)}</span><span class="touch">${touchText(item.word)}</span><input class="translation" data-translation="${i}" value="${escapeHtml(item.translation)}" placeholder="Add translation…" aria-label="Translation for ${escapeHtml(displayRoman(item))}"><button class="remove" data-remove="${i}" aria-label="Remove ${escapeHtml(displayRoman(item))}" title="Remove word">×</button></article>`;
      }).join('');
      root.querySelectorAll('[data-word]').forEach(input=>input.addEventListener('change',()=>{
        const index=Number(input.dataset.word), next=input.value.trim().toLowerCase(), fits=eligibleOrigins(next);
        const item=vocabulary[index], isHuman=item.kind==='human'||item.origin==='human', valid=isHuman?[...next].every(c=>BY_ROMAN[c]):item.kind==='morpheme'?validMorpheme(next):item.kind==='name'?validCompound(next):fits.length>0;
        if(!next||![...next].every(c=>BY_ROMAN[c])||!valid||vocabulary.some((v,i)=>i!==index&&v.word===next)){
          input.value=displayRoman(item);
          const hasUnusableLetter=[...next].some(c=>!BY_ROMAN[c]);
          document.getElementById('validation').textContent=hasUnusableLetter?letterEditMessage(item):'This edit must fit its root or compound structure and stay unique in your vocabulary.';
          return;
        }
        item.word=next;
        if(item.kind!=='name'&&item.kind!=='morpheme'&&!isHuman&&item.origin!=='manual'&&!fits.includes(item.origin)) item.origin='manual';
        document.getElementById('validation').textContent=''; saveVocabulary(); renderGenerated();
      }));
      root.querySelectorAll('[data-translation]').forEach(input=>input.addEventListener('change',()=>{vocabulary[Number(input.dataset.translation)].translation=input.value.trim();localStorage.setItem(STORAGE_KEY,JSON.stringify(vocabulary));}));
      root.querySelectorAll('[data-remove]').forEach(button=>button.addEventListener('click',()=>{vocabulary.splice(Number(button.dataset.remove),1);saveVocabulary();renderGenerated();renderNames();}));
    }
    function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
    function letterEditMessage(item){
      if(item.kind==='human'||item.origin==='human')return 'Loan words of human origin can only use the letters i a n m l v s w g p x f e (see List of Letters for transcription details)';
      let source=item.origin;
      if(source==='manual')source=eligibleOrigins(item.word)[0];
      if(item.kind==='name'&&source==='unknown'&&item.parts?.length)source=eligibleOrigins(item.parts[0])[0];
      if(source==='native')return 'Words of native origin can only use the letters i a n m l v s w g p';
      if(source==='sub1')return 'Loan words from Substrate 1 can only use the letters i a n m l v s w g x f e';
      if(source==='sub2')return 'Loan words from Substrate 2 can only use the letters i a n l v s';
      return 'This word can only use letters that appear in the List of Letters.';
    }
    const TRANSCRIPTION_HINTS={i:'j',n:'z',v:'r, u, y',g:'b, c',p:'d, o, q',x:'t',f:'h, k'};
    function buildLetterTable(){ document.getElementById('letters-table').innerHTML=THIGEMES.map(t=>`<tr><td class="letter-cell"><span class="glyph">${svgGlyph(t.r)}</span></td><td class="roman-cell">${t.r}${TRANSCRIPTION_HINTS[t.r]?` (${TRANSCRIPTION_HINTS[t.r]})`:''}</td><td class="roman-cell">${escapeHtml(t.r==='i'?"(')":UTULA[t.r])}</td><td class="roman-cell">${WILLIAMS[t.r][1]?'(l)':''}${WILLIAMS[t.r][0]}</td><td class="touch">${t.desc}</td></tr>`).join(''); }
    const ORIGIN_KEYS=['native','sub1','sub2'];
    const ORIGIN_SETTINGS_KEY='nerisian-a-origin-settings-v1';
    const ORIGIN_TITLES={native:'Native',sub1:'Substrate 1',sub2:'Substrate 2'};
    function defaultOriginSettings(){
      return Object.fromEntries(ORIGIN_KEYS.map(key=>[key,{repetition:3,letters:Object.fromEntries([...ORIGINS[key].set].map(c=>[c,50]))}]));
    }
    function loadOriginSettings(){
      const settings=defaultOriginSettings();
      try {
        const saved=JSON.parse(localStorage.getItem(ORIGIN_SETTINGS_KEY)||'null');
        for(const key of ORIGIN_KEYS){
          const repetition=Number(saved?.[key]?.repetition);
          if(Number.isInteger(repetition)&&repetition>=1&&repetition<=5)settings[key].repetition=repetition;
          for(const c of ORIGINS[key].set){
            const value=saved?.[key]?.letters?.[c];
            if(typeof value==='number'&&value>=0&&value<=100)settings[key].letters[c]=value;
          }
        }
      } catch {}
      return settings;
    }
    let originSettings=loadOriginSettings();
    function saveOriginSettings(){ localStorage.setItem(ORIGIN_SETTINGS_KEY,JSON.stringify(originSettings)); }
    function refreshOriginResults(){ renderGenerated(); renderNames(); renderMorphemes(); renderVocabulary(); }
    function renderOriginSettings(){
      const root=document.getElementById('origin-settings');
      const labels=['No repetition','Twice','Three times','Four times','Five times'];
      root.innerHTML=ORIGIN_KEYS.map(key=>{
        const settings=originSettings[key];
        return `<section class="origin-card" data-origin-card="${key}"><div class="origin-card-head"><h3>${ORIGIN_TITLES[key]}</h3><button class="secondary" type="button" data-reset-origin="${key}">Reset</button></div>
          <h4>Thigeme Repetition</h4><div class="repetition-choices" role="radiogroup" aria-label="${ORIGIN_TITLES[key]} thigeme repetition">${labels.map((label,i)=>`<label><input type="radio" name="repeat-${key}" value="${i+1}" ${settings.repetition===i+1?'checked':''} data-repeat="${key}">${label}</label>`).join('')}</div>
          <h4>Thigeme Frequency</h4>${[...ORIGINS[key].set].map(c=>`<div class="letter-weight"><label for="weight-${key}-${c}">${c}</label><input id="weight-${key}-${c}" type="range" min="0" max="100" value="${settings.letters[c]}" data-letter-weight="${key}" data-letter="${c}"><output for="weight-${key}-${c}">${settings.letters[c]}</output></div>`).join('')}</section>`;
      }).join('');
    }
    document.getElementById('origin-settings').addEventListener('input',e=>{
      const input=e.target;
      if(input.dataset.repeat)originSettings[input.dataset.repeat].repetition=Number(input.value);
      if(input.dataset.letterWeight){
        originSettings[input.dataset.letterWeight].letters[input.dataset.letter]=Number(input.value);
        input.nextElementSibling.textContent=input.value;
      }
    });
    document.getElementById('origin-settings').addEventListener('change',e=>{
      if(e.target.dataset.repeat||e.target.dataset.letterWeight){saveOriginSettings();refreshOriginResults();}
    });
    document.getElementById('origin-settings').addEventListener('click',e=>{
      const key=e.target.dataset.resetOrigin;
      if(key){originSettings[key]=defaultOriginSettings()[key];saveOriginSettings();renderOriginSettings();refreshOriginResults();}
    });
    function weights(){ return Object.fromEntries(ORIGIN_KEYS.map(k=>[k,Number(document.getElementById('value-'+k).value)||0])); }
    function updateShares(){
      const w=weights(), total=Object.values(w).reduce((a,b)=>a+b,0), shares=Object.fromEntries(ORIGIN_KEYS.map(k=>[k,total?Math.round(w[k]/total*100):Math.round(100/3)]));
      if(!total) shares.native=34,shares.sub1=33,shares.sub2=33;
      ORIGIN_KEYS.forEach(k=>document.getElementById('share-'+k).textContent=shares[k]+'%');
      document.getElementById('weight-note').textContent=total?`Shares: ${shares.native}% native · ${shares.sub1}% Substrate 1 · ${shares.sub2}% Substrate 2`:'All weights are 0, so the next batch will use equal shares.';
    }
    function syncSetting(source,key){ const v=Math.max(0,Math.min(100,Number(source.value)||0)); document.getElementById('range-'+key).value=v; document.getElementById('value-'+key).value=v; updateShares(); }
    ORIGIN_KEYS.forEach(k=>{
      document.getElementById('range-'+k).addEventListener('input',e=>syncSetting(e.target,k));
      document.getElementById('value-'+k).addEventListener('input',e=>syncSetting(e.target,k));
      document.getElementById('value-'+k).addEventListener('blur',e=>syncSetting(e.target,k));
    });
    function quotaPlan(count,w){
      let total=Object.values(w).reduce((a,b)=>a+b,0); if(!total) w={native:1,sub1:1,sub2:1},total=3;
      const raw=ORIGIN_KEYS.map(k=>({key:k,value:count*w[k]/total}));
      const result=Object.fromEntries(raw.map(x=>[x.key,Math.floor(x.value)]));
      let left=count-Object.values(result).reduce((a,b)=>a+b,0);
      raw.sort((a,b)=>(b.value-Math.floor(b.value))-(a.value-Math.floor(a.value)));
      for(let i=0;i<left;i++)result[raw[i%raw.length].key]++;
      return result;
    }
    function candidatePool(origin,blocked,min=ORIGINS[origin].min,max=ORIGINS[origin].max){
      const o=ORIGINS[origin], settings=originSettings[origin], chars=[...o.set], pool=[];
      const mean=chars.reduce((sum,c)=>sum+settings.letters[c],0)/chars.length;
      if(!mean)return pool;
      function walk(word,mora,weight,last,run){
        if(word.length>=min&&word.length<=max&&!blocked.has(word))pool.push({word,weight});
        if(word.length===max)return;
        for(const c of chars){
          const next=mora+BY_ROMAN[c].mora, nextRun=c===last?run+1:1, letterWeight=settings.letters[c];
          if(next<=o.mora&&nextRun<=settings.repetition&&letterWeight>0)walk(word+c,next,weight*(letterWeight/mean),c,nextRun);
        }
      }
      walk('',0,1,'',0); return pool;
    }
    function pickFromPool(pool,remove=false){
      if(!pool.length)return null;
      const total=pool.reduce((sum,entry)=>sum+entry.weight,0);
      let choice=Math.random()*total;
      for(let i=0;i<pool.length;i++){
        choice-=pool[i].weight;
        if(choice<0||i===pool.length-1)return remove?pool.splice(i,1)[0].word:pool[i].word;
      }
      return null;
    }
    function pickWeightedOrigin(w,available=ORIGIN_KEYS){
      const active=available.filter(k=>w[k]>0); if(!active.length)return available[Math.floor(Math.random()*available.length)];
      const total=active.reduce((sum,k)=>sum+w[k],0); let pick=Math.random()*total;
      for(const key of active){pick-=w[key];if(pick<0)return key;}
      return active[active.length-1];
    }
    function generateNames(){
      const size=Math.max(1,Math.min(200,Math.floor(Number(document.getElementById('name-count').value)||20)));
      document.getElementById('name-count').value=size;
      const blocked=new Set(vocabulary.map(v=>v.word)), pools=Object.fromEntries(ORIGIN_KEYS.map(k=>[k,candidatePool(k,blocked)]));
      const w=weights(), sameOrigin=document.getElementById('same-origin-toggle').checked, used=new Set(blocked), batch=[];
      const hasOriginWeights=ORIGIN_KEYS.some(k=>w[k]>0);
      const available=ORIGIN_KEYS.filter(k=>pools[k].length>=(sameOrigin?2:1)&&(!hasOriginWeights||w[k]>0));
      if(!available.length){generatedNames=[];renderNames();document.getElementById('name-summary').textContent='No roots meet the current origin settings.';return;}
      let attempts=0, limit=size*80;
      while(batch.length<size&&attempts<limit){
        attempts++;
        const sourceA=pickWeightedOrigin(w,available), sourceB=sameOrigin?sourceA:pickWeightedOrigin(w,available), poolA=pools[sourceA], poolB=pools[sourceB];
        if(poolA.length<1||poolB.length<1||(sourceA===sourceB&&poolA.length<2))continue;
        const rootA=pickFromPool(poolA), rootB=pickFromPool(poolB);
        if(rootA===rootB)continue;
        const word=rootA+rootB; if(used.has(word)||(sourceA===sourceB&&longestRun(word)>originSettings[sourceA].repetition))continue;
        used.add(word);
        const ambiguous=eligibleOrigins(rootA).length>1||eligibleOrigins(rootB).length>1;
        const origin=sourceA===sourceB?sourceA:'unknown';
        batch.push({word,origin,kind:'name',ambiguous,parts:[rootA,rootB]});
      }
      generatedNames=batch; renderNames();
      document.getElementById('name-summary').textContent=`${batch.length} compound names · two distinct roots · ${sameOrigin?'same origin only':'mixed origins allowed'}`;
      if(batch.length<size)setNotice(`Generated ${batch.length} of ${size} names; increase the source weights or remove saved words to expand the available pool.`);
    }
    function generateBatch(){
      const size=Math.max(1,Math.min(500,Math.floor(Number(document.getElementById('batch-size').value)||20)));
      document.getElementById('batch-size').value=size;
      const plan=quotaPlan(size,weights()), blocked=new Set(vocabulary.map(v=>v.word)), seen=new Set(blocked), batch=[];
      let exhausted=0;
      for(const origin of ORIGIN_KEYS){
        const pool=candidatePool(origin,seen);
        const count=plan[origin];
        for(let i=0;i<count;i++){
          if(!pool.length){exhausted+=count-i;break;}
          const word=pickFromPool(pool,true);
          seen.add(word); batch.push({word,origin});
        }
      }
      for(let i=batch.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[batch[i],batch[j]]=[batch[j],batch[i]];}
      generated=batch; renderGenerated();
      const shares=Object.values(weights()).every(x=>x===0)?'using equal shares':`shares ${document.getElementById('share-native').textContent} / ${document.getElementById('share-sub1').textContent} / ${document.getElementById('share-sub2').textContent}`;
      document.getElementById('batch-summary').textContent=`${batch.length} roots · ${shares}${document.getElementById('unknown-toggle').checked?' · overlapping roots marked unknown':''}`;
      if(exhausted) setNotice(`${exhausted} root${exhausted===1?'':'s'} could not be generated with the current settings and vocabulary.`);
    }
    document.getElementById('generate').addEventListener('click',generateBatch);
    document.getElementById('generate-morphemes').addEventListener('click',generateMorphemes);
    document.getElementById('generate-names').addEventListener('click',generateNames);
    document.getElementById('unknown-toggle').addEventListener('change',()=>{renderGenerated();renderVocabulary();renderNames();});
    document.getElementById('reset-settings').addEventListener('click',()=>{
      for(const [key,value] of [['native',100],['sub1',20],['sub2',7]])syncSetting({value},key);
      document.getElementById('unknown-toggle').checked=true;
      document.getElementById('batch-size').value=20;
      document.getElementById('name-count').value=20;
      renderGenerated();renderVocabulary();renderNames();
      document.getElementById('batch-summary').textContent='Generation settings reset to defaults.';
    });
    document.getElementById('add-form').addEventListener('submit',e=>{
      e.preventDefault(); const input=document.getElementById('new-word'), word=input.value.trim().toLowerCase(), translation=document.getElementById('new-translation').value.trim(), error=document.getElementById('validation');
      const fits=eligibleOrigins(word), compound=validCompound(word);
      if(!word||![...word].every(c=>BY_ROMAN[c])){error.textContent='Use only Nerisian A romanization letters: i a n m l v s w g p x f e.';return;}
      if(!fits.length&&!compound){error.textContent='Enter a root that fits Nerisian A structure or a compound of 6–10 letters.';return;}
      if(vocabulary.some(v=>v.word===word)){error.textContent='That romanization is already in your vocabulary.';return;}
      vocabulary.unshift({word,translation,origin:compound?'unknown':'manual',kind:compound?'name':'root'}); saveVocabulary(); renderGenerated();renderNames(); input.value='';document.getElementById('new-translation').value='';error.textContent='';
    });
    const HUMAN_CHANGES={j:'i',z:'n',u:'v',y:'v',r:'v',b:'g',c:'g',d:'p',o:'p',q:'p',t:'x',h:'f',k:'f'};
    function humanRomanization(source){
      const normalized=source.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); let result='';
      for(const char of normalized){
        if(/[a-z]/.test(char)){
          const converted=HUMAN_CHANGES[char]||char;
          if(!BY_ROMAN[converted])return {error:`The letter “${char}” has no Nerisian A romanization rule yet.`};
          result+=converted;
        } else if(/\p{L}/u.test(char)) return {error:`The character “${char}” has no Nerisian A romanization rule yet.`};
      }
      return result?{word:result}:{error:'Enter a word containing letters.'};
    }
    const humanInput=document.getElementById('human-word');
    function updateHumanPreview(){
      const preview=document.getElementById('loan-preview'), conversion=humanRomanization(humanInput.value.trim());
      preview.innerHTML=conversion.word?romanLines(conversion.word):'Romanizations <strong>—</strong>';
    }
    humanInput.addEventListener('input',updateHumanPreview);
    document.getElementById('loan-form').addEventListener('submit',e=>{
      e.preventDefault(); const source=humanInput.value.trim(), conversion=humanRomanization(source), error=document.getElementById('loan-error');
      if(conversion.error){error.textContent=conversion.error;return;}
      if(vocabulary.some(v=>v.word===conversion.word)){error.textContent='That romanization is already in your vocabulary.';return;}
      vocabulary.unshift({word:conversion.word,translation:source,origin:'human',kind:'human'});
      saveVocabulary();renderGenerated();renderNames();humanInput.value='';updateHumanPreview();error.textContent=`Added ${conversion.word} as a human loan word.`;
    });
    document.getElementById('export-vocab').addEventListener('click',()=>{
      const rows=[['Romanization','Origin','Translation','Touch description'],...vocabulary.map(v=>[v.word,v.origin==='human'?'Of human origin':(eligibleOrigins(v.word).map(k=>ORIGINS[k].label).join(' / ')||'Unknown'),v.translation,touchText(v.word)])];
      const csv=rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n');
      const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='nerisian-a-vocabulary.csv';a.click();URL.revokeObjectURL(a.href);
    });
    document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{
      document.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-selected',String(t===tab)));
      document.querySelectorAll('.content').forEach(c=>c.classList.toggle('active',c.id===tab.getAttribute('aria-controls')));
      const settings=document.getElementById('generation-settings');
      if(tab.id==='tab-names')document.getElementById('names-settings-mount').appendChild(settings);
      if(tab.id==='tab-generate')document.querySelector('#panel-generate .generator-layout').appendChild(settings);
    }));
    function syncDisplayToggles(){
      document.querySelectorAll('[data-display-horizontal]').forEach(button=>button.setAttribute('aria-pressed',String(displayHorizontally)));
      document.documentElement.style.setProperty('--display-glyph-size',displaySize+'px');
      document.querySelectorAll('[data-display-size]').forEach(input=>input.value=displaySize);
      document.querySelectorAll('[data-display-size-value]').forEach(output=>output.textContent=displaySize);
    }
    document.querySelectorAll('[data-display-horizontal]').forEach(button=>button.addEventListener('click',()=>{
      displayHorizontally=!displayHorizontally;
      try { localStorage.setItem(DISPLAY_KEY,displayHorizontally?'on':'off'); } catch {}
      syncDisplayToggles(); renderGenerated(); renderMorphemes(); renderNames(); renderVocabulary();
    }));
    let resizeFrame=0;
    document.querySelectorAll('[data-display-size]').forEach(input=>input.addEventListener('input',()=>{
      displaySize=Number(input.value);
      try { localStorage.setItem(DISPLAY_SIZE_KEY,String(displaySize)); } catch {}
      syncDisplayToggles();
      cancelAnimationFrame(resizeFrame);
      resizeFrame=requestAnimationFrame(()=>{if(!displayHorizontally){renderGenerated();renderMorphemes();renderNames();renderVocabulary();}});
    }));
    syncDisplayToggles(); buildLetterTable(); renderOriginSettings(); updateShares(); updateCounts(); renderVocabulary(); renderNames(); generateMorphemes(); generateBatch();
  
