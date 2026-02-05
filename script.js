// theme toggle
const t=document.getElementById('themeToggle');
t.onclick=()=>{
  document.body.classList.toggle('light');
  document.body.classList.toggle('dark');
};

// scroll animations
const cards=document.querySelectorAll('.service-card');
window.addEventListener('scroll',()=>{
  const trigger=window.innerHeight*0.85;
  cards.forEach(c=>{
    if(c.getBoundingClientRect().top<trigger){
      c.style.opacity=1;
      c.style.transform='translateY(0)';
    }
  });
});

// whatsapp form
document.getElementById('waForm').addEventListener('submit',e=>{
  e.preventDefault();
  const n=document.getElementById('nombre').value;
  const t=document.getElementById('tema').value;
  const d=document.getElementById('detalle').value;
  const msg=`Hola, soy ${n}.%0ATema: ${t}.%0A${d}`;
  window.open(`https://wa.me/573052573100?text=${msg}`,'_blank');
});
