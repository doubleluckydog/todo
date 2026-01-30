const key='clawdtodo_v1'
const listEl=document.getElementById('list')
const input=document.getElementById('new-todo')
function load(){
  const raw=localStorage.getItem(key)
  return raw?JSON.parse(raw):[]
}
function save(items){localStorage.setItem(key,JSON.stringify(items))}
function render(){
  const items=load();listEl.innerHTML=''
  items.forEach((it,idx)=>{
    const li=document.createElement('li')
    li.innerHTML=`<label><input type="checkbox" ${it.done? 'checked':''} data-idx="${idx}"> <span>${escapeHtml(it.text)}</span></label>
    <button class="del" data-idx="${idx}">刪除</button>`
    listEl.appendChild(li)
  })
}
function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
input.addEventListener('keydown',e=>{
  if(e.key==='Enter' && input.value.trim()){
    const items=load();items.push({text:input.value.trim(),done:false});save(items);input.value='';render()
  }
})
listEl.addEventListener('change',e=>{
  if(e.target.matches('input[type=checkbox]')){
    const idx=Number(e.target.dataset.idx);const items=load();items[idx].done=e.target.checked;save(items);render()
  }
})
listEl.addEventListener('click',e=>{
  if(e.target.matches('button.del')){
    const idx=Number(e.target.dataset.idx);const items=load();items.splice(idx,1);save(items);render()
  }
})
render()
