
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
    const DOT_RADIUS=3;
    // Let the page scroll without the browser stepping a focused number input.
    document.addEventListener('wheel',event=>{
      const input=event.target.closest?.('input[type="number"]');
      if(input&&document.activeElement===input)input.blur();
    },{capture:true,passive:true});
    // Strengths are parallel to the base thigemes. Older saved words are flat.
    function strengthString(word, strengths){
      return [...word].map((_,i)=>['0','1','2'].includes(strengths?.[i])?strengths[i]:'1').join('');
    }
    function wordKey(item){return item.word+':'+strengthString(item.word,item.strengths);}
    function sameWord(a,b){return wordKey(a)===wordKey(b);}
    function parseStrengthWord(text){
      let word='',strengths='';
      for(let i=0;i<text.length;i++){
        const c=text[i];
        if(!BY_ROMAN[c])return null;
        word+=c;
        strengths+=/^[012]$/.test(text[i+1]||'')?text[++i]:'1';
      }
      return word?{word,strengths}:null;
    }
    function markedRoman(word,strengths){
      const levels=strengthString(word,strengths);
      return [...word].map((c,i)=>c+levels[i]).join('');
    }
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
      try { const value=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'); return Array.isArray(value)?value.filter(x=>x&&typeof x.word==='string').map(x=>({word:x.word.toLowerCase(),strengths:strengthString(x.word,x.strengths),translation:String(x.translation||''),origin:String(x.origin||'unknown'),kind:String(x.kind||(x.origin==='human'?'human':'root')),ambiguous:!!x.ambiguous,parts:Array.isArray(x.parts)?x.parts:null})):[]; }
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
    function svgGlyph(letter,strength='1'){
      if(strength==='0'||strength==='2'){
        const base=svgGlyph(letter);
        return base.replace('</svg>',`<circle class="thigeme-dot" cx="${strength==='0'?8:92}" cy="50" r="${DOT_RADIUS}" fill="#352e39"/></svg>`);
      }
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
    function script(word,strengths){
      const letters=[...word].map((c,i)=>svgGlyph(c,strengthString(word,strengths)[i]));
      if(displayHorizontally)return `<span class="script-word rotated" aria-label="Nerisian A script ${word}">${letters.join('')}</span>`;
      const columns=[],perColumn=Math.max(1,Math.floor(132/(displaySize+2)));
      for(let i=0;i<letters.length;i+=perColumn)columns.push(`<span class="script-column">${letters.slice(i,i+perColumn).join('')}</span>`);
      return `<span class="script-word vertical-script" aria-label="Nerisian A script ${word}">${columns.join('')}</span>`;
    }
    function moraCount(word){ return [...word].reduce((n,c)=>n+(BY_ROMAN[c]?.mora||0),0); }
    function longestRun(word){
      let longest=0,run=0,last='';
      for(const c of word){run=c===last?run+1:1;last=c;longest=Math.max(longest,run);}
      return longest;
    }
    function validFor(word,key){
      const o=ORIGINS[key],s=originSettings[key],m=moraCount(word);
      return [...word].every(c=>o.set.includes(c)) && word.length>=s.minT && word.length<=s.maxT && m>=s.minM && m<=s.maxM && longestRun(word)<=s.repetition;
    }
    function eligibleOrigins(word){ return Object.keys(ORIGINS).filter(k=>validFor(word,k)); }
    function labelFor(word,trueOrigin){ const fits=eligibleOrigins(word); return document.getElementById('unknown-toggle').checked && fits.length>1 ? 'unknown' : (trueOrigin||fits[0]||'unknown'); }
    function originBadge(key){ const label=key==='human'?'Of human origin':key==='unknown'?'Unknown origin':(ORIGINS[key]?.label||'Unknown origin'); return `<span class="origin ${key==='human'?'human':key==='unknown'?'unknown':(ORIGINS[key]?.className||'')}">${label}</span>`; }
    function displayRoman(item){const value=markedRoman(item.word,item.strengths);return item.kind==='name'?value[0].toUpperCase()+value.slice(1):value;}
    const UTULA={i:"'",a:'g',n:'d',m:'b',l:'h',v:'k',s:'t',w:'p',g:'n',p:'m',x:'y',f:'l',e:'w'};
    const WILLIAMS={i:['a',true],a:['ka',false],n:['ta',false],m:['na',false],l:['e',true],v:['ke',false],s:['te',false],w:['ne',false],g:['i',true],p:['u',true],x:['ko',false],f:['to',false],e:['no',false]};
    function utulaRoman(word,strengths){
      const levels=strengthString(word,strengths),vowels=['i','a','u'];
      return [...word].map((letter,i)=>UTULA[letter]+vowels[Number(levels[i])]).join('').replace(/^'/,'');
    }
    function williamsRoman(word,strengths){
      let result='', previous='';
      const levels=strengthString(word,strengths),accents={a:['à','á'],e:['è','é'],i:['ì','í'],o:['ò','ó'],u:['ù','ú']};
      for(const [i,letter] of [...word].entries()){
        const [syllable,optionalL]=WILLIAMS[letter], vowel=syllable.at(-1);
        const marked=levels[i]==='1'?vowel:accents[vowel][levels[i]==='0'?0:1];
        result+=(optionalL&&previous===vowel?'l':'')+syllable.slice(0,-1)+marked; previous=vowel;
      }
      return result;
    }
    function romanValues(word,capitalize=false,strengths){
      const values=[markedRoman(word,strengths),utulaRoman(word,strengths),williamsRoman(word,strengths)];
      return capitalize?values.map(v=>v.charAt(0).toUpperCase()+v.slice(1)):values;
    }
    function romanLines(word,capitalize=false,alternatesOnly=false,strengths){
      const labels=['Nguyen-Reclamación','Utula-Schmid','Williams-Nakamura'];
      return '<span class="romanizations">'+romanValues(word,capitalize,strengths).map((value,i)=>
        alternatesOnly&&i===0?'':`<span class="roman-line"><small>${labels[i]}</small><b>${escapeHtml(value)}</b></span>`
      ).join('')+'</span>';
    }
    function validMorpheme(word){ return word.length>=1&&word.length<=2&&[...word].every(c=>ORIGINS.native.set.includes(c))&&longestRun(word)<=originSettings.native.repetition; }
    function validCompound(word){
      for(let i=1;i<word.length;i++){
        if(eligibleOrigins(word.slice(0,i)).length&&eligibleOrigins(word.slice(i)).length)return true;
      }
      return false;
    }
    function touchText(word,strengths){const levels=strengthString(word,strengths),names=['weak','flat','strong'];return [...word].map((c,i)=>`${BY_ROMAN[c].desc} (${names[Number(levels[i])]})`).join(', ');}
    function setNotice(text){ const n=document.getElementById('notice'); n.textContent=text; n.classList.add('show'); clearTimeout(setNotice.timer); setNotice.timer=setTimeout(()=>n.classList.remove('show'),4500); }
    function updateCounts(){ document.getElementById('hero-count').textContent=vocabulary.length; document.getElementById('tab-count').textContent=vocabulary.length; }
    function renderGenerated(){
      const root=document.getElementById('generated-list');
      if(!generated.length){ root.innerHTML='<div class="empty"><div><div class="empty-mark">✳</div><strong>Your next roots will appear here</strong>Choose a batch size and generate a fresh set.</div></div>'; return; }
      root.innerHTML=generated.map((item,i)=>{
        const already=vocabulary.some(v=>sameWord(v,item));
        const label=labelFor(item.word,item.origin);
        return `<article class="word-row">${script(item.word,item.strengths)}${romanLines(item.word,false,false,item.strengths)}${originBadge(label)}<span class="touch">${touchText(item.word,item.strengths)}</span><button class="add-word" data-add="${i}" ${already?'disabled':''}>${already?'In vocabulary':'Add to vocabulary'}</button></article>`;
      }).join('');
      root.querySelectorAll('[data-add]').forEach(button=>button.addEventListener('click',()=>{
        const item=generated[Number(button.dataset.add)]; if(!item||vocabulary.some(v=>sameWord(v,item))) return;
        vocabulary.unshift({...item,translation:'',kind:item.kind||'root'}); saveVocabulary(); renderGenerated(); renderNames(); setNotice(`${displayRoman(item)} added to your vocabulary.`);
      }));
    }
    function renderNames(){
      const root=document.getElementById('name-list');
      if(!generatedNames.length){ root.innerHTML='<div class="empty"><div><div class="empty-mark">✧</div><strong>Your names will appear here</strong>Choose how roots may combine, then generate a batch.</div></div>'; return; }
      root.innerHTML=generatedNames.map((item,i)=>{
        const already=vocabulary.some(v=>sameWord(v,item));
        const origin=item.origin==='unknown'||(document.getElementById('unknown-toggle').checked&&item.ambiguous)?'unknown':item.origin;
        return `<article class="word-row name-row">${script(item.word,item.strengths)}${romanLines(item.word,true,false,item.strengths)}${originBadge(origin)}<span class="touch">${touchText(item.word,item.strengths)}</span><button class="add-word" data-add-name="${i}" ${already?'disabled':''}>${already?'In vocabulary':'Add to vocabulary'}</button></article>`;
      }).join('');
      root.querySelectorAll('[data-add-name]').forEach(button=>button.addEventListener('click',()=>{
        const item=generatedNames[Number(button.dataset.addName)]; if(!item||vocabulary.some(v=>sameWord(v,item)))return;
        vocabulary.unshift({...item,translation:'',kind:'name'});
        saveVocabulary(); renderGenerated(); renderNames(); setNotice(`${displayRoman(item)} added to your vocabulary.`);
      }));
    }
    function renderMorphemes(){
      const root=document.getElementById('morpheme-list');
      if(!generatedMorphemes.length){
        root.innerHTML='<div class="empty"><div><div class="empty-mark">◇</div><strong>No morphemes to display</strong>Generate a batch using the native thigeme settings.</div></div>';
        return;
      }
      root.innerHTML=generatedMorphemes.map((item,i)=>{
        const saved=vocabulary.some(v=>sameWord(v,item));
        return `<article class="word-row morpheme-row">${script(item.word,item.strengths)}${romanLines(item.word,false,false,item.strengths)}<span class="touch">${touchText(item.word,item.strengths)}</span><button class="add-word" data-add-morpheme="${i}" ${saved?'disabled':''}>${saved?'In vocabulary':'Add to vocabulary'}</button></article>`;
      }).join('');
      root.querySelectorAll('[data-add-morpheme]').forEach(button=>button.addEventListener('click',()=>{
        const item=generatedMorphemes[Number(button.dataset.addMorpheme)];
        if(!item||vocabulary.some(v=>sameWord(v,item)))return;
        vocabulary.unshift({...item,translation:'',origin:'native',kind:'morpheme'});
        saveVocabulary();
        document.getElementById('morpheme-summary').textContent='Morpheme added to vocabulary.';
      }));
    }
    function generateMorphemes(){
      const size=Math.max(1,Math.min(500,Math.floor(Number(document.getElementById('morpheme-count').value)||20)));
      document.getElementById('morpheme-count').value=size;
      const pool=candidatePool('native',new Set(vocabulary.map(wordKey)),1,2);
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
        return `<article class="vocab-row">${script(item.word,item.strengths)}<span class="roman-edit-group"><small>Nguyen-Reclamación</small><input class="roman-edit" data-word="${i}" value="${escapeHtml(displayRoman(item))}" aria-label="Edit Nguyen-Reclamación romanization" spellcheck="false">${romanLines(item.word,item.kind==='name',true,item.strengths)}</span><span class="origin-wrap">${item.kind==='morpheme'?'<span class="origin">Morpheme</span>':originBadge(origin)}</span><span class="touch">${touchText(item.word,item.strengths)}</span><input class="translation" data-translation="${i}" value="${escapeHtml(item.translation)}" placeholder="Add translation…" aria-label="Translation for ${escapeHtml(displayRoman(item))}"><button class="remove" data-remove="${i}" aria-label="Remove ${escapeHtml(displayRoman(item))}" title="Remove word">×</button></article>`;
      }).join('');
      root.querySelectorAll('[data-word]').forEach(input=>input.addEventListener('change',()=>{
        const index=Number(input.dataset.word), raw=input.value.trim().toLowerCase(), parsed=parseStrengthWord(raw),next=parsed?.word||'',fits=eligibleOrigins(next);
        const item=vocabulary[index], isHuman=item.kind==='human'||item.origin==='human', valid=isHuman?[...next].every(c=>BY_ROMAN[c]):item.kind==='morpheme'?validMorpheme(next):item.kind==='name'?validCompound(next):fits.length>0;
        if(!parsed||!valid||vocabulary.some((v,i)=>i!==index&&sameWord(v,parsed))){
          input.value=displayRoman(item);
          const hasUnusableLetter=[...raw].some(c=>!BY_ROMAN[c]&&!['0','1','2'].includes(c));
          document.getElementById('validation').textContent=hasUnusableLetter?letterEditMessage(item):'This edit must fit its root or compound structure and stay unique in your vocabulary.';
          return;
        }
        item.word=next;item.strengths=parsed.strengths;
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
    function buildLetterTable(){ document.getElementById('letters-table').innerHTML=THIGEMES.map(t=>`<tr><td class="letter-cell"><span class="glyph">${svgGlyph(t.r)}</span></td><td class="roman-cell">${t.r}${TRANSCRIPTION_HINTS[t.r]?` (${TRANSCRIPTION_HINTS[t.r]})`:''}</td><td class="roman-cell">${escapeHtml(UTULA[t.r])}</td><td class="roman-cell">${WILLIAMS[t.r][1]?'(l)':''}${WILLIAMS[t.r][0]}</td><td class="touch">${t.desc}</td></tr>`).join(''); }
    const ORIGIN_KEYS=['native','sub1','sub2'];
    const ORIGIN_SETTINGS_KEY='nerisian-a-origin-settings-v1';
    const ORIGIN_TITLES={native:'Native',sub1:'Substrate 1',sub2:'Substrate 2'};
    function defaultOriginSettings(){
      return Object.fromEntries(ORIGIN_KEYS.map(key=>[key,{repetition:3,minT:key==='sub2'?3:2,maxT:key==='sub2'?4:3,minM:1,maxM:5,strengths:{0:50,1:50,2:50},letters:Object.fromEntries([...ORIGINS[key].set].map(c=>[c,50]))}]));
    }
    function loadOriginSettings(){
      const settings=defaultOriginSettings();
      try {
        const saved=JSON.parse(localStorage.getItem(ORIGIN_SETTINGS_KEY)||'null');
        for(const key of ORIGIN_KEYS){
          for(const field of ['minT','maxT','minM','maxM']){
            const value=Number(saved?.[key]?.[field]),limit=field.endsWith('T')?12:48;
            if(Number.isInteger(value)&&value>=1&&value<=limit)settings[key][field]=value;
          }
          // Upgrade untouched ranges from the previous defaults, preserving
          // ranges that were customized before strength settings existed.
          const previous=saved?.[key],original=ORIGINS[key];
          if(previous&&!previous.strengths){
            if(previous.minT===original.min&&previous.maxT===original.max){
              settings[key].minT=key==='sub2'?3:2;settings[key].maxT=key==='sub2'?4:3;
            }
            if(previous.minM===1&&previous.maxM===original.mora)settings[key].maxM=5;
          }
          if(settings[key].minT>settings[key].maxT)settings[key].minT=settings[key].maxT;
          if(settings[key].minM>settings[key].maxM)settings[key].minM=settings[key].maxM;
          const repetition=Number(saved?.[key]?.repetition);
          if(Number.isInteger(repetition)&&repetition>=1&&repetition<=5)settings[key].repetition=repetition;
          for(const c of ORIGINS[key].set){
            const value=saved?.[key]?.letters?.[c];
            if(typeof value==='number'&&value>=0&&value<=100)settings[key].letters[c]=value;
          }
          for(const level of '012'){
            const value=saved?.[key]?.strengths?.[level];
            if(typeof value==='number'&&value>=0&&value<=100)settings[key].strengths[level]=value;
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
          <div class="origin-ranges"><h4>Thigemes Per Word</h4>${rangeFields(key,'T',settings,12)}
          <h4>Morae Per Word</h4><p class="range-note">Each touch or tap is one mora, and each curve is two.</p>${rangeFields(key,'M',settings,48)}<div class="possible-count" data-possible="${key}"></div></div>
          <h4>Motion Frequency</h4>${[...ORIGINS[key].set].map(c=>`<div class="letter-weight"><label for="weight-${key}-${c}">${c}</label><input id="weight-${key}-${c}" type="range" min="0" max="100" value="${settings.letters[c]}" data-letter-weight="${key}" data-letter="${c}"><output for="weight-${key}-${c}">${settings.letters[c]}</output></div>`).join('')}
          <h4>Strength Frequency</h4>${['Weak','Flat','Strong'].map((label,level)=>`<div class="letter-weight strength-weight"><label for="strength-${key}-${level}">${label}</label><input id="strength-${key}-${level}" type="range" min="0" max="100" value="${settings.strengths[level]}" data-strength-weight="${key}" data-level="${level}"><output for="strength-${key}-${level}">${settings.strengths[level]}</output></div>`).join('')}</section>`;
      }).join('');
      updatePossibleCounts();
    }
    function rangeFields(key,unit,s,limit){
      return ['min','max'].map(bound=>`<label class="range-field">${bound==='min'?'Minimum':'Maximum'} <input type="number" min="1" max="${limit}" value="${s[bound+unit]}" data-range-origin="${key}" data-range-field="${bound+unit}"></label>`).join('');
    }
    function updatePossibleCounts(){
      for(const key of ORIGIN_KEYS){
        const count=makeSampler(key,new Set()).total;
        document.querySelectorAll(`[data-possible="${key}"]`).forEach(el=>{
          el.innerHTML=`<strong>Possible Words: ${count.toLocaleString()}</strong>${count<3000n?'<small>Warning: Low</small>':count>10000n?'<small>Warning: High</small>':''}`;
        });
      }
    }
    document.getElementById('origin-settings').addEventListener('input',e=>{
      const input=e.target;
      if(input.dataset.repeat)originSettings[input.dataset.repeat].repetition=Number(input.value);
      if(input.dataset.letterWeight){
        originSettings[input.dataset.letterWeight].letters[input.dataset.letter]=Number(input.value);
        input.nextElementSibling.textContent=input.value;
      }
      if(input.dataset.strengthWeight){
        originSettings[input.dataset.strengthWeight].strengths[input.dataset.level]=Number(input.value);
        input.nextElementSibling.textContent=input.value;
      }
      if(input.dataset.rangeOrigin){
        const s=originSettings[input.dataset.rangeOrigin],field=input.dataset.rangeField,limit=field.endsWith('T')?12:48;
        if(!input.value)return;
        const value=Math.max(1,Math.min(limit,Math.floor(Number(input.value)||1)));
        s[field]=value;
        const other=field.startsWith('min')?'max'+field.at(-1):'min'+field.at(-1);
        if((field.startsWith('min')&&value>s[other])||(field.startsWith('max')&&value<s[other])){
          s[other]=value;
          document.querySelector(`[data-range-origin="${input.dataset.rangeOrigin}"][data-range-field="${other}"]`).value=value;
        }
      }
      if(input.dataset.repeat||input.dataset.letterWeight||input.dataset.strengthWeight||input.dataset.rangeOrigin)updatePossibleCounts();
    });
    document.getElementById('origin-settings').addEventListener('change',e=>{
      if(e.target.dataset.repeat||e.target.dataset.letterWeight||e.target.dataset.strengthWeight||e.target.dataset.rangeOrigin){saveOriginSettings();refreshOriginResults();}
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
    // Dynamic programming counts valid sequences without building an enormous pool.
    function makeSampler(origin,blocked,minOverride,maxOverride){
      const s=originSettings[origin],min=minOverride??s.minT,max=maxOverride??s.maxT;
      const chars=[...ORIGINS[origin].set].filter(c=>s.letters[c]>0);
      const levels=[...'012'].filter(level=>s.strengths[level]>0);
      const strengthTotal=levels.reduce((n,level)=>n+s.strengths[level],0);
      const mean=chars.reduce((n,c)=>n+s.letters[c],0)/(chars.length||1);
      const memo=new Map(),excluded=new Set();
      function suffix(left,mora,last,run){
        if(mora>s.maxM)return {count:0n,weight:0};
        if(!left)return mora>=s.minM?{count:1n,weight:1}:{count:0n,weight:0};
        const key=[left,mora,last,run].join(',');
        if(memo.has(key))return memo.get(key);
        let count=0n,weight=0;
        for(const c of chars){
          const r=c===last?run+1:1;
          if(r>s.repetition)continue;
          const next=suffix(left-1,mora+BY_ROMAN[c].mora,c,r);
          count+=next.count*BigInt(levels.length);weight+=next.weight*s.letters[c]/mean;
        }
        const result={count,weight};memo.set(key,result);return result;
      }
      const lengths=[];
      let total=0n;
      for(let n=min;n<=max;n++){
        const entry=suffix(n,0,'',0);
        if(entry.count){lengths.push({n,weight:entry.weight});total+=entry.count;}
      }
      function accepts(key){
        const [word,levels]=key.split(':');
        return !!levels&&levels.length===word.length&&/^[012]+$/.test(levels)&&[...levels].every(level=>s.strengths[level]>0)&&word.length>=min&&word.length<=max&&
          [...word].every(c=>chars.includes(c))&&moraCount(word)>=s.minM&&moraCount(word)<=s.maxM&&longestRun(word)<=s.repetition;
      }
      for(const key of blocked)if(accepts(key))excluded.add(key);
      function choose(options){
        let pick=Math.random()*options.reduce((n,x)=>n+x.weight,0);
        for(const option of options){pick-=option.weight;if(pick<0)return option;}
        return options.at(-1);
      }
      function sample(){
        const length=choose(lengths)?.n;
        if(!length)return null;
        let word='',strengths='',mora=0,last='',run=0;
        for(let left=length;left>0;left--){
          const options=[];
          for(const c of chars){
            const r=c===last?run+1:1,m=mora+BY_ROMAN[c].mora;
            if(r>s.repetition)continue;
            const next=suffix(left-1,m,c,r);
            if(next.count)options.push({c,r,m,weight:next.weight*s.letters[c]/mean});
          }
          const chosen=choose(options);if(!chosen)return null;
          word+=chosen.c;strengths+=choose(levels.map(level=>({level,weight:s.strengths[level]/strengthTotal}))).level;last=chosen.c;run=chosen.r;mora=chosen.m;
        }
        return {word,strengths};
      }
      function findRemaining(){
        function walk(word,levels,n,mora,last,run){
          if(!n){const item={word,strengths:levels};return mora>=s.minM&&!excluded.has(wordKey(item))?item:null;}
          for(const c of chars){
            const r=c===last?run+1:1,m=mora+BY_ROMAN[c].mora;
            if(r>s.repetition||m>s.maxM||!suffix(n-1,m,c,r).count)continue;
            for(const strength of levels){
              const result=walk(word+c,levels+strength,n-1,m,c,r);
              if(result)return result;
            }
          }
          return null;
        }
        for(const {n} of lengths){const result=walk('','',n,0,'',0);if(result)return result;}
        return null;
      }
      return {total,get length(){return Number(total-BigInt(excluded.size)>BigInt(Number.MAX_SAFE_INTEGER)?BigInt(Number.MAX_SAFE_INTEGER):total-BigInt(excluded.size));},
        pick(remove){
          if(total<=BigInt(excluded.size))return null;
          let item;
          for(let i=0;i<100;i++){item=sample();if(item&&!excluded.has(wordKey(item)))break;item=null;}
          if(!item)item=findRemaining();
          if(item&&remove)excluded.add(wordKey(item));
          return item;
        }};
    }
    function candidatePool(origin,blocked,min,max){return makeSampler(origin,blocked,min,max);}
    function pickFromPool(pool,remove=false){return pool.pick(remove);}
    function pickWeightedOrigin(w,available=ORIGIN_KEYS){
      const active=available.filter(k=>w[k]>0); if(!active.length)return available[Math.floor(Math.random()*available.length)];
      const total=active.reduce((sum,k)=>sum+w[k],0); let pick=Math.random()*total;
      for(const key of active){pick-=w[key];if(pick<0)return key;}
      return active[active.length-1];
    }
    function randomNotepadItem(kind){
      const w=weights(),hasWeights=ORIGIN_KEYS.some(k=>w[k]>0);
      const allowed=ORIGIN_KEYS.filter(k=>!hasWeights||w[k]>0);
      function weighted(entries){
        let value=Math.random()*entries.reduce((sum,e)=>sum+e.weight,0);
        for(const entry of entries){value-=entry.weight;if(value<0)return entry.value;}
        return entries.at(-1)?.value;
      }
      if(kind==='thigeme'){
        const available=allowed.filter(k=>Object.values(originSettings[k].letters).some(n=>n>0)&&Object.values(originSettings[k].strengths).some(n=>n>0));
        if(!available.length)return null;
        const key=pickWeightedOrigin(w,available),s=originSettings[key];
        const word=weighted([...ORIGINS[key].set].map(c=>({value:c,weight:s.letters[c]})));
        const strength=weighted([...'012'].map(c=>({value:c,weight:s.strengths[c]})));
        return {word,strengths:strength,origin:key};
      }
      const blocked=new Set(vocabulary.map(wordKey));
      const pools=Object.fromEntries(allowed.map(k=>[k,makeSampler(k,blocked)]));
      const available=allowed.filter(k=>pools[k].length>0);
      if(!available.length)return null;
      if(kind==='word'){
        const key=pickWeightedOrigin(w,available),item=pools[key].pick(false);
        return item?{...item,origin:key}:null;
      }
      const sameOrigin=document.getElementById('same-origin-toggle').checked;
      const nameOrigins=available.filter(k=>!sameOrigin||pools[k].length>=2);
      if(!nameOrigins.length)return null;
      for(let attempt=0;attempt<100;attempt++){
        const a=pickWeightedOrigin(w,nameOrigins),b=sameOrigin?a:pickWeightedOrigin(w,available);
        const first=pools[a].pick(false),second=pools[b].pick(false);
        if(!first||!second||sameWord(first,second))continue;
        const word=first.word+second.word,strengths=first.strengths+second.strengths;
        if(blocked.has(wordKey({word,strengths}))||(a===b&&longestRun(word)>originSettings[a].repetition))continue;
        return {word,strengths,origin:a===b?a:'unknown'};
      }
      return null;
    }
    function generateNames(){
      const size=Math.max(1,Math.min(200,Math.floor(Number(document.getElementById('name-count').value)||20)));
      document.getElementById('name-count').value=size;
      const blocked=new Set(vocabulary.map(wordKey)), pools=Object.fromEntries(ORIGIN_KEYS.map(k=>[k,candidatePool(k,blocked)]));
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
        if(!rootA||!rootB||sameWord(rootA,rootB))continue;
        const word=rootA.word+rootB.word,strengths=rootA.strengths+rootB.strengths,key=wordKey({word,strengths});
        if(used.has(key)||(sourceA===sourceB&&longestRun(word)>originSettings[sourceA].repetition))continue;
        used.add(key);
        const ambiguous=eligibleOrigins(rootA.word).length>1||eligibleOrigins(rootB.word).length>1;
        const origin=sourceA===sourceB?sourceA:'unknown';
        batch.push({word,strengths,origin,kind:'name',ambiguous,parts:[rootA.word,rootB.word]});
      }
      generatedNames=batch; renderNames();
      document.getElementById('name-summary').textContent=`${batch.length} compound names · two distinct roots · ${sameOrigin?'same origin only':'mixed origins allowed'}`;
      if(batch.length<size)setNotice(`Generated ${batch.length} of ${size} names; increase the source weights or remove saved words to expand the available pool.`);
    }
    function generateBatch(){
      const size=Math.max(1,Math.min(500,Math.floor(Number(document.getElementById('batch-size').value)||20)));
      document.getElementById('batch-size').value=size;
      const plan=quotaPlan(size,weights()), blocked=new Set(vocabulary.map(wordKey)), seen=new Set(blocked), batch=[];
      let exhausted=0;
      for(const origin of ORIGIN_KEYS){
        const pool=candidatePool(origin,seen);
        const count=plan[origin];
        for(let i=0;i<count;i++){
          if(!pool.length){exhausted+=count-i;break;}
          const item=pickFromPool(pool,true);
          if(!item){exhausted+=count-i;break;}
          seen.add(wordKey(item)); batch.push({...item,origin});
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
      e.preventDefault(); const input=document.getElementById('new-word'), parsed=parseStrengthWord(input.value.trim().toLowerCase()),word=parsed?.word||'', translation=document.getElementById('new-translation').value.trim(), error=document.getElementById('validation');
      const fits=eligibleOrigins(word), compound=!fits.length&&validCompound(word);
      if(!word||![...word].every(c=>BY_ROMAN[c])){error.textContent='Use only Nerisian A romanization letters: i a n m l v s w g p x f e.';return;}
      if(!fits.length&&!compound){error.textContent='Enter a root that fits the origin settings or a compound of two valid roots.';return;}
      if(vocabulary.some(v=>sameWord(v,parsed))){error.textContent='That romanization is already in your vocabulary.';return;}
      vocabulary.unshift({...parsed,translation,origin:compound?'unknown':'manual',kind:compound?'name':'root'}); saveVocabulary(); renderGenerated();renderNames(); input.value='';document.getElementById('new-translation').value='';error.textContent='';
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
      if(vocabulary.some(v=>sameWord(v,conversion))){error.textContent='That romanization is already in your vocabulary.';return;}
      vocabulary.unshift({...conversion,translation:source,origin:'human',kind:'human'});
      saveVocabulary();renderGenerated();renderNames();humanInput.value='';updateHumanPreview();error.textContent=`Added ${conversion.word} as a human loan word.`;
    });
    document.getElementById('export-vocab').addEventListener('click',()=>{
      const rows=[['Romanization','Origin','Translation','Touch description'],...vocabulary.map(v=>[markedRoman(v.word,v.strengths),v.origin==='human'?'Of human origin':(eligibleOrigins(v.word).map(k=>ORIGINS[k].label).join(' / ')||'Unknown'),v.translation,touchText(v.word,v.strengths)])];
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
    const scriptAnimations=new Set();
    function clearScriptAnimations(){
      for(const finish of [...scriptAnimations])finish();
    }
    function scriptPositions(){
      return [...document.querySelectorAll('.content.active .script-word')].map(word=>
        [...word.querySelectorAll('svg')].map(svg=>({
          rect:svg.getBoundingClientRect(),angle:word.classList.contains('rotated')?-90:0,svg
        }))
      );
    }
    function animateScriptPositions(before,after){
      if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||!Element.prototype.animate)return;
      after.forEach((word,wi)=>word.forEach((target,i)=>{
        const source=before[wi]?.[i];
        if(!source||!source.rect.width||!target.rect.width)return;
        const a=source.rect,b=target.rect;
        const dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2;
        const scale=a.width/b.width;
        if(Math.abs(dx)<.5&&Math.abs(dy)<.5&&source.angle===target.angle)return;
        const overlay=target.svg.cloneNode(true);
        overlay.setAttribute('aria-hidden','true');
        Object.assign(overlay.style,{position:'fixed',left:b.left+'px',top:b.top+'px',
          width:b.width+'px',height:b.height+'px',margin:'0',pointerEvents:'none',
          zIndex:'1000',transformOrigin:'center',visibility:'visible'});
        document.body.appendChild(overlay);
        target.svg.style.visibility='hidden';
        const animation=overlay.animate([
          {transform:`translate(${dx}px,${dy}px) rotate(${source.angle}deg) scale(${scale})`},
          {transform:`translate(0,0) rotate(${target.angle}deg) scale(1)`}
        ],{duration:360,easing:'cubic-bezier(.22,.7,.25,1)'});
        const finish=()=>{
          animation.cancel();overlay.remove();target.svg.style.visibility='';
          scriptAnimations.delete(finish);
        };
        scriptAnimations.add(finish);
        animation.onfinish=finish;
      }));
    }
    document.querySelectorAll('[data-display-horizontal]').forEach(button=>button.addEventListener('click',()=>{
      clearScriptAnimations();
      const before=scriptPositions();
      displayHorizontally=!displayHorizontally;
      try { localStorage.setItem(DISPLAY_KEY,displayHorizontally?'on':'off'); } catch {}
      syncDisplayToggles(); renderGenerated(); renderMorphemes(); renderNames(); renderVocabulary();
      animateScriptPositions(before,scriptPositions());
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
  
