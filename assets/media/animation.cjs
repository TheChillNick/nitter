module.exports=t=>{
const {sin,cos,PI}=Math,a=2*PI*t,b=sin(a),c=cos(a),ink='#20213a',dark='#1a3644',rust='#bf3f34',red='#fa5a23',gold='#ffbf5b',white='#fff4d5',
each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
pair=f=>[-1,1].map(f).join(''),
g=(tr,s)=>`<g transform="${tr}">${s}</g>`,
p=(d,f)=>`<path d="${d}" fill="${f}"/>`,
e=(x,y,r,f,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}"/>`,
l=(d,w,f=ink)=>`<path d="${d}" stroke="${f}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`,
tree=(x,y,h,f)=>g(`translate(${x} ${y})scale(${h/100})`,p('M0 0L16 43 9 39 23 72 14 67 31 100H-31L-14 67 -23 72 -9 39 -16 43Z',f))
return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#f67361"/><stop offset=".52" stop-color="${gold}"/><stop offset="1" stop-color="${white}"/></linearGradient></defs>
<path fill="url(#sky)" d="M0 0H1280V720H0Z"/>
${e(640,348+12*b,334,'#ffb554')+e(640,348+12*b,284,'#ffdc81')+e(640,348+12*b,242,'#ffecaf')}
${each(9,i=>e(100+i*139+45*sin(a+i),91+(i*137)%242,95+48*cos(i),'#fff4d582',3+i%4*3))}
${pair(s=>g('translate(640 0)scale('+s+' 1)',each(3,i=>g(`translate(${420+73*i+28*s*b} ${125+30*sin(i*4+s)+8*cos(2*a+i)})`,l(`M-16 ${-7+7*sin(4*a+i)}Q-6 -6 0 3Q6 -6 16 ${-7+7*sin(4*a+i)}`,3,'#893247')))))}
${p('M0 245L119 314 255 214 483 378 850 353 1030 279 1190 192 1300 267V720H0','#ee8162')}
${p('M0 372L193 305 477 447 880 389 1160 301 1300 338V720H0','#bc5561')}
${each(3,j=>each(58,i=>{
let x=i*24-40,y=325+105*j+140*sin(x/416)+35*sin(x/74+j),h=104+j*85+(i*53%68)
return tree(x,y-h*.33,h,['#86445b','#48405a',dark][j])
})+p(`M0 ${380+j*104}Q640 ${616+j*96} 1300 ${407+j*92}V720H0`,['#86445b','#48405a',dark][j]))}
${tree(33,154,500,ink)+tree(1236,206,455,ink)+tree(115,338,365,ink)+tree(1150,302,395,ink)}
${p('M0 505Q454 690 1280 487V720H0',ink)}
${g(`rotate(${6*b} 864 620)`,p('M735 661C1097 787 1139 485 1069 337C1035 481 788 358 735 661',red)+p('M1069 337C1052 410 982 414 942 432L1021 513L1015 480L1067 545L1063 509L1095 537Q1108 416 1069 337',white))}
${p('M398 748Q434 315 640 292Q846 315 882 748',rust)+e(637,696,126,white,200)+e(640,404,186,dark,68)+e(640,389,190,'#437e7b',61)}

${g(`translate(${640+16*sin(2*a)} ${228+7*c})rotate(${4*b})`,
pair(s=>g('scale('+s+' 1)',
g(`rotate(${s*5*b} 142 -60)`,
p('M66 -61Q117 -161 215 -188Q227 -80 185 29',ink)+
p('M66 -61Q110 -137 214 -156Q215 -65 185 29',red)+
p('M107 -62Q141 -114 191 -124L165 -23','#892d44'))+
p('M-2 -111Q134 -121 196 -3L240 34L208 28L245 61L-2 154',red)+
p('M-3 99Q81 -10 210 43L233 41L213 57L245 61Q180 140 -3 157',white)+
p('M60 -33Q85 -72 110 -45Q83 -49 60 -33',gold)+
e(88,31,55,'#fff0c358')+
l('M88 -26a57 57 0 1 1-.01 0M146 24L182 6',9)+
e(88+s*(13*sin(3*a)-5),42,11,ink,17-15*Math.pow(cos(a-1),120))+
e(119,87,3,'#cf673b')+e(132,92,3,'#cf673b')+e(136,81,3,'#cf673b')+l('M49 15Q52 4 65 -3',6,white)))+
e(0,116,8,white,37)+l('M-29 20Q0 5 29 20',8)+
p('M-26 80C-40 57 40 57 26 80Q0 116 -26 80',ink)+e(-9,72,8,'#685061',3))}
${pair(s=>{
const W=324+17*s*c,H=235+8*b,
pt=(u,v)=>[u*(W-53*v),H*v-(44+15*sin(2*a+s))*u-(28+21*cos(2*a+2*s))*4*u*(1-u)+12*sin(Math.PI*v)*u].join(' '),
line=(u,v,w)=>`M${pt(u,v)} Q${pt(u+w/2,v-2*(28+21*cos(2*a+2*s))*w*w/4/H)} ${pt(u+w,v)}`,
page=line(0,0,1)+'L'+pt(1,1)+line(1,1,-1).replace(/^M[^Q]*/,'')+'Z',
f='#35616b',clr=s===1?'#c3dcd4':white
return g(`translate(640 ${427+9*sin(2*a)})scale(${s} 1)`,
g('translate(-6 12)',p(page,'#78a7a5'))+g('translate(-3 6)',p(page,white))+p(page,clr)+
l(line(.08,.091,.84),4,f)+l(line(.08,.21,.84),23,f)+l(line(.08,.32,.84),3,f)+
(s<0? p('M'+pt(.08,.39)+'L'+pt(.57,.39)+'L'+pt(.57,.73)+'L'+pt(.08,.73),'#86b7ad')+
e(...pt(.22,.51).split(' '),17,white)+
p('M'+pt(.08,.73)+'L'+pt(.25,.55)+'L'+pt(.32,.61)+'L'+pt(.45,.44)+'L'+pt(.57,.61)+'L'+pt(.57,.73),f)+
l(line(.08,.81,.49)+line(.08,.89,.35),7,f):'')+
each(3,i=>s<0&&i!==2?'':each(8,k=>l(line(.08+.295*i,.39+.073*k,.216-(k===7?.073:0)),7,f)))+
g(`translate(${pt(1,.56)})rotate(-8)`,e(-13,0,49,'#53263b',56)+each(3,i=>e(-34+8*(i-1)**2,(i-1)*25,37,ink,18))))
})}
</svg>`
}
module.exports.colors=['#20213a','#fa5a23','#ffbf5b','#fff4d5']
module.exports.alt='An orange fox in round spectacles scans a rippling newspaper as birds fly above a sunlit pine forest.'
