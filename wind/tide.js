(function(x,L){"use strict";const b=L();typeof module=="object"&&module.exports?module.exports=b:x.TideEngine=b})(typeof globalThis<"u"?globalThis:this,function(){"use strict";const x=Object.freeze(["U","R","D","L","."]),L=Object.freeze({U:[0,-1],R:[1,0],D:[0,1],L:[-1,0],".":[0,0]}),b=Object.freeze({U:"up",R:"right",D:"down",L:"left",".":"hold"}),B=Object.freeze({U:0,R:1,D:2,L:3,".":4});function R(p){const r=p.map.length;if(r<3||r>6||p.map.some(g=>g.length!==r))throw new Error("Use a square chart with 3 to 6 cells on each side.");const c=p.map.join("");if(/[^.ABab#*=]/.test(c))throw new Error("Unknown chart symbol.");for(const g of"ABab")if(c.split(g).length!==2)throw new Error("Every chart needs exactly one "+g+".");const k=[],v=[],A=[],O=Array(c.length).fill(0);for(let g=0;g<c.length;g++)c[g]==="*"&&(O[g]=1<<k.length,k.push(g)),c[g]==="="&&v.push(g),c[g]==="#"&&A.push(g);if(k.length>4||v.length&&!k.length)throw new Error("Invalid stars or gates.");const z=(1<<k.length)-1,I=[!1,!0].map(g=>c.split("").map((m,U)=>x.map(E=>{const[$,Y]=L[E],P=U%r+$,_=Math.floor(U/r)+Y,W=P+r*_;return P<0||P>=r||_<0||_>=r||c[W]==="#"||!g&&c[W]==="="?U:W})));return{...p,n:r,tiles:c,stars:k,bits:O,gates:v,reefs:A,all:z,steps:I,homeA:c.indexOf("a"),homeB:c.indexOf("b"),start:{a:c.indexOf("A"),b:c.indexOf("B"),last:".",lights:0}}}function D(p,r){return r.a===p.homeA&&r.b===p.homeB&&r.lights===p.all}function u(p,r,c){if(!x.includes(c))throw new Error("Invalid wind.");const k=p.steps[+(r.lights===p.all)];let v=k[r.a][B[c]],A=k[r.b][B[r.last]];const O=v===A||v===r.b&&A===r.a;O&&(v=r.a,A=r.b);const z=r.lights|p.bits[v]|p.bits[A],I=v!==r.a||A!==r.b||c!==r.last;return{next:{a:v,b:A,last:c,lights:z},changed:I,collision:O,goldBlocked:v===r.a&&c!==".",blueBlocked:A===r.b&&r.last!=="."}}function a(p,r){const c=p.tiles.length;return((r.lights*5+B[r.last])*c+r.a)*c+r.b}function l(p,r=p.start){if(D(p,r))return"";const c=new Set([a(p,r)]),k=[{s:r,path:""}];for(let v=0;v<k.length;++v){const{s:A,path:O}=k[v];for(const z of[".","U","R","D","L"]){const I=u(p,A,z);if(!I.changed)continue;const g=I.next,m=a(p,g);if(!c.has(m)){if(D(p,g))return O+z;c.add(m),k.push({s:g,path:O+z})}}}return null}function T(p,r){if(typeof r!="string")throw new Error("Invalid route.");const c=[p.start];for(const k of r){const v=c[c.length-1];if(D(p,v))throw new Error("Extra wind after docking.");const{next:A,changed:O}=u(p,v,k);if(!O)throw new Error("Empty turn in route.");c.push(A)}return c}return Object.freeze({moves:x,directions:L,names:b,chart:R,solved:D,steer:u,key:a,solve:l,replay:T})}),(function(x){"use strict";const L={demo:!0,entries:[{title:"First Light",note:"Two lanterns wake in the dark.",map:[".#...",".a..#","...b.","#A...","..#B."]},{title:"The Breakwater",note:"The wind carries over stone.",map:["..#..","A.a#.","...b.","B..#.",".#..."]},{title:"A Fallen Star",note:"A little piece of sky comes home.",map:["A.#..",".*.#.","B#...","..a.#","...b."]}]};typeof module=="object"&&module.exports?module.exports=L:x.TideBook=L})(typeof globalThis<"u"?globalThis:this),(function(x,L){"use strict";typeof module=="object"&&module.exports?module.exports=L(require("./engine.js")):x.TideLog=L(x.TideEngine)})(typeof globalThis<"u"?globalThis:this,function(x){"use strict";function L(b,B,R){const D="one-wind-behind."+(B?"demo":"voyage")+".v1",u={selected:0,paths:b.map(()=>""),best:b.map(()=>null)},a=g=>Number.isInteger(g)&&g>=0&&g<b.length,l=()=>x.replay(b[u.selected],u.paths[u.selected]);let T=!0;try{const g=R().getItem(D),m=g&&JSON.parse(g);m&&a(m.selected)&&(u.selected=m.selected),m&&b.forEach((U,E)=>{for(const $ of["paths","best"]){const Y=Array.isArray(m[$])&&m[$][E];if(!(typeof Y!="string"||Y.length>8192))try{const P=x.replay(U,Y);$==="paths"&&(u.paths[E]=Y),x.solved(U,P[P.length-1])&&(u.best[E]===null||Y.length<u.best[E].length)&&(u.best[E]=Y)}catch{}}})}catch{T=!1}function p(){try{R().setItem(D,JSON.stringify(u)),T=!0}catch{T=!1}}let r=l();const c=()=>r[r.length-1],k=()=>u.paths[u.selected],v=g=>u.best[g]===null?null:u.best[g].length;function A(g){if(!a(g))throw new RangeError("Unknown crossing.");u.selected=g,r=l(),p()}function O(g){const m=u.selected,U=b[m];if(x.solved(U,c()))return null;const E=x.steer(U,c(),g);return E.changed&&(u.paths[m]+=g,r.push(E.next),x.solved(U,c())&&(u.best[m]===null||k().length<v(m))&&(u.best[m]=k()),p()),E}function z(){return r.length===1?!1:(r.pop(),u.paths[u.selected]=k().slice(0,-1),p(),!0)}function I(){u.paths[u.selected]="",r=[b[u.selected].start],p()}return{current:()=>u.selected,state:c,route:k,select:A,play:O,undo:z,restart:I,best:v,done:()=>u.best.filter(Boolean).length,persistent:()=>T}}return Object.freeze({open:L})}),(function(x){"use strict";const L=(s,e)=>Array.from({length:s},(d,f)=>e(f)).join(""),b=s=>Math.round(s*10)/10,B=(s,e)=>b(s)+" "+b(e);function R(s){let e=s>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function D(s,e,d,f="#fff2c4"){return`<path transform="translate(${B(s,e)}) scale(${b(d)})"
       d="M0-1Q.1-.12.78 0Q.1.11 0 1Q-.1.11-.78 0Q-.1-.12 0-1" fill="${f}"/>`}function u(s,e,d='x1="0" x2="0" y1="0" y2="1"',f="linearGradient"){return`<${f} id="${s}" ${d}>${e.map(([S,q,H=1])=>`<stop offset="${S}" stop-color="${q}" stop-opacity="${H}"/>`).join("")}</${f}>`}const a=(s,e,d="")=>u(s,e,d,"radialGradient"),l=(s,e,d=1)=>a(s,[[0,e,d],[.44,e,d*.38],[1,e,0]]);function T(s,e,d,f){return`<g fill="${f}" transform="translate(${B(s,e)}) scale(${d/100})">
      <path d="M-2 1L-1-52H1L2 1Z"/>
      <path d="M0-100L-6-77L-4-77L-11-57L-6-58L-14-42L-10-43L-19-26L-13-27L-23-9Q-9-11 0-15Q10-9 21-8L13-23L18-22L9-43L14-41L7-57L10-56L4-76L6-75Z"/>
    </g>`}function p(s=0){const e=R(76255),d=[["#081530","#173861","#33859b","#81bec1","#0d3d5a","#091a35"],["#091a35","#185168","#299c99","#d0d5a1","#0c4357","#081c32"],["#130f32","#413e79","#7c779d","#edb68e","#21365b","#0e1934"],["#0b1a36","#373963","#ae7184","#f8bd89","#163954","#0b1833"],["#0a1b39","#354777","#bf747f","#ffd898","#234464","#101b35"],["#162445","#455b82","#d48f80","#f9dcae","#25495c","#102038"]][Math.min(s,5)],[f,S,q,H,Z,j]=d;let N="",F="",K="",C="",G="";for(let h=0;h<325;h++){const t=e()*1600,o=e()*450,n=e();N+=n<.916?`<circle cx="${b(t)}" cy="${b(o)}" r="${b(.45+e()*1.3)}"
          fill="${h%7===0?"#f9d596":"#defff6"}" opacity="${b(.2+e()*.7)}"/>`:`<g class="twinkle" style="animation-delay:-${b(e()*5)}s">${D(t,o,3+e()*5)}</g>`}for(let h=0;h<16;h++){const t=e()*1830-200,o=140+e()*340,n=.43+e()*1.55;K+=`<g transform="translate(${B(t,o)}) scale(${n} ${b(.2+e()*.84)})" fill="${H}" opacity="${.04+e()*.14}">
        <path d="M0 11Q16 1 60 2Q85-25 123-19Q134-60 198-56Q224-52 232-30Q269-33 278-12Q315-11 337 7L463 14L267 13L221 11L129 14Z"/>
        <path d="M18 24L205 19L262 22L123 25ZM277 19L391 18L365 21Z"/></g>`}for(let h=0;h<4;h++){let t="M-50 625";const o=["#456385","#264d70","#1b3858","#122c4a"][h],n=[];for(let i=-1;i<45;i++){const M=39*i,w=Math.exp(-((M-1325)**2)/49e3),y=315+h*62+w*135+Math.sin(i*.67+h*3)*42+e()*46;t+="L"+B(M,y),n.push([M,y])}if(F+=`<path d="${t}V625Z" fill="${o}" opacity="${.48+h*.13}"/>`,h>1)for(let i=0;i<n.length-1;i++){const[M,w]=n[i],y=n[i+1][1]-w;for(let Q=0;Q<5;Q++)F+=T(M+Q*7.8,w+y*Q/5+4,7+e()*25,o)}}for(let h=0;h<615;h++){const t=e()*1690-50,o=575+e()*440,n=.57+(o-575)/320,i=(3+e()*57)*n,M=Math.abs(t-1450)<(85+.35*(o-575))*e(),w=M?"#f9d291":h%3===0?"#051f39":"#7bd2c9";C+=`<path d="M${B(t,o)}q${B(i*.33,-e()*5)} ${B(i,0)}q${B(-i*.72,e()*3)} ${B(-i,0)}"
         fill="${w}" opacity="${.08+e()*(M?.58:.23)}"/>`}G+=`<g transform="translate(1470 468)">
      <path d="M-100 108L-85 102L-70 70L-30 55L-7 35L47 25L68 10L147 5L175 145L-84 126Z" fill="#10263c"/>
      <path d="M-89 102L-70 70L-30 55L-7 35L40 28L-15 55L-33 87L-29 62L-59 74L-77 110ZM43 56L67 20L91 12L78 45L56 69L62 42Z" fill="#345570"/>
      <path d="M-135 117Q-80 111-42 119L28 125L67 141Q-15 132-104 131L-69 125Z" fill="#94d6d0" opacity=".45"/>
      ${L(11,h=>T(37+h*11,41-h*5,52+e()*78,"#0a2133"))}
      <g transform="translate(-8 23)">
        <path d="M-13 27L-6-64L7-64L14 12L0 17Z" fill="#143346"/>
        <path d="M-12 26L-6-62L1-62L-4 20Z" fill="#c8c7a7"/>
        <path d="M-9-24L-1-30V-15L-10-9ZM-7-51L0-56V-47L-8-39Z" fill="#bb7456"/>
        <path d="M-11-63H12L10-59H-10ZM-11-76L0-86L12-76Z" fill="#142039"/>
        <path d="M-8-65V-75H9V-65Z" fill="#ffd787"/>
        <path d="M-8-76V-63M4-76V-63M8-76V-63M0-84V-90" stroke="#112f43" stroke-width="2"/>
        <path d="M-5-70L-301-112L-275-51Z" fill="url(#beam)" />
        <circle cx="-4" cy="-70" r="43" fill="url(#skyGold)"/>
        ${D(-4,-70,8)}
      </g>
      <path d="M-55 65V45L-47 38L-23 40V57Z" fill="#132c3f"/>
      <path d="M-60 47L-48 35L-29 35L-18 45L-42 46L-48 40L-54 47Z" fill="#ae6456"/>
      <path d="M-51 49H-47V57H-51ZM-39 48H-34V54H-39Z" fill="#ffc767"/>
    </g>`;for(let h=0;h<2;h++){const t=h?"#07182c":"#0a253b";G+=`<g transform="translate(${h?1600:0} ${h?835:739}) scale(${h?-1:1} 1)">
        <path d="M0-137L35-82L79-53L121-18L171 7L190 59L237 115L307 144L378 206L550 286H0Z" fill="${t}"/>
        ${L(21,o=>T(o*9,-73+o*8,e()*(206-o*7)+44,t))}
        <path d="M0-13Q73 33 92 100Q233 94 275 211L486 320H0Z" fill="#071728"/>
        ${L(17,o=>T(o*10,o*8+48,e()*180+60,"#071728"))}
      </g>`}return`<svg aria-hidden="true" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        ${u("sky",[[0,f],[.24,S],[.49,q],[.59,H],[1,j]])}
        ${u("ocean",[[0,Z],[1,j]])}
        ${u("beam",[[0,"#ffd88c",0],[1,"#ffedba",.48]],'x1="0" x2="1" y1="0" y2="0"')}
        ${a("sunshine",[[0,H,.9],[.23,H,.25],[1,H,0]])}
        ${l("skyGold","#ffbf64")}
        ${u("luna",[[0,"#fff7c9"],[1,"#efbe75"]])}
      </defs>
      <path fill="url(#sky)" d="M0 0H1600V1000H0Z"/>
      <circle cx="1478" cy="241" r="476" fill="url(#sunshine)"/>
      ${N}
      <g transform="translate(1478 241) scale(.91)">
        <circle fill="url(#sunshine)" r="158"/>
        <circle fill="none" stroke="#fff8b9" stroke-width="1.3" opacity=".17" r="97"/>
        <circle fill="none" stroke="#fff8b9" stroke-dasharray="1 7" stroke-width="2" opacity=".28" r="106"/>
        <circle r="78" fill="url(#luna)"/>
        <path d="M-67-35Q-58-52-37-51L-43-32Q-22-18-31-4Q-61-12-69-1Q-76-12-67-35M-30 58Q-19 49-13 30Q-2 33 9 29L16 42Q5 59-6 61Z" fill="#dc9e63" opacity=".14"/>
        <path d="M13-43Q20-53 36-55L46-45L31-33Z" fill="#fffad3" opacity=".38"/>
      </g>
      ${K}${F}
      <path fill="url(#ocean)" d="M0 568H1600V1000H0Z"/>
      <ellipse fill="url(#sunshine)" cx="1430" cy="570" rx="200" ry="370" opacity=".47"/>
      ${C}${G}
      <g fill="none" stroke="#112846" stroke-width="3.5" stroke-linecap="round">
        <path transform="translate(42 0)" d="M1336 301q12-3 21 5q2-9 15-12M1283 332q9-1 13 5q7-11 16-11M1396 334q8-4 15 1q6-9 16-10"/>
      </g>
    </svg>`}const r={A:{shine:"#fff8c9",high:"#ffdf77",color:"#ffb534",shade:"#d26724",dark:"#78381f",pop:"#ffe29c"},B:{shine:"#e2ffff",high:"#83f8ed",color:"#25dbdb",shade:"#168abc",dark:"#17467c",pop:"#75f5ed"}};function c(){return`<svg aria-hidden="true" width="0" height="0" class="definitions" xmlns="http://www.w3.org/2000/svg"><defs>
      ${u("brass",[[0,"#ffecb8"],[.25,"#bd8540"],[.6,"#f0bc66"],[1,"#87522a"]],'x1="0" y1="0" x2=".35" y2="1"')}
      ${u("plank",[[0,"#7e573b"],[.2,"#634331"],[1,"#281d26"]])}
      ${u("spruce",[[0,"#83c78b"],[.52,"#299485"],[1,"#11655b"]])}
      ${u("granite",[[0,"#98a8a8"],[.55,"#496780"],[1,"#263b5d"]])}
      ${u("face",[[0,"#5f8393"],[1,"#243e63"]])}
      ${u("cover",[[0,"#d0d089"],[.5,"#75b582"],[1,"#3c8674"]])}
      ${l("sparkLight","#ffd574",.86)}
      ${l("reefShine","#60dbbd",.52)}
      ${Object.keys(r).map(s=>{const e=r[s];return`
          ${u("sail"+s,[[0,e.shine],[.35,e.high],[.69,e.color],[1,e.shade]],'x1=".1" x2=".85" y1=".1" y2=".9"')}
          ${u("hull"+s,[[0,e.color],[.2,e.shade],[1,e.dark]])}
          ${l("lantern"+s,e.color,.92)}
          <g id="boat${s}">${k(s)}</g>
          <g id="tower${s}">${v(s)}</g>`}).join("")}
      ${L(5,s=>`<g id="reef${s}">${A(s)}</g>`)}
      <g id="starToken">${O()}</g>
      <g id="gateToken">${z()}</g>
      <g id="pin"><path d="M0-22L6-6L18-18L11-3L22 0L7 5L15 16L4 9L0 22L-5 8L-17 17L-9 3L-22 0L-7-5L-16-16L-4-9Z" stroke="#442926" stroke-width="1.2" fill="url(#brass)"/><circle fill="#154c59" r="6" stroke="#ffdd8c" stroke-width="1.45"/>${D(0,0,4)}</g>
    </defs></svg>`}function k(s){const e=r[s];return`<g transform="scale(${s==="A"?1:-1} 1)" stroke="#102540" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-35 12Q-12 25 42 10L31 28Q25 36 3 36L-23 34Q-29 32-35 12Z"
        fill="url(#hull${s})" stroke-width="3.8"/>
      <path d="M-32 18Q-8 24 39 16L36 20Q-6 29-31 22Z" fill="${e.shine}" stroke="none"/>
      <path d="M-23 30L27 30L20 34L-18 33Z" fill="${e.dark}" stroke="none" opacity=".78"/>
      <path d="M-26 14L-24 7H-11L-9 15" fill="#845735" stroke-width="2.5"/>
      <path d="M-7-36V16" stroke-width="4.8"/>
      <path d="M-7-37V15" stroke="#ddac69" stroke-width="2.2"/>
      <path d="M-7-43Q-14-49-31-43L-25-38L-31-32Q-21-38-7-34Z" fill="${e.color}" stroke-width="2.4"/>
      <path d="M-25-42L-9-41" stroke="${e.shine}" stroke-width="1.7"/>
      <path d="M-11-26L-34 6L-12 8Q-15-9-11-26Z" fill="${e.shine}" stroke-width="2.5"/>
      <path d="M-15-16L-28 4L-16 5L-20 1Z" fill="${e.color}" stroke="none"/>
      <path d="M-3-37Q17-25 33 5Q14 3-3 11Q4-11-3-37Z" fill="url(#sail${s})" stroke-width="3"/>
      <path d="M1-32Q13-20 22 0Q9 1 2 5Q11-9 1-32Z" fill="${e.high}" stroke="none" opacity=".42"/>
      <path d="M-1-34Q9-24 13-18" fill="none" stroke="${e.shine}" stroke-width="2"/>
      <path d="M-1 8Q14-1 30 3" fill="none" stroke="${e.shine}" stroke-width="1.8"/>
      ${s==="A"?'<circle cx="12" cy="-9" r="4.3" fill="#fff8dd" stroke="none"/><path d="M12-18V-16M12-2V0M4-9H6M18-9H20M6-15L7-14M16-5L17-4" stroke="#fff8dd" stroke-width="1.8"/>':'<path d="M13-17A7.3 7.3 0 1 0 20-8Q10-7 13-17Z" stroke="none" fill="#f8ffff"/>'}
      <path d="M-36 13Q0 20 42 9L42 13Q5 24-35 17Z" fill="${e.high}" stroke-width="2.7"/>
      <circle cx="21" cy="26" r="2.7" fill="${e.shine}" stroke-width="1.7"/>
      <circle cx="8" cy="28" r="2.6" fill="${e.shine}" stroke-width="1.6"/>
      <path d="M-43 29Q-39 27-35 30T-26 32M22 35Q28 37 37 31L43 32" stroke="#cbfff4" stroke-width="2.8" fill="none"/>
      <path d="M-26 39Q-11 35 6 39L17 38" stroke="${e.high}" opacity=".65" stroke-width="2.3" fill="none"/>
    </g>`}function v(s){const e=r[s];return`<g stroke="#122849" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="0" cy="24" rx="43" ry="19" fill="url(#lantern${s})" opacity=".7" stroke="none"/>
      <path d="M-40 24L-26 11L1 10L24 15L37 22L34 31L18 35L-16 37L-36 32Z" fill="#345166"/>
      <path d="M-34 23L-26 14L-4 10L23 15L32 23L17 28L-15 29Z" fill="#80a975" stroke="none"/>
      <path d="M-28 23L-20 15L-12 21L-16 27L-24 27ZM17 21L25 19L31 25L26 28L18 29Z" fill="#889694" stroke-width="1.8"/>
      <path d="M-14 22L-10-17H10L15 23Q1 28-14 22Z" fill="#faf4d2"/>
      <path d="M-13 15L-12 4L11-7L12 4Z" fill="${e.color}" stroke="none"/>
      <path d="M5-15L9-15L14 22L7 24Z" fill="#183b5b" opacity=".36" stroke="none"/>
      <path d="M-4 24V17Q0 12 4 17V24" fill="#193048" stroke-width="1.5"/>
      <path d="M-3-8V-4" stroke="#244057" stroke-width="4"/>
      <path d="M-15-16V-21H15V-16L10-14L-10-14Z" fill="${e.shade}" stroke-width="2.2"/>
      <path d="M-10-22V-35H10V-22Z" fill="${e.shine}" stroke-width="3"/>
      <path d="M-14-35L0-44L14-35Z" fill="${e.color}" stroke-width="2.9"/>
      <path d="M0-44V-49" stroke-width="2.3"/>
      <circle cx="0" cy="-28" r="32" fill="url(#lantern${s})" stroke="none"/>
      <path d="M-17-27L-31-25M16-28L31-30M-19-35L-27-39M20-21L28-18" fill="none" stroke="${e.high}" stroke-width="2.6"/>
      ${s==="A"?'<circle cy="-28" r="5" stroke="none" fill="#fffee4"/>':'<path d="M0-35A6.5 6.5 0 1 0 6-26Q-2-26 0-35Z" stroke="none" fill="#fff"/>'}
      <path d="M-39 31Q-31 38-19 38M-20 42Q3 38 15 41L29 37M28 34L37 32L41 29" fill="none" stroke="${e.pop}" stroke-width="2.7"/>
    </g>`}function A(s){const e=R(277+61*s),d=["M-37 6L-29-4L-28-15L-6-25L10-23L17-13L31-12L38 5L30 19L16 24L-15 23L-34 17Z","M-37 10L-30-10L-12-12L-6-25L13-23L21-10L30-5L37 12L11 24L-26 20Z","M-36 15L-32-8L-19-18L-10-14L4-31L16-23L25-10L32-11L39 10L29 22L-12 25Z","M-38 14L-29-6L-19-9L-12-22L8-22L20-8L33-6L34 17L19 23L-20 23Z","M-35 9L-31-14L-14-21L-2-14L7-22L25-12L37 3L34 16L14 26L-26 20Z"];let f="";const S=[[[-17,-3,28],[-6,-5,40],[12,2,21]],[[8,-5,41],[18,1,28],[-15,3,24]],[[-18,0,26]],[[-11,-4,36],[1,0,46],[17,3,31]],[[-15,-3,33],[13,2,30]]][s];for(const[q,H,Z]of S)f+=T(q+1.5,H+2,Z+1,"#08343e")+T(q,H,Z,"url(#spruce)"),f+=`<path d="M${B(q,H-Z+5)}l-3 12l2-1l-4 8" fill="none" stroke="#b1d582" stroke-width="1.25" opacity=".82"/>`;return`<g transform="scale(${s%2===0?1:-1} 1)">
      <ellipse rx="55" ry="32" cy="12" fill="url(#reefShine)"/>
      <path d="M-43 11Q-45 5-35 0Q-34-10-22-10L29-7Q45-4 43 6Q54 22 32 26Q18 37-22 30Q-50 25-43 11Z" fill="#42a9a4" opacity=".42"/>
      <path d="${d[s]}" fill="url(#granite)" stroke="#0b2b43" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-32 9L-21 1L-18 11L-10 4L-2 13L19 3L24-6L33 2L33 13L20 19L16 14L13 22L2 20L-1 15L-12 20L-21 16L-23 7L-27 15Z"
        fill="#254e65" opacity=".96"/>
      <path d="M-30 1L-15-15L-5-7L-10 4ZM10-13L19-4L10 8L4 1L-1 9L-3-6L7-15Z" fill="#94a699" opacity=".81"/>
      <path d="M-27-4L-17-11L-10-6L-3-12L9-10L15-5L23-4L28 3L10 4L-4 2L-18 4L-28 2Z"
        fill="url(#cover)" stroke="#336957" stroke-width="1.4"/>
      ${f}
      <path d="M-18 20L-13 11L-4 10L-1 22L-9 25ZM18 17L22 10L32 10L38 19L32 24L20 22Z" stroke="#133d51" stroke-width="2" fill="url(#face)"/>
      <path d="M-12 11L-6 11L-4 15L-14 15ZM23 12H31L32 15L21 15Z" fill="#a4b6a2" opacity=".72"/>
      ${L(5,q=>`<circle cx="${-21+e()*42}" cy="${e()*7}" r="${1.2+e()*.65}" fill="${q%2?"#e2c274":"#a4d18c"}"/>`)}
      <g fill="none" stroke-linecap="round">
        <path d="M-43 8Q-49 22-27 26Q-13 31-7 29M6 28Q33 31 43 17" stroke="#8ae3ce" stroke-width="2.4"/>
        <path d="M-37 9L-40 15Q-39 20-31 22M-27 24L-22 25M-6 26L9 25M34 22L40 18" stroke="#e2f6d2" stroke-width="1.7"/>
        <path d="M-29 31Q-7 36 17 33M36 27L45 22" stroke="#58b9bd" stroke-width="1.6"/>
      </g>
    </g>`}function O(){return`<ellipse rx="33" ry="11" cy="13" fill="none" stroke="#72e4ca" stroke-width="1.8" stroke-dasharray="13 5"/>
      <circle cy="-6" r="51" fill="url(#sparkLight)"/>
      <path d="M0-36L8-14L31-13L14 2L19 23L0 11L-20 23L-14 1L-31-13L-8-14Z" fill="#ffb83f" stroke="#ffed97" stroke-width="3.7" stroke-linejoin="round"/>
      <path d="M0-32L0-3L-8-13L-27-12L-13 0L0-3L-6 8L-17 19L0 9L0-3L17 18L12 1L0-3L24-12L7-12Z" fill="#ffde67"/>
      <circle r="5" cy="-5" fill="#fff9c6"/>
      ${D(-31,3,6)}${D(21,-25,7)}${D(28,16,4)}`}function z(){return`<ellipse cy="13" rx="44" ry="14" fill="#071d37" opacity=".6"/>
      <g fill="url(#plank)" stroke="#0d2d44" stroke-width="2.5">
      <path d="M-39 18V-19L-33-24L-27-19V18L-32 21ZM27 18V-19L33-24L39-19V18L34 21Z"/>
      <path d="M-32-13H32V-1H-32ZM-32 5H32V16H-32Z"/>
      <path d="M-39-12H-28M28-12H40M-39 14H-28M28 14H40" stroke="#efb968" stroke-width="4"/>
      <path d="M-40 23Q-34 19-26 23M24 22Q32 19 42 22" fill="none" stroke="#a1e2dc" stroke-linecap="round"/>
      </g>
      <circle r="21" fill="#183348" stroke="url(#brass)" stroke-width="3"/>
      <path d="M0-14L4-5L14-4L7 3L8 12L0 7L-9 12L-7 3L-14-4L-4-5Z" fill="#f9c353"/> `}const I=568,g=26,m=s=>I/s.n,U=(s,e)=>[g+(e%s.n+.5)*m(s),g+(Math.floor(e/s.n)+.5)*m(s)],E=(s,e)=>"translate("+B(...U(s,e))+")",$=(s,e)=>E(s,e)+" scale("+m(s)/100+")";function Y(s){const e=L(s.n*6+1,f=>{const S=26+f*568/(s.n*6);return f===0||f===s.n*6?"":`<path d="M${b(S)} 15v${f%6===0?8:f%3===0?5:3}"/>`});return`<rect x="5" y="9" width="610" height="609" rx="43" fill="#0c1427"/>
      <rect x="6" y="5" width="608" height="609" rx="43" fill="url(#plank)" stroke="#181b28" stroke-width="5"/>
      <rect x="8" y="7" width="604" height="605" rx="42" fill="none" stroke="url(#brass)" stroke-width="4.5"/>
      <rect x="13" y="13" width="594" height="594" rx="36" fill="#123445" stroke="#18202f" stroke-width="2"/>
      <rect x="22" y="22" width="576" height="576" rx="29" fill="#603e2f" stroke="url(#brass)" stroke-width="3"/>
      ${L(4,f=>`<g transform="rotate(${90*f} 310 310)">
      <g stroke="#ebcb8e" stroke-width="1.5" opacity=".61">${e}</g>
      <path d="M8 85V45Q8 8 45 8H85L67 16L40 19L19 40L16 67Z" fill="url(#brass)"/>
      <path d="M10 61Q13 10 61 10L43 19L19 43Z" fill="#8f6038"/>
      <g transform="translate(25 25) scale(.88)"><use href="#pin"/></g>
      <path d="M287 10L310 4L333 10L310 20Z" fill="url(#brass)" stroke="#59372a" stroke-width="1.6"/>
      <path d="M302 11L310 7L318 11L310 15Z" fill="#13545a"/>
    </g>`)}`}function P(s,e){const d=m(s),f=R(1011+e*184),[S,q]=[["#136877","#103758"],["#116e74","#0a3b56"],["#255a77","#16335c"],["#316684","#19375b"],["#256f80","#143654"],["#2a7881","#103c5f"]][Math.min(5,Math.floor(e/3))],H=s.reefs.concat([s.homeA,s.homeB]),Z=L(420,()=>{const C=26+f()*568,G=26+f()*568,h=f();return`<path d="M${B(C,G)}q${B(h*6,-1.5)} ${B(11*h,0)}t${B(h*13,0)}" fill="none"
        stroke="${f()<.34?"#002542":"#81e4d4"}" stroke-width="${b(1+f()*1.4)}" opacity="${.045+f()*.115}" stroke-linecap="round"/>`}),j=H.map(C=>{const[G,h]=U(s,C);return`<g transform="translate(${B(G,h+10)}) rotate(${b(f()*60-30)})">
        <ellipse rx="${1.12*d}" ry="${d*.89}" fill="url(#reefShine)" opacity=".68"/>
        ${L(3,t=>`<ellipse rx="${d*(.44+t*.09)}" ry="${d*(.28+t*.12)}" fill="none"
         stroke="#84ded0" stroke-width="${1.2+t*.35}" stroke-dasharray="${b(f()*85+40)} ${b(f()*53+14)}" opacity="${.25-t*.053}"/>`)}
      </g>`}).join("");let N="",F="",K="";for(let C=0;C<s.tiles.length;C++){const[G,h]=U(s,C);(C%s.n+Math.floor(C/s.n))%2===0&&(N+=`<rect x="${b(G-d/2)}" y="${b(h-d/2)}"
        width="${d}" height="${d}" fill="#93ffeb" opacity=".039"/>`),s.reefs.includes(C)||(F+=`<g transform="${E(s,C)}"><circle r="3.3" fill="#8fdbd8" opacity=".51"/>
          <path d="M-7 6Q-2 4 5 6" stroke="#97e6d2" fill="none" stroke-width="1.6" opacity=".22" stroke-linecap="round"/></g>`,(C*7+e)%5===0&&(K+=`<g transform="translate(${B(G-14,h-25)}) rotate(${b(f()*250)})" fill="#002b4a" opacity=".36">
            ${L(3,t=>`<path transform="translate(${B(-t*2+f()*14,t*7)}) rotate(${b(f()*6)})" d="M0 0q6-5 13 0q-6 4-13 0l-4 3V-3Z"/>`)}
          </g>`))}for(let C=1;C<s.n;C++){const G=b(26+C*d);N+=`<path d="M26 ${G}H594 M${G} 26V594" fill="none"
        stroke="#8fdccf" stroke-opacity=".33" stroke-width="1.5" stroke-dasharray="5 6" stroke-linecap="round"/>`;for(let h=1;h<s.n;h++)N+=`<path d="M-4 0H4M0-4V4" transform="translate(${G} ${b(26+h*d)})"
        fill="none" stroke="#b4e8d3" stroke-opacity=".51" stroke-linecap="round" stroke-width="1.5"/>`}return`<defs><clipPath id="wet"><rect x="26" y="26" width="568" height="568" rx="24"/></clipPath>
      ${a("deepSea",[[0,S],[.62,S],[1,q]],'cx=".43" cy=".39" r=".79"')}
      ${a("edgeSea",[[0,"#071930",0],[.75,"#071930",0],[1,"#05182b",.44]],'cx=".5" cy=".5" r=".69"')}
      </defs>
      <g clip-path="url(#wet)">
        <rect x="26" y="26" width="568" height="568" fill="url(#deepSea)"/>
        ${j}${Z}${K}
        <rect x="26" y="26" width="568" height="568" fill="url(#edgeSea)"/>
        ${N}${F}
      </g>
      <rect x="26" y="26" width="568" height="568" rx="24" fill="none" stroke="#e8c281" stroke-width="1.9" opacity=".81"/>`}function _(s,e){const d=s.reefs.map((Z,j)=>`<g transform="${$(s,Z)}"><use href="#reef${(j*3+e)%5}"/></g>`).join(""),f=["A","B"].map(Z=>{const j=Z==="A"?s.homeA:s.homeB;return`<g transform="${$(s,j)}">
        <circle class="halo" cx="0" cy="-22" r="49" fill="url(#lantern${Z})"/>
        <g id="light${Z}" class="tower"><use href="#tower${Z}"/></g>
      </g>`}).join(""),S=s.stars.map((Z,j)=>`<g transform="${$(s,Z)}"><g id="star${j}" class="prize">
      <g class="hovering" style="animation-delay:-${.7*j}s"><use href="#starToken"/></g>
    </g></g>`).join(""),q=s.gates.map(Z=>`<g transform="${$(s,Z)}"><use class="gate" href="#gateToken"/></g>`).join(""),H=["A","B"].map(Z=>`<g id="vessel${Z}" class="vessel">${W(Z,s)}</g>`).join("");return`${Y(s)}${P(s,e)}${d}${f}${q}${S}
      <g id="wakes"></g><g id="routes" clip-path="url(#wet)"></g>${H}<g id="fx"></g>`}function W(s,e){const d=r[s];return`<g transform="scale(${m(e)/100})">
      <ellipse cy="24" rx="46" ry="19" fill="#0c2239" opacity=".57"/>
      <ellipse cy="25" rx="47" ry="18" stroke="${d.pop}" stroke-width="2.1" opacity=".52"
       fill="none" stroke-dasharray="36 21 64 13" class="ripples"/>
      <g class="mooring"><g class="sailing ${s==="A"?"gold-boat":"blue-boat"}"><use href="#boat${s}"/></g></g>
      <g class="check" transform="translate(29 -28)">
        <circle r="15" fill="${d.high}" stroke="#102945" stroke-width="2.5"/>
        <path d="M-7-1L-2 5L7-5" stroke="#102e44" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </g>
    </g>`}function st(s,e,d,f){if(e===d)return"";const[S,q]=U(s,e),[H,Z]=U(s,d),j=Math.atan2(Z-q,H-S)*180/Math.PI,N=m(s)/100;return`<g transform="${E(s,e)} rotate(${j}) scale(${N})">
      <g class="trail" fill="none" stroke="${r[f].pop}" stroke-linecap="round">
      <path d="M-15-3Q25-6 77-28M-9 5Q25 8 68 25" stroke-width="2.8" opacity=".7"/>
      <path d="M0 3Q26 1 46-6M18 7L31 8M44 10L52 15" stroke-width="3.6" stroke-dasharray="4 7" />
      </g></g>`}function ot(s,e,d="#ffe280"){return`<g transform="${$(s,e)}"><circle class="burst-ring" r="32" fill="none" stroke="${d}" stroke-width="3.4"/>
      ${L(9,f=>`<g transform="rotate(${f*40})"><g class="dust" style="animation-delay:${f%2*.055}s">${D(0,-26,f%2?6:10,d)}</g></g>`)}
    </g>`}function V(s,e,d,f,S=!1,q=!1){const H={U:0,R:90,D:180,L:270}[d];if(H===void 0)return"";const Z=r[f],[j,N]=U(s,e),F=d==="U"&&N<g+m(s)||d==="D"&&N>594-m(s)||d==="L"&&j<g+m(s)||d==="R"&&j>594-m(s);return`<g transform="${$(s,e)} rotate(${H})" opacity="${q?.79:1}">
      ${F?"":`<path d="M0-45V-73" stroke="${Z.high}" stroke-linecap="round" stroke-width="4" stroke-dasharray="2 9"/>`}
      <g transform="translate(0 ${F?-40:-56})">
        <path d="M-12 -2L0-16L12-2L6 4L0-2L-6 4Z" fill="${Z.high}" stroke="#142d44" stroke-width="2.2" stroke-linejoin="round"/>
        ${S?'<path d="M-12-18H12" stroke="#f8c983" stroke-width="4" stroke-linecap="round"/>':""}
      </g>
    </g>`}function nt(){return`<svg viewBox="0 0 220 220" aria-hidden="true">
      <circle cx="110" cy="110" r="107" fill="#072439" stroke="#846949" stroke-width="2"/>
      <circle cx="110" cy="110" r="104" fill="none" stroke="url(#brass)" stroke-width="2.4"/>
      <g stroke="#edcd94" stroke-linecap="round" stroke-width="1.1">${L(72,e=>`<path transform="rotate(${e*5} 110 110)" d="M110 8v${e%3===0?8:4}" opacity="${e%3===0?.9:.56}"/>`)}</g>
      <circle cx="110" cy="110" r="91" stroke="#b89968" stroke-width="1.7" fill="#12364b"/>
      ${L(4,e=>`<g transform="rotate(${90*e} 110 110)">
        <path d="M48 48Q110-6 172 48L137 82Q110 61 83 82Z" fill="#1a4154"/>
        <path d="M45 45L85 85" stroke="#ab976e" stroke-width="1.1"/>
        <path d="M110 19L117 58L110 72L103 58Z" fill="#37566a"/>
        <path d="M44 44L53 48L62 62L48 53Z" fill="#d8be8a"/>
      </g>`)}
      <circle cx="110" cy="110" r="39" fill="#10273a" stroke="#c9af7b" stroke-width="1.5"/>
    </svg>`}x.TideArt=Object.freeze({symbols:c,horizon:p,board:_,compass:nt,windTrail:st,burst:ot,pointer:V,coord:U,unit:m,inks:r})})(typeof globalThis<"u"?globalThis:this),(()=>{"use strict";const x=window.TideEngine,L=window.TideArt,{demo:b,entries:B}=window.TideBook,R=B.map(x.chart),D=new Map;function u(t){return D.has(t)||D.set(t,x.solve(t).length),D.get(t)}const a=window.TideLog.open(R,b,()=>window.localStorage),l=t=>document.getElementById(t),T=l("board"),p=l("sheet"),r=Object.fromEntries(Array.from(document.querySelectorAll("[data-wind]"),t=>[t.dataset.wind,t])),c=()=>R[a.current()],k=()=>x.solved(c(),a.state()),v=()=>a.route().length,A=t=>String(t).padStart(2,"0"),O=t=>t[0].toUpperCase()+t.slice(1),z=t=>'<svg aria-hidden="true"><use href="#icon-'+t+'"/></svg>',I=t=>'<svg viewBox="-52 -52 104 104" aria-hidden="true"><use href="#'+t+'"/></svg>',g={U:0,R:90,D:180,L:270},m=(t,o)=>o==="A"?t.a===c().homeA:t.b===c().homeB,U=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;let E=0,$=null,Y=-1,P=0,_=0,W=0;l("art").innerHTML=L.symbols(),l("compass").innerHTML=L.compass(),l("total").textContent=A(R.length),l("demoLabel").hidden=!b,b&&(document.title+=" · Demo");function st(t){const o=r[t];o&&(clearTimeout(o.timer),o.classList.add("pressed"),o.timer=setTimeout(()=>o.classList.remove("pressed"),145))}function ot(t){return t==="."?z("hold"):'<svg aria-hidden="true" style="transform:rotate('+g[t]+'deg)"><use href="#icon-dir"/></svg>'}function V(t,o=!1){l("note").classList.toggle("guiding",o),l("tip").textContent=t}function nt(t,o){const n=M=>"row "+(1+Math.floor(M/t.n))+", column "+(1+M%t.n),i=[t.n+" by "+t.n+". Count from the top left.","Gold at "+n(o.a)+", home at "+n(t.homeA)+".","Blue at "+n(o.b)+", home at "+n(t.homeB)+".","Blue will "+(o.last==="."?"hold":"sail "+x.names[o.last])+".","Reefs at "+t.reefs.map(n).join(", ")+"."];return o.lights!==t.all&&(i.push("Stars at "+t.stars.filter(M=>!(o.lights&t.bits[M])).map(n).join(", ")+"."),t.gates.length&&i.push("Closed gates at "+t.gates.map(n).join(", ")+".")),i.join(" ")}function s(t){const o=c(),n=a.state(),i=a.route();if($){const M=x.steer(o,n,$);let w=$==="."?"Hold Gold for one turn.":"Sail "+x.names[$]+".";M.collision?w+=" Both boats wait, but Blue remembers that wind.":M.goldBlocked?w+=" Gold stays put. Blue will copy that wind.":n.last==="."?w+=" Blue waits this turn.":M.blueBlocked?w+=" Blue cannot move this turn.":w+=" Blue sails "+x.names[n.last]+" this turn.",V(w,!0)}else t?.collision?V("Boats cannot cross or share a spot. Both wait, but Blue remembers the wind."):a.current()===0&&i===""?V("Start with Up. Blue will wait on the first turn."):a.current()===0&&i==="U"?V("Sail up again. This time both boats move."):a.current()===0&&i==="UU"?V("Tap Hold. Gold stays by its light while Blue sails up."):a.current()===1&&i==="RR"?V("Try Up. Gold stays at the reef, but Blue remembers Up."):a.current()===1&&(i==="RRU"||i==="RRUR")?V(i==="RRU"?"Now steer right. Blue will sail up.":"Hold Gold to let Blue reach its light."):t?.goldBlocked?V("Gold stayed put, but Blue will still copy that wind."):o.gates.length&&n.lights!==o.all?V("Gather every star to open the gates on the following turn."):o.stars.length&&n.lights!==o.all?V(o.stars.length===1?"Either boat can pick up the star. Then bring both home.":"Share the work. Either boat can collect a star."):m(n,"A")&&n.last!=="."?V("Hold keeps Gold in place for a turn. Blue still follows."):m(n,"B")?V("Blue will leave its light unless its next move is blocked or a hold."):a.current()===1?V("Reefs stop boats, but a blocked move still reaches Blue next turn."):a.current()===0?V("Get both boats home on the same turn. Tap Hint for a course."):o.gates.length?V("The gates are open. Bring both boats home together."):V("The boats must finish together. A reef can keep one in place.")}function e(t){const o=c(),n=a.state(),i=o.stars.filter(Q=>!(n.lights&o.bits[Q])).length,M=o.stars.length?'<span class="stars">'+z("star")+" "+(o.stars.length-i)+"/"+o.stars.length+"</span> ":"";l("mission").innerHTML=M+(k()?"Both boats are safely home.":i?"Collect "+(o.stars.length===1?"the star":"every star")+" and dock both boats.":"Sail each boat to its matching light."),l("turns").textContent=v(),l("turnLabel").textContent=v()===1?"turn":"turns",l("par").textContent="Par "+E,l("nextWind").innerHTML=k()?"Home":ot(n.last)+O(x.names[n.last]),l("undo").disabled=l("reset").disabled=!v(),l("hint").disabled=k(),l("hint").setAttribute("aria-pressed",String(!!$)),l("note").hidden=k(),l("continue").hidden=!k(),l("continue").textContent=a.done()===R.length?"View result":"Continue";const w=a.current()===0&&!$&&!k()&&(a.route()===""||a.route()==="U"?"U":a.route()==="UU"?".":null);for(const[Q,X]of Object.entries(r))X.disabled=k(),X.classList.toggle("suggest",Q===$),X.classList.toggle("prompt",Q===w);k()||s(t),l("chartDetails").textContent=nt(o,n),l("live").textContent="Turn "+v()+". "+(k()?"Both boats home.":l("chartDetails").textContent.split("Reefs at")[0]);let y="";if(!k()){const Q=$&&x.steer(o,n,$);if(n.last!=="."){const X=Q?Q.blueBlocked:o.steps[+(n.lights===o.all)][n.b][x.moves.indexOf(n.last)]===n.b;y+=L.pointer(o,n.b,n.last,"B",X,!$)}($||w)&&(y+=L.pointer(o,n.a,$||w,"A",!!($&&Q.goldBlocked)))}l("routes").innerHTML=y}function d(t,o){const n=c(),i=a.state();let M="",w="";for(const y of["A","B"]){const Q=y.toLowerCase(),[X,tt]=L.coord(n,i[Q]),J=l("vessel"+y),et=i[Q]===n.homeA||i[Q]===n.homeB;J.style.transform="translate("+X+"px,"+tt+"px)",J.classList.toggle("arrived",m(i,y)),J.querySelector(".mooring").style.transform=et?"translate(6px,13px) scale(.75)":"";const rt=y==="A"?n.homeA:n.homeB;l("light"+y).classList.toggle("occupied",rt===i.a||rt===i.b),t&&(M+=L.windTrail(n,t[Q],i[Q],y),m(i,y)&&!m(t,y)&&(w+=L.burst(n,i[Q],L.inks[y].pop)))}n.stars.forEach((y,Q)=>{const X=!!(i.lights&n.bits[y]);l("star"+Q).classList.toggle("gone",X),t&&X&&!(t.lights&n.bits[y])&&(w+=L.burst(n,y))}),T.querySelectorAll(".gate").forEach(y=>y.classList.toggle("gone",i.lights===n.all)),t&&t.lights!==n.all&&i.lights===n.all&&n.gates.forEach(y=>w+=L.burst(n,y,L.inks.B.pop)),l("wakes").innerHTML=M,l("fx").innerHTML=w,clearTimeout(_),(M||w)&&(_=setTimeout(()=>{l("wakes").replaceChildren(),l("fx").replaceChildren()},840)),e(o)}function f(t,o=!1){clearTimeout(P),j(),a.select(t),o&&k()&&a.restart();const n=c();$=null,Y!==Math.floor(t/3)&&(Y=Math.floor(t/3),l("horizon").innerHTML=L.horizon(Y)),E=u(n),l("levelNumber").textContent=A(t+1),l("heading").textContent=n.title,l("heading").classList.toggle("long",n.title.length>=13),T.setAttribute("aria-label",n.title+" — sailing chart"),T.classList.add("stationary"),T.innerHTML=L.board(n,t),d(),T.getBoundingClientRect(),T.classList.remove("stationary")}function S(t){if(p.open||k())return;$=null,st(t);const o=a.state(),n=a.play(t);if(!n.changed){e(),n.collision?V("The boats are in each other’s way. Try a different wind."):V(t==="."?"Both boats are holding. Choose a direction to sail.":"No room that way. Try another wind or use Hold.");return}d(o,n),k()&&(clearTimeout(P),P=setTimeout(()=>{k()&&!p.open&&C()},U()?130:680))}function q(){if(!v())return;clearTimeout(P);const t=a.state();a.undo(),$=null,d(t)}function H(){clearTimeout(P),j(),a.restart(),$=null,T.classList.add("stationary"),d(),T.getBoundingClientRect(),T.classList.remove("stationary")}function Z(){if(k())return;if($){$=null,e();return}const t=x.solve(c(),a.state());if(!t){V("Undo one turn or restart this crossing.");return}$=t[0],e()}function j(){p.open&&p.close()}function N(t,o){clearTimeout(P),l("sheetContent").innerHTML=t,p.open||p.showModal(),p.scrollTop=0,(l(o)||l("close")).focus({preventScroll:!0})}function F(){const t=R.some(o=>o.gates.length);N('<div class="kicker">Captain’s notes</div><h2 id="sheetTitle">How to play</h2><p>End a turn with both boats at their own lighthouses. Take as many turns as you like.</p><div class="guide"><ul><li>'+I("boatA")+"<span><strong>Gold moves now.</strong> Swipe the sea or tap the compass. Each command moves one square.</span></li><li>"+I("boatB")+'<span><strong>Blue moves one turn later.</strong> The blue arrow shows which way it will go next.</span></li><li><svg class="hold-icon" aria-hidden="true"><use href="#icon-hold"/></svg><span><strong>Hold</strong> keeps Gold still for one turn. Blue copies Hold on the following turn.</span></li><li>'+I("reef1")+"<span><strong>Reefs and edges</strong> stop a boat, but Blue still copies the command. Boats cannot swap or share a square.</span></li><li>"+I("starToken")+"<span><strong>Fallen stars</strong> can be picked up by either boat. Collect them all before finishing.</span></li>"+(t?"<li>"+I("gateToken")+"<span><strong>Gates</strong> stay shut until the turn after you collect the last star.</span></li>":"")+'</ul></div><p class="footnote">Par is the shortest possible route. Repeating a command that changes nothing costs no turn.</p><p class="footnote">Steer with arrows or WASD. Space holds. U undoes, R restarts and H toggles a hint.</p><div class="sheet-actions"><button class="primary" id="resume">Back to sea</button></div>',"close"),l("resume").onclick=j}function K(){let t="";R.forEach((o,n)=>{const i=a.best(n),M=n===a.current(),w=i!==null&&u(o)===i,y=i===null?"":", best "+i+" turns"+(w?", at par":"");t+='<button class="place'+(M?" now":"")+(i!==null?" visited":"")+'" data-index="'+n+'" aria-label="'+(n+1)+". "+o.title+y+'" title="'+o.title+y+'"'+(M?' id="now" aria-current="step"':"")+">"+A(n+1)+(w?z("star"):i!==null?'<span class="tick" aria-hidden="true">✓</span>':"")+"</button>"}),N('<div class="kicker">'+(b?"Demo chart":"The logbook")+'</div><h2 id="sheetTitle">Crossings</h2><p class="crossing-status">'+a.done()+" of "+R.length+' complete</p><div class="ports'+(b?" mini":"")+'">'+t+'</div><p class="footnote">Pick a number to sail. A gold star marks a shortest route. Finished crossings can be replayed.</p><p class="footnote">'+(a.persistent()?"Progress is saved in this browser.":"Storage is unavailable. Progress lasts for this visit only.")+'</p><div class="sheet-actions"><button class="primary" id="resume">Back to sea</button></div>',"now"),l("sheetContent").querySelectorAll("[data-index]").forEach(o=>{o.onclick=()=>f(Number(o.dataset.index),!0)}),l("resume").onclick=j}function C(){if(!k())return;const t=a.done()===R.length,o=a.current()===R.length-1,n=t?b?"Demo complete":"Home at last":"Safe in port",i=t?b?"All three demo crossings are complete.":"You brought both boats through every crossing.":c().note;let M=a.current()+1;if(!t&&(o||a.best(M)!==null))for(let w=1;w<=R.length;w++){const y=(a.current()+w)%R.length;if(a.best(y)===null){M=y;break}}N('<svg class="badge" viewBox="0 0 230 94" aria-hidden="true"><circle cx="115" cy="40" r="54" fill="url(#sparkLight)" opacity=".46"/><g transform="translate(115 37) scale(.74)"><use href="#starToken"/></g><g transform="translate(60 54) scale(.85)"><use href="#boatA"/></g><g transform="translate(170 54) scale(.85)"><use href="#boatB"/></g><path d="M18 86Q48 82 67 88T115 86T162 86T212 86" fill="none" stroke="#8fe1d7" stroke-width="2"/></svg><div class="kicker">Crossing '+A(a.current()+1)+(v()===E?" · Perfect route":"")+'</div><h2 id="sheetTitle">'+n+"</h2><p>"+i+'</p><div class="result-numbers"><span><strong>'+v()+"</strong>Turns</span><span><strong>"+E+'</strong>Par</span><span class="ideal"><strong>'+a.best(a.current())+'</strong>Best</span></div><div class="sheet-actions"><button class="subtle" id="replay">'+z("reset")+'Replay</button><button class="primary" id="onward">'+(t?"Crossings":"Next crossing")+"</button></div>","onward"),l("replay").onclick=H,l("onward").onclick=t?K:()=>f(M)}l("close").onclick=j,l("help").onclick=F,l("charts").onclick=K,l("reset").onclick=H,l("undo").onclick=q,l("hint").onclick=Z,l("continue").onclick=C,p.addEventListener("click",t=>{if(t.target!==p)return;const o=p.getBoundingClientRect();(t.clientX<o.left||t.clientX>o.right||t.clientY<o.top||t.clientY>o.bottom)&&j()}),Object.entries(r).forEach(([t,o])=>{o.addEventListener("click",()=>S(t))});let G=!1;document.addEventListener("pointerdown",()=>{G=!1},!0),document.addEventListener("keydown",t=>{if(t.key==="Tab"&&(G=!0),p.open||t.altKey||t.ctrlKey||t.metaKey||t.isComposing)return;const o=t.key.toLowerCase();if(o===" "&&G&&t.target instanceof HTMLButtonElement)return;const n={arrowup:"U",w:"U",arrowright:"R",d:"R",arrowdown:"D",s:"D",arrowleft:"L",a:"L"," ":".",".":"."}[o];!n&&!["u","z","r","h","?","l","backspace"].includes(o)||(t.preventDefault(),!(t.repeat&&(!n||performance.now()-W<205))&&(W=performance.now(),n?(G=!1,t.target instanceof HTMLButtonElement&&t.target.blur(),S(n)):o==="u"||o==="z"||o==="backspace"?q():o==="r"?H():o==="h"?Z():o==="?"?F():K()))});let h=null;T.addEventListener("pointerdown",t=>{!t.isPrimary||t.button!==0||k()||p.open||(h={x:t.clientX,y:t.clientY,id:t.pointerId},T.setPointerCapture(t.pointerId))}),T.addEventListener("pointercancel",()=>{h=null}),T.addEventListener("lostpointercapture",()=>{h=null}),T.addEventListener("pointerup",t=>{if(!h||t.pointerId!==h.id)return;const o=t.clientX-h.x,n=t.clientY-h.y;h=null;const i=T.getBoundingClientRect(),M=Math.max(13,Math.min(28,i.width*.043));if(Math.max(Math.abs(o),Math.abs(n))>=M){S(Math.abs(o)>Math.abs(n)?o>0?"R":"L":n>0?"D":"U");return}const w=c(),y=a.state(),Q=L.unit(w),X=Math.floor(((t.clientX-i.left)*620/i.width-26)/Q),tt=Math.floor(((t.clientY-i.top)*620/i.height-26)/Q),J=X-y.a%w.n,et=tt-Math.floor(y.a/w.n);X>=0&&X<w.n&&tt>=0&&tt<w.n&&Math.abs(J)+Math.abs(et)===1?S(J>0?"R":J<0?"L":et>0?"D":"U"):J===0&&et===0?S("."):V("Swipe in any direction or tap the compass. Gold leads.")}),f(a.current()),k()&&C()})();
