function handleSubmit(e){
  e.preventDefault();
  var note = document.getElementById('formNote');
  if(note){ note.hidden = false; }
  e.target.reset();
  return false;
}

// Subtle header shadow on scroll
window.addEventListener('scroll', function(){
  var h = document.querySelector('.site-header');
  if(!h) return;
  h.style.boxShadow = window.scrollY > 10 ? '0 6px 20px rgba(0,0,0,.06)' : 'none';
});
