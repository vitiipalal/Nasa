async function loadProjects(){
  const res = await fetch("https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&count=6");
  const data = await res.json();

  const container = document.getElementById('projects');

  data.forEach(item => {
    if(item.media_type === 'image'){
      const div = document.createElement('div');
      div.classList.add('card');

      div.innerHTML = `
        <img src="${item.url}" style="width:100%;border-radius:10px">
        <h3>${item.title}</h3>
        <p>${item.explanation.substring(0,100)}...</p>
      `;

      container.appendChild(div);
    }
  });
}

loadProjects();

// estrelas
for(let i=0;i<80;i++){
  const star=document.createElement('div');
  star.style.position='fixed';
  star.style.width='2px';
  star.style.height='2px';
  star.style.background='white';
  star.style.top=Math.random()*100+'%';
  star.style.left=Math.random()*100+'%';
  document.body.appendChild(star);
}