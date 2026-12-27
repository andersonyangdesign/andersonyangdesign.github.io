/* Pixel overworld: Maple Town — Tractian HQ, Porsche office (with its handling circuit behind it), Georgia Tech. Exposes window.GAME
   World is 912×300; the 480×300 canvas is a camera window that follows the player. */
(function(){
  const canvas = document.getElementById('game');
  let ctx = canvas.getContext('2d');
  const W = 480, H = 300;            // viewport (internal resolution)
  const WW = 912, WH = 300;          // full world width / height
  canvas.width = W; canvas.height = H;

  let seed = 2026;
  function rnd(){ seed = (seed*1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  function px(x,y,w,h,c){ ctx.fillStyle = c; ctx.fillRect(x|0, y|0, w|0, h|0); }
  function ellipse(cx,cy,rx,ry,color){
    ctx.fillStyle = color;
    for(let y=Math.floor(cy-ry); y<=Math.ceil(cy+ry); y++){
      const dy=(y-cy)/ry; if(Math.abs(dy)>1) continue;
      const hw=rx*Math.sqrt(Math.max(0,1-dy*dy));
      const x0=Math.round(cx-hw), x1=Math.round(cx+hw);
      if(x1>x0) ctx.fillRect(x0,y,x1-x0,1);
    }
  }

  /* ---------------- static scene: path grid + buildings ---------------- */
  const COLS=WW/16, ROWS=19, T=16;
  const P = Array.from({length:ROWS}, () => Array(COLS).fill(0));
  function mark(c1,c2,r1,r2){
    for(let r=r1;r<=r2;r++) for(let c=c1;c<=c2;c++)
      if(r>=0&&r<ROWS&&c>=0&&c<COLS) P[r][c]=1;
  }
  mark(2,12,3,5);     // top-left lane
  mark(10,12,3,11);   // vertical down to the plaza
  mark(10,25,10,14);  // main plaza (Tractian)
  mark(15,16,8,10);   // branch toward Tractian entrance
  mark(25,37,11,14);  // Porsche plaza
  mark(38,49,12,13);  // road east toward Georgia Tech
  mark(42,51,11,14);  // Georgia Tech plaza

  function drawTower(x0,x1,yTop,yBase,bandY){
    const w=x1-x0, h=yBase-yTop;
    px(x0,yTop,w,h+1,'#22384f');                         // outline
    for(let y=yTop;y<yBase;y++){                         // glass gradient
      const t=(y-yTop)/h;
      const r=Math.round(158+(72-158)*t), g=Math.round(200+(124-200)*t), b=Math.round(233+(176-233)*t);
      ctx.fillStyle='rgb('+r+','+g+','+b+')';
      ctx.fillRect(x0+1,y,w-2,1);
    }
    for(let x=x0+3;x<x1-2;x+=4){                         // vertical fins + seams
      px(x,yTop+1,1,h-1,'rgba(240,247,253,.78)');
      if(x+2<x1-2) px(x+2,yTop+1,1,h-1,'rgba(28,64,104,.26)');
    }
    for(let y=yTop+8;y<yBase;y+=8) px(x0+1,y,w-2,1,'rgba(22,52,88,.16)'); // floor lines
    if(bandY!=null){                                     // white accent band
      const bh=9;
      px(x0+1,bandY,w-2,bh,'#eef4fa');
      px(x0+1,bandY,w-2,1,'#ffffff');
      px(x0+1,bandY+bh,w-2,1,'#a9bdd2');
      for(let x=x0+5;x<x1-2;x+=8) px(x,bandY+1,1,bh-1,'#cfdded');
    }
    const ly=yBase-16;                                   // lobby
    px(x0+1,ly,w-2,2,'#f1f6fb');
    for(let x=x0+2;x<x1-2;x+=6){
      px(x,ly+2,5,yBase-ly-2, ((x/6|0)%2===0)?'#c9e8fa':'#8dc6ec');
      px(x+5,ly+2,1,yBase-ly-2,'#f6fafd');
    }
    px(x0+1,ly+2,1,yBase-ly-2,'#f6fafd');
    px(x0+1,yBase-2,w-2,2,'#2c4a6a');                    // plinth
    px(x0+1,yTop,w-4,2,'#f6fafd');                       // top cap
    px(x0+1,yTop+2,w-4,1,'#2f5478');
    px(x1-2,yTop+1,1,h-3,'rgba(18,44,76,.40)');          // right edge shade
  }

  /* ============ micro pixel font + shared small props ============ */
  const PFONT = {
    P:["##.","#.#","##.","#..","#.."],
    O:["###","#.#","#.#","#.#","###"],
    R:["##.","#.#","##.","#.#","#.#"],
    S:[".##","#..",".#.","..#","##."],
    C:[".##","#..","#..","#..",".##"],
    H:["#.#","#.#","###","#.#","#.#"],
    E:["###","#..","##.","#..","###"],
    G:["###","#..","#.#","#.#","###"],
    M:["#.#","###","###","#.#","#.#"],
    I:["###",".#.",".#.",".#.","###"],
    L:["#..","#..","#..","#..","###"],
    A:[".#.","#.#","###","#.#","#.#"],
    B:["##.","#.#","##.","#.#","##."],
    T:["###",".#.",".#.",".#.",".#."],
    Y:["#.#","#.#",".#.",".#.",".#."]
  };
  function pText(str, x, y, color){
    let cx=x;
    for(const ch of str){
      const g=PFONT[ch]; if(!g){ cx+=4; continue; }
      for(let r=0;r<5;r++) for(let c=0;c<3;c++)
        if(g[r][c]==='#') px(cx+c, y+r, 1, 1, color);
      cx+=4;
    }
  }
  function tree(x,y){
    ellipse(x,y-1,12,4,'#2c7a50');
    px(x-2,y-12,5,12,'#2a2723'); px(x-1,y-12,3,11,'#6d4a2f');
    ellipse(x,y-25,18,15,'#1c5b40');
    ellipse(x,y-26,15,13,'#2e8c56');
    ellipse(x-5,y-30,8,6,'#4eb173');
    ellipse(x+5,y-23,7,5,'#3aa062');
    px(x-9,y-31,4,2,'#74cf94'); px(x-2,y-35,5,2,'#74cf94'); px(x+7,y-30,3,2,'#74cf94');
    px(x-12,y-25,2,2,'#62c284'); px(x+11,y-22,2,2,'#62c284');
    px(x-10,y-19,20,2,'#174d36');
    px(x-3,y-12,1,12,'#2a2723'); px(x+3,y-12,1,12,'#2a2723');
  }
  function flower(x,y,p){
    px(x-1,y-1,3,1,p); px(x-2,y,5,3,p); px(x,y-2,1,5,p);
    px(x,y,1,1,'#ffe27a'); px(x-1,y+3,1,2,'#2d7c4e');
  }
  function drawRedCar(x,y){
    ellipse(x+10,y+11,11,2.5,'rgba(0,0,0,.28)');
    px(x+2,y+4,18,5,'#c7282b'); px(x+2,y+4,18,1,'#e8483f'); px(x+2,y+8,18,1,'#8f1a1c');
    px(x,y+6,2,3,'#c7282b'); px(x+20,y+5,2,4,'#b32225');
    px(x+1,y+7,1,1,'#ffe9a6'); px(x+21,y+6,1,1,'#ff9a86');
    px(x+5,y+1,9,3,'#c7282b'); px(x+6,y+1,7,1,'#e0453d');
    px(x+6,y+2,7,2,'#1d2c35'); px(x+8,y+2,1,2,'#3f5b68'); px(x+10,y+2,1,2,'#3f5b68');
    px(x+4,y+8,4,3,'#151515'); px(x+4,y+9,2,1,'#8a8a8a');
    px(x+14,y+8,4,3,'#151515'); px(x+14,y+9,2,1,'#8a8a8a');
    px(x+5,y+11,2,1,'#151515'); px(x+15,y+11,2,1,'#151515');
  }

  /* ============ Georgia Tech — low studio with lit windows (local: x 352–468, base y 150) ============ */
  const HDX = 338;                    // world x shift (drawn in local 352..468 coords)
  function drawGatech(){
    ctx.save(); ctx.translate(HDX, 0);
    const S='rgba(22,42,52,.24)';
    ellipse(410,153,64,5,S); px(350,151,120,2,'rgba(22,42,52,.20)');
    /* roof slab + rooftop unit + antenna */
    px(352,82,116,5,'#f4f6f7'); px(352,82,116,1,'#ffffff'); px(352,87,116,1,'#b7c1c8'); px(352,82,1,5,'#6d7b85');
    px(353,81,114,1,'#6d7b85');
    px(444,75,12,7,'#dfe4e8'); px(444,74,12,1,'#6d7b85'); px(444,75,12,1,'#ffffff'); px(445,79,10,1,'#aab4bb');
    px(360,72,1,10,'#3c4a57'); px(359,71,3,2,'#e8622c');
    /* sign band: GT tile + GEORGIA TECH */
    px(356,88,108,20,'#e9edf0'); px(356,88,1,20,'#6d7b85'); px(463,88,1,20,'#8b98a1'); px(356,107,108,1,'#c3ccd2');
    px(386,92,18,11,'#003057'); px(386,92,18,1,'#2a5580'); px(386,102,18,1,'#00223d');
    pText('GT', 391, 95, '#e2c463');
    pText('GEORGIA TECH', 410, 95, '#2c3a47');
    /* body */
    px(356,108,108,40,'#283744');
    for(const x of [356,375,393,411,429,447,462]){ px(x,108,2,40,'#e3e8ec'); px(x+1,108,1,40,'#bfc8cf'); }
    px(356,128,108,2,'#dfe4e8');
    /* window bays */
    const bays=[[358,17],[377,16],[395,16],[413,16],[431,16],[449,13]];
    for(const [bx,bw] of bays){
      for(let y=110;y<128;y++){ const t=(y-110)/18; px(bx,y,bw,1,'rgb('+Math.round(46-18*t)+','+Math.round(108-38*t)+','+Math.round(132-42*t)+')'); }
      px(bx,110,bw,2,'#4d86a0');
      for(let y=131;y<148;y++){ const t=(y-131)/17; px(bx,y,bw,1,'rgb('+Math.round(36-14*t)+','+Math.round(88-32*t)+','+Math.round(110-34*t)+')'); }
      px(bx+Math.floor(bw/2),110,1,18,'rgba(10,32,44,.55)');
      px(bx+Math.floor(bw/2),131,1,17,'rgba(10,32,44,.55)');
    }
    /* warm lit panes + sky reflections */
    px(379,112,12,9,'#f6d189'); px(379,112,12,2,'#fbe3ae'); px(385,112,1,9,'rgba(120,84,30,.45)');
    px(433,112,12,6,'rgba(246,209,137,.55)');
    for(let i=0;i<10;i++) px(398+i,127-i,2,2,'rgba(160,215,232,.14)');
    for(let i=0;i<8;i++) px(435+i,126-((i*0.8)|0),2,2,'rgba(160,215,232,.12)');
    /* entrance: middle bay glass door + canopy */
    px(397,131,13,18,'#9fd2e6'); px(397,131,13,4,'#c9ecf8');
    px(395,129,17,2,'#ffffff'); px(395,131,17,1,'#9aa6ae');
    px(403,132,1,17,'#eef4f6'); px(397,132,1,17,'#eef4f6'); px(409,132,1,17,'#eef4f6');
    px(399,136,4,10,'rgba(255,255,255,.35)');
    /* plinth + left outline */
    px(354,148,112,3,'#7b8388'); px(354,148,112,1,'#98a1a6'); px(396,148,15,3,'#b9c2c7');
    px(355,88,1,60,'#7d8a93');
    ctx.restore();
  }

  /* ============ Porsche Cars North America — pixel art from the office photos ============ */
  const PDX = 102;                    // world x shift for the whole Porsche site (drawn in 308..478 local coords)
  const rTop = x => x<330 ? 34 + (330-x)*0.58 : (x<=366 ? 34 : 34 + (x-366)*0.203);
  const rBot = x => x<366 ? 46 + (366-x)*0.15 : 48 + (x-366)*0.157;
  const pL = y => Math.round(330 + (y-36)*(16/114));
  function pCrest(x,y){
    const K='#4b3417', G='#e9b329', R='#c9282b', B='#201f1f';
    px(x+2,y,8,1,K); px(x+1,y+1,1,1,K); px(x+10,y+1,1,1,K);
    px(x,y+2,1,9,K); px(x+11,y+2,1,9,K);
    px(x+1,y+11,10,1,K); px(x+2,y+12,8,1,K); px(x+4,y+13,4,1,K);
    px(x+2,y+1,8,1,G); px(x+1,y+2,10,9,G);
    px(x+1,y+2,5,1,R); px(x+1,y+3,5,1,B); px(x+1,y+4,5,1,R);
    px(x+6,y+2,2,1,R); px(x+9,y+2,2,1,R); px(x+8,y+3,2,1,R); px(x+7,y+4,1,2,R);
    px(x+5,y+5,2,1,B); px(x+4,y+6,3,1,B); px(x+5,y+6,1,2,B); px(x+7,y+7,1,1,B);
    px(x+1,y+8,5,3,B); px(x+6,y+8,5,3,R);
    px(x+2,y+8,1,2,'#f1c84a'); px(x+4,y+9,1,2,'#f1c84a');
    px(x+7,y+8,1,2,'#f1c84a'); px(x+9,y+9,1,2,'#f1c84a');
  }
  function drawPorsche(){
    ctx.save(); ctx.translate(PDX, 0);
    const SH='rgba(22,42,52,.26)';
    px(318,151,162,3,'rgba(22,42,52,.22)');
    ellipse(398,154,84,5,SH);

    /* low white wing behind the stair */
    px(310,100,28,4,'#ffffff'); px(310,104,28,1,'#b9c3ca');
    px(312,105,24,41,'#eef1f3'); px(312,105,2,41,'#d5dde2');
    px(315,112,18,14,'#21505f'); px(315,112,18,3,'#3f7588');
    px(321,115,1,11,'#0f2f3a'); px(327,115,1,11,'#0f2f3a');
    px(312,131,24,15,'#9aa1a5'); px(312,131,24,1,'#b8bec2'); px(312,144,24,2,'#7d858a');
    px(309,101,1,3,'#8c99a2'); px(311,105,1,41,'#7c8992');

    /* stair up to the hall */
    for(let x=310;x<=342;x++){
      const yT = Math.round(144 - (x-310)*0.82);
      const step = ((x-310)%4===0);
      px(x,yT,1,1,'#f7f9fa');
      px(x,yT+1,1,6, step ? '#b3bdc3' : '#dfe4e8');
      px(x,yT+7,1,1,'#7e888e');
      const yR = Math.round(139 - (x-310)*0.82);
      px(x,yR,1,1, (x%9<2) ? '#3d4a53' : 'rgba(61,74,83,.6)');
    }
    for(let x=311;x<=341;x+=6){ const yR=Math.round(139-(x-310)*0.82); px(x,yR,1,4,'#3d4a53'); }

    /* glass hall (3 levels, lit interior up top) */
    const yT = x => Math.round(rBot(x)) + 1;
    for(let x=363;x<=456;x++){
      const top=yT(x), bot=138;
      for(let y=top;y<=bot;y++){
        let c;
        if(y<=78){
          const t=(y-top)/Math.max(1,78-top);
          c='rgb('+Math.round(52-22*t)+','+Math.round(112-42*t)+','+Math.round(132-46*t)+')';
        } else if(y<=80 || (y>=106&&y<=108)){
          c='#0b2531';
        } else if(y<=105){
          const t=(y-81)/24;
          c='rgb('+Math.round(38-12*t)+','+Math.round(94-34*t)+','+Math.round(116-38*t)+')';
        } else {
          const t=(y-109)/29;
          c='rgb('+Math.round(24-8*t)+','+Math.round(62-24*t)+','+Math.round(80-30*t)+')';
        }
        px(x,y,1,1,c);
      }
      if(x>=368 && (x-368)%5===0){
        const yl=top+5;
        if(yl+2<=78){ px(x,yl,2,2,'#ffd98a'); px(x,yl+2,2,1,'rgba(255,205,130,.35)'); }
        else if(yl<=78){ px(x,yl,2,79-yl,'#ffd98a'); }
      }
      if(x>=368 && (x-368)%8===0){
        for(let y=yT(x);y<=105;y++){ px(x,y,1,1,'rgba(8,30,41,.55)'); px(x+1,y,1,1,'rgba(150,205,225,.10)'); }
      }
    }
    for(let i=0;i<30;i++) px(374+i, Math.round(103-i*0.42), 2, 3, 'rgba(160,215,232,.13)');
    for(let i=0;i<22;i++) px(428+i, Math.round(101-i*0.3), 2, 2, 'rgba(160,215,232,.11)');
    for(let i=0;i<20;i++) px(372+i, Math.round(70-i*0.35), 2, 2, 'rgba(170,220,235,.10)');

    /* ground floor bays, white piers and the entrance */
    for(const x of [364,380,396,412,431,447]){ px(x,108,2,32,'#e8ecef'); px(x+1,108,1,32,'#b9c3ca'); }
    px(364,107,84,1,'#eef1f3');
    px(399,112,12,28,'#3d7f96'); px(399,112,12,5,'#7fb8ca');
    px(399,112,1,28,'#e4eaed'); px(410,112,1,28,'#e4eaed'); px(405,114,1,26,'#dfe6e9');
    px(400,120,4,7,'rgba(255,225,160,.32)'); px(406,120,4,7,'rgba(255,225,160,.22)');
    /* plinth under the glazing */
    px(363,139,94,1,'#b9c0c4'); px(363,140,94,10,'#969da1'); px(363,150,94,3,'#7b8388');
    for(const x of [381,413,432]) px(x,141,1,8,'#838b8f');

    /* white panelled end wall (right) */
    for(let x=456;x<=478;x++){
      const y0=Math.round(rBot(x))+1;
      px(x,y0,1,144-y0,'#edf0f2');
      if(x>=474) px(x,y0,1,144-y0,'#d6dde2');
      if(x===457) px(x,y0,1,144-y0,'#fafcfc');
      for(let k=1;k<=10;k++){
        const yy=y0+k*9; if(yy<141) px(x,yy,1,1,'#c6d0d7');
      }
    }
    for(const x of [462,469,475]) px(x,Math.round(rBot(x))+1,1,Math.round(144-(rBot(x)+1)),'#c9d3da');
    px(456,144,22,9,'#8a9296'); px(456,144,22,1,'#a9b0b4'); px(456,150,22,3,'#737b80');
    px(469,145,1,5,'#7a8286');

    /* leaning white pylon with crest + PORSCHE */
    for(let y=44;y<=152;y++){
      const xL=pL(y), xR=362;
      px(xL,y,xR-xL+1,1,'#f2f5f6');
      px(xL,y,2,1,'#dde3e8');
      px(xR,y,1,1,'#cbd4da');
      px(xL-1,y,1,1,'#7d8a93');
    }
    for(let y=92;y<=140;y+=8) px(pL(y)+3,y,362-pL(y)-4,1,'#d1d9df');
    px(pL(152)-2,147,362-pL(152)+3,5,'#8f969a'); px(pL(152)-2,147,362-pL(152)+3,1,'#a9afb3');
    px(pL(152)-2,150,362-pL(152)+3,2,'#727a7f');
    pCrest(342,51);
    pText('PORSCHE', 335, 69, '#3b4349');

    /* cantilevered white roof blade */
    for(let x=308;x<=478;x++){
      const y0=Math.round(rTop(x)), y1=Math.round(rBot(x));
      px(x,y0,1,1,'#ffffff');
      if(y1-y0>1) px(x,y0+1,1,y1-y0-1,'#f5f8f9');
      px(x,y1,1,1,'#b3bec6');
      if(y1-y0>4) px(x,y1-1,1,1,'#d8dfe3');
      px(x,y0-1,1,1,'#6d7b85');
    }
    px(307,Math.round(rTop(308)),1,Math.round(rBot(308))-Math.round(rTop(308))+1,'#6d7b85');
    for(const x of [314,321,328,335,342]){ const y1=Math.round(rBot(x)); px(x,y1-1,2,1,'#fbe2a0'); }

    /* forecourt: paved apron, parking stalls, hedge, red sports car */
    px(322,152,156,18,'#c8cdcc');
    px(322,152,156,1,'#a9b0af'); px(322,169,156,1,'#9aa2a1');
    seed = 4242;
    for(let i=0;i<170;i++){
      const x=323+(rnd()*154|0), y=154+(rnd()*14|0);
      px(x,y,2,1, rnd()<.5?'#bcc2c1':'#d5d9d8');
    }
    for(const bx of [332,354,376]) for(let i=0;i<=11;i++) px(bx+Math.round(i*0.6),167-i,1,1,'rgba(250,252,252,.85)');
    for(const bx of [337,359,381]){ px(bx,163,7,2,'#e7b63a'); px(bx,163,7,1,'#f8d76a'); }
    px(397,170,16,7,'#ead195'); px(397,170,16,1,'#f5dfa9');
    px(397,170,1,7,'#c8a96a'); px(412,170,1,7,'#c8a96a');
    px(456,149,22,6,'#2c5b46'); px(456,149,22,1,'#4a8c6e'); px(456,154,22,1,'#1d4334');
    for(let x=459;x<476;x+=4) px(x,150,2,3,'#397057');
    drawRedCar(430,157);
    ctx.restore();
  }

  /* ============ Porsche Experience track — the handling circuit out behind the office ============ */
  const TK = { x1:402, x2:566, cy:21, r:12, hw:4.0 };
  TK.A = TK.x2 - TK.x1; TK.Q = Math.PI * TK.r * 0.5;
  TK.L = 2 * TK.A + 2 * Math.PI * TK.r;
  function tkLoop(s, off){
    s = ((s % TK.L) + TK.L) % TK.L;
    const r = TK.r + (off || 0);
    if(s < TK.A) return {x: TK.x1 + s, y: TK.cy - r};                  // top straight, running right
    s -= TK.A;
    if(s < 2 * TK.Q){ const a = -Math.PI / 2 + s / TK.r; return {x: TK.x2 + r * Math.cos(a), y: TK.cy + r * Math.sin(a)}; }
    s -= 2 * TK.Q;
    if(s < TK.A) return {x: TK.x2 - s, y: TK.cy + r};                  // bottom straight, running left
    s -= TK.A;
    const a = Math.PI / 2 + s / TK.r; return {x: TK.x1 + r * Math.cos(a), y: TK.cy + r * Math.sin(a)};
  }
  function tkDist(x, y){
    if(x < TK.x1) return Math.abs(Math.hypot(x - TK.x1, y - TK.cy) - TK.r);
    if(x > TK.x2) return Math.abs(Math.hypot(x - TK.x2, y - TK.cy) - TK.r);
    return Math.min(Math.abs(y - (TK.cy - TK.r)), Math.abs(y - (TK.cy + TK.r)));
  }
  /* tiny top-down race cars: a yellow one laps the circuit, a white one waits on the skid pad */
  const TK_PAL = {k:'#15171a', y:'#f2c01d', Y:'#ffe066', o:'#c99412', w:'#24333d', c:'#6fb7d0', l:'#fff6cc', r:'#e2483c'};
  const TK_WHT = {k:'#15171a', y:'#eef0f1', Y:'#ffffff', o:'#c2c8cc', w:'#24333d', c:'#7fc6de', l:'#fffbe6', r:'#e2483c'};
  const TK_CAR = [
    "..kk....kk..",
    ".ryyywwyyyl.",
    ".rYYYwwcyyl.",
    ".oyyywwyyyo.",
    "..kk....kk.."
  ];
  function rotCW(rows){
    const h = rows.length, w = rows[0].length, out = [];
    for(let c = 0; c < w; c++){ let s = ''; for(let r = h - 1; r >= 0; r--) s += rows[r][c]; out.push(s); }
    return out;
  }
  const flipX = rows => rows.map(r => r.split('').reverse().join(''));
  const TK_R = TK_CAR, TK_L = flipX(TK_CAR), TK_D = rotCW(TK_CAR), TK_U = TK_D.slice().reverse();
  function drawSmall(rows, pal, cx, cy){
    const w = rows[0].length, h = rows.length;
    const ox = Math.round(cx - w / 2), oy = Math.round(cy - h / 2);
    for(let r = 0; r < h; r++) for(let c = 0; c < w; c++){
      const ch = rows[r][c]; if(ch === '.') continue;
      px(ox + c, oy + r, 1, 1, pal[ch]);
    }
  }
  function drawTrackCar(){
    const off = -1.2, s = (tick * 0.018) % TK.L;
    const p = tkLoop(s, off), q = tkLoop(s + 1, off);
    const dx = q.x - p.x, dy = q.y - p.y, horiz = Math.abs(dx) >= Math.abs(dy);
    ellipse(p.x, p.y + 1.4, horiz ? 6 : 3, horiz ? 2.2 : 4.5, 'rgba(10,14,18,.30)');
    drawSmall(horiz ? (dx >= 0 ? TK_R : TK_L) : (dy >= 0 ? TK_D : TK_U), TK_PAL, p.x, p.y);
  }
  function tbarV(x, y){
    px(x, y, 3, 8, '#2a2e26');
    px(x + 1, y + 1, 2, 6, '#f2b31f');
    px(x + 1, y + 1, 2, 1, '#ffd75c');
    px(x + 1, y + 3, 2, 1, '#3b3a2c'); px(x + 1, y + 5, 2, 1, '#3b3a2c');
  }
  function drawTrack(){
    const AS = '#3f454d';
    /* 8px asphalt ribbon + 1px track-limit lines, turning into red/white kerbs through both corners */
    for(let y = 0; y <= 43; y++) for(let x = 374; x <= 596; x++){
      const fx = x + 0.5, fy = y + 0.5, d = tkDist(fx, fy);
      if(d > TK.hw) continue;
      let c;
      if(d > 2.05 && (fx < TK.x1 + 8 || fx > TK.x2 - 8)){
        const cx = fx < (TK.x1 + TK.x2) / 2 ? TK.x1 : TK.x2;
        const a = Math.atan2(fy - TK.cy, fx - cx);
        c = (Math.floor((a + Math.PI) / (Math.PI / 12)) % 2) ? '#d6403b' : '#f3f0e8';
      } else if(d > 2.9){
        c = '#e6e8e4';
      }
      px(x, y, 1, 1, c || AS);
    }
    /* asphalt grain */
    seed = 7711;
    for(let i = 0; i < 460; i++){
      const x = 376 + (rnd() * 216 | 0), y = 3 + (rnd() * 37 | 0);
      if(tkDist(x + 0.5, y + 0.5) < 2.0) px(x, y, rnd() < .5 ? 2 : 1, 1, rnd() < .5 ? '#484f58' : '#373c43');
    }
    /* dashed lane line down both straights */
    for(let x = 420; x <= 552; x += 13){ px(x, 9, 6, 1, '#e2e6e3'); px(x, 33, 6, 1, '#e2e6e3'); }
    /* steel guardrail + posts around the outside */
    for(let y = 0; y <= 43; y++) for(let x = 374; x <= 596; x++){
      const d = tkDist(x + 0.5, y + 0.5);
      if(d > TK.hw + 1.25 && d <= TK.hw + 2.25) px(x, y, 1, 1, '#e6ebee');
      else if(d > TK.hw + 2.25 && d <= TK.hw + 3.0) px(x, y, 1, 1, '#98a4ac');
    }
    for(let s = 4; s < TK.L; s += 10){ const p = tkLoop(s, TK.hw + 2.9); px(p.x, p.y, 1, 1, '#5f6c75'); }
    /* start / finish chequers on the top straight */
    for(let x = 444; x < 450; x++) for(let y = 5; y <= 12; y++)
      px(x, y, 1, 1, ((x + y) % 2) ? '#f6f5ef' : '#22262c');
    /* infield skid pad + roundabout */
    ellipse(486, 21, 27, 7.4, '#b7b6ac');
    ellipse(486, 21, 26, 6.8, '#e0ddd2');
    seed = 331;
    for(let i = 0; i < 44; i++){
      const a = rnd() * 6.283, rr = 0.4 + rnd() * 0.56;
      const x = (486 + Math.cos(a) * 25 * rr) | 0, y = (21 + Math.sin(a) * 6.5 * rr) | 0;
      if(Math.hypot((x - 486) / 24, (y - 21) / 6.0) < 1) px(x, y, 2, 1, rnd() < .5 ? '#d3d0c4' : '#eceae2');
    }
    ellipse(486, 21, 11.5, 3.4, '#9b9a91');
    ellipse(486, 21, 10.5, 2.8, '#3f8f5e');
    ellipse(486, 21, 9.2, 2.1, '#55b174');
    ellipse(470, 25.8, 6.2, 1.8, 'rgba(30,34,38,.28)');
    drawSmall(TK_R, TK_WHT, 470, 23.5);
    /* yellow barriers tucked outside the corners */
    tbarV(377, 13); tbarV(377, 23);
    tbarV(588, 13); tbarV(588, 23);
  }

  /* ============ everything that never moves ============ */
  function drawStatic(){
    seed = 2026;
    ctx.clearRect(0,0,WW,WH);
    ctx.textAlign='left'; ctx.textBaseline='alphabetic';

    /* grass */
    px(0,0,WW,WH,'#4faa6d');
    for(let y=0;y<WH;y+=4) for(let x=0;x<WW;x+=4){
      const r=rnd();
      if(r<.15) px(x+(rnd()*3|0), y+(rnd()*3|0), 2, 1, '#459d66');
      else if(r<.27) px(x+(rnd()*3|0), y+(rnd()*3|0), 2, 1, '#60b97f');
      else if(r<.32) px(x+(rnd()*3|0), y+(rnd()*3|0), 1, 2, '#3f9560');
    }
    for(let i=0;i<150;i++){
      const x=(rnd()*WW)|0, y=(rnd()*WH)|0;
      px(x,y,1,2,'#3a8d5a'); px(x+2,y+1,1,2,'#3a8d5a'); px(x-2,y+2,1,1,'#6cc689');
    }

    /* sand paths */
    for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){
      if(!P[r][c]) continue;
      const x=c*T, y=r*T;
      px(x,y,T,T,'#ead195');
      for(let i=0;i<7;i++) px(x+(rnd()*T|0), y+(rnd()*T|0), 2, 1, rnd()<.5?'#d7ba77':'#f5dfa9');
      const up=r>0&&P[r-1][c], dn=r<ROWS-1&&P[r+1][c], lf=c>0&&P[r][c-1], rt=c<COLS-1&&P[r][c+1];
      if(!up){ px(x,y,T,2,'#c8a96a'); for(let i=0;i<T;i+=4) px(x+i,y+2,2,1,'#c8a96a'); }
      if(!dn){ px(x,y+T-2,T,2,'#c8a96a'); for(let i=2;i<T;i+=4) px(x+i,y+T-3,2,1,'#c8a96a'); }
      if(!lf){ px(x,y,2,T,'#c8a96a'); for(let i=0;i<T;i+=4) px(x+2,y+i,1,2,'#c8a96a'); }
      if(!rt){ px(x+T-2,y,2,T,'#c8a96a'); for(let i=2;i<T;i+=4) px(x+T-3,y+i,1,2,'#c8a96a'); }
    }
    /* slim walk from the plaza up to Georgia Tech's door */
    px(734,150,15,30,'#ead195'); px(734,150,15,2,'#f5dfa9');
    px(734,152,1,28,'#c8a96a'); px(748,152,1,28,'#c8a96a');
    seed = 991; for(let i=0;i<12;i++) px(736+(rnd()*10|0), 154+(rnd()*24|0), 2, 1, rnd()<.5?'#d7ba77':'#f5dfa9');

    /* pond (bottom-right, with dock) */
    ellipse(806,302,102,50,'#245c7a');
    ellipse(806,302,98,46,'#4da7ea');
    ellipse(786,294,44,22,'#5bb2ef');
    px(750,290,8,1,'#a5dbfb'); px(820,278,6,1,'#a5dbfb'); px(796,296,10,1,'#2f86c9');
    px(740,246,34,54,'#7c5a31'); px(742,246,30,54,'#d9b165');
    for(let y=250;y<300;y+=7) px(742,y,30,2,'#9c763d');
    px(741,245,32,2,'#f0d28a'); px(756,246,3,54,'#8f6a38');
    /* pond (right of Georgia Tech) */
    ellipse(866,90,44,27,'#245c7a');
    ellipse(838,108,20,15,'#245c7a');
    ellipse(866,90,40,23,'#4da7ea');
    ellipse(836,108,16,11,'#4da7ea');
    ellipse(872,102,22,11,'#5bb2ef');
    ellipse(884,84,8,4,'#86cdfa'); ellipse(884,84,5,2,'#4da7ea');
    px(846,72,6,1,'#a5dbfb'); px(898,108,4,1,'#2f86c9'); px(860,112,8,1,'#2f86c9');

    /* ============ the track behind the Porsche office (drawn first, so the roof overlaps the far straight) ============ */
    drawTrack();

    /* ============ Tractian HQ (Atlanta office) ============ */
    px(180,152,128,5,'rgba(20,60,40,.30)');
    ellipse(184,154,6,3,'rgba(20,60,40,.30)'); ellipse(304,154,6,3,'rgba(20,60,40,.30)');
    drawTower(184,208,74,152,108);   // left wing
    drawTower(226,300,28,152,98);    // main tower
    drawTower(204,230,42,152,102);   // center slab
    px(282,21,13,8,'#22384f'); px(283,22,11,6,'#e4edf6'); px(283,27,11,1,'#9fb6cd');
    px(216,29,1,13,'#2c465f'); px(215,27,3,2,'#ff6b57'); px(215,31,2,1,'#2c465f');
    px(230,111,52,18,'#ffffff');
    px(231,112,50,16,'#0b64ff');
    ctx.font='700 9px "Pixelify Sans", monospace';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle='#ffffff';
    ctx.fillText('TRACTIAN', 256, 120.5);
    ctx.textAlign='left'; ctx.textBaseline='alphabetic';
    px(244,136,22,16,'#284866');
    px(245,138,20,14,'#bfe8fb');
    px(245,138,20,3,'#e4f5ff');
    px(254,138,2,14,'#284866');
    px(248,146,1,2,'#284866'); px(260,146,1,2,'#284866');
    px(236,132,44,3,'#f6fafd'); px(236,135,44,1,'#2c4a6a');
    px(237,136,2,16,'#e9f1f8'); px(276,136,2,16,'#e9f1f8');
    px(238,152,26,8,'#ead195');
    px(238,152,26,1,'#c8a96a'); px(238,159,26,1,'#f5dfa9');

    /* ============ Porsche office (middle) + Georgia Tech (right) ============ */
    drawPorsche();
    drawGatech();

    /* trees */
    tree(162,58); tree(187,272); tree(330,236);
    tree(334,88); tree(386,130);
    tree(612,84); tree(656,128);
    tree(894,48); tree(888,164); tree(856,228);
    tree(452,278); tree(566,286); tree(646,284);

    /* flowers */
    flower(172,140,'#e0544e'); flower(166,206,'#f3b03e'); flower(274,180,'#e0544e');
    flower(338,184,'#f3b03e'); flower(436,188,'#e0544e'); flower(468,182,'#f3b03e');
    flower(540,250,'#e0544e'); flower(600,258,'#f3b03e'); flower(634,184,'#e0544e');
    flower(626,238,'#f3b03e'); flower(690,186,'#e0544e'); flower(826,170,'#f3b03e');
    flower(846,246,'#e0544e'); flower(898,212,'#f3b03e'); flower(812,144,'#e0544e');
    flower(232,250,'#e0544e');

    /* signpost (Archive Cove) — on the plaza between Tractian HQ and Georgia Tech */
    ellipse(324,172,8,2,'#2c7a50');
    px(321,162,5,12,'#2a2723'); px(322,162,3,11,'#b98c52');
    px(308,148,32,14,'#2a2723'); px(310,150,28,10,'#e8c98b');
    px(314,153,16,2,'#5a4228'); px(314,157,11,1,'#5a4228');
    px(334,153,2,4,'#5a4228'); px(333,156,2,2,'#5a4228'); px(332,159,2,1,'#5a4228');
  }

  /* scene is rendered once into a 912×300 offscreen buffer */
  let sceneReady = false;
  const scene = document.createElement('canvas'); scene.width=WW; scene.height=WH;
  function buildScene(){
    const viewCtx = ctx;
    ctx = scene.getContext('2d');
    drawStatic();
    ctx = viewCtx;
    sceneReady = true;
  }
  buildScene();
  if(document.fonts && document.fonts.ready){
    document.fonts.ready.then(()=>{ buildScene(); ctx.clearRect(0,0,W,H); });
  }

  /* ---------------- sprites ---------------- */
  const TRAINER = [
    ".....rrrrrr.....",
    "...rrrrrrrrrr...",
    "..rrrrrrrrrrrr..",
    "..rrrrrrrrrrrr..",
    "..rrrrrrrrrrrr..",
    "..hhffffffffhh..",
    "..hffefefefeffh.",
    "..hhffffffffhh..",
    "...hffffffffh...",
    "....ffffffff....",
    "..rrrrwwwwrrrr..",
    ".rrrrrwwwwrrrrr.",
    ".rfrrrwwwwrrrfr.",
    ".rfrrrwwwwrrrfr.",
    "..rrrrwwwwrrrr..",
    "...rrrrrrrrrr...",
    "...bbb....bbb...",
    "...bbb....bbb...",
    "...bbb....bbb...",
    "...sss....sss..."
  ];
  const P_TRAINER = {r:'#d9433c', h:'#3b2a20', f:'#f4c9a0', e:'#1c1c1c', w:'#fff7ea', b:'#344a7a', s:'#2a2a2a'};
  const PROF = [
    "....gggggggg....",
    "...gggggggggg...",
    "..gggggggggggg..",
    "..gggggggggggg..",
    "..gggggggggggg..",
    "..hhffffffffhh..",
    "..hffeefeeffh...",
    "..hhffffffffhh..",
    "...hffffffffh...",
    "....ffffffff....",
    "..ccccwwwwcccc..",
    ".ccccwwwwwwcccc.",
    ".cfcccwwwwcccfc.",
    ".cfcccwwwwcccfc.",
    "..ccccwwwwcccc..",
    "...cccccccccc...",
    "...bbb....bbb...",
    "...bbb....bbb...",
    "...bbb....bbb...",
    "...sss....sss..."
  ];
  const P_PROF = {g:'#c9cdd2', h:'#6b6b6b', f:'#f0c39a', e:'#1c1c1c', w:'#fff7ea', c:'#3d7f60', b:'#4a4f63', s:'#2a2a2a'};

  function drawSprite(rows, pal, x, y, opts){
    opts = opts || {};
    ellipse(x, y, 8, 2.5, 'rgba(20,50,30,.35)');
    const ox = Math.round(x - 8) + (opts.dx||0);
    const oy = Math.round(y - rows.length) + (opts.dy||0);
    for(let r=0;r<rows.length;r++){
      const row=rows[r];
      for(let c=0;c<16;c++){
        const ch=row[c]||'.'; if(ch==='.') continue;
        const col=pal[ch]; if(!col) continue;
        ctx.fillStyle=col; ctx.fillRect(ox+c, oy+r, 1, 1);
      }
    }
  }
  function drawSpriteToCanvas(cv, rows, pal){
    const c = cv.getContext('2d'); c.imageSmoothingEnabled=false;
    c.clearRect(0,0,cv.width,cv.height);
    const ox = Math.round((cv.width-16)/2), oy = Math.round((cv.height-rows.length)/2);
    for(let r=0;r<rows.length;r++) for(let k=0;k<16;k++){
      const ch=rows[r][k]; if(ch==='.'||!pal[ch]) continue;
      c.fillStyle=pal[ch]; c.fillRect(ox+k, oy+r, 1, 1);
    }
  }

  /* ---------------- view: cover-fit the 480×300 camera window, never stretch it ---------------- */
  const view = {s:1, ox:0, oy:0};
  function fitCanvas(){
    const vw = window.innerWidth, vh = window.innerHeight;
    const s = Math.max(vw / W, vh / H);
    view.s = s; view.ox = (vw - W*s) * 0.5; view.oy = (vh - H*s) * 0.5;
    canvas.style.width  = (W*s) + 'px';
    canvas.style.height = (H*s) + 'px';
    canvas.style.left   = Math.round(view.ox) + 'px';
    canvas.style.top    = Math.round(view.oy) + 'px';
  }
  window.addEventListener('resize', fitCanvas);
  fitCanvas();

  /* ---------------- game state ---------------- */
  const player = {x:300, y:198};
  const prof = {x:354, y:192};
  const keys = new Set();
  let moving=false, tick=0, lastT=0, target=null;
  const WALK = 2.6, RUN = 4.6;        // world px per 16 ms (≈155 / 275 px per second)
  const cam = {x:0};
  function camWant(){ return Math.max(0, Math.min(WW - W, player.x - W*0.5)); }
  cam.x = camWant();

  function blocked(nx,ny){
    if(nx<154||nx>902||ny<20||ny>288) return true;
    if(nx>374&&nx<594&&ny<44) return true;                     // Porsche track grounds (behind the office)
    if(nx>180&&nx<304&&ny>22&&ny<154) return true;            // Tractian HQ
    if(nx>406&&nx<581&&ny>24&&ny<156) return true;            // Porsche office
    if(nx>686&&nx<810&&ny>78&&ny<156) return true;            // Georgia Tech
    if(nx>530&&nx<557&&ny>155&&ny<172) return true;           // red 911 out front
    if(((nx-806)/102)**2+((ny-302)/50)**2<1) return true;     // dock pond
    if(((nx-866)/44)**2+((ny-90)/27)**2<1) return true;       // pond right of Georgia Tech
    if(((nx-838)/20)**2+((ny-108)/15)**2<1) return true;
    return false;
  }

  /* clickable buildings — world-coordinate boxes */
  const HOTSPOTS = [
    {id:'tractian', x1:180, y1:22, x2:304, y2:158},
    {id:'porsche',  x1:374, y1:1, x2:594, y2:160},
    {id:'gatech',   x1:686, y1:70, x2:810, y2:158},
    {id:'archive',  x1:303, y1:143, x2:345, y2:176}
  ];
  function hotspotAt(wx, wy){
    for(const h of HOTSPOTS) if(wx>=h.x1 && wx<=h.x2 && wy>=h.y1 && wy<=h.y2) return h;
    return null;
  }

  const POIS = [
    {z:'gatech',  x:741, y:176, r:42},
    {z:'porsche', x:508, y:186, r:44},
    {z:'intro',   x:354, y:192, r:62},
    {z:'now',     x:254, y:158, r:56},
    {z:'work',    x:196, y:178, r:50}
  ];
  let zone='intro';
  function detectZone(){
    for(const p of POIS){ if(Math.hypot(player.x-p.x, player.y-p.y) < p.r) return p.z; }
    return null;
  }
  function checkZone(force){
    const z = detectZone(); if(!z) return;
    if(z!==zone || force){ zone=z; if(api.onZone) api.onZone(z); }
  }
  const api = {
    onZone: null,
    get zone(){ return zone; },
    get player(){ return {x:player.x, y:player.y}; },
    get camera(){ return cam.x; },
    hotspots: HOTSPOTS,
    hotspotAt,
    walkTo(x, y){ if(!blocked(x, y)) target = {x, y}; },
    stop(){ target = null; },
    teleport(z){
      target = null;
      if(z==='porsche'){ player.x=508; player.y=190; }
      else if(z==='gatech'){ player.x=741; player.y=186; }
      else if(z==='intro'){ player.x=336; player.y=206; }
      else if(z==='now'){ player.x=254; player.y=172; }
      else { player.x=196; player.y=204; }
      cam.x = camWant();
      checkZone(true);
    }
  };
  window.GAME = api;

  function render(){
    drawTrackCar();
    const bob = moving ? (Math.floor(tick/150)%2) : 0;
    drawSprite(TRAINER, P_TRAINER, player.x, player.y, {dy:-bob});
    drawSprite(PROF, P_PROF, prof.x, prof.y, {dy:-(Math.floor(tick/520)%2)});
  }
  function drawTarget(){
    const x = Math.round(target.x), y = Math.round(target.y);
    const pulse = Math.floor(tick/220) % 2;
    const pts = pulse ? [[0,0],[-3,0],[3,0],[0,-3],[0,3]] : [[0,0],[-2,-2],[2,-2],[-2,2],[2,2]];
    for(const [ox,oy] of pts) px(x+ox, y+oy+1, 1, 1, 'rgba(14,34,22,.55)');
    for(const [ox,oy] of pts) px(x+ox, y+oy, 1, 1, '#fffdf2');
  }

  /* axis-separated move so the player slides along walls instead of sticking */
  function moveBy(dx, dy){
    let moved = false;
    if(dx){ const nx = player.x + dx; if(!blocked(nx, player.y)){ player.x = nx; moved = true; } }
    if(dy){ const ny = player.y + dy; if(!blocked(player.x, ny)){ player.y = ny; moved = true; } }
    return moved;
  }

  function loop(t){
    const dt = Math.min(40, t-lastT || 16); lastT=t; tick+=dt;
    let dx=0, dy=0;
    if(keys.has('ArrowLeft')||keys.has('a')||keys.has('A')) dx-=1;
    if(keys.has('ArrowRight')||keys.has('d')||keys.has('D')) dx+=1;
    if(keys.has('ArrowUp')||keys.has('w')||keys.has('W')) dy-=1;
    if(keys.has('ArrowDown')||keys.has('s')||keys.has('S')) dy+=1;
    const speed = (keys.has('Shift') ? RUN : WALK) * dt / 16;
    if(dx || dy){
      target = null;
      const len = Math.hypot(dx, dy) || 1;
      moving = moveBy(dx/len*speed, dy/len*speed);
    } else if(target){
      const tx = target.x - player.x, ty = target.y - player.y;
      const d = Math.hypot(tx, ty);
      if(d <= speed + 0.75){
        if(!blocked(target.x, target.y)){ player.x = target.x; player.y = target.y; }
        target = null; moving = false;
      } else {
        moving = moveBy(tx/d*speed, ty/d*speed);
        if(!moving) target = null;             // wedged against a wall — stop cleanly
      }
    } else moving = false;
    if(moving) checkZone(false);

    /* camera follows, clamped to the world */
    const want = camWant();
    cam.x += (want - cam.x) * Math.min(1, dt / 1000 * 7);
    if(Math.abs(want - cam.x) < 0.15) cam.x = want;
    if(sceneReady){
      const cx = Math.round(cam.x);
      ctx.clearRect(0,0,W,H);
      ctx.drawImage(scene, -cx, 0);
      ctx.save(); ctx.translate(-cx, 0);
      if(target) drawTarget();
      render();
      ctx.restore();
    }
    requestAnimationFrame(loop);
  }

  window.addEventListener('keydown', e=>{
    const k=e.key;
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(k)) e.preventDefault();
    keys.add(k);
  });
  window.addEventListener('keyup', e=>keys.delete(e.key));
  window.addEventListener('blur', ()=>keys.clear());

  /* click / tap: buildings open their project list; anywhere else walks there */
  function toWorld(e){
    const r = canvas.getBoundingClientRect();
    return { x: cam.x + (e.clientX - r.left) * (W / r.width),
             y: (e.clientY - r.top) * (H / r.height) };
  }
  canvas.addEventListener('pointermove', e=>{
    if(e.pointerType === 'touch') return;
    const p = toWorld(e);
    canvas.style.cursor = hotspotAt(p.x, p.y) ? 'pointer' : 'crosshair';
  });
  canvas.addEventListener('pointerdown', e=>{
    if(e.button !== undefined && e.button !== 0) return;
    const p = toWorld(e);
    const h = hotspotAt(p.x, p.y);
    if(h){
      target = null;
      window.dispatchEvent(new CustomEvent('world:open', { detail:{ id:h.id } }));
      return;
    }
    if(blocked(p.x, p.y)){ target = null; return; }
    target = {x:p.x, y:p.y};
  });

  requestAnimationFrame(loop);

  /* expose helpers for the panel layer */
  window.WORLD = { drawSpriteToCanvas, TRAINER, P_TRAINER };
})();
