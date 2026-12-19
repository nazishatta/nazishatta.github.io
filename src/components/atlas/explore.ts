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
 if(id==='pipeline'||id==='learn'){
   mountMotion(root,JSON.parse(document.querySelector('#sample-pixels')!.textContent!));
   return;
 }
 if(id==='distance'){
   root.innerHTML='<div class="motion"><svg viewBox="0 0 420 166" aria-hidden="true" fill="#b09aff"><circle cx="70" cy="80" r="14"/><line x1="70" y1="80" x2="100" y2="80" stroke="#e8b875" stroke-width="3" stroke-dasharray="4 4"/><circle cx="100" cy="80" r="7" fill="#78c8ba"/><text x="70" y="122" text-anchor="middle">Prototype</text></svg></div><button>Near</button><button>Intermediate</button><button>Far</button><p aria-live="polite"></p>';
   const buttons=root.querySelectorAll('button');
   function select(i:number){
     buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
     root.querySelectorAll('circle')[1].style.transform='translateX('+80*i+'px)';
     root.querySelector('line')!.style.transform='scaleX('+(30+80*i)/30+')';
     root.querySelector('p')!.textContent='Illustrative distance = '+(3+8*i)+' units. The teal point is the embedding.';
   }
   buttons.forEach((b,i)=>b.onclick=()=>select(i));
   select(0);return;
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
       if(e.key in delta){
         e.preventDefault();
         const next=j+delta[e.key];
         if(Math.abs(delta[e.key])===1 && Math.floor(next/15)!==Math.floor(j/15))return;
         if(nodes[next]){pin(next);nodes[next].focus()}
       }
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
