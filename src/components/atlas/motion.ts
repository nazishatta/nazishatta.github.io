// Each frame is a pure function of the playhead. Pausing never leaves an
// independent transition or timer running on a descendant.
function timeline(root: HTMLElement, stages: string[], notes: string[], draw: (step:number,t:number)=>void) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stageTime = 3200;
  const duration = stages.length * stageTime;
  const panel = document.createElement('div');
  panel.className = 'transport';
  panel.innerHTML = `<div class="rail"><button type="button">Play</button><button type="button">Reset</button>
    <input type="range" min="0" max="${duration}" step="100" value="0" aria-label="Animation position">
    <time></time></div><p aria-live="polite"></p>
    <div class="steps">${stages.map((name,i)=>`<button type="button">${i+1} · ${name}</button>`).join('')}</div>`;
  root.append(panel);
  const [play, reset, ...steps] = panel.querySelectorAll('button');
  const range = panel.querySelector('input')!;
  const clock = panel.querySelector('time')!;
  let elapsed=0, last=0, frame=0, playing=false, active=-1;
  function render(){
    const i=Math.min(stages.length-1,Math.floor(elapsed/stageTime));
    const t=elapsed/stageTime-i;
    if(i!==active){
      active=i;
      panel.querySelector('p')!.textContent=notes[i];
      steps.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    }
    // In reduced motion keep input and output side by side, before the slide.
    const still = root.dataset.chart==='pipeline' && i<stages.length-1 ? .79 : 1;
    draw(i,reduced.matches && elapsed>0 ? still : t);
    range.value=String(elapsed);
    const time=(elapsed/1000).toFixed(1)+' / '+(duration/1000).toFixed(1)+' s';
    clock.textContent=time;
    range.setAttribute('aria-valuetext',stages[i]+', '+time);
    play.textContent=playing?'Pause':elapsed===duration?'Replay':elapsed?'Resume':'Play';
    root.dataset.state=playing?'playing':elapsed===duration?'ended':elapsed?'paused':'ready';
  }
  function tick(now:number){
    elapsed=Math.min(duration,elapsed+Math.max(0,now-last));
    last=now;
    if(elapsed===duration)playing=false;
    render();
    if(playing)frame=requestAnimationFrame(tick);
  }
  function seek(ms:number){
    cancelAnimationFrame(frame);
    playing=false;
    elapsed=ms;
    render();
  }
  play.onclick=()=>{
    if(playing){seek(elapsed);return}
    if(elapsed===duration)elapsed=0;
    playing=true;
    last=performance.now();
    render();
    frame=requestAnimationFrame(tick);
  };
  reset.onclick=()=>seek(0);
  range.oninput=()=>seek(range.valueAsNumber);
  steps.forEach((b,i)=>b.onclick=()=>seek((i+.8)*stageTime));
  document.addEventListener('visibilitychange',()=>{if(document.hidden && playing)seek(elapsed)});
  reduced.addEventListener('change',render);
  render();
}

function mountMotion(root:HTMLElement, pixels:number[]){
  const canvas=document.createElement('canvas');
  canvas.width=1200; canvas.height=580;
  canvas.setAttribute('aria-hidden','true');
  root.append(canvas);
  const ctx=canvas.getContext('2d')!;
  ctx.scale(2,2);
  const mint='#80e2ca',violet='#c3a5ff',gold='#ffbe78',white='#f5f5ff';
  const clamp=(v:number)=>Math.max(0,Math.min(v,1));
  const ease=(v:number)=>clamp(v)**2*(3-2*clamp(v));
  function dot(x:number,y:number,r:number,color:string){
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
  }
  function line(x:number,y:number,X:number,Y:number,color:string,width=1){
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke();
  }
  function label(text:string,x:number,y:number,color=white){
    ctx.fillStyle=color;ctx.textAlign='center';ctx.font=canvas.clientWidth<500?'600 25px system-ui':'600 19px system-ui';
    ctx.fillText(text,x,y, y===128?275:560);
  }
  function clear(){
    ctx.fillStyle='#11111b';ctx.fillRect(0,0,600,290);
    for(let y=10;y<290;y+=18)for(let x=12;x<600;x+=18)dot(x,y,.9,'#303043');
  }
  if(root.dataset.chart==='learn'){
    const points=[[70,148],[185,82],[300,138],[415,82],[530,148]];
    timeline(root,['Input','Match','Neighbors','Update'],[
      'The teal observation enters an illustrative two-dimensional feature space.',
      'The shortest distance identifies the winning prototype in amber.',
      'Its two immediate grid neighbors appear in lavender.',
      'Prototype vectors move toward the observation. The winner moves farthest. Grid addresses stay fixed.'
    ],(i,t)=>{
      clear();
      const x=324,y=213;
      points.forEach(([a,b],j)=>{
        const k=i===3?[.04,.24,.55,.24,.04][j]*ease(t):0;
        const color=i>=1&&j===2?gold:i>=2&&Math.abs(j-2)===1?violet:'#8989ac';
        if(i===1)line(x,y,x+(a-x)*ease(t),y+(b-y)*ease(t),j===2?gold:'#565674',2);
        if(i===2&&Math.abs(j-2)===1)line(300,138,300+(a-300)*ease(t),138+(b-138)*ease(t),violet,3);
        if(i===3){
          ctx.setLineDash([4,4]);
          line(a,b,a+k*(x-a),b+k*(y-b),color,3);
          ctx.setLineDash([]);
        }
        dot(a+k*(x-a),b+k*(y-b),12,color);
      });
      dot(i?x:40+(x-40)*ease(t),y,9,mint);
      label('Schematic prototype update',300,263);
    });
    return;
  }

  // Illustrative signed edge filter, stride 1, zero padding 2. Its two
  // nonzero columns have opposite signs. No learned weights are implied.
  const input=pixels.map(v=>v/255);
  function filter(a:number[],n:number,pad:number){
    const size=n+2*pad-4;
    return Array.from({length:size*size},(_,j)=>{
      const x=j%size-pad,y=Math.floor(j/size)-pad;
      const at=(u:number,v:number)=>u<0||u>=n||v<0||v>=n?0:a[v*n+u];
      let sum=0;
      for(let r=0;r<5;r++)sum+=at(x+3,y+r)-at(x+1,y+r);
      return sum/5;
    });
  }
  function pool(a:number[],n:number){
    return Array.from({length:n*n/4},(_,j)=>{
      const k=2*(j%(n/2))+2*n*Math.floor(j/(n/2));
      return Math.max(a[k],a[k+1],a[k+n],a[k+n+1]);
    });
  }
  const response=filter(input,28,2),positive=response.map(v=>Math.max(v,0));
  const pooled=pool(positive,28);
  const small=pool(filter(pooled,14,0).map(v=>Math.max(v,0)),10);
  const images=[input,response,positive,pooled,small];
  const titles=['28 × 28 input','Signed response','After ReLU','14 × 14 pooled','16 × 5 × 5','120 features','84 features','Unit 37'];
  function panel(stage:number,x:number,progress:number){
    const y=134, size=178;
    ctx.save();ctx.translate(x,y);
    if(stage<5){
      const a=images[stage],n=Math.sqrt(a.length),s=size/n;
      if(stage===4)for(let j=15;j>0;j--){
        ctx.strokeStyle='#8567bf';ctx.lineWidth=.8;
        ctx.strokeRect(-89+j*1.1,-89-j*1.1,size,size);
      }
      ctx.fillStyle='#212133';ctx.fillRect(-89,-89,size,size);
      const alpha=ctx.globalAlpha;
      const gain=alpha/Math.max(...a.map(Math.abs));
      a.forEach((v,j)=>{
        if(j>=progress*a.length||!v)return;
        ctx.globalAlpha=Math.abs(v)*gain;
        ctx.fillStyle=stage===0?white:v<0?gold:mint;
        ctx.fillRect(-89+(j%n)*s,-89+Math.floor(j/n)*s,s-.45,s-.45);
        ctx.globalAlpha=alpha;
      });
      if(progress<1){const row=-89+178*progress;line(-89,row,89,row,mint,2)}
    }else if(stage<7){
      const count=stage===5?120:84;
      for(let j=0;j<count;j++){
        const col=j%12,row=Math.floor(j/12);
        dot((col-5.5)*15,(row-(count/12-1)/2)*17,5.2,j<progress*count?(stage===5?violet:mint):'#38394f');
      }
    }else{
      for(let j=0;j<225;j++){
        const row=Math.floor(j/15),col=j%15;
        const a=(col-7)*13+(row%2)*6.5,b=(7-row)*11.26;
        const match=j===37;
        ctx.fillStyle=match&&progress>.6?gold:'#50456d';
        ctx.beginPath();
        for(let q=0;q<6;q++)ctx.lineTo(a+6.4*Math.sin(q*Math.PI/3),b+6.4*Math.cos(q*Math.PI/3));
        ctx.closePath();ctx.fill();
        if(match&&progress>.6){
          ctx.beginPath();ctx.arc(a,b,10+12*(1-progress),0,Math.PI*2);ctx.strokeStyle=gold;ctx.lineWidth=2;ctx.stroke();
        }
      }
    }
    label(titles[stage],0,128);
    ctx.restore();
  }
  timeline(root,['Convolution','ReLU','Pool','Block 2','Dense','Embedding','Map'],[
    'A 5 × 5 example filter scans the real nine. One of six channels is illustrated. Teal is positive, amber negative.',
    'ReLU keeps positive responses and clips negative responses to zero. Watch the amber edges disappear.',
    'The largest response in each 2 × 2 block survives. Stride two halves the width and height.',
    'The second block produces 16 channels. A 5 × 5 filter, ReLU and pooling take each map from 14 to 10 to 5 pixels per side. One channel is illustrated.',
    'The classifier flattens 400 values and combines them in 120 dense units. The dots count units, not their measured values.',
    'The next dense layer produces 84 coordinates. The diagram shows their number, not their magnitudes.',
    'After scaling with training statistics, the closest SOM prototype for sample 28422 is unit 37. This match is measured.'
  ],(i,t)=>{
    clear();
    const p=clamp(t/.79),slide=i===6?0:ease((t-.79)/.21);
    ctx.save();ctx.globalAlpha=1-slide;
    panel(i,147-160*slide,1);
    if((i===0||i===2||i===3)&&p<1){
      const n=i===2?14:i===3?10:28;
      const j=Math.floor(p*n*n),s=178/(i===3?14:n);
      const x=58+(j%n)*s,y=45+Math.floor(j/n)*s;
      ctx.strokeStyle=gold;ctx.lineWidth=2;
      ctx.strokeRect(x-(i===0?2*s:0),y-(i===0?2*s:0),i===0?5*s:i===3?5*178/14:s,i===0?5*s:i===3?5*178/14:s);
    }
    const target=i===6?446.5:364;
    for(let k=-2;k<=2;k++){
      const y=134+k*19;
      const endY=i===6?190.3:134+k*8;
      line(237,y,target,endY,'#595071');
      const u=(t*2.5+(k+2)*.2)%1;
      dot(237+(target-237)*u,y+(endY-y)*u,3.3,k%2?mint:violet);
    }
    ctx.restore();
    panel(i+1,453-306*slide,p);
    if(i===6){
      const u=ease(t/.68);
      dot(237+209.5*u,134+56.3*u,5,gold);
    }
    label('SCHEMATIC   /   '+(i+1)+' OF 7',300,24,violet);
  });
}
