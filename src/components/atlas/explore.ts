type Archive = typeof import('./data.json').data;
const archive: Archive = JSON.parse(document.querySelector('#archive')!.textContent!);
const pct = (x:number) => (100*x).toFixed(2)+'%';
const heat=(t:number)=>`hsl(${263-236*t} 65% ${20+53*t}%)`;
const palette = ['#b69aff','#84d6c3','#f5ad85','#83b7ff','#ef9bc6','#c5d684','#e6c37e','#92dae8','#9a99e1','#eb8d80'];
const hex = '0,-11.4 9.8,-5.7 9.8,5.7 0,11.4 -9.8,5.7 -9.8,-5.7';
const names = ['Top','Trouser','Pullover','Dress','Coat','Sandal','Shirt','Sneaker','Bag','Boot'];
const bars = (labels:string[], values:number[], unit='%', max=1, extra:string[] = []) =>
 labels.map((name,i)=>`<div class="bar"><span>${name}</span><b>${unit==='%'?pct(values[i]):values[i].toFixed(4)}</b>
 <div><i style="width:${100*values[i]/max}%"></i></div>${extra[i]?'<small>'+extra[i]+'</small>':''}</div>`).join('');
document.querySelectorAll<HTMLElement>('[data-chart]').forEach(root=>{
 const id=root.dataset.chart;
 let dataset=0, layer=0, selected=37;
 const control=(name:string,opts:string[])=>`<label>${name} <select>${opts.map(o=>'<option>'+o+'</option>').join('')}</select></label>`;
 const layers:Record<string,string[]>={
 map:['Error rate','Error count','Support','Class purity','Dominant class','Wilson lower bound','Hotspots'],
 novelty:['Street numbers','Held-out classes'],
 training:['Hotspot test error','Overall test error','Outside hotspots'],
 threshold:['90th','95th','97.5th','99th','99.5th']
 };
 if(id==='pipeline'||id==='learn'||id==='distance'){
   const steps=id==='pipeline'?['Input · 28 × 28','Convolution · 6 channels','Pooling & convolution · 16 channels','Dense · 120','Embedding · 84','Closest prototype · unit 37']:
   id==='learn'?['Present an embedding','Find the nearest prototype','Include its neighbors','Adjust the prototypes']:['Near','Intermediate','Far'];
   root.innerHTML='<div class="motion"></div>'+steps.map((s,i)=>`<button>${i+1} · ${s}</button>`).join('')+(id==='distance'?'':'<button>Play</button>')+'<p aria-live="polite"></p>';
   const buttons=root.querySelectorAll('button');
   const board=root.querySelector('.motion')!;
   let timer=0,step=0;
   const show=(i:number)=>{
     const previous=step;
     step=i;
     steps.forEach((_,j)=>buttons[j].setAttribute('aria-pressed',String(i===j)));
     const group=(n:number,svg:string)=>`<g opacity="${i===n?1:.35}">${svg}</g>`;
     const array=(n:number,fn:(j:number)=>string)=>Array.from({length:n},(_,j)=>fn(j)).join('');
     const x=100+80*i;
     const proto=[[80,90],[140,55],[200,90],[260,55],[320,90]];
     const nine=document.querySelector('.specimen svg')!.innerHTML;
     board.innerHTML=`<svg viewBox="0 0 420 166" aria-hidden="true" fill="#b09aff">${id==='pipeline'?
      '<path d="M20 82H399" stroke="#77728e" stroke-dasharray="3 4"/>'+group(0,'<g transform="translate(0 51) scale(2.2)">'+nine+'</g>')+
      [6,16].map((n,k)=>group(k+1,array(n,j=>`<rect x="${68+k*76+j*(k?2:5)}" y="${49+j*(k?1:3)}" width="37" height="50" fill="#302444" stroke="#c1a5ff" stroke-width=".8"/>`))).join('')+
      [120,84].map((n,k)=>group(k+3,array(n,j=>`<circle cx="${221+k*55+(j%6)*5}" cy="${82+(Math.floor(j/6)-n/12)*6}" r="1.8" fill="#81deca"/>`))).join('')+
      group(5,array(25,j=>`<polygon points="${hex}" transform="translate(${349+j%5*13+Math.floor(j/5)%2*6.5} ${59+Math.floor(j/5)*11.3}) scale(.59)" fill="${j===12?'#ffc079':'#776594'}"/>`)):
      id==='distance'?`<circle cx="70" cy="80" r="14"/><path d="M70 80H${x}" stroke="#e8b875" stroke-width="3" stroke-dasharray="4 4"/><circle cx="${x}" cy="80" r="7" fill="#78c8ba"/><text x="70" y="122" text-anchor="middle">Prototype</text>`:
      array(5,j=>{const [a,b]=proto[j],k=i===3?[.04,.24,.55,.24,.04][j]:0;return `<path d="M${a} ${b}L${a+k*(213-a)} ${b+k*(127-b)}" stroke="white" stroke-dasharray="2 2"/><circle cx="${a+k*(213-a)}" cy="${b+k*(127-b)}" r="10" fill="${i>=1&&j===2?'#ffc178':i>=2&&Math.abs(j-2)===1?'#bd9aff':'#717189'}"/>`})+'<circle cx="213" cy="127" r="6" fill="#78c8ba"/>'}</svg>`;
     if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
       if(id==='learn' && i===3){
         board.querySelectorAll('circle').forEach((dot,j)=>{
           if(j<proto.length)dot.animate([
             {transform:'translate('+(proto[j][0]-dot.cx.baseVal.value)+'px, '+(proto[j][1]-dot.cy.baseVal.value)+'px)'},
             {transform:'translate(0,0)'}
           ],{duration:900,easing:'ease-in-out'});
         });
       }
       if(id==='distance')board.querySelectorAll('circle')[1].animate([
         {transform:'translateX('+80*(previous-i)+'px)'},{transform:'translateX(0)'}
       ],{duration:400});
       if(id==='pipeline')board.querySelectorAll('svg > g')[i]?.querySelectorAll('circle,rect,polygon').forEach((shape,j)=>{
         shape.animate([{opacity:0},{opacity:1}],{duration:380,delay:j*5,fill:'backwards'});
       });
     }
     root.querySelector('p')!.textContent=steps[i]+' · '+(id==='pipeline'?['The original nine enters the classifier.','Each sheet stands for a learned filter output.','Pooling reduces spatial resolution.','Features combine in a fully connected layer.','Each dot stands for one coordinate. Training statistics rescale this vector.','The excerpt highlights the match on the frozen map.'][i]:id==='distance'?'Illustrative distance = '+(x-70)/10+' units. The teal point is the embedding.':['Teal marks the incoming observation.','Amber marks the winning prototype.','Lavender marks neighboring prototypes.','The prototype vectors move by different amounts. Grid addresses stay fixed.'][i]);
   };
   const stop=()=>{clearInterval(timer);timer=0;if(buttons[steps.length])buttons[steps.length].textContent='Play'};
   buttons.forEach((b,i)=>b.onclick=()=>{
     if(i<steps.length){stop();show(i);return}
     if(timer){stop();return}
     if(step===steps.length-1)show(0);
     b.textContent='Pause';timer=window.setInterval(()=>{show(step+1);if(step===steps.length-1)stop()},1600);
   });show(0);return;
 }
 root.innerHTML=control('Dataset',['MNIST','Fashion-MNIST'])+(layers[id!]?control(id==='threshold'?'Training percentile':'View',layers[id!]):'')+(id==='map'?'<button>↩ Original nine · 37</button>':'')+'<div class="plot"></div>';
 const plot=root.querySelector<HTMLElement>('.plot')!;
 const selects=root.querySelectorAll('select');
 function draw(){
   const {cells,far,near,arms,runs,thresholds}=archive[dataset];
   if(id==='map'){
    const label=(i:number)=>dataset?names[i]:String(i);
    const num=cells.map(u=>[u.e/u.n,u.e,u.n,u.p,u.c,u.w,+!!u.h][layer]);
    const max=Math.max(...num.filter(Number.isFinite));
    const fill=(j:number)=>!cells[j].n?'url(#void)':layer===4?palette[num[j]]:`${heat(Math.sqrt(num[j]/max))}`;
    const desc=(j:number)=>{
      const u=cells[j];return 'Unit '+j+' · '+(u.n?`${u.e} errors / ${u.n} images · ${pct(u.e/u.n)} · ${label(u.c)}${u.h?' · hotspot '+u.h:''}`:'No validation observations')
    };
    plot.innerHTML=`<div class="mapgrid"><svg viewBox="0 0 330 285" role="group" aria-label="Validation map. Use arrow keys to move between units."><defs><pattern id="void" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4L4 0" stroke="#aaa"/></pattern></defs>
    ${cells.map((u,j)=>`<polygon role="button" tabindex="-1" points="${hex}" transform="translate(${13+21*u.x} ${270-21*u.y})" fill="${fill(j)}" stroke="${u.h?'white':'none'}" aria-label="${desc(j)}"><title>${desc(j)}</title></polygon>`).join('')}</svg>
    <div class="readout" aria-live="polite"></div></div>
    <p>${layer===4?palette.map((c,j)=>`<span style="color:${c}">● ${label(j)} </span>`).join(' '):layer===6?'Amber = hotspot':`0 <i class="scale" style="background:linear-gradient(90deg,${Array.from({length:16},(_,i)=>heat(i/15)).join(',')})"></i> ${[0,3,5].includes(layer)?pct(max):max} · square-root scale`} · White outline = hotspot. Hatching = empty.</p>
    <label>Inspect unit <input type="number" min="0" max="224" value="${selected}"/></label>
    <details><summary>All 225 units · data table</summary><div class="scroll"><table><thead><tr><th>Unit</th><th>Images</th><th>Errors</th><th>Rate</th><th>Class</th><th>Purity</th><th>Wilson</th><th>Rank</th></tr></thead><tbody>${cells.map((u,j)=>`<tr><td>${j}</td><td>${u.n}</td><td>${u.e}</td><td>${u.n?pct(u.e/u.n):'—'}</td><td>${label(u.c)??'—'}</td><td>${u.n?pct(u.p):'—'}</td><td>${u.n?pct(u.w):'—'}</td><td>${u.h||'—'}</td></tr>`).join('')}</tbody></table></div></details>`;
    const nodes=plot.querySelectorAll('polygon'),input=plot.querySelector('input')!;
    function pin(j:number){
      if(!cells[j])return;
      nodes[selected].removeAttribute('data-pin');nodes[selected].tabIndex=-1;
      selected=j;nodes[j].tabIndex=0;nodes[j].setAttribute('data-pin','');input.value=String(j);
      const u=cells[j];
      plot.querySelector('.readout')!.innerHTML=`<small>Unit ${j} · ${u.h?'Hotspot #'+u.h:'Validation'}</small>${u.n?`<strong>${pct(u.e/u.n)}</strong>local error rate<p>${u.e} mistakes in ${u.n} images</p>Dominant class · ${label(u.c)}<br>Purity · ${pct(u.p)}<br>Wilson lower bound · ${pct(u.w)}<p>Overall · ${pct((dataset?876:92)/10500)}</p>${!dataset&&j===37?'Sample 28422 · 9 → 4':''}`:'<p>No validation observations</p>'}`;
    }
    nodes.forEach((node,j)=>{
      node.onclick=()=>pin(j);node.onfocus=()=>pin(j);
      node.onkeydown=e=>{
       const delta:Record<string,number>={ArrowLeft:-1,ArrowRight:1,ArrowUp:15,ArrowDown:-15,Enter:0,' ':0};
       if(e.key in delta){e.preventDefault();const next=j+delta[e.key];if(nodes[next]){pin(next);nodes[next].focus()}}
      }
    });input.onchange=()=>pin(cells[input.valueAsNumber]?input.valueAsNumber:selected);pin(selected);
    root.querySelector('button')!.onclick=()=>{dataset=layer=0;selects.forEach(s=>s.selectedIndex=0);selected=37;draw()};
   }else if(id==='share'){
    const sum=(k:'e'|'n')=>cells.reduce((a,u)=>a+(u.h?u[k]:0),0);
    plot.innerHTML=bars(['Images in hotspots','Errors in hotspots'],[sum('n')/10500,sum('e')/(dataset?876:92)])+'<p>Held-out concentration · '+(dataset?'3.9× (3.2–4.4)':'11.1× (6.1–17.6)')+'</p>';
   }else if(id==='detect')plot.innerHTML=bars(['SOM cell','K-means cell','Neighbor impurity','Confidence'],dataset?[.811,.812,.876,.906]:[.685,.693,.874,.981],'AUROC');
   else if(id==='novelty')plot.innerHTML=bars(['SOM distance','Confidence','Energy','Nearest neighbor'],layer?[near.qe,near.msp,near.energy,near.knn]:[far.qe,far.max_softmax,far.energy,far.knn],'AUROC');
   else if(id==='threshold'){
     // Keep the five recorded operating points discrete. No fitted ROC interpolation.
     const rows=thresholds.map(([cut,falseAlarm,detected],i)=>`
       <button class="operating" aria-pressed="${layer===i}">
         <b>${cut}th</b>
         <span class="track" aria-hidden="true">
           <i style="left:${100*falseAlarm}%"></i>
           <i style="left:${100*detected}%"></i>
         </span>
         <span><span class="sr-atlas">False alarms </span>${pct(falseAlarm)}</span>
         <span><span class="sr-atlas">Detected </span>${pct(detected)}</span>
       </button>`).join('');
     plot.innerHTML=`<div class="operating key"><span>Cutoff</span><span><span>0%</span><span>100%</span></span><span>◆ False alarms</span><span>● Detected</span></div>${rows}
       <div aria-live="polite">${bars(['Familiar images flagged','Street numbers detected'],thresholds[layer].slice(1))}</div>`;
     plot.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
       layer=selects[1].selectedIndex=i;draw();plot.querySelectorAll('button')[i].focus({preventScroll:true});
     });
   } else if(id==='training'){
     plot.innerHTML=bars(['Standard','SOM-guided','Random','Least confidence'],arms[layer],'%',dataset ? .5 : .15,layer?[]:runs.map(r=>'Mistakes by seed · '+r.join(' / ')))+'<p>Scale · 0 to '+(dataset?'50':'15')+'% error</p>';
     if(!layer){
       const diff=runs[1].map((v,i)=>v-runs[2][i]);
       const limit=Math.max(...diff.map(Math.abs));
       plot.insertAdjacentHTML('beforeend',`<h4>Did SOM selection help on every run?</h4>
         <p>Hotspot mistakes with SOM selection minus mistakes with random selection. Left of zero means fewer mistakes.</p>
         ${diff.map((v,i)=>`<div class="pair"><span>Seed ${i+1}</span><span class="axis"><i style="left:${50+Math.min(v,0)*50/limit}%;width:${Math.abs(v)*50/limit}%;background:${v>0?'#f6bc7e':'#78c8ba'}"></i></span><b>${v>0?'+':''}${v}</b></div>`).join('')}`);
     }
   }
 }
 selects.forEach((s,j)=>s.onchange=()=>{if(j)layer=s.selectedIndex;else dataset=s.selectedIndex;draw()});
 if(id==='threshold')layer=selects[1].selectedIndex=1;
 draw();
});
