(function(){
  const FILTERS = [
    {name:'Original', css:'none'},
    {name:'Kodachrome 76', css:'saturate(1.45) contrast(1.12) sepia(0.15) hue-rotate(-8deg)'},
    {name:'Faded 76', css:'contrast(0.82) saturate(0.55) brightness(1.12) sepia(0.18)'},
    {name:'Sepia Sunset', css:'sepia(0.65) saturate(1.25) contrast(1.05) brightness(1.02)'},
    {name:'VHS Static', css:'contrast(1.25) saturate(1.35) hue-rotate(4deg) brightness(0.98)'},
    {name:'Neon Nights', css:'saturate(1.9) contrast(1.3) hue-rotate(210deg) brightness(0.92)'},
    {name:'Black & White', css:'grayscale(1) contrast(1.15) brightness(1.02)'},
    {name:'Soft Focus', css:'brightness(1.12) contrast(0.88) saturate(1.1)'},
    {name:'Golden Hour', css:'sepia(0.22) saturate(1.35) brightness(1.08) contrast(0.95) hue-rotate(-10deg)'},
    {name:'Cool Girl', css:'saturate(0.82) contrast(1.08) brightness(1.05) hue-rotate(12deg)'},
    {name:'Cherry Pop', css:'saturate(1.5) contrast(1.16) hue-rotate(-18deg) brightness(1.03)'},
    {name:'Dreamy', css:'brightness(1.14) contrast(0.78) saturate(1.25) blur(0.35px)'},
    {name:'Moody', css:'brightness(0.78) contrast(1.28) saturate(0.72) sepia(0.12)'},
    {name:'Disco', css:'saturate(1.8) contrast(1.22) hue-rotate(155deg)'},
    {name:'Grainy Film', css:'saturate(0.84) contrast(1.1) sepia(0.16)', grain:52, texture:'dust'},
    {name:'90s Flash', css:'brightness(1.18) contrast(1.25) saturate(1.28)', grain:28},
    {name:'Dusty Rose', css:'sepia(0.3) saturate(0.78) contrast(0.9) hue-rotate(325deg)', grain:25},
    {name:'Blue Hour', css:'brightness(0.84) contrast(1.13) saturate(0.82) hue-rotate(22deg)', grain:22},
    {name:'Noir Grain', css:'grayscale(1) contrast(1.45) brightness(0.88)', grain:60, texture:'scratch'},
    {name:'Old Film', css:'sepia(0.52) saturate(0.7) contrast(1.15) brightness(0.94)', grain:48, texture:'scratch'},
    {name:'Candy Cam', css:'saturate(1.55) brightness(1.1) contrast(0.95) hue-rotate(340deg)', grain:16},
    {name:'Cyber Lime', css:'saturate(1.7) contrast(1.32) hue-rotate(75deg) brightness(0.94)', grain:30},
    {name:'Lo-Fi Lavender', css:'sepia(0.1) saturate(0.9) hue-rotate(260deg) contrast(0.95)', grain:14},
    {name:'Peach Fuzz', css:'saturate(1.2) sepia(0.25) brightness(1.1) hue-rotate(-15deg)', grain:10},
    {name:'Mint Chip', css:'saturate(1.15) hue-rotate(140deg) brightness(1.05) contrast(1.05)', grain:12},
    {name:'Polaroid 600', css:'contrast(1.05) saturate(1.1) sepia(0.08) brightness(1.03)', grain:18},
    {name:'Y2K Chrome', css:'saturate(1.6) contrast(1.35) brightness(1.1) hue-rotate(190deg)'},
    {name:'Grunge', css:'grayscale(0.3) contrast(1.4) brightness(0.85) saturate(0.6)', grain:45, texture:'scratch'},
    {name:'Sunbleached', css:'brightness(1.25) contrast(0.7) saturate(0.5) sepia(0.1)', grain:16},
    {name:'Midnight Teal', css:'brightness(0.82) saturate(1.1) hue-rotate(150deg) contrast(1.15)', grain:14},
    {name:'Bubblegum', css:'saturate(1.7) brightness(1.12) hue-rotate(-25deg) contrast(0.98)'},
    {name:'Infrared', css:'saturate(2) hue-rotate(300deg) contrast(1.2) brightness(0.95)'}
  ];
  const STICKERS = ['✨','⭐','🌟','💫','🌈','☁️','🌸','🌺','🌼','🌻','🍒','🍓','🍄','🦋','🐝','🐞','🐱','🐶','🐰','🧸','💿','📀','📼','📸','🎧','🎸','🎵','🎶','🪩','🎀','💖','💕','💘','💋','🔥','⚡','🌙','☀️','🕶️','👑','🎲','🛼','🚀','🛸','🍭','🍬','🫧','🪐','🦄','👾','🎮','🪩','💌','☮️','✌️','🤘'];
  const FRAME_COLORS = ['#FFFFFF','#0B0B0F','#FF2E88','#F4C430','#C77DFF','#F3E9D3','#2B241C','#D98A98','#E7B23A','#3F7C74','#A9D6E5','#CDB4DB','#FFADAD','#FF70A6','#8EECF5','#B9FBC0','#F9C74F','#7B2CBF','#FF5D8F','#264653','#E76F51','#DDE5B6'];
  const FRAME_STYLES = [
    {name:'Classic', value:'classic'}, {name:'Film Strip', value:'film'},
    {name:'Checker', value:'checker'}, {name:'Neon', value:'neon'}, {name:'Torn Edge', value:'torn'},
    {name:'Glitter', value:'glitter'}, {name:'Confetti', value:'confetti'},
    {name:'Denim', value:'denim'}, {name:'Zebra', value:'zebra'}, {name:'Stars', value:'stars'},
    {name:'Polka Dot', value:'polka'}, {name:'Hearts', value:'hearts'}, {name:'Rainbow', value:'rainbow'},
    {name:'Scallop', value:'scallop'}, {name:'Gold Foil', value:'gold'}, {name:'Camo', value:'camo'},
    {name:'Gingham', value:'gingham'}, {name:'Holographic', value:'holo'}, {name:'Leopard', value:'leopard'},
    {name:'Washi Tape', value:'washi'}
  ];
  const FRAME_THEMES = ['Aurora','Sunset','Cosmic','Candy','Ocean','Jungle','Disco','Rose','Electric','Pastel','Galaxy','Retro'];
  FRAME_STYLES.push(...Array.from({length:120}, (_, index)=>({
    name: FRAME_THEMES[index % FRAME_THEMES.length] + ' ' + String(Math.floor(index / FRAME_THEMES.length) + 1).padStart(2, '0'),
    value: 'extra-' + index
  })));
  const CAPTION_FONTS = [
    {name:'Handwritten', value:"'Kalam', cursive"}, {name:'Cool Script', value:"'Caveat', cursive"},
    {name:'Pop Star', value:"'Pacifico', cursive"}, {name:'Editorial', value:"'DM Serif Display', serif"},
    {name:'Glam Italic', value:"'Playfair Display', serif", style:'italic'},
    {name:'Arcade', value:"'Press Start 2P', monospace"}, {name:'Bold Poster', value:"'Bungee', cursive"}
  ];
  const FONT_LABELS = ['Groovy','Dreamy','Electric','Vintage','Bubble','Cosmic','Sunset','Sweet','Disco','Indie'];
  CAPTION_FONTS.push(...Array.from({length:100}, (_, index)=>{
    const base = CAPTION_FONTS[index % 7];
    const fallback = ['serif','sans-serif','monospace'][index % 3];
    return {name: FONT_LABELS[index % FONT_LABELS.length] + ' ' + String(Math.floor(index / FONT_LABELS.length) + 1).padStart(2,'0'), value: base.value + ', ' + fallback + ' /*' + index + '*/', style: index % 5 === 0 ? 'italic' : 'normal'};
  }));

  let activeFilter = FILTERS[0];
  let facingMode = 'user';
  let currentStream = null;
  let capturedImg = null;
  let stickers = [];
  let draggingSticker = -1;
  let selectedSticker = -1;
  let stickerDragOffset = {x:0,y:0};
  let frameColor = FRAME_COLORS[0];
  let frameStyle = 'classic';
  let captionFont = CAPTION_FONTS[0].value;
  let captionFontStyle = CAPTION_FONTS[0].style || 'normal';
  let timerSeconds = 0;
  let timerRunning = false;

  const video = document.getElementById('video');
  const uploadFallback = document.getElementById('uploadFallback');
  const fileInput = document.getElementById('fileInput');
  const flashEl = document.getElementById('flash');
  const countdown = document.getElementById('countdown');
  const timerBtn = document.getElementById('timerBtn');
  const timerMenu = document.getElementById('timerMenu');
  const timerLabel = document.getElementById('timerLabel');
  const filterDial = document.getElementById('filterDial');
  const shutterBtn = document.getElementById('shutterBtn');
  const flipBtn = document.getElementById('flipBtn');
  const editor = document.getElementById('editor');
  const editCanvas = document.getElementById('editCanvas');
  const ectx = editCanvas.getContext('2d');
  const developVeil = document.getElementById('developVeil');
  const captionInput = document.getElementById('captionInput');
  const stickerTray = document.getElementById('stickerTray');
  const frameSwatches = document.getElementById('frameSwatches');
  const framePicker = document.getElementById('framePicker');
  const frameOverlay = document.getElementById('frameOverlay');
  const fontSelect = document.getElementById('fontSelect');
  const captionStyle = document.getElementById('captionStyle');
  const retakeBtn = document.getElementById('retakeBtn');
  const saveBtn = document.getElementById('saveBtn');
  const clothesline = document.getElementById('clothesline');

  FILTERS.forEach((f,i)=>{
    const chip = document.createElement('button');
    chip.className = 'filter-chip' + (i===0?' active':'');
    chip.textContent = f.name;
    chip.addEventListener('click', ()=>{
      document.querySelectorAll('.filter-chip').forEach(c=>c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = f;
      video.style.filter = activeFilter.css;
    });
    filterDial.appendChild(chip);
  });
  STICKERS.forEach((emoji, index)=>{
    const button = document.createElement('button');
    button.className = 'sticker-btn';
    button.textContent = emoji;
    button.title = 'Add ' + emoji;
    button.addEventListener('click', ()=>{
      stickers.push({
        emoji,
        x: 120 + ((index * 71) % 360),
        y: 120 + ((index * 97) % 330),
        size: 46 + (index % 3) * 7,
        rot: (index % 5 - 2) * 7
      });
      selectedSticker = stickers.length - 1;
      renderPolaroid();
    });
    stickerTray.appendChild(button);
  });

  FRAME_COLORS.forEach((c,i)=>{
    const sw = document.createElement('button');
    sw.className = 'swatch' + (i===0?' active':'');
    sw.style.background = c;
    sw.addEventListener('click', ()=>{
      document.querySelectorAll('.swatch').forEach(s=>s.classList.remove('active'));
      sw.classList.add('active');
      frameColor = c;
      document.querySelectorAll('.frame-style-btn').forEach(button=>button.style.setProperty('--frame-sample', c));
      updateFrameOverlay();
      renderPolaroid();
    });
    frameSwatches.appendChild(sw);
  });

  FRAME_STYLES.forEach((style, i)=>{
    const button = document.createElement('button');
    button.className = 'frame-style-btn ' + style.value + (i===0 ? ' active' : '');
    button.style.setProperty('--frame-sample', frameColor);
    button.innerHTML = '<span class="frame-sample"></span>' + style.name;
    if(style.value.startsWith('extra-')){
      const index = Number(style.value.slice(6));
      const samples = ['repeating-linear-gradient(45deg,#ff4f8b 0 6px,#ffe66d 6px 12px,#7fcbdb 12px 18px)','radial-gradient(circle,#f0a6ba 22%,transparent 24%) 0/12px 12px,#b48ede','repeating-linear-gradient(90deg,#3e9083 0 5px,#5ce1e6 5px 10px,#ffe66d 10px 15px)','conic-gradient(#eb6a3b 25%,#f4bb3c 0 50%,#f0a6ba 0 75%,#7fcbdb 0) 0/12px 12px'];
      button.querySelector('.frame-sample').style.background = samples[index % samples.length];
    }
    button.addEventListener('click', ()=>{
      document.querySelectorAll('.frame-style-btn').forEach(b=>b.classList.remove('active'));
      button.classList.add('active');
      frameStyle = style.value;
      updateFrameOverlay();
      renderPolaroid();
    });
    framePicker.appendChild(button);
  });
  updateFrameOverlay();

  function updateFrameOverlay(){
    const ctx = frameOverlay.getContext('2d');
    const W = frameOverlay.width, H = frameOverlay.height;
    const pad = frameStyle === 'film' ? 48 : 32;
    const dark = isDarkFrame(frameColor);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = frameStyle === 'film' ? '#161616' : frameColor;
    ctx.fillRect(0, 0, W, H);
    ctx.clearRect(pad, pad, W-pad*2, H-pad*2);

    const borderPoint = (x,y) => x < pad || x >= W-pad || y < pad || y >= H-pad;
    if(frameStyle === 'film'){
      ctx.fillStyle = '#f3e9d3';
      for(let x=16;x<W-16;x+=44){ ctx.fillRect(x,12,24,18); ctx.fillRect(x,H-30,24,18); }
    } else if(frameStyle === 'checker' || frameStyle === 'gingham'){
      const size = frameStyle === 'gingham' ? 14 : 18;
      ctx.fillStyle = frameStyle === 'gingham' ? '#eb6a3b' : (dark ? '#f3e9d3' : '#2b241c');
      for(let x=0;x<W;x+=size) for(let y=0;y<H;y+=size) if(borderPoint(x,y) && ((x/size+y/size)%2<1)) ctx.fillRect(x,y,size,size);
    } else if(frameStyle === 'neon'){
      ctx.strokeStyle='#ff4fd8';ctx.lineWidth=12;ctx.shadowColor='#58e8ff';ctx.shadowBlur=20;ctx.strokeRect(16,16,W-32,H-32);ctx.shadowBlur=0;
    } else if(frameStyle === 'zebra'){
      ctx.strokeStyle=dark?'#fff':'#171717';ctx.lineWidth=8;
      for(let x=-H;x<W;x+=28){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+H,H);ctx.stroke();}
      ctx.clearRect(pad,pad,W-pad*2,H-pad*2);
    } else if(frameStyle === 'rainbow' || frameStyle === 'holo'){
      const colors=['#f0a6ba','#f4bb3c','#3e9083','#7fcbdb','#b48ede'];
      colors.forEach((color,i)=>{ctx.strokeStyle=color;ctx.lineWidth=9;ctx.strokeRect(5+i*9,5+i*9,W-10-i*18,H-10-i*18);});
    } else if(frameStyle === 'stars' || frameStyle === 'hearts' || frameStyle === 'polka' || frameStyle === 'confetti' || frameStyle === 'glitter'){
      const marks = frameStyle === 'hearts' ? ['♥'] : frameStyle === 'stars' ? ['✦','★'] : frameStyle === 'polka' ? ['●'] : ['✦','◆','•'];
      ctx.font=frameStyle === 'polka' ? '26px sans-serif' : '22px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      for(let i=0;i<56;i++){const x=(i*79)%W,y=(i*127)%H;if(borderPoint(x,y)){ctx.fillStyle=['#f0a6ba','#7fcbdb','#ffe66d'][i%3];ctx.fillText(marks[i%marks.length],x,y);}}
    } else if(frameStyle === 'gold'){
      ctx.strokeStyle='#d4af37';ctx.lineWidth=10;ctx.strokeRect(12,12,W-24,H-24);
    } else if(frameStyle === 'torn' || frameStyle === 'washi'){
      ctx.strokeStyle=frameStyle === 'washi' ? '#f0a6ba' : (dark ? '#f3e9d3' : '#fff');ctx.lineWidth=frameStyle === 'washi' ? 18 : 6;
      ctx.setLineDash(frameStyle === 'torn' ? [4,10] : []);ctx.strokeRect(pad-9,pad-9,W-pad*2+18,H-pad*2+18);ctx.setLineDash([]);
    } else if(frameStyle.startsWith('extra-')){
      drawGeneratedPattern(ctx, W, H, pad, Number(frameStyle.slice(6)));
      ctx.clearRect(pad, pad, W-pad*2, H-pad*2);
    }
  }

  CAPTION_FONTS.forEach(font=>{
    const option = document.createElement('option');
    option.value = font.value;
    option.textContent = font.name;
    fontSelect.appendChild(option);
  });
  const VIBE_LABELS = ['Neon','Pastel','Glitter','Candy','Cosmic','Retro','Sunset','Ocean','Rose','Electric'];
  Array.from({length:100}, (_, index)=>{
    const option = document.createElement('option');
    option.value = 'vibe-' + index;
    option.textContent = VIBE_LABELS[index % VIBE_LABELS.length] + ' ' + String(Math.floor(index / VIBE_LABELS.length) + 1).padStart(2,'0');
    captionStyle.appendChild(option);
  });
  fontSelect.addEventListener('change', ()=>{
    captionFont = fontSelect.value;
    const match = CAPTION_FONTS.find(f=>f.value === captionFont);
    captionFontStyle = (match && match.style) || 'normal';
    captionInput.style.fontFamily = captionFont;
    captionInput.style.fontStyle = captionFontStyle;
    renderPolaroid();
  });
  captionStyle.addEventListener('change', renderPolaroid);

  [0,3,5,10].forEach(seconds=>{
    const option = document.createElement('button');
    option.className = 'timer-option' + (seconds === 0 ? ' active' : '');
    option.textContent = seconds === 0 ? 'off' : seconds + 's';
    option.addEventListener('click', ()=>{
      timerSeconds = seconds;
      timerLabel.textContent = seconds === 0 ? 'off' : seconds + 's';
      timerMenu.querySelectorAll('.timer-option').forEach(b=>b.classList.remove('active'));
      option.classList.add('active');
      timerMenu.classList.remove('open');
    });
    timerMenu.appendChild(option);
  });
  timerBtn.addEventListener('click', ()=>timerMenu.classList.toggle('open'));

  async function startCamera(){
    try{
      if(currentStream){
        currentStream.getTracks().forEach(t=>t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({video:{facingMode}, audio:false});
      currentStream = stream;
      video.srcObject = stream;
      video.style.filter = activeFilter.css;
      uploadFallback.style.display = 'none';
      video.style.display = 'block';
    }catch(err){
      video.style.display = 'none';
      uploadFallback.style.display = 'flex';
    }
  }
  startCamera();

  flipBtn.addEventListener('click', ()=>{
    facingMode = facingMode === 'user' ? 'environment' : 'user';
    startCamera();
  });

  fileInput.addEventListener('change', (e)=>{
    const file = e.target.files[0];
    if(!file) return;
    const img = new Image();
    img.onload = ()=>{
      const tmp = document.createElement('canvas');
      const side = Math.min(img.width, img.height);
      tmp.width = 800; tmp.height = 800;
      const tctx = tmp.getContext('2d');
      tctx.filter = activeFilter.css;
      tctx.drawImage(img, (img.width-side)/2, (img.height-side)/2, side, side, 0,0,800,800);
      addGrainAndVignette(tctx, 800, 800, activeFilter.grain || 8, activeFilter.texture);
      finishCapture(tmp);
    };
    img.src = URL.createObjectURL(file);
  });

  shutterBtn.addEventListener('click', ()=>{
    if(video.style.display === 'none'){
      fileInput.click();
      return;
    }
    if(timerRunning) return;
    if(timerSeconds > 0){
      runTimer();
    } else {
      takePhoto();
    }
  });

  function runTimer(){
    timerRunning = true;
    shutterBtn.disabled = true;
    timerBtn.disabled = true;
    timerMenu.classList.remove('open');
    let remaining = timerSeconds;
    countdown.textContent = remaining;
    countdown.classList.add('show');
    const interval = setInterval(()=>{
      remaining--;
      if(remaining <= 0){
        clearInterval(interval);
        countdown.classList.remove('show');
        takePhoto();
        timerRunning = false;
        shutterBtn.disabled = false;
        timerBtn.disabled = false;
      } else {
        countdown.textContent = remaining;
      }
    }, 1000);
  }

  function takePhoto(){
    flashEl.classList.add('on');
    setTimeout(()=>flashEl.classList.remove('on'), 140);

    const vw = video.videoWidth, vh = video.videoHeight;
    if(!vw || !vh) return;
    const side = Math.min(vw, vh);
    const tmp = document.createElement('canvas');
    tmp.width = 800; tmp.height = 800;
    const tctx = tmp.getContext('2d');
    tctx.filter = activeFilter.css;
    tctx.translate(800,0);
    tctx.scale(-1,1);
    tctx.drawImage(video, (vw-side)/2, (vh-side)/2, side, side, 0,0,800,800);

    addGrainAndVignette(tctx, 800, 800, activeFilter.grain || 12, activeFilter.texture);
    finishCapture(tmp);
  }

  function addGrainAndVignette(ctx, w, h, amount, texture){
    const imgData = ctx.getImageData(0,0,w,h);
    const d = imgData.data;
    for(let i=0;i<d.length;i+=4){
      const n = (Math.random()-0.5)*amount;
      d[i]+=n; d[i+1]+=n; d[i+2]+=n;
    }
    ctx.putImageData(imgData,0,0);
    const grad = ctx.createRadialGradient(w/2,h/2,w*0.35,w/2,h/2,w*0.72);
    grad.addColorStop(0,'rgba(0,0,0,0)');
    grad.addColorStop(1,'rgba(0,0,0,0.28)');
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,w,h);
    if(texture === 'dust'){
      ctx.fillStyle = 'rgba(255,248,214,.32)';
      for(let i=0;i<100;i++) ctx.fillRect(Math.random()*w, Math.random()*h, 1+Math.random()*2, 1+Math.random()*2);
    }
    if(texture === 'scratch'){
      ctx.strokeStyle = 'rgba(255,245,215,.18)'; ctx.lineWidth = 1;
      for(let i=0;i<14;i++){
        const x = Math.random()*w;
        ctx.beginPath(); ctx.moveTo(x, Math.random()*h*.25); ctx.lineTo(x+Math.random()*5-2, h-Math.random()*h*.25); ctx.stroke();
      }
    }
  }

  function finishCapture(tmpCanvas){
    const img = new Image();
    img.onload = ()=>{
      capturedImg = img;
      stickers = [];
      captionInput.value = '';
      editor.classList.add('open');
      renderPolaroid();
      developVeil.classList.remove('show');
      void developVeil.offsetWidth;
      developVeil.classList.add('show');
      editor.scrollIntoView({behavior:'smooth', block:'center'});
    };
    img.src = tmpCanvas.toDataURL('image/png');
  }

  function isDarkFrame(hex){
    const c = hex.replace('#','');
    const r = parseInt(c.substring(0,2),16), g = parseInt(c.substring(2,4),16), b = parseInt(c.substring(4,6),16);
    const luminance = (0.299*r + 0.587*g + 0.114*b) / 255;
    return luminance < 0.5;
  }

  function renderPolaroid(){
    const W = editCanvas.width, H = editCanvas.height;
    ectx.clearRect(0,0,W,H);
    ectx.fillStyle = frameColor;
    ectx.fillRect(0,0,W,H);

    const pad = frameStyle === 'film' ? 48 : 32;
    const photoSize = W - pad*2;
    if(capturedImg){
      ectx.drawImage(capturedImg, pad, pad, photoSize, photoSize);
    }

    drawFrameDetails(W, H, pad, photoSize);

    stickers.forEach(sticker=>{
      ectx.save();
      ectx.translate(sticker.x, sticker.y);
      ectx.rotate(sticker.rot * Math.PI / 180);
      ectx.font = sticker.size + 'px sans-serif';
      ectx.textAlign = 'center';
      ectx.textBaseline = 'middle';
      ectx.fillText(sticker.emoji, 0, 0);
      ectx.restore();
    });

    const caption = captionInput.value.trim();
    const textColor = (isDarkFrame(frameColor)) ? '#F3E9D3' : '#2B241C';
    ectx.fillStyle = textColor;
    const fontSize = captionFont.includes('Press Start') ? 17 : captionFont.includes('Bungee') ? 27 : 34;
    ectx.font = (captionFontStyle === 'italic' ? 'italic ' : '') + fontSize + 'px ' + captionFont;
    ectx.textAlign = 'center';
    ectx.textBaseline = 'middle';
    const capY = pad + photoSize + (H - (pad+photoSize) )/2 + 4;
    if(captionStyle.value.startsWith('vibe-')){
      const vibe = Number(captionStyle.value.slice(5));
      const colors = ['#ff4f8b','#7fcbdb','#ffe66d','#b48ede','#f0a6ba'];
      ectx.lineWidth = 2 + vibe % 5;
      ectx.strokeStyle = colors[vibe % colors.length];
      ectx.shadowColor = colors[(vibe + 2) % colors.length];
      ectx.shadowBlur = 2 + (vibe % 8);
      ectx.strokeText(caption, W/2, capY);
    } else if(captionStyle.value === 'shadow'){
      ectx.shadowColor = 'rgba(0,0,0,.35)'; ectx.shadowBlur = 3; ectx.shadowOffsetX = 2; ectx.shadowOffsetY = 3;
    } else if(captionStyle.value === 'outline'){
      ectx.lineWidth = 3; ectx.strokeStyle = isDarkFrame(frameColor) ? '#fff' : '#2B241C';
      ectx.strokeText(caption, W/2, capY);
    } else if(captionStyle.value === 'bubble'){
      ectx.lineWidth = 5; ectx.strokeStyle = isDarkFrame(frameColor) ? '#D98A98' : '#fff';
      ectx.strokeText(caption, W/2, capY);
    }
    ectx.fillText(caption, W/2, capY);
    ectx.shadowColor = 'transparent'; ectx.shadowBlur = 0; ectx.shadowOffsetX = 0; ectx.shadowOffsetY = 0;
  }

  function drawFrameDetails(W, H, pad, photoSize){
    if(frameStyle === 'film'){
      ectx.fillStyle = '#161616';
      for(let y=16; y<H-16; y+=44){
        ectx.fillRect(12,y,18,24); ectx.fillRect(W-30,y,18,24);
      }
    } else if(frameStyle === 'checker'){
      const square = 16;
      ectx.fillStyle = isDarkFrame(frameColor) ? '#F3E9D3' : '#2B241C';
      for(let x=0;x<W;x+=square){
        for(let y=0;y<H;y+=square){
          const inBorder = x<pad || x>=W-pad || y<pad || y>=pad+photoSize;
          if(inBorder && ((x/square + y/square) % 2 < 1)) ectx.fillRect(x,y,square,square);
        }
      }
    } else if(frameStyle === 'neon'){
      ectx.save();
      ectx.strokeStyle = '#ff4fd8'; ectx.lineWidth = 8; ectx.shadowColor = '#58e8ff'; ectx.shadowBlur = 14;
      ectx.strokeRect(13,13,W-26,H-26); ectx.restore();
    } else if(frameStyle === 'torn'){
      ectx.save(); ectx.strokeStyle = isDarkFrame(frameColor) ? '#F3E9D3' : '#fff'; ectx.lineWidth = 5;
      ectx.setLineDash([3, 7]); ectx.strokeRect(pad-8,pad-8,photoSize+16,photoSize+16); ectx.restore();
    } else if(frameStyle === 'glitter'){
      ectx.save();
      for(let i=0;i<110;i++){
        const x = (i * 73) % W, y = (i * 137) % H;
        if(x < pad || x > W-pad || y < pad || y > pad+photoSize){
          ectx.fillStyle = i % 3 === 0 ? '#fff9bf' : i % 3 === 1 ? '#ffd1ef' : '#9ff7ff';
          ectx.beginPath(); ectx.arc(x, y, 1.5 + (i%3), 0, Math.PI*2); ectx.fill();
        }
      }
      ectx.restore();
    } else if(frameStyle === 'confetti'){
      ectx.save();
      const colors = ['#ff4f8b','#5ce1e6','#ffe66d','#7d5fff','#fff'];
      for(let i=0;i<70;i++){
        const x = (i * 89) % W, y = (i * 149) % H;
        if(x < pad || x > W-pad || y < pad || y > pad+photoSize){
          ectx.fillStyle = colors[i % colors.length];
          ectx.save(); ectx.translate(x,y); ectx.rotate(i); ectx.fillRect(-2,-6,4,12); ectx.restore();
        }
      }
      ectx.restore();
    } else if(frameStyle === 'denim'){
      ectx.save();
      ectx.strokeStyle = isDarkFrame(frameColor) ? 'rgba(255,255,255,.18)' : 'rgba(24,55,90,.25)';
      ectx.lineWidth = 1;
      for(let i=-H;i<W;i+=8){
        ectx.beginPath(); ectx.moveTo(i,0); ectx.lineTo(i+H,H); ectx.stroke();
        ectx.beginPath(); ectx.moveTo(i+H,0); ectx.lineTo(i,H); ectx.stroke();
      }
      ectx.clearRect(pad,pad,photoSize,photoSize); if(capturedImg) ectx.drawImage(capturedImg,pad,pad,photoSize,photoSize);
      ectx.restore();
    } else if(frameStyle === 'zebra'){
      ectx.save(); ectx.strokeStyle = isDarkFrame(frameColor) ? '#fff' : '#171717'; ectx.lineWidth = 7;
      for(let i=-H;i<W;i+=24){
        ectx.beginPath(); ectx.moveTo(i,0); ectx.lineTo(i+H,H); ectx.stroke();
      }
      ectx.clearRect(pad,pad,photoSize,photoSize); if(capturedImg) ectx.drawImage(capturedImg,pad,pad,photoSize,photoSize);
      ectx.restore();
    } else if(frameStyle === 'stars'){
      ectx.save(); ectx.fillStyle = '#ffe66d'; ectx.font = '22px sans-serif'; ectx.textAlign = 'center';
      for(let i=0;i<42;i++){
        const x = (i * 97) % W, y = (i * 61) % H;
        if(x < pad || x > W-pad || y < pad || y > pad+photoSize) ectx.fillText(i%3 ? '\u2726' : '\u2605',x,y);
      }
      ectx.restore();
    } else if(frameStyle === 'polka'){
      ectx.save();
      const colors = ['#F0A6BA','#7FCBDB'];
      for(let i=0;i<90;i++){
        const x = (i * 67) % W, y = (i * 113) % H;
        if(x < pad || x > W-pad || y < pad || y > pad+photoSize){
          ectx.fillStyle = colors[i%2];
          ectx.beginPath(); ectx.arc(x,y, 5 + (i%3)*1.5, 0, Math.PI*2); ectx.fill();
        }
      }
      ectx.restore();
    } else if(frameStyle === 'hearts'){
      ectx.save(); ectx.font = '20px sans-serif'; ectx.textAlign='center'; ectx.textBaseline='middle';
      for(let i=0;i<46;i++){
        const x = (i*101)%W, y=(i*71)%H;
        if(x<pad||x>W-pad||y<pad||y>pad+photoSize){
          ectx.fillStyle = i%2? '#EB6A3B':'#F0A6BA';
          ectx.fillText('\u2665', x, y);
        }
      }
      ectx.restore();
    } else if(frameStyle === 'rainbow'){
      ectx.save();
      const bandColors = ['#EB6A3B','#F4BB3C','#F0A6BA','#3E9083','#7FCBDB','#B48EDE'];
      const bandW = pad / bandColors.length;
      bandColors.forEach((c, i)=>{
        const inset = i*bandW;
        ectx.strokeStyle = c; ectx.lineWidth = bandW;
        ectx.strokeRect(inset+bandW/2, inset+bandW/2, W-inset*2-bandW, H-inset*2-bandW);
      });
      if(capturedImg) ectx.drawImage(capturedImg,pad,pad,photoSize,photoSize);
      ectx.restore();
    } else if(frameStyle === 'scallop'){
      ectx.save();
      ectx.fillStyle = isDarkFrame(frameColor) ? '#F3E9D3' : '#2B241C';
      const r = 10;
      for(let x=pad; x<=pad+photoSize; x+=r*2){
        ectx.beginPath(); ectx.arc(x, pad, r, 0, Math.PI*2); ectx.fill();
        ectx.beginPath(); ectx.arc(x, pad+photoSize, r, 0, Math.PI*2); ectx.fill();
      }
      for(let y=pad; y<=pad+photoSize; y+=r*2){
        ectx.beginPath(); ectx.arc(pad, y, r, 0, Math.PI*2); ectx.fill();
        ectx.beginPath(); ectx.arc(pad+photoSize, y, r, 0, Math.PI*2); ectx.fill();
      }
      ectx.restore();
    } else if(frameStyle === 'gold'){
      ectx.save();
      ectx.strokeStyle = '#D4AF37'; ectx.lineWidth = 6;
      ectx.strokeRect(10,10,W-20,H-20);
      for(let i=0;i<60;i++){
        const x = (i*83)%W, y=(i*59)%H;
        if(x<pad||x>W-pad||y<pad||y>pad+photoSize){
          ectx.fillStyle = i%2 ? '#F4D975' : '#D4AF37';
          ectx.fillRect(x,y, 3,3);
        }
      }
      ectx.restore();
    } else if(frameStyle === 'camo'){
      ectx.save();
      const colors=['#5C6B3E','#8C9760','#3F4A2A','#B7B98C'];
      for(let i=0;i<50;i++){
        const x=(i*97)%W, y=(i*53)%H;
        if(x<pad||x>W-pad||y<pad||y>pad+photoSize){
          ectx.fillStyle = colors[i%colors.length];
          ectx.beginPath();
          ectx.ellipse(x,y, 10+(i%3)*4, 6+(i%2)*3, i, 0, Math.PI*2);
          ectx.fill();
        }
      }
      ectx.restore();
    } else if(frameStyle === 'gingham'){
      ectx.save();
      ectx.globalAlpha = .55;
      ectx.fillStyle = '#EB6A3B';
      const sq = 14;
      for(let x=0;x<W;x+=sq*2){
        for(let y=0;y<H;y+=sq*2){
          const inBorder = x<pad||x>=W-pad||y<pad||y>=pad+photoSize;
          if(inBorder) ectx.fillRect(x,y,sq,sq);
        }
      }
      ectx.restore();
    } else if(frameStyle === 'holo'){
      ectx.save();
      const grad = ectx.createLinearGradient(0,0,W,H);
      grad.addColorStop(0,'#F0A6BA'); grad.addColorStop(.25,'#F4BB3C'); grad.addColorStop(.5,'#3E9083'); grad.addColorStop(.75,'#7FCBDB'); grad.addColorStop(1,'#B48EDE');
      ectx.strokeStyle = grad; ectx.lineWidth = pad*0.9;
      ectx.strokeRect(pad/2,pad/2,W-pad,H-pad);
      if(capturedImg) ectx.drawImage(capturedImg,pad,pad,photoSize,photoSize);
      ectx.restore();
    } else if(frameStyle === 'leopard'){
      ectx.save();
      for(let i=0;i<45;i++){
        const x=(i*91)%W, y=(i*67)%H;
        if(x<pad||x>W-pad||y<pad||y>pad+photoSize){
          ectx.fillStyle = '#D9A45C';
          ectx.beginPath(); ectx.arc(x,y,6,0,Math.PI*2); ectx.fill();
          ectx.strokeStyle = '#3E2A15'; ectx.lineWidth = 2;
          ectx.beginPath(); ectx.arc(x-2,y-2,7,0.3,2.2); ectx.stroke();
          ectx.beginPath(); ectx.arc(x+3,y+2,6,2.6,4.6); ectx.stroke();
        }
      }
      ectx.restore();
    } else if(frameStyle === 'washi'){
      ectx.save();
      const tapeColors = ['#F0A6BA','#7FCBDB','#F4BB3C','#B48EDE'];
      const corners = [[pad-6,pad-6,-18],[W-pad-30,pad-6,14],[pad-6,pad+photoSize-30,10],[W-pad-30,pad+photoSize-30,-12]];
      corners.forEach((c,i)=>{
        ectx.save();
        ectx.translate(c[0]+24, c[1]+16);
        ectx.rotate(c[2]*Math.PI/180);
        ectx.fillStyle = tapeColors[i];
        ectx.globalAlpha = .85;
        ectx.fillRect(-30,-14,60,28);
        ectx.restore();
      });
      ectx.restore();
    } else if(frameStyle.startsWith('extra-')){
      drawGeneratedPattern(ectx, W, H, pad, Number(frameStyle.slice(6)));
      if(capturedImg) ectx.drawImage(capturedImg, pad, pad, photoSize, photoSize);
    }
  }

  function drawGeneratedPattern(ctx, W, H, pad, index){
    const palettes = [
      ['#ff4f8b','#ffe66d','#7fcbdb'], ['#b48ede','#f0a6ba','#7fcbdb'],
      ['#3e9083','#5ce1e6','#ffe66d'], ['#eb6a3b','#f4bb3c','#f0a6ba']
    ];
    const colors = palettes[index % palettes.length];
    const mode = index % 4;
    ctx.save();
    if(mode === 0){
      ctx.strokeStyle = colors[0]; ctx.lineWidth = 8;
      for(let i=0;i<5;i++){ctx.strokeStyle=colors[i%3];ctx.strokeRect(5+i*8,5+i*8,W-10-i*16,H-10-i*16);}
    } else if(mode === 1){
      for(let i=0;i<75;i++){const x=(i*73)%W,y=(i*113)%H;if(x<pad||x>W-pad||y<pad||y>H-pad){ctx.fillStyle=colors[i%3];ctx.beginPath();ctx.arc(x,y,3+(i%4),0,Math.PI*2);ctx.fill();}}
    } else if(mode === 2){
      ctx.lineWidth=8; for(let x=-H;x<W;x+=24){ctx.strokeStyle=colors[Math.abs(x/24)%3|0];ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+H,H);ctx.stroke();}
    } else {
      for(let x=0;x<W;x+=18) for(let y=0;y<H;y+=18) if(x<pad||x>W-pad||y<pad||y>H-pad){ctx.fillStyle=colors[(x/18+y/18)%3|0];ctx.fillRect(x,y,18,18);}
    }
    ctx.restore();
  }

  captionInput.addEventListener('input', renderPolaroid);
  document.fonts && document.fonts.ready.then(renderPolaroid);

  function canvasPoint(event){
    const rect = editCanvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * editCanvas.width / rect.width,
      y: (event.clientY - rect.top) * editCanvas.height / rect.height
    };
  }
  function stickerAt(point){
    for(let i=stickers.length-1;i>=0;i--){
      if(Math.hypot(point.x-stickers[i].x, point.y-stickers[i].y) < stickers[i].size*.65) return i;
    }
    return -1;
  }
  editCanvas.addEventListener('pointerdown', event=>{
    const point = canvasPoint(event);
    const index = stickerAt(point);
    if(index < 0) return;
    draggingSticker = index;
    selectedSticker = index;
    stickerDragOffset = {x:point.x-stickers[index].x, y:point.y-stickers[index].y};
    editCanvas.setPointerCapture(event.pointerId);
    editCanvas.style.cursor = 'grabbing';
  });
  editCanvas.addEventListener('pointermove', event=>{
    if(draggingSticker < 0) return;
    const point = canvasPoint(event);
    const sticker = stickers[draggingSticker];
    sticker.x = Math.max(20, Math.min(editCanvas.width-20, point.x-stickerDragOffset.x));
    sticker.y = Math.max(20, Math.min(editCanvas.height-20, point.y-stickerDragOffset.y));
    renderPolaroid();
  });
  function stopStickerDrag(){
    draggingSticker = -1;
    editCanvas.style.cursor = 'grab';
  }
  editCanvas.addEventListener('pointerup', stopStickerDrag);
  editCanvas.addEventListener('pointercancel', stopStickerDrag);
  editCanvas.addEventListener('dblclick', event=>{
    const index = stickerAt(canvasPoint(event));
    if(index >= 0){ stickers.splice(index, 1); selectedSticker = -1; renderPolaroid(); }
  });

  retakeBtn.addEventListener('click', ()=>{
    editor.classList.remove('open');
    capturedImg = null;
    stickers = [];
  });

  saveBtn.addEventListener('click', ()=>{
    renderPolaroid();
    const dataUrl = editCanvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = 'flashback-' + Date.now() + '.png';
    a.click();
    addToGallery(dataUrl);
  });

  function addToGallery(dataUrl){
    const emptyMsg = clothesline.querySelector('.empty-line');
    if(emptyMsg) emptyMsg.remove();
    const wrap = document.createElement('div');
    wrap.className = 'pinned';
    const rot = (Math.random()*10-5).toFixed(1);
    wrap.style.transform = 'rotate(' + rot + 'deg)';
    wrap.innerHTML = '<span class="pin">\uD83D\uDCCC</span><img src="' + dataUrl + '" alt="kept polaroid">';
    clothesline.appendChild(wrap);
  }

})();
