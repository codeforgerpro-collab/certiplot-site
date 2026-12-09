(function(){var r=document.getElementById('cp-housing');if(!r)return;
var chips=r.querySelectorAll('.hr-chip'),cards=r.querySelectorAll('.hr-card'),none=r.querySelector('.hr-none');
function show(w){var n=0;cards.forEach(function(c){var ok=!w||(' '+c.getAttribute('data-who')+' ').indexOf(' '+w+' ')>=0;c.hidden=!ok;if(ok)n++;});
none.hidden=n>0;chips.forEach(function(b){b.classList.toggle('on',b.getAttribute('data-who')===w);b.setAttribute('aria-pressed',b.getAttribute('data-who')===w?'true':'false');});}
chips.forEach(function(b){b.addEventListener('click',function(){show(b.getAttribute('data-who'));});});
var h=(location.hash||'').slice(1);if(h)show(h);})();