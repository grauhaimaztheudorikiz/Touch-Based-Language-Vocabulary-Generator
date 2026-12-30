(() => {
  const canvas=document.getElementById('notepad-canvas');
  const scroll=document.getElementById('notepad-scroll');
  const sizeInput=document.getElementById('notepad-size');
  const sizeValue=document.getElementById('size-value');
  const letterSpacing=document.getElementById('notepad-letter-spacing');
  const lineSpacing=document.getElementById('notepad-line-spacing');
  const dotSize=document.getElementById('notepad-dot-size');
  const rawInput=document.getElementById('notepad-input');
  const rawPanel=document.getElementById('notepad-raw');
  const inputToggle=document.getElementById('toggle-input');
  const romanToggle=document.getElementById('toggle-romanizations');
  const romanPanel=document.getElementById('notepad-romanizations');
  const keyboard=document.getElementById('notepad-keyboard');
  const toggle=document.getElementById('toggle-keyboard');
  const storageKey='nerisian-a-notepad-v1';
  const ctx=canvas.getContext('2d');
  const dotPercent=()=>Number(dotSize.value)||100;
  const dotRadius=size=>size*DOT_RADIUS/100*dotPercent()/100;
  let tokens=[],cursor=0,layout=null,blink=true;
  try {
    const saved=JSON.parse(localStorage.getItem(storageKey)||'null');
    if(saved&&Array.isArray(saved.tokens)){
      tokens=saved.tokens.filter(t=>t===' '||t==='\n'||t==='.'||(typeof t==='string'&&!!BY_ROMAN[t[0]]&&(t.length===1||/^[02]$/.test(t[1]))));
      cursor=Math.max(0,Math.min(tokens.length,Number(saved.cursor)||0));
      if(Number(saved.size)>=16&&Number(saved.size)<=64)sizeInput.value=saved.size;
      if(saved.letterSpacing!=null&&Number(saved.letterSpacing)>=0&&Number(saved.letterSpacing)<=32)letterSpacing.value=saved.letterSpacing;
      if(saved.lineSpacing!=null&&Number(saved.lineSpacing)>=0&&Number(saved.lineSpacing)<=64)lineSpacing.value=saved.lineSpacing;
      if(saved.dotSize!=null&&Number(saved.dotSize)>=50&&Number(saved.dotSize)<=200)dotSize.value=saved.dotSize;
    }
  } catch {}

  // Draw the same SVG geometry used by the rest of the app.
  const paths=Object.fromEntries(THIGEMES.map(t=>{
    const template=document.createElement('template');
    template.innerHTML=svgGlyph(t.r);
    const path=new Path2D();
    template.content.querySelectorAll('path, line, polyline').forEach(shape=>{
      if(shape.tagName.toLowerCase()==='path')path.addPath(new Path2D(shape.getAttribute('d')));
      else if(shape.tagName.toLowerCase()==='line'){
        path.moveTo(Number(shape.getAttribute('x1')),Number(shape.getAttribute('y1')));
        path.lineTo(Number(shape.getAttribute('x2')),Number(shape.getAttribute('y2')));
      } else {
        const points=shape.getAttribute('points').trim().split(/[\s,]+/).map(Number);
        path.moveTo(points[0],points[1]);
        for(let i=2;i<points.length;i+=2)path.lineTo(points[i],points[i+1]);
      }
    });
    return [t.r,{path,...GLYPH_CACHE[t.r]}];
  }));
  function save(){
    try { localStorage.setItem(storageKey,JSON.stringify({tokens,cursor,size:Number(sizeInput.value),letterSpacing:Number(letterSpacing.value),lineSpacing:Number(lineSpacing.value),dotSize:dotPercent()})); } catch {}
  }
  function rawText(list){
    return list.map(token=>BY_ROMAN[token[0]]?token[0]+(token[1]||'1'):token).join('');
  }
  function measure(){
    const size=Number(sizeInput.value),viewWidth=scroll.clientWidth;
    if(!viewWidth)return null;
    const top=scroll.getBoundingClientRect().top+window.scrollY;
    const height=Math.max(120,Math.floor(window.innerHeight-top-64));
    const spacing=Number(letterSpacing.value),padding=18,cellH=size+spacing,colW=size+Number(lineSpacing.value);
    const rows=Math.max(1,Math.floor((height-2*padding)/cellH));
    const startX=padding+colW/2;
    const initial=spacing/2/cellH;
    const cells=[],boundaries=[{col:0,row:initial}];
    const isDot=t=>t===' '||t==='.';
    const extent=t=>isDot(t)?2*dotRadius(size):size;
    let col=0,row=initial,previous=null;
    tokens.forEach((token,index)=>{
      if(token==='\n'){
        col++;row=initial;previous=null;
        boundaries.push({col,row});return;
      }
      if(previous!==null){
        const gap=isDot(previous)||isDot(token)?spacing/2:spacing;
        row+=(extent(previous)+gap)/cellH;
        if(padding+row*cellH+extent(token)>height-padding){col++;row=initial;}
      }
      boundaries[index]={col,row};
      cells.push({token,index,col,row,height:extent(token)});
      previous=token;
      const nextRow=row+(extent(token)+spacing)/cellH;
      const wrap=padding+nextRow*cellH+size>height-padding;
      boundaries.push(wrap?{col:col+1,row:initial}:{col,row:nextRow});
    });
    const rightmost=boundaries.reduce((max,p)=>Math.max(max,p.col),col);
    const width=Math.max(viewWidth,startX+(rightmost+.5)*colW+padding);
    return {size,height,padding,cellH,colW,rows,startX,cells,boundaries,width};
  }
  function coordinates(col,row){
    return {x:layout.startX+col*layout.colW,y:layout.padding+row*layout.cellH};
  }
  function draw(follow=false){
    const next=measure();
    if(!next)return;
    layout=next;
    const dpr=window.devicePixelRatio||1;
    const width=Math.ceil(layout.width*dpr),height=Math.ceil(layout.height*dpr);
    if(canvas.width!==width||canvas.height!==height){
      canvas.width=width;canvas.height=height;
      canvas.style.width=layout.width+'px';canvas.style.height=layout.height+'px';
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,layout.width,layout.height);
    ctx.strokeStyle='#352e39';ctx.fillStyle='#352e39';
    ctx.lineCap='round';ctx.lineJoin='round';
    for(const cell of layout.cells){
      const {x,y}=coordinates(cell.col,cell.row);
      if(cell.token===' '){
        ctx.beginPath();ctx.arc(x,y+cell.height/2,dotRadius(layout.size),0,Math.PI*2);ctx.fill();
      } else if(cell.token==='.'){
        const radius=dotRadius(layout.size),middle=y+cell.height/2;
        for(const offset of [-.12,.12]){ctx.beginPath();ctx.arc(x+layout.size*offset,middle,radius,0,Math.PI*2);ctx.fill();}
      } else {
        ctx.save();ctx.translate(x-layout.size/2,y);
        ctx.scale(layout.size/100,layout.size/100);
        const glyph=paths[cell.token[0]],strength=cell.token[1]||'1';
        ctx.save();ctx.translate(glyph.tx,glyph.ty);ctx.scale(glyph.scale,glyph.scale);
        ctx.lineWidth=6/glyph.scale;ctx.stroke(glyph.path);ctx.restore();
        if(strength!=='1'){ctx.beginPath();ctx.arc(strength==='0'?8:92,50,dotRadius(100),0,Math.PI*2);ctx.fill();}
        ctx.restore();
      }
    }
    const position=layout.boundaries[cursor],point=coordinates(position.col,position.row);
    if(blink&&document.activeElement===canvas){
      ctx.strokeStyle='#683e8e';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(point.x-layout.size*.42,point.y+1);
      ctx.lineTo(point.x+layout.size*.42,point.y+1);ctx.stroke();
    }
    if(follow){
      const left=point.x-layout.colW/2,right=point.x+layout.colW/2;
      if(right>scroll.scrollLeft+scroll.clientWidth)scroll.scrollLeft=right-scroll.clientWidth+8;
      else if(left<scroll.scrollLeft)scroll.scrollLeft=Math.max(0,left-8);
    }
  }
  function changed(){
    blink=true;save();draw(true);
    if(document.activeElement!==rawInput){rawInput.value=rawText(tokens);const pos=rawText(tokens.slice(0,cursor)).length;rawInput.setSelectionRange(pos,pos);}
    updateRomanizations();
  }
  function insert(token){
    tokens.splice(cursor,0,token);cursor++;changed();
  }
  function erase(){
    if(cursor>0){
      const removed=tokens.splice(cursor-1,1)[0];cursor--;
      if(removed==='\n'&&cursor>0&&tokens[cursor-1]!=='\n'){tokens.splice(cursor-1,1);cursor--;}
      changed();
    }
  }
  function moveColumn(direction){
    if(!layout)return;
    const current=layout.boundaries[cursor],target=current.col+direction;
    let best=cursor,distance=Infinity;
    layout.boundaries.forEach((p,i)=>{
      if(p.col===target&&Math.abs(p.row-current.row)<distance){best=i;distance=Math.abs(p.row-current.row);}
    });
    cursor=best;changed();
  }
  canvas.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    const key=e.key.toLowerCase();
    const mapped=key.length===1?(HUMAN_CHANGES[key]||key):'';
    if(/^[012]$/.test(key)){
      e.preventDefault();
      if(cursor>0&&BY_ROMAN[tokens[cursor-1][0]]){
        tokens[cursor-1]=tokens[cursor-1][0]+(key==='1'?'':key);changed();
      }
    }
    else if(mapped&&BY_ROMAN[mapped]){e.preventDefault();insert(mapped);}
    else if(key===' '){e.preventDefault();insert(' ');}
    else if(key==='.') {e.preventDefault();insert('.');}
    else if(key==='enter'){e.preventDefault();insert('\n');}
    else if(key==='backspace'||key==='delete'){e.preventDefault();erase();}
    else if(key==='arrowup'||key==='arrowdown'){
      e.preventDefault();cursor=Math.max(0,Math.min(tokens.length,cursor+(key==='arrowup'?-1:1)));changed();
    } else if(key==='arrowleft'||key==='arrowright'){
      e.preventDefault();moveColumn(key==='arrowleft'?-1:1);
    } else if(key==='home'||key==='end'){
      e.preventDefault();cursor=key==='home'?0:tokens.length;changed();
    }
  });
  canvas.addEventListener('click',e=>{
    if(!layout)return;
    const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
    const col=Math.max(0,Math.round((x-layout.startX)/layout.colW));
    const cells=layout.cells.filter(cell=>cell.col===col);
    if(cells.length){
      const row=(y-layout.padding)/layout.cellH;
      const middle=c=>c.row+c.height/2/layout.cellH;
      if(row<cells[0].row)cursor=cells[0].index;
      else {
        const cell=cells.reduce((best,c)=>Math.abs(middle(c)-row)<Math.abs(middle(best)-row)?c:best);
        cursor=cell.index+(row>=middle(cell)?1:0);
      }
    } else {
      let best=0,distance=Infinity;
      layout.boundaries.forEach((p,i)=>{
        const d=Math.abs(p.col-col)*layout.rows+Math.abs(p.row-(y-layout.padding)/layout.cellH);
        if(d<distance){best=i;distance=d;}
      });
      cursor=best;
    }
    canvas.focus({preventScroll:true});changed();
  });
  canvas.addEventListener('focus',()=>{blink=true;draw();});
  canvas.addEventListener('blur',()=>draw());
  function updateControlValues(){
    sizeValue.textContent=sizeInput.value;
    document.getElementById('letter-spacing-value').textContent=letterSpacing.value;
    document.getElementById('line-spacing-value').textContent=lineSpacing.value;
    document.getElementById('dot-size-value').textContent=dotPercent()+'%';
    document.documentElement.style.setProperty('--dot-radius',dotRadius(100)+'px');
  }
  for(const control of [sizeInput,letterSpacing,lineSpacing,dotSize])control.addEventListener('input',()=>{updateControlValues();blink=true;save();draw(true);});
  function dotKey(double){
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${(double?[38,62]:[50]).map(x=>`<circle class="thigeme-dot" cx="${x}" cy="50" r="${DOT_RADIUS}" fill="#352e39"/>`).join('')}</svg>`;
  }
  keyboard.innerHTML=THIGEMES.map(t=>`<button type="button" class="notepad-key" data-key="${t.r}" aria-label="Type ${t.r}">${svgGlyph(t.r)}<span>${t.r}</span></button>`).join('')+
    `<button type="button" class="notepad-key space" data-key=" " aria-label="Type word separator">${dotKey(false)}<span>Space</span></button>`+
    `<button type="button" class="notepad-key" data-key="." aria-label="Type punctuation">${dotKey(true)}<span>Punctuation</span></button>`+
    '<button type="button" class="notepad-key" data-action="delete">Delete</button>'+
    '<div class="notepad-strength">Touch Strength '+['Weak','Flat','Strong'].map((label,i)=>`<button type="button" class="secondary" data-strength="${i}" aria-label="${label} strength">${i} · ${label}</button>`).join('')+'</div>';
  keyboard.addEventListener('click',e=>{
    const action=e.target.closest('[data-action]'),strength=e.target.closest('[data-strength]');
    if(action){canvas.focus({preventScroll:true});erase();return;}
    if(strength){
      canvas.focus({preventScroll:true});
      if(cursor>0&&BY_ROMAN[tokens[cursor-1][0]]){
        const level=strength.dataset.strength;
        tokens[cursor-1]=tokens[cursor-1][0]+(level==='1'?'':level);changed();
      }
      return;
    }
    const key=e.target.closest('[data-key]');
    if(key){
      canvas.focus({preventScroll:true});insert(key.dataset.key);
    }
  });
  toggle.addEventListener('click',()=>{
    keyboard.hidden=!keyboard.hidden;
    toggle.setAttribute('aria-expanded',String(!keyboard.hidden));
    toggle.textContent=keyboard.hidden?'Show Keyboard':'Hide Keyboard';
    canvas.focus({preventScroll:true});
  });
  document.querySelectorAll('[data-random-insert]').forEach(button=>button.addEventListener('click',()=>{
    const item=randomNotepadItem(button.dataset.randomInsert);
    const status=document.getElementById('notepad-random-status');
    if(!item){status.textContent='No matching sequence under the current origin settings.';return;}
    const levels=strengthString(item.word,item.strengths);
    const added=[...item.word].map((letter,i)=>letter+(levels[i]==='1'?'':levels[i]));
    tokens.splice(cursor,0,...added);cursor+=added.length;
    status.textContent='Inserted.';
    canvas.focus({preventScroll:true});changed();
  }));
  function normalizeRaw(value){
    const result=[];
    for(const char of value.toLowerCase()){
      if(char===' '||char==='\n'||char==='.')result.push(char);
      else if(/^[012]$/.test(char)){
        const last=result.at(-1);
        if(last&&BY_ROMAN[last[0]])result[result.length-1]=last[0]+(char==='1'?'':char);
      }
      else {
        const mapped=HUMAN_CHANGES[char]||char;
        if(BY_ROMAN[mapped])result.push(mapped);
      }
    }
    return result;
  }
  function updateRomanizations(){
    if(romanPanel.hidden)return;
    const convert=fn=>{
      let result='',word='',levels='';
      function flush(){if(word){result+=fn(word,levels);word='';levels='';}}
      for(const token of tokens){
        if(BY_ROMAN[token[0]]){word+=token[0];levels+=token[1]||'1';}
        else {flush();result+=token;}
      }
      flush();return result;
    };
    document.getElementById('notepad-utula').textContent=convert(utulaRoman);
    document.getElementById('notepad-williams').textContent=convert(williamsRoman);
  }
  function setRomanizationsVisible(visible){
    romanPanel.hidden=!visible;
    romanToggle.setAttribute('aria-expanded',String(visible));
    romanToggle.textContent=visible?'Hide Other Romanizations':'Show Other Romanizations';
    if(visible)updateRomanizations();
  }
  function setInputVisible(visible){
    rawPanel.hidden=!visible;
    inputToggle.setAttribute('aria-expanded',String(visible));
    inputToggle.textContent=visible?'Hide Input':'Show Input';
    if(visible){rawInput.value=rawText(tokens);const pos=rawText(tokens.slice(0,cursor)).length;rawInput.setSelectionRange(pos,pos);}
    else setRomanizationsVisible(false);
  }
  inputToggle.addEventListener('click',()=>{
    const visible=rawPanel.hidden;setInputVisible(visible);
    if(visible)rawInput.focus();else canvas.focus({preventScroll:true});
  });
  romanToggle.addEventListener('click',()=>{
    const visible=romanPanel.hidden;
    if(visible&&rawPanel.hidden)setInputVisible(true);
    setRomanizationsVisible(visible);
  });
  // Raw text includes an explicit strength digit. Delete whole thigemes so
  // formatting cannot reinsert a deleted digit and trap the caret.
  rawInput.addEventListener('beforeinput',e=>{
    if(e.inputType!=='deleteContentBackward'&&e.inputType!=='deleteContentForward')return;
    const start=rawInput.selectionStart,end=rawInput.selectionEnd;
    let offset=0,first=-1,last=-1;
    for(let i=0;i<tokens.length;i++){
      const next=offset+rawText([tokens[i]]).length;
      const hit=start===end
        ?(e.inputType==='deleteContentBackward'?offset<start&&start<=next:offset<=start&&start<next)
        :offset<end&&next>start;
      if(hit){if(first<0)first=i;last=i;}
      offset=next;
    }
    e.preventDefault();
    if(first<0)return;
    tokens.splice(first,last-first+1);cursor=first;
    rawInput.value=rawText(tokens);
    const pos=rawText(tokens.slice(0,cursor)).length;
    rawInput.setSelectionRange(pos,pos);changed();
  });
  rawInput.addEventListener('input',()=>{
    const before=normalizeRaw(rawInput.value.slice(0,rawInput.selectionStart));
    const normalized=normalizeRaw(rawInput.value);
    tokens=normalized;cursor=Math.min(before.length,tokens.length);
    rawInput.value=rawText(normalized);const pos=rawText(tokens.slice(0,cursor)).length;rawInput.setSelectionRange(pos,pos);changed();
  });
  document.getElementById('clear-notepad').addEventListener('click',()=>{
    tokens=[];cursor=0;rawInput.value='';changed();canvas.focus({preventScroll:true});
  });
  document.getElementById('tab-notepad').addEventListener('click',()=>{
    requestAnimationFrame(()=>{draw();canvas.focus({preventScroll:true});});
  });
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>draw()).observe(scroll);
  window.addEventListener('resize',()=>draw());
  setInterval(()=>{
    if(document.activeElement===canvas){blink=!blink;draw();}
  },650);
  rawInput.value=rawText(tokens);updateControlValues();
})();
