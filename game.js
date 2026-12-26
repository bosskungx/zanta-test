
'use strict';

const $ = s => document.querySelector(s);
const canvas = $('canvas');
const c = canvas.getContext('2d');

const R = Math.random;
const H = Math.hypot;
const T = Math.PI * 2;

const ink = '#080e25';
const white = '#fff9ec';
const gold = '#ffcf48';
const red = '#ff394d';
const ice = '#71eeff';

// ==========================================
// PIXEL GRAPHICS ENGINE
// ==========================================

function box(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(
        Math.round(x),
        Math.round(y),
        Math.round(w),
        Math.round(h)
    );
}

function dot(x, y, r, color) {
    for (let i = -r; i <= r; i++) {
        let a = Math.round(Math.sqrt(r*r-i*i));
        box(x-a, y+i, a*2+1, 1, color);
    }
}

function label(s, x, y, color=white, size=8, align='left') {
    c.font = 'bold ' + size + 'px monospace';
    c.textAlign = align;
    c.fillStyle = ink;
    c.fillText(s, x+1, y+1);
    c.fillStyle = color;
    c.fillText(s, x, y);
}

function hash(x, y) {
    let a = Math.sin(x*73+y*97)*43758;
    return a-Math.floor(a);
}

// ==========================================
// PIXEL CHARACTERS
// ==========================================

const colors = {
    K: ink,
    R: red,
    r: '#ae1637',
    D: '#611935',
    W: white,
    w: '#b4d8ec',
    s: '#617daa',
    F: '#ffb584',
    f: '#cd604d',
    Y: gold,
    y: '#ce7025',
    B: '#344268',
    G: '#38cb94',
    g: '#14646a',
    P: '#a566e6',
    C: ice
};

const santa = [
    '       KKKKKKK',
    '     KKRRRRRRrKK',
    '    KRRRWWRRRRrrK',
    '   KRRRRRRRRRrrrKKK',
    '  KrRRRRRRRrrrKKWWWK',
    ' KrKKKKKKKKKKKKKWWwK',
    ' KWWWWWWWWWWWWwKKKK',
    ' KwwwwwwwwwwwwwK',
    ' KWFfffffffffFWK',
    ' KWKKKKKKKKKKKWK',
    ' KwKCCBKKCCBKKwK',
    ' KWWKKKFFKKKWWWK',
    ' KWWWWFffFWWWWwK',
    'KrKWWWWWWWWWWwKrK',
    'KRRKwwWWKKWWwwKRRK',
    'KRRRKwWWWWWWwKRRrK',
    'KwwKrKwwWWWwKrwWWK',
    'KBBKKKKKwwKKKKKBBK',
    'KKKKKKYYKYYKKKKKK',
    '  KrrrKYYYYKrrrK',
    '  KRRRRKKKKRRRrK',
    '  KwwwwwwwwwwwwK',
    '   KBBBK  KBBBK',
    '  KBBBBK  KBBBBK',
    '  KKKKKK  KKKKKK'
];

const gun = [
    '    KKKKKKKK    KK',
    ' KKKBBBBBBsKKKKKssK',
    'KssssssssssBBBBBWWK',
    'KBBKKKKKKKKKKKKKssK',
    ' KBK KyyyK      KK',
    ' KKK  KyYK',
    '       KK'
];

const thief = [
    '    KK',
    '   KRGK',
    '  KGGggK',
    ' KGGggggK',
    'KwwwwwwwwK',
    ' KKKKKKKK',
    ' KRYKKYRK',
    '  KKKKKK',
    ' KrGGGgrK',
    'KKGKYKGgKK',
    ' KggggggK',
    '  KK  KK'
];

const brute = [
    '    KKKK',
    '   KBBBBK',
    '  KKKKKKKK',
    ' KWWWWWWwwK',
    ' KKRKWWKRKK',
    ' KwWFFfWWwK',
    '  KwwwwwwK',
    'KKKRRRRRRKKK',
    ' KWWWWKWWwK',
    'KWWWWWWWWwwK',
    'KWWWWWKWWwwK',
    ' KwwwwwwwwK',
    '  KKKKKKKK'
];

const bat = [
    'K         K',
    'PK K   K KP',
    'PPKKKKKKKPP',
    'KPPKRYRKPPK',
    ' KPKKKKKPK',
    '  K W W K'
];

const demon = [
    'Y   Y   Y',
    'yY YYY Yy',
    ' yYYYYYy',
    ' KPPPPPK',
    'KPKKKKKPK',
    'KKRKKKRKK',
    ' KPWWWP K',
    'KPKKKKKPK',
    'KPPPYPPPK',
    'KPKPPPKPK',
    'KK K K KK'
];

const gift = [
    ' YY YY ',
    '  YYY  ',
    'RRRYRRR',
    'rRRYRRr',
    'YYYYYYY',
    'rRRYRRr',
    'rrrYrrr'
];

function sprite(a, x, y, z=1) {
    a.forEach((row,j)=>{
        for(let i=0;i<row.length;i++){
            if(colors[row[i]]) {
                box(x+i*z,y+j*z,z,z,colors[row[i]]);
            }
        }
    });
}

// ==========================================
// PIXEL LOGO
// ==========================================

const glyph = {
    Z:'11111/00011/00110/01100/11000/10000/11111',
    A:'01110/11011/11011/11111/11011/11011/11011',
    N:'11001/11101/11101/10111/10111/10011/10011',
    T:'111111/011110/001100/001100/001100/001100/001100',
    F:'11111/11000/11000/11110/11000/11000/11000',
    O:'01110/11011/11011/11011/11011/11011/01110',
    R:'11110/11011/11011/11110/11011/11011/11011',
    D:'11110/11011/11011/11011/11011/11011/11110',
    I:'1111/0110/0110/0110/0110/0110/1111',
    E:'11111/11000/11000/11110/11000/11000/11111',
    ' ':'00'
};

function logo(s,x,y,z,h,hot) {
    for(let layer of [0,1,2]){
        let X=x;

        for(let letter of s){
            let rows=glyph[letter].split('/');

            rows.forEach((row,j)=>{
                [...row].forEach((bit,i)=>{
                    if(bit==='0')return;

                    let u=X+i*z;
                    let v=y+j*h;

                    if(!layer){
                        box(u-2,v-2,z+4,h+8,ink);
                    }else if(layer===1){
                        box(u,v+4,z,h,
                            hot?'#891438':'#395991');
                    }else{
                        box(u,v,z,h,hot?
                            ['#ff9271','#ff5953',red,red,
                             '#fa2547','#ea2043','#cc1539'][j]
                            :j<4?white:'#c4eeff');
                    }
                });
            });

            X+=(rows[0].length+1)*z;
        }
    }
}

// ==========================================
// CHRISTMAS ENVIRONMENT
// ==========================================

function tree(x,y,z,dark=false){
    box(x-2*z,y-9*z,4*z,10*z,'#382742');

    for(let j=0;j<3;j++){
        for(let i=0;i<7+j;i++){
            let w=(i+1)*z;

            box(
                x-w,
                y+(-13-j*7+i*1.5)*z,
                2*w,
                2*z,
                dark?'#101936':
                i<4?'#afdbf3':
                i===4?'#6488b3':
                i===5?'#205073':'#122a4a'
            );
        }
    }
}

function house(x,y){
    box(x,y,45,29,'#57233d');
    box(x+32,y-14,6,14,ink);

    for(let i=0;i<14;i++){
        box(x+17-i*2,y-16+i,11+i*4,5,'#a53242');
        box(x+17-i*2,y-19+i,11+i*4,3,'#d4edff');
    }

    for(let i of [5,29]){
        box(x+i,y+7,10,13,gold);
        box(x+i+4,y+7,2,13,'#a6462a');
        box(x+i,y+12,10,2,'#a6462a');
    }

    box(x+18,y+9,8,20,ink);

    for(let i=0;i<10;i++){
        box(x+i*5,y,2,3,[red,gold,ice][i%3]);
    }
}

function snow(t,n){
    for(let i=0;i<n;i++){
        box(
            (hash(i,1)*490+t*5+4*Math.sin(t+i))%490,
            (hash(i,2)*270+t*(8+i%15))%270,
            i%4?1:2,
            i%4?1:2,
            '#eaffffac'
        );
    }
}

// ==========================================
// TITLE SCREEN
// ==========================================

function title(t){
    let bg=c.createLinearGradient(0,0,0,210);

    bg.addColorStop(0,'#080e2c');
    bg.addColorStop(.6,'#293776');
    bg.addColorStop(1,'#c05170');

    box(0,0,480,270,bg);

    for(let i=0;i<160;i++){
        box(hash(i,3)*480,hash(i,4)*160,1,1,white);
    }

    for(let i=7;i>0;i--){
        dot(356,85,49+i*5,'#86dcff0c');
    }

    dot(356,85,49,'#fff9d4');

    for(let i=0;i<14;i++){
        dot(
            356+Math.cos(i*5)*hash(i,9)*39,
            85+Math.sin(i*5)*hash(i,9)*39,
            3+i%5,
            '#e9e6cd'
        );
    }

    for(let j=0;j<2;j++){
        for(let x=0;x<480;x+=2){
            let y=142+j*25+
                15*Math.sin(x/33)+
                19*Math.cos(x/19)+3*hash(x,j);

            box(x,y,2,100,j?'#1c2858':'#565389');
            box(x,y,2,hash(x,1)*8+3,
                j?'#374677':'#987da1');
        }
    }

    for(let i=0;i<45;i++){
        tree(i*11,205,1+hash(i,0)*2,true);
    }

    house(241,169);
    house(402,166);

    box(0,196,480,80,'#6888bb');

    for(let i=0;i<70;i++){
        box(hash(i,8)*480,
            197+hash(i,12)*70,30,3,'#a4cbe0');
    }

    for(let i of [0,30,457,482,290]){
        tree(i,207,i===290?3:4);
    }

    for(let x=0;x<480;x+=3){
        box(x,222+9*Math.sin(x/70),3,65,'#142347');
    }

    for(let i=0;i<3;i++){
        sprite(gift,[268,408,434][i],
            [204,192,210][i],i===1?4:3);
    }

    let y=79+Math.round(Math.sin(t*3)*2);

    box(308,225,110,6,ink);
    sprite(santa,300,y,6);

    sprite(
        gun.map(r=>r.padEnd(19).split('').reverse().join('')),
        266,y+83,5
    );

    sprite(gift,291,214,3);

    label('CHRISTMAS SURVIVAL',40,43,gold,10);
    logo('ZANTA',38,56,7,7,false);
    logo('FOR DIE',39,118,5,5,true);

    label(
        'BEST '+String(best).padStart(6,'0')+
        ' / ENDLESS MODE',
        39,249,ice,9
    );

    snow(t,110);
}

// ==========================================
// GAME STATE
// ==========================================

let best=0;

try{
    best=Number(localStorage.zantaBest)||0;
}catch{}

let mode='title';
let p,enemies,shots,loot,fx;
let stage,time,kills,boss,spawn,cleared;
let keys={};
let joy=null;
let audio;
let mute=false;

const worlds=[
    'FROST WOODS',
    'CANDY TOWN',
    'VIOLET PEAK',
    'MIDNIGHT LAKE',
    'EMBER KEEP'
];

// ==========================================
// SOUND ENGINE
// ==========================================

function beep(freq,d=.08){
    if(mute||!window.AudioContext)return;

    audio??=new AudioContext();

    let o=audio.createOscillator();
    let g=audio.createGain();

    o.type='square';
    o.frequency.value=freq;

    o.frequency.exponentialRampToValueAtTime(
        freq*.5,audio.currentTime+d
    );

    g.gain.value=.025;

    g.gain.exponentialRampToValueAtTime(
        .0001,audio.currentTime+d
    );

    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(audio.currentTime+d);
}

// ==========================================
// MENU SYSTEM
// ==========================================

function state(m){
    mode=m;
    joy=null;

    $('#menu').hidden=m!=='title';

    $('nav').hidden=
        !['title','play'].includes(m);

    $('#shop').hidden=
        $('#pause').hidden=m!=='play';

    $('section').hidden=!$('nav').hidden;
}

function panel(m,title,info,buttons){
    state(m);

    $('h1').textContent=title;
    $('#info').innerHTML=info;

    let list=$('#choices');
    list.replaceChildren();

    for(let [name,fn,css,locked] of buttons){
        let b=document.createElement('button');

        b.innerHTML=name;
        b.className=css||'';
        b.disabled=!!locked;

        b.onclick=()=>{
            beep(720);
            fn();
        };

        list.append(b);
    }
}

const home=()=>state('title');
const resume=()=>state('play');

$('#help').onclick=()=>panel(
    'help',
    'HOW TO PLAY',
    'ปกป้องของขวัญจากแก๊งโจรคริสต์มาส<br>'+
    'ซานต้าจะยิงศัตรูใกล้สุดเอง<br>'+
    'เดินด้วย WASD / ลูกศร หรือลากนิ้ว<br>'+
    'เก็บเพชรสีฟ้าเพื่อเพิ่มเลเวล<br>'+
    'เก็บเหรียญทองซื้อของด้วยปุ่ม B<br>'+
    'อยู่รอด 45 วินาที แล้วปราบบอส',
    [
        ['เริ่มเกม',start,'primary'],
        ['กลับ',home]
    ]
);

$('#sound').onclick=()=>{
    mute=!mute;
    $('#sound').textContent=mute?'♪ OFF':'♪ ON';
    beep(620);
};

$('#start').onclick=start;

// ==========================================
// PLAYER STATS
// ==========================================

function start(){
    p={
        x:0,
        y:0,

        hp:100,
        max:100,

        lv:1,
        xp:0,
        gold:0,

        atk:14,
        rate:2.6,
        speed:82,

        armor:0,
        crit:5,
        mag:48,

        count:1,
        pierce:0,
        orbit:0,

        cd:0,
        inv:0,
        face:1
    };

    stage=0;
    kills=0;

    next();
}

function next(){
    stage++;

    time=0;
    spawn=0;
    boss=null;
    cleared=false;

    enemies=[];
    shots=[];
    loot=[];
    fx=[];

    p.x=0;
    p.y=0;
    p.inv=1;

    p.hp=Math.min(p.max,p.hp+20);

    beep(900);
    progress();
}

const stats=()=>
    'LV '+p.lv+
    '　 HP '+Math.ceil(p.hp)+' / '+p.max+
    '　 <b>GOLD '+p.gold+'</b>'+
    '　 KILLS '+kills+
    '<br>โจมตี '+p.atk+
    ' • ยิง '+p.rate.toFixed(1)+'/วิ'+
    ' • กระสุน '+p.count+
    ' • เจาะ '+p.pierce+
    ' • ดาว '+p.orbit+
    '<br>ความเร็ว '+p.speed+
    ' • เกราะ '+p.armor+
    ' • คริติคอล '+p.crit+'%'+
    ' • ระยะดูด '+p.mag;

function pause(){
    panel(
        'pause','PAUSED',stats(),
        [
            ['เล่นต่อ',resume,'primary'],
            ['ร้านค้า',shop],
            ['ออกจากรอบ',()=>panel(
                'quit',
                'จบรอบนี้หรือไม่',
                'เลเวลและไอเท็มจะถูกรีเซ็ต',
                [
                    ['กลับไปเล่น',resume],
                    ['จบรอบ',end]
                ]
            )]
        ]
    );
}

function end(){
    beep(120,.4);

    panel(
        'end',
        'GAME OVER',
        'ด่าน '+stage+
        ' • กำจัด '+kills+' ตัว'+
        ' • สถิติสูงสุด '+best+
        '<br>'+stats(),
        [
            ['เล่นอีกครั้ง',start,'primary'],
            ['หน้าหลัก',home]
        ]
    );
}

// ==========================================
// ITEMS AND UPGRADES
// ==========================================

const perks=[
    [
        'ลูกปืนหิมะ',
        'โจมตี +6',
        ()=>p.atk+=6
    ],
    [
        'ถุงมือเอลฟ์',
        'ยิงเร็วขึ้น 20%',
        ()=>p.rate=Math.min(14,p.rate*1.2),
        ()=>p.rate>=14
    ],
    [
        'เลื่อนคู่',
        'กระสุน +1',
        ()=>p.count++,
        ()=>p.count>=7
    ],
    [
        'รองเท้าหิมะ',
        'ความเร็ว +12',
        ()=>p.speed+=12,
        ()=>p.speed>=154
    ],
    [
        'ถุงของขวัญ',
        'ระยะดูด +25',
        ()=>p.mag+=25,
        ()=>p.mag>=223
    ],
    [
        'ดาวคริสต์มาส',
        'ดาวหมุนรอบตัว +1',
        ()=>p.orbit++,
        ()=>p.orbit>=6
    ],
    [
        'โกโก้ร้อน',
        'HP สูงสุดและ HP +25',
        ()=>{
            p.max+=25;
            p.hp+=25;
        }
    ],
    [
        'กระสุนน้ำแข็ง',
        'เจาะศัตรูเพิ่ม 1 ตัว',
        ()=>p.pierce++,
        ()=>p.pierce>=5
    ],
    [
        'ระฆังทอง',
        'คริติคอล +10%',
        ()=>p.crit=Math.min(100,p.crit+10),
        ()=>p.crit>=95
    ],
    [
        'เสื้อขนกวาง',
        'ลดความเสียหาย 2',
        ()=>p.armor+=2,
        ()=>p.armor>=20
    ],
    [
        'คุกกี้',
        'ฟื้นฟู 45 HP',
        ()=>p.hp=Math.min(p.max,p.hp+45),
        ()=>p.hp>=p.max
    ]
];

function card(i,price){
    let [a,b,apply,full]=perks[i];
    let max=full?.();

    return [
        a+'<small>'+b+'</small>'+
        (price?
            '<b>'+(max?'เต็มแล้ว':price+' G')+'</b>'
            :''),

        ()=>{
            apply();

            if(price){
                p.gold-=price;
                shop();
            }else{
                progress();
            }
        },

        'card',
        max||price>p.gold
    ];
}

// ==========================================
// SHOP SYSTEM
// ==========================================

function shop(){
    let items=[10,0,9,2,5,6].map(
        (id,i)=>card(
            id,
            [10,22,30,55,50,24][i]+(stage-1)*2
        )
    );

    panel(
        'shop',
        cleared?'STAGE '+stage+' CLEAR!':'GIFT SHOP',
        stats(),
        [
            ...items,
            [
                cleared?
                    'ไปด่าน '+(stage+1)+' ▶':
                    'กลับไปเล่น',

                cleared?next:resume,
                'primary'
            ]
        ]
    );
}

$('#shop').onclick=shop;
$('#pause').onclick=pause;

// ==========================================
// EXPERIENCE AND LEVEL UP
// ==========================================

const need=()=>5+3*(p.lv-1);

function progress(){
    if(p.xp>=need()){
        p.xp-=need();
        p.lv++;

        beep(1250,.2);

        let pool=perks
            .slice(0,10)
            .map((_,i)=>i)
            .filter(i=>!perks[i][3]?.());

        let cards=[];

        while(cards.length<3&&pool.length){
            cards.push(
                card(
                    pool.splice(
                        Math.floor(R()*pool.length),1
                    )[0],0
                )
            );
        }

        panel(
            'level',
            'LEVEL UP / '+p.lv,
            'เลือกพลัง 1 อย่าง<br>'+stats(),
            cards
        );

    }else if(cleared){
        shop();
    }else{
        resume();
    }
}

// ==========================================
// KEYBOARD AND TOUCH CONTROLS
// ==========================================

window.onkeydown=e=>{
    let k=e.code;

    if(k.startsWith('Arrow')||k==='Space'){
        e.preventDefault();
    }

    keys[k]=1;

    if(e.repeat)return;

    if(k==='KeyB'&&mode==='play'){
        shop();

    }else if(
        (k==='KeyB'||k==='Escape')&&
        mode==='shop'&&!cleared
    ){
        resume();

    }else if(k==='KeyP'||k==='Escape'){
        if(mode==='play')pause();
        else if(mode==='pause')resume();

    }else if(
        mode==='level'&&/^Digit[123]$/.test(k)
    ){
        $('#choices').children[+k[5]-1]?.click();
    }
};

window.onkeyup=e=>keys[e.code]=0;

window.onblur=()=>{
    keys={};
    if(mode==='play')pause();
};

canvas.onpointerdown=e=>{
    if(mode==='play'){
        canvas.setPointerCapture(e.pointerId);

        joy={
            x:e.offsetX,
            y:e.offsetY,
            dx:0,
            dy:0
        };
    }
};

canvas.onpointermove=e=>{
    if(joy){
        joy.dx=e.offsetX-joy.x;
        joy.dy=e.offsetY-joy.y;
    }
};

canvas.onpointerup=
canvas.onpointercancel=()=>joy=null;

// ==========================================
// ENEMY SPAWNING
// ==========================================

function add(type){
    let a=R()*T;

    let d=H(
        225*Math.cos(a),
        147*Math.sin(a)
    )+32;

    let hp=Math.ceil(
        [14,36,9,250][type]*
        (1+.46*(stage-1))*
        (type===3?stage**.55:1)
    );

    let e={
        type,
        x:p.x+d*Math.cos(a),
        y:p.y+d*Math.sin(a),

        hp,
        max:hp,

        speed:
            [27,18,51,33][type]+
            Math.min(50,stage*3)+R()*5,

        hit:0,
        cd:1.6,
        star:0,

        r:[6,9,5,17][type]
    };

    enemies.push(e);

    if(type===3)boss=e;
}

// ==========================================
// COMBAT SYSTEM
// ==========================================

function damage(e,v){
    if(e.hp<=0)return;

    let crit=R()*100<p.crit;

    v=Math.ceil(v*(crit?2:1));

    e.hp-=v;
    e.hit=.09;

    fx.push({
        x:e.x,
        y:e.y-e.r,
        t:.42,
        v,
        k:crit?gold:white
    });

    if(e.hp>0)return;

    kills++;

    if(kills>best){
        best=kills;

        try{
            localStorage.zantaBest=best;
        }catch{}
    }

    loot.push({
        x:e.x,
        y:e.y,
        type:0
    });

    if(R()<.55){
        loot.push({
            x:e.x+6,
            y:e.y,
            type:1
        });
    }

    if(R()<.045){
        loot.push({
            x:e.x-7,
            y:e.y,
            type:2
        });
    }
}

function hurt(n){
    if(p.inv>0)return;

    p.hp=Math.max(
        0,
        p.hp-Math.max(2,n+stage*2-p.armor)
    );

    p.inv=.65;

    beep(165,.2);
}

function collect(l){
    if(!l.type){
        p.xp++;

    }else if(l.type===1){
        p.gold+=3;

    }else{
        p.hp=Math.min(p.max,p.hp+12);
    }
}

function star(i){
    let a=time*3.7+i*T/p.orbit;

    return [
        p.x+42*Math.cos(a),
        p.y+42*Math.sin(a)
    ];
}

// ==========================================
// GAME UPDATE
// ==========================================

function update(dt){
    time+=dt;
    p.inv-=dt;
    p.cd-=dt;
    spawn-=dt;

    let x=joy?joy.dx:
        (keys.KeyD||keys.ArrowRight||0)-
        (keys.KeyA||keys.ArrowLeft||0);

    let y=joy?joy.dy:
        (keys.KeyS||keys.ArrowDown||0)-
        (keys.KeyW||keys.ArrowUp||0);

    let m=H(x,y)||1;

    p.x+=x/m*p.speed*dt;
    p.y+=y/m*p.speed*dt;

    // Spawn enemies

    if(spawn<=0&&enemies.length<105){
        let a=R();

        add(
            time<5?0:
            a<.18?2:
            a<.38?1:0
        );

        spawn=Math.max(
            .105,
            .82/(1+time*.024+stage*.22)
        )*(boss?1.7:1);
    }

    // Spawn boss after 45 seconds

    if(time>=45&&!boss){
        add(3);
        beep(85,.65);
    }

    let target;
    let near=157;

    // Enemy AI

    for(let e of enemies){
        let dx=p.x-e.x;
        let dy=p.y-e.y;
        let d=H(dx,dy)||1;

        if(d>360&&e!==boss){
            e.x=p.x-dx/d*265;
            e.y=p.y-dy/d*265;
            continue;
        }

        e.hit-=dt;
        e.star-=dt;

        let pace=e===boss&&d>185?
            Math.max(p.speed*1.4,e.speed):
            e.speed;

        e.x+=dx/d*dt*pace;
        e.y+=dy/d*dt*pace;

        if(d<near&&Math.abs(dy)<122){
            near=d;
            target=e;
        }

        if(d<e.r+6){
            hurt(e===boss?22:10);
        }

        // Boss attack patterns

        if(e===boss&&(e.cd-=dt)<=0){
            e.cd=2;

            let n=8+Math.min(10,stage);

            for(let i=0;i<n;i++){
                let pattern=(stage-1)%5;

                let a=pattern===1?
                    Math.atan2(dy,dx)+(i-n/2)*.15:
                    i*T/n+time;

                let speed=pattern===2?
                    60+i%2*55:
                    75+pattern*6;

                shots.push({
                    x:e.x,
                    y:e.y,

                    vx:speed*Math.cos(a),
                    vy:speed*Math.sin(a),

                    bad:true,
                    t:4
                });
            }
        }

        // Orbiting Christmas stars

        for(let i=0;i<p.orbit&&e.star<=0;i++){
            let [sx,sy]=star(i);

            if(H(e.x-sx,e.y-sy)<e.r+5){
                damage(e,p.atk*.8);
                e.star=.23;
            }
        }
    }

    // Automatic shooting

    if(target&&p.cd<=0){
        p.cd=1/p.rate;

        beep(420,.035);

        p.face=target.x<p.x?-1:1;

        for(let i=0;i<p.count;i++){
            let a=
                Math.atan2(target.y-p.y,target.x-p.x)+
                (i%2?1:-1)*Math.ceil(i/2)*.14;

            shots.push({
                x:p.x,
                y:p.y,

                vx:260*Math.cos(a),
                vy:260*Math.sin(a),

                t:1.3,
                hit:new Set(),
                power:p.atk
            });
        }
    }

    // Bullet collisions

    for(let s of shots){
        s.x+=s.vx*dt;
        s.y+=s.vy*dt;
        s.t-=dt;

        if(s.bad){
            if(H(s.x-p.x,s.y-p.y)<8){
                hurt(12);
                s.t=0;
            }

        }else{
            for(let e of enemies){
                if(
                    e.hp>0&&
                    !s.hit.has(e)&&
                    H(s.x-e.x,s.y-e.y)<e.r+3
                ){
                    damage(e,s.power);
                    s.hit.add(e);

                    if(s.hit.size>p.pierce){
                        s.t=0;
                        break;
                    }
                }
            }
        }
    }

    enemies=enemies.filter(e=>e.hp>0);
    shots=shots.filter(s=>s.t>0);

    fx=fx.filter(f=>{
        f.y-=dt*33;
        return (f.t-=dt)>0;
    });

    // Item magnet

    loot=loot.filter(l=>{
        let dx=p.x-l.x;
        let dy=p.y-l.y;
        let d=H(dx,dy);

        if(d<10||boss?.hp<=0){
            collect(l);
            return false;
        }

        if(d<p.mag){
            l.x+=dx/d*dt*235;
            l.y+=dy/d*dt*235;
        }

        return d<700;
    });

    // Death

    if(p.hp<=0){
        return end();
    }

    // Stage clear

    if(boss?.hp<=0){
        cleared=true;
        p.gold+=35;
        beep(980,.3);
    }

    if(cleared||p.xp>=need()){
        progress();
    }
}

// ==========================================
// HEALTH AND EXPERIENCE BARS
// ==========================================

function bar(x,y,w,h,q,k){
    q=Math.max(0,Math.min(1,q));

    box(x-1,y-1,w+2,h+2,ink);
    box(x,y,w,h,'#3c4164');
    box(x,y,w*q,h,k);
    box(x,y,w*q,1,'#ffffff70');
}

// ==========================================
// GAME RENDERING
// ==========================================

function draw(){
    let j=(stage-1)%5;

    let X=240-Math.round(p.x);
    let Y=135-Math.round(p.y);

    box(
        0,0,480,270,
        [
            '#324b71',
            '#58364f',
            '#433768',
            '#1c5266',
            '#573441'
        ][j]
    );

    c.save();
    c.translate(X,Y);

    // Infinite terrain

    for(
        let i=Math.floor(-X/48)-1;
        i<=(520-X)/48;
        i++
    ){
        for(
            let k=Math.floor(-Y/48)-1;
            k<=(320-Y)/48;
            k++
        ){
            let h=hash(i,k);
            let x=i*48+h*25;
            let y=k*48+hash(k,i)*28;

            box(x,y,15,3,'#abcaff25');
            box(x+6,y+4,16,2,'#07112d44');
            box(x-8,y-10,3,2,'#e1ffff4a');

            c.globalAlpha=.57;

            if(h<.13){
                tree(x,y,1);

            }else if(h>.91){

                if(j===1){
                    // Candy cane

                    box(x,y-20,4,20,white);

                    for(let l=0;l<4;l++){
                        box(x,y-l*5,4,2,red);
                    }

                    box(x,y-21,10,4,white);
                    box(x+8,y-21,3,9,red);

                }else if(j===4){
                    // Fire torch

                    box(x,y-12,6,13,ink);
                    dot(x+3,y-14,5,red);
                    dot(x+3,y-16,3,gold);

                }else{
                    // Ice crystals

                    for(let l=0;l<3;l++){
                        let a=6+hash(l,i)*15;

                        box(
                            x+l*5,y-a,4,a,
                            j===2?'#ce98ff':ice
                        );

                        box(x+l*5,y-a,2,a,white);
                    }
                }
            }

            c.globalAlpha=1;
        }
    }

    // Dropped items

    for(let l of loot){
        if(l.type===2){
            sprite(gift,l.x-3,l.y-3);

        }else if(l.type){
            dot(l.x,l.y,4,'#984923');
            dot(l.x,l.y,3,gold);
            box(l.x-1,l.y-2,1,3,white);

        }else{
            box(l.x-3,l.y-1,6,3,'#149afe');
            box(l.x-1,l.y-3,3,7,ice);
            box(l.x,l.y-2,1,2,white);
        }
    }

    // Enemies

    for(let e of enemies){
        let a=[thief,brute,bat,demon][e.type];
        let z=[1,1.5,1,3][e.type];

        box(
            e.x-e.r,
            e.y+e.r-1,
            e.r*2,
            3,
            '#090c2566'
        );

        sprite(
            a,
            e.x-a[0].length*z/2,
            e.y-a.length*z/2+
            Math.sin(time*10+e.x*.2),
            z
        );

        if(e.type===0){
            sprite(gift,e.x+3,e.y-1);
        }

        if(e.hit>0){
            box(
                e.x-e.r,
                e.y-e.r,
                e.r*2,
                e.r*2,
                '#ffffff88'
            );
        }
    }

    // Bullets

    for(let s of shots){
        dot(
            s.x,s.y,
            s.bad?4:3,
            s.bad?red:'#42d2ff'
        );

        dot(s.x,s.y,2,s.bad?gold:white);
    }

    // Christmas star skill

    for(let i=0;i<p.orbit;i++){
        let [x,y]=star(i);
        label('★',x,y+5,gold,14,'center');
    }

    c.restore();

    // Player

    if(p.inv<=0||Math.floor(time*12)%2){
        box(229,146,22,4,'#07091788');

        sprite(santa,231,122);

        sprite(
            gun.map(r=>
                p.face===1?r:[...r].reverse().join('')
            ),
            p.face===1?240:222,
            136
        );
    }

    // Floating damage numbers

    for(let f of fx){
        label(
            f.v,
            f.x+X,
            f.y+Y,
            f.k,
            8,
            'center'
        );
    }

    snow(time,60);

    // Mobile joystick

    if(joy){
        let a=480/canvas.clientWidth;

        let m=Math.max(
            1,
            H(joy.dx,joy.dy)*a/17
        );

        dot(
            joy.x*a,
            joy.y*a,
            21,
            '#ffffff22'
        );

        dot(
            (joy.x+joy.dx/m)*a,
            (joy.y+joy.dy/m)*a,
            8,
            '#ffffff99'
        );
    }

    // Player HUD

    box(6,6,118,31,'#080e25e6');

    label(
        'HP '+Math.ceil(p.hp)+'/'+p.max,
        10,16
    );

    label(
        'LV '+p.lv,
        118,16,ice,8,'right'
    );

    bar(10,19,109,6,p.hp/p.max,red);
    bar(10,29,109,4,p.xp/need(),ice);

    label('G '+p.gold,10,48,gold,9);
    label('KILLS '+kills,57,48);

    // Stage information

    box(174,6,132,24,'#080e25dc');

    label(
        'STAGE '+stage+' / '+worlds[j],
        240,16,white,8,'center'
    );

    label(
        boss?
            'BOSS / KRAMPUS':
            'BOSS IN '+Math.ceil(45-time)+'s',
        240,26,gold,8,'center'
    );

    // Boss health bar

    if(boss){
        bar(
            160,34,160,5,
            Math.max(0,boss.hp)/boss.max,
            red
        );

        if(
            Math.abs(boss.x-p.x)>225||
            Math.abs(boss.y-p.y)>120
        ){
            label(
                'BOSS',
                Math.max(20,Math.min(460,boss.x+X)),
                Math.max(61,Math.min(260,boss.y+Y)),
                red,9,'center'
            );
        }
    }

    // Stage introduction

    if(time<3){
        label(
            'STAGE '+stage+' • '+worlds[j],
            240,92,white,13,'center'
        );
    }

    if(stage===1&&time<6){
        label(
            'WASD / DRAG TO MOVE • AUTO FIRE',
            240,255,white,9,'center'
        );
    }
}

// ==========================================
// MAIN GAME LOOP
// ==========================================

let prev=0;

function loop(t){
    let dt=Math.min(.05,(t-prev)/1000);

    prev=t;

    if(mode==='title'||mode==='help'){
        title(t/1000);

    }else{
        while(dt>0&&mode==='play'){
            let d=Math.min(dt,1/60);

            update(d);
            dt-=d;
        }

        draw();
    }

    requestAnimationFrame(loop);
}

home();
requestAnimationFrame(loop);
