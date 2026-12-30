// Public excerpts only. Keep raw exports and private integrations outside this site.
(() => {
  const player = document.querySelector('#player')
  const hound = player.dataset.demo === 'hound'
  const prompts = [
    ['What are the best session replay tools?', 37, 0],
    ['What are the best tools for debugging UX issues with session replay?', 35, 0],
    ['What are the best A/B testing tools for product teams?', 25, 16.7],
    ['What are the best session replay tools for mobile apps?', 32, 3.3]
  ]
  const kits = [
    {name:'fal.ai', posts:44, themes:[['Surprise billing rules',50],['Premium pricing',46],['Blocked generations',38],['A different API per model',33],['Outages and lost work',26]],
      ads:[['Premium pricing','Same models. Smaller bill.'],['Surprise billing rules','No fine print on your credits'],['A different API per model','One request shape. Every model.']]},
    {name:'replicate.com', posts:47, themes:[['Models vanish without notice',49],["Billing you can’t follow",44],['Cold starts',42],['No one answers support',27]],
      ads:[["Billing you can’t follow",'One price per image.'],['Cold starts','No 30 second wake ups.'],['Models vanish without notice','One API. Every model.']]}
  ]
  const steps = hound ? ['Reviews','Visibility','Brief','Review'] : ['Signals','Scores','Audience','Ads']
  let step=0, kit=0, choice=0
  player.innerHTML='<div class="rail" role="group" aria-label="Replay steps"></div><div class="stage"></div><div class="controls"><button id="prev">← Back</button><button id="next" class="cta"></button></div>'
  const rail=player.querySelector('.rail'), stage=player.querySelector('.stage')
  const prev=player.querySelector('#prev'), next=player.querySelector('#next')
  const panel=(body,style='')=>'<div class="panel '+style+'">'+body+'</div>'
  const metric=(label,value,detail)=>panel('<small>'+label+'</small><b class="metric">'+value+'</b><p>'+detail+'</p>','tint')
  const picks=(rows,current)=>'<div class="choices">'+rows.map(([a,b],i)=>'<button class="pick" data-pick="'+i+'" aria-pressed="'+(current===i)+'"><span>'+a+'</span><span>'+b+'</span></button>').join('')+'</div>'
  function frame(title,desc,left,right){
    stage.innerHTML='<small>Step '+(step+1)+' of 4 · '+(hound?'Mixpanel':kits[kit].name)+'</small><h2 tabindex="-1">'+title+'</h2><p>'+desc+'</p><div class="split">'+left+right+'</div>'
  }
  function render(){
    const k=kits[kit]
    rail.innerHTML=steps.map((s,i)=>'<button data-step="'+i+'" '+(i===step?'aria-current="step"':'')+'><span>0'+(i+1)+'</span> '+s+'</button>').join('')
    prev.disabled=step===0
    next.textContent=step===3?'Replay again ↻':'Next · '+steps[step+1]+' →'
    if(hound){
      const [question,citations,visibility]=prompts[choice]
      if(step===0)frame('What keeps showing up in reviews?','Hound grouped complaints from four competitors. Then it checked whether another piece of content would actually help.',
        metric('Saved review set','200','Amplitude, PostHog, Pendo and Heap'),
        panel('<small>Recurring themes</small><h3>Learning curves and pricing</h3><p>Mixpanel already appeared in 85–95% of answers on those topics. Hound flagged them for sales review and looked elsewhere for content gaps.</p>'))
      if(step===1)frame('Where did AI answers miss Mixpanel?','Choose a prompt from the saved ranking. Visibility measures how often Mixpanel appeared in the sampled answers.',
        picks(prompts.map(([q,,v])=>[q,v+'%']),choice),
        panel('<small>Mixpanel visibility</small><b class="metric">'+visibility+'%</b><div class="meter"><div style="width:'+visibility+'%"></div></div><p>'+citations+' citations of G2 for this prompt.</p><strong>'+question+'</strong>','tint'))
      if(step===2)frame('Why session replay won','The original run weighed citations, visibility gaps and search demand. Three highly ranked questions pointed to the same article.',
        panel('<small>Selected brief</small><h3>Choosing a session replay tool for web and mobile</h3><p>Compare privacy controls, debugging workflows and connections to product analytics.</p>'),
        metric('Draft length','1,002','words in the saved draft. The next step checked the claims before publication.'))
      if(step===3)frame('What needed a human decision?','The workflow stopped for review. A draft is not a published article, and a candidate is not a qualified lead.',
        metric('Claims to verify','4','Check platform support and analytics integrations against product documentation.'),
        panel('<small>Sales review</small><h3>5 candidate accounts</h3><p>Review the company fit before any outreach. This replay contains no contacts and sends nothing.</p>'))
    }else{
      if(step===0)frame('Pick a saved campaign','Wedge looked for patterns in public Reddit discussions about a competitor. Select a recorded example to follow it through the workflow.',
        picks(kits.map(x=>[x.name,x.posts+' posts']),kit),metric('Posts reviewed',k.posts,k.themes.length+' themes identified in this saved run.'))
      if(step===1)frame('Which complaints stood out?','The score combined volume (50%), negativity (30%) and recency (20%). Choose a theme to inspect its original score.',
        picks(k.themes.map(([n,v])=>[n,v+'/100']),choice),
        panel('<small>Priority score</small><b class="metric">'+k.themes[choice][1]+'/100</b><div class="meter"><div style="width:'+k.themes[choice][1]+'%"></div></div><h3>'+k.themes[choice][0]+'</h3>','tint'))
      if(step===2)frame('Who would recognize the problem?','Wedge matched the themes to teams building with image and video APIs. A marketer could check the audience before using any draft.',
        panel('<small>Campaign audience</small><h3>Engineering leaders building creative tools</h3><p>Would the person responsible for costs or reliability forward this to a teammate?</p>'),
        metric('Email concepts','4','Drafts for review. Buyer identities and contact details are omitted.'))
      if(step===3)frame('From a complaint to an ad','Pick an angle to see the headline from the saved campaign. These layouts recreate the pitch using original typography. Product claims are unverified drafts.',
        picks(k.ads.map(([n],i)=>[n,'0'+(i+1)]),choice),
        panel('<small>Runware · Draft 0'+(choice+1)+'</small><h3>'+k.ads[choice][1]+'</h3>','poster'))
    }
  }
  player.addEventListener('click',e=>{
    const b=e.target.closest('button')
    if(!b)return
    if(b.hasAttribute('data-pick')){
      if(step===0)kit=Number(b.dataset.pick)
      else choice=Number(b.dataset.pick)
      render()
      stage.querySelectorAll('button')[Number(b.dataset.pick)].focus({preventScroll:true})
      return
    }
    step=b===next?(step+1)%4:b===prev?Math.max(0,step-1):Number(b.dataset.step)
    choice=0
    render()
    stage.querySelector('h2').focus({preventScroll:true})
    if(player.getBoundingClientRect().top<0)player.scrollIntoView()
  })
  render()
})()
