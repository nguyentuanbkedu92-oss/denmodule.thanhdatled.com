(function(){
  document.querySelectorAll('.gallery-thumbs img').forEach(function(thumb){
    thumb.addEventListener('click',function(){
      var main=document.getElementById('mainImage'); if(!main) return;
      main.src=thumb.src; if(thumb.alt) main.alt=thumb.alt;
      document.querySelectorAll('.gallery-thumbs img').forEach(function(x){x.classList.remove('active')});
      thumb.classList.add('active');
    });
  });
  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');}
  document.querySelectorAll('[data-card-grid]').forEach(function(grid){
    var cards=[].slice.call(grid.children),limit=parseInt(grid.getAttribute('data-card-grid')||'24',10),shown=limit;
    var button=document.querySelector('[data-load-more="'+grid.id+'"]');
    function render(){cards.forEach(function(c,i){c.style.display=i<shown?'':'none';});if(button)button.style.display=shown<cards.length?'block':'none';}
    if(button)button.addEventListener('click',function(){shown+=limit;render();});
    var searchId=grid.getAttribute('data-search');var search=searchId&&document.getElementById(searchId);
    function apply(q){var tokens=norm(q).trim().split(/\s+/).filter(Boolean);if(!tokens.length){render();return;}
      cards.forEach(function(c){var text=norm(c.textContent);c.style.display=tokens.every(function(tok){return text.includes(tok);})?'':'none';});
      if(button)button.style.display='none';}
    if(search)search.addEventListener('input',function(){apply(search.value);});
    var q=new URLSearchParams(location.search).get('q');
    if(q&&search){search.value=q;apply(q);}else{render();}
  });
})();
