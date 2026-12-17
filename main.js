(function(){
  var I=window.TANDA_I18N||{t:function(x){return x},msg:function(k){return ''}},eu=function(){return I.lang==='eu'};
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  /* menú móvil */
  var b=$('.burger'),m=$('#menu');
  function closeMenu(){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label',I.t('Abrir menú'))}
  b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',I.t(o?'Cerrar menú':'Abrir menú'))});
  $$('#menu a').forEach(function(a){a.addEventListener('click',closeMenu)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
  /* filtros */
  var cards=$$('.card'),fc=$('#f-city'),fd=$('#f-dist'),fl=$('#f-level');
  function filter(){
    var n=0;
    cards.forEach(function(c){
      var ok=(!fc.value||c.dataset.city===fc.value)&&(!fd.value||+c.dataset.km<=+fd.value)&&(!fl.value||c.dataset.level===fl.value);
      c.hidden=!ok;if(ok)n++;
    });
    $('#count').textContent=eu()?(n===1?'Topaketa 1 aurkitu da':n+' topaketa aurkitu dira'):n+(n===1?' quedada encontrada':' quedadas encontradas');
    $('#empty').hidden=n>0;
  }
  [fc,fd,fl].forEach(function(s){s.addEventListener('change',filter)});
  $('#f-reset').addEventListener('click',function(){setTimeout(filter,0)});
  filter();
  /* detalle de quedada (sin inscripción real) */
  var d=$('#dlg');
  $$('[data-open]').forEach(function(btn){btn.addEventListener('click',function(){
    var c=btn.closest('.card');
    $('#dlg-t').textContent=c.dataset.title;
    $('#dlg-p').textContent=$('.when',c).textContent+' · '+$('.where',c).textContent;
    if(d.showModal)d.showModal();else d.setAttribute('open','');
  })});
  $('#dlg-x').addEventListener('click',function(){d.close?d.close():d.removeAttribute('open')});
  d.addEventListener('click',function(e){if(e.target===d&&d.close)d.close()});
  /* FAQ: una abierta a la vez */
  $$('.faq details').forEach(function(x){x.addEventListener('toggle',function(){
    if(x.open)$$('.faq details').forEach(function(o){if(o!==x)o.open=false});
  })});
  /* formulario: solo valida, no envía */
  var f=$('#avisame'),i=$('#mail'),msg=$('#mail-msg'),msgKey='';
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var ok=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim());
    i.setAttribute('aria-invalid',!ok);
    msgKey=ok?'ok':'bad';msg.textContent=I.msg(msgKey);
  });
  /* cambio de idioma: recalcula textos generados por script */
  document.addEventListener('langchange',function(){
    filter();
    var o=m.classList.contains('open');b.setAttribute('aria-label',I.t(o?'Cerrar menú':'Abrir menú'));
    if(msgKey)msg.textContent=I.msg(msgKey);
  });
  if(I.lang==='eu')document.dispatchEvent(new CustomEvent('langchange'));
  /* aparición progresiva */
  var r=$$('.reveal');
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
    r.forEach(function(x){io.observe(x)});
  }else r.forEach(function(x){x.classList.add('in')});
})();
