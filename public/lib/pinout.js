// Garden_U V37.2: схема ESP32-S3 і підключення GPIO з живим станом (спільна з прошивкою).
const C={water:'#2f9bff',reed:'#a66bff',rain:'#22b8cf',light:'#f5b400',gate:'#19c46a',boiler:'#ff5b65',trafo:'#ff8a1f',ds:'#14b8a6',rf:'#e05ad8',pwr:'#8a9a90'};
const N={water:'Полив',reed:'Геркони',rain:'Дощ',light:'Світло',gate:'Ворота',boiler:'Котел',trafo:'Трансформатор 24V',ds:'DS18B20',rf:'Приймач 433 МГц'};
const L=['3V3','3V3','RST','4','5','6','7','15','16','17','18','8','3','46','9','10','11','12','13','14','5V','GND'];
const R=['GND','43','44','1','2','42','41','40','39','38','37','36','35','0','45','48','47','21','20','19','GND','GND'];
const U={'4':['water','💧 Полив · зона 1','реле · LOW','z1'],'5':['water','💧 Полив · зона 2','реле · LOW','z2'],'6':['water','💧 Полив · зона 3','реле · LOW','z3'],'7':['water','💧 Полив · зона 4','реле · LOW','z4'],
'15':['reed','🧲 Заїзд · «відкрито»','вхід → GND','r0o'],'16':['reed','🧲 Заїзд · «закрито»','вхід → GND','r0c'],'17':['reed','🧲 Гараж · «відкрито»','вхід → GND','r1o'],'18':['reed','🧲 Гараж · «закрито»','вхід → GND','r1c'],
'8':['rain','🌧️ Датчик дощу','вхід · LOW = дощ','rain'],'9':['light','💡 Світло 1','реле · LOW','light'],'10':['gate','🚪 Ворота заїзд','реле · імпульс','g0'],'11':['gate','🏠 Ворота гараж','реле · імпульс','g1'],
'12':['boiler','🔥 Котел','реле · LOW','boiler'],'13':['trafo','⚡ Трансформатор 24V','220V · авто','trafo'],'14':['ds','🌡️ DS18B20','1-Wire · 4,7 кОм','ds']};
const RU={'47':['rf','📡 433 МГц','DATA · RXB6','rf']};
const P={'3V3':'Живлення 3,3V · датчики','5V':'Живлення 5V · блок реле','GND':'GND · спільний мінус'};
const RN={'GND':['GND',0],'43':['UART TX · Serial',0],'44':['UART RX · Serial',0],'0':['BOOT · strapping',0],'45':['strapping',0],'38':['RGB LED*',0],'48':['RGB LED*',0],'37':['PSRAM',0],'36':['PSRAM',0],'35':['PSRAM',0],'20':['USB D+',0],'19':['USB D−',0]};
const ns='http://www.w3.org/2000/svg';
function el(t,a,p,txt){const e=document.createElementNS(ns,t);for(const k in a)if(a[k]!=null)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;if(p)p.appendChild(e);return e;}
const y=k=>96+k*24,XL=310,XR=434;
function build(){const s=document.getElementById('pinSvg');if(!s||s.dataset.built)return;s.dataset.built='1';
 const d=el('defs',{},s);const g1=el('linearGradient',{id:'pcb',x1:0,y1:0,x2:0,y2:1},d);el('stop',{offset:0,'stop-color':'#173326'},g1);el('stop',{offset:1,'stop-color':'#0c1f16'},g1);
 const g2=el('linearGradient',{id:'shield',x1:0,y1:0,x2:1,y2:1},d);el('stop',{offset:0,'stop-color':'#e9eef0'},g2);el('stop',{offset:1,'stop-color':'#9fa9ad'},g2);
 // board
 el('rect',{x:296,y:22,width:152,height:636,rx:14,fill:'url(#pcb)',stroke:'#2c5a40','stroke-width':2},s);
 el('rect',{x:300,y:26,width:144,height:628,rx:11,fill:'none',stroke:'rgba(255,255,255,.05)'},s);
 // module + antenna
 el('rect',{x:342,y:32,width:60,height:180,rx:4,fill:'#0d1612',stroke:'#3d4a44'},s);
 el('path',{d:'M350 44h44M350 44v10h8v-10M366 44v10h8v-10M382 44v10h8v-10',stroke:'#c9a227','stroke-width':2,fill:'none'},s);
 el('rect',{x:346,y:66,width:52,height:140,rx:3,fill:'url(#shield)'},s);
 const t1=el('text',{x:372,y:136,'text-anchor':'middle',transform:'rotate(-90 372 136)','font-size':10,'font-weight':800,fill:'#33403a'},s,'ESP32-S3-WROOM-1');
 el('text',{x:384,y:136,'text-anchor':'middle',transform:'rotate(-90 384 136)','font-size':9,fill:'#55625b'},s,'N16R8 · 16 MB / 8 MB');
 // chips, LED, buttons, USB
 el('rect',{x:352,y:236,width:40,height:40,rx:4,fill:'#111a16',stroke:'#2b3a33'},s);el('text',{x:372,y:260,'text-anchor':'middle','font-size':7.5,fill:'#6f8277'},s,'CP2102');
 el('circle',{cx:372,cy:304,r:6,fill:'#1d2b24',stroke:'#3b4a42'},s);el('circle',{cx:372,cy:304,r:3,fill:'#ff4fd8',opacity:.85},s);el('text',{x:372,y:322,'text-anchor':'middle','font-size':7.5,fill:'#6f8277'},s,'RGB');
 [['BOOT',350],['RST',394]].forEach(([n,x])=>{el('rect',{x:x-11,y:560,width:22,height:16,rx:3,fill:'#202c26',stroke:'#3d4c44'},s);el('circle',{cx:x,cy:568,r:4.5,fill:'#c9ced0'},s);el('text',{x,y:590,'text-anchor':'middle','font-size':7.5,fill:'#8aa094'},s,n);});
 [['UART',336],['USB',408]].forEach(([n,x])=>{el('rect',{x:x-18,y:624,width:36,height:30,rx:6,fill:'#b8c0c4',stroke:'#7d878b'},s);el('rect',{x:x-11,y:633,width:22,height:8,rx:4,fill:'#4a5357'},s);el('text',{x,y:618,'text-anchor':'middle','font-size':7.5,fill:'#8aa094'},s,n);});
 el('text',{x:372,y:540,'text-anchor':'middle','font-size':9,'font-weight':800,fill:'#7fb495'},s,'DevKitC-1');
 // left header
 L.forEach((p,k)=>{const yy=y(k),u=U[p],c=u?C[u[0]]:(P[p]?C.pwr:'#4b5a52');
  if(u){const gr=el('g',{id:'pin_'+u[3]},s);
   el('path',{class:'wire',d:`M250 ${yy}H${XL-7}`,stroke:c},gr);
   el('rect',{x:6,y:yy-10.5,width:244,height:21,rx:10.5,fill:c,'fill-opacity':.14,stroke:c,'stroke-opacity':.75},gr);
   el('circle',{class:'dot',cx:19,cy:yy,r:4.5,fill:'#5d6b63',style:'color:'+c},gr);
   el('text',{class:'lbl',x:30,y:yy+4.3},gr,u[1]);
   el('text',{class:'sub',x:244,y:yy+3.6,'text-anchor':'end'},gr,u[2]);
  }else if(P[p]){el('path',{class:'wire',d:`M250 ${yy}H${XL-7}`,stroke:c,'stroke-dasharray':'3 4'},s);
   el('text',{class:'sub',x:244,y:yy+3.6,'text-anchor':'end'},s,P[p]);}
  else{el('text',{class:'sub',x:290,y:yy+3.6,'text-anchor':'end',opacity:.8},s,p==='RST'?'кнопка RST':'strapping · не використ.');}
  el('circle',{cx:XL,cy:yy,r:6.2,fill:'#0b1510',stroke:u?c:'#c9a227','stroke-width':u?2.6:1.6},s);
  el('circle',{cx:XL,cy:yy,r:2.4,fill:u?c:'#c9a227'},s);
  el('text',{class:'pn',x:XL+11,y:yy+3.4},s,/^\d+$/.test(p)?p:p);
 });
 // right header
 R.forEach((p,k)=>{const yy=y(k),ru=RU[p];
  if(ru){const c=C[ru[0]],gr=el('g',{id:'pin_'+ru[3]},s);
   el('path',{class:'wire',d:`M${XR+7} ${yy}H452`,stroke:c},gr);
   el('rect',{x:452,y:yy-10.5,width:104,height:21,rx:10.5,fill:c,'fill-opacity':.14,stroke:c,'stroke-opacity':.75},gr);
   el('circle',{class:'dot',cx:465,cy:yy,r:4.5,fill:'#5d6b63',style:'color:'+c},gr);
   el('text',{class:'lbl',x:476,y:yy+4.3},gr,ru[1]);
   el('circle',{cx:XR,cy:yy,r:6.2,fill:'#0b1510',stroke:c,'stroke-width':2.6},s);
   el('circle',{cx:XR,cy:yy,r:2.4,fill:c},s);
   el('text',{class:'pn',x:XR-11,y:yy+3.4,'text-anchor':'end'},s,p);return;}
  const info=RN[p],free=!info;
  el('circle',{cx:XR,cy:yy,r:6.2,fill:'#0b1510',stroke:free?'#17c45e':'#c9a227','stroke-width':free?1.8:1.6,'stroke-dasharray':free?'2.5 2':null},s);
  el('circle',{cx:XR,cy:yy,r:2.4,fill:free?'#17c45e':'#c9a227',opacity:free?.7:1},s);
  el('text',{class:'pn',x:XR-11,y:yy+3.4,'text-anchor':'end'},s,p);
  el('text',{class:'rp'+(free?' free':''),x:452,y:yy+3.6},s,free?'● вільний':info[0]);
 });
 // legend
 const lg=document.getElementById('pinLegend');if(lg){lg.innerHTML=Object.keys(N).map(k=>`<span><b style="background:${C[k]}"></b>${N[k]}</span>`).join('')+'<span><b style="border:2px dashed #17c45e;width:9px;height:9px"></b>вільний GPIO</span>';}
}
function setOn(id,on){const g=document.getElementById('pin_'+id);if(!g)return;g.classList.toggle('on',!!on);const d=g.querySelector('.dot');if(d)d.setAttribute('fill',on?getComputedStyle(d).color:'#5d6b63');}
export function paintPinout(d){build();if(!d)return;
 const zones=[0,1,2,3].map(i=>!!d.watering&&(d.watering_simultaneous||d.watering_zone===i+1));
 zones.forEach((on,i)=>setOn('z'+(i+1),on));
 setOn('light',d.lights&&d.lights[0]);setOn('boiler',d.boiler_on);setOn('trafo',d.transformer_on);setOn('rain',d.rain);
 const gs=d.gates||[];[0,1].forEach(i=>{const g=gs[i]||{};setOn('g'+i,g.relay_active);const w=g.reeds_enabled&&g.sensor_source!=='rf433';setOn('r'+i+'o',w&&g.state===1);setOn('r'+i+'c',w&&g.state===0);});
 setOn('rf',d.rf433_last_s!=null&&d.rf433_last_s>=0&&d.rf433_last_s<5);
 setOn('ds',d.ds18b20_temperature!=null);
 const chips=[['💧 Полив',zones.some(Boolean)],['⚡ Трансформатор',d.transformer_on],['🔥 Котел',d.boiler_on],['💡 Світло',d.lights&&d.lights[0]],['🌧️ Дощ',d.rain],['🚪 '+((gs[0]||{}).name||'Заїзд'),(gs[0]||{}).relay_active],['🏠 '+((gs[1]||{}).name||'Гараж'),(gs[1]||{}).relay_active]];
 const lv=document.getElementById('pinLive');if(lv)lv.replaceChildren(...chips.map(([t,on])=>{const c=document.createElement('span');c.className='pinChip'+(on?' on':'');c.append(document.createElement('i'),document.createTextNode(String(t)));return c;}));
};
