const main=document.querySelector('main')
const type=main.dataset.type
function add(parent,tag,text=''){
 const node=document.createElement(tag)
 node.textContent=text
 parent.append(node)
 return node
}
function play(){
 const id=new URLSearchParams(location.search).get('id')
 const list=projects.filter(p=>p.type==='games'); const game=list.find(p=>p.id===id)||(list.length===1&&(!id||id==='undefined')?list[0]:null)
 add(main,'a','← 返回试玩合集').href='games.html'
 if(!game){add(main,'p','没有找到这款游戏。');return}
 if(matchMedia('(max-width:720px), (pointer:coarse) and (max-width:1024px)').matches){
  location.replace(game.url);return
 }
 document.title=game.name+' | stw246'
 const frame=add(main,'iframe')
 frame.title=game.name
 frame.src=game.url
 add(main,'h2',game.name)
 if(game.meta)add(main,'small',game.meta)
 add(main,'p',game.text)
}
function level(p){
 const box=add(main,'article')
 add(box,'h2',p.name)
 add(box,'p',p.text)
 if(p.video){
  const v=add(box,'video')
  v.controls=true;v.playsInline=true;v.preload='metadata'
  if(p.cover)v.poster=p.cover
  if(!p.parts)v.src=p.video
  else{
   v.hidden=true
   const load=add(box,'button','播放白盒演示（约 80 MB）')
   load.onclick=async()=>{
    load.disabled=true
    try{
     const chunks=[]
     for(let i=0;i<p.parts;i++){
      load.textContent='加载视频 '+(i+1)+' / '+p.parts
      const res=await fetch(p.video+'.'+i)
      if(!res.ok)throw Error(res.status)
      chunks.push(await res.blob())
     }
     v.src=URL.createObjectURL(new Blob(chunks,{type:'video/mp4'}))
     v.hidden=false;load.remove()
     v.play().catch(()=>{})
    }catch{load.disabled=false;load.textContent='加载失败，点击重试'}
   }
  }
  v.setAttribute('aria-label',p.name+' 白盒演示')
 }
 if(p.images?.length){
  add(box,'h3','2D 分析图')
  const gallery=add(box,'div');gallery.className='grid'
  for(const [src,title] of p.images){
   const link=add(gallery,'a')
   link.href=src;link.target='_blank';link.rel='noopener'
   const image=add(link,'img');image.src=src;image.alt=title;image.loading='lazy'
   add(link,'div',title+'　查看原图 ↗')
  }
 }
}
if(type==='play')play()
else{
 for(const p of projects.filter(p=>p.type===type)){
  if(type==='levels'){level(p);continue}
  const card=add(main,'a');card.className='card'
  card.href=matchMedia('(max-width:720px), (pointer:coarse)').matches?p.url:'play.html?id='+encodeURIComponent(p.id)
  const img=add(card,'img');img.alt='';img.src=p.cover
  const info=add(card,'div');info.className='info'
  add(info,'h2',p.name+' ↗');add(info,'p',p.text)
 }
 if(!main.children.length)add(main,'p',type==='levels'?'关卡白盒演示视频与 2D 分析图将在这里更新。':'试玩作品整理中。')
}