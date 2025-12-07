/* Minimal cart using localStorage */
(function(){
  const KEY = 'basecamp_cart_v1'
  function load(){
    try{return JSON.parse(localStorage.getItem(KEY) || '[]')||[] }catch(e){return[]}
  }
  function save(items){ localStorage.setItem(KEY, JSON.stringify(items)) }
  function add(product){
    const items = load()
    const found = items.find(i=>i.id===product.id)
    if(found){ found.qty = (found.qty||1)+1 }
    else { product.qty = 1; items.push(product) }
    save(items)
    renderBubble()
    alert(product.name + ' added to cart')
  }
  function count(){ return load().reduce((s,i)=>s+(i.qty||1),0) }
  function renderBubble(){
    const b = document.querySelector('.cart-bubble')
    if(!b) return
    b.textContent = 'Cart ('+count()+')'
  }
  function openDrawer(){
    const d = document.querySelector('.cart-drawer')
    if(!d) return
    while(d.firstChild) d.removeChild(d.firstChild)
    const items = load()
    if(items.length===0){ d.textContent='Cart is empty'; d.style.display='block'; return }
    items.forEach(it=>{
      const el = document.createElement('div'); el.className='cart-item'
      el.innerHTML = `<div style="flex:1"><strong>${it.name}</strong><div style="color:#666">Qty: ${it.qty} • $${(it.price||0).toFixed(2)}</div></div>`
      d.appendChild(el)
    })
    const total = items.reduce((s,i)=>s+(i.price||0)*(i.qty||1),0)
    const foot = document.createElement('div'); foot.style.marginTop='8px'; foot.innerHTML = `<div style="font-weight:700">Total: $${total.toFixed(2)}</div><button class='btn primary' id='checkout'>Checkout</button>`
    d.appendChild(foot)
    d.style.display='block'
    document.getElementById('checkout')?.addEventListener('click', ()=>alert('Checkout not implemented in this demo.'))
  }

  window.BasecampCart = { add, open:openDrawer, count }
  document.addEventListener('DOMContentLoaded', ()=>{
    const bub = document.createElement('div'); bub.className='cart-bubble'; bub.textContent='Cart (0)'; document.body.appendChild(bub)
    const drawer = document.createElement('div'); drawer.className='cart-drawer'; document.body.appendChild(drawer)
    bub.addEventListener('click', openDrawer)
    renderBubble()
  })
})()
