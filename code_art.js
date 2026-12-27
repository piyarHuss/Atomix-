/* ==========================================================
   code_art.js - Ludo Masters ke images, icons, background aur animations
   pure SVG + CSS me. Ye PNG ki jagah use hote hain (koi download nahi).
   Koi icon wapas PNG chahiye to: ART/BIG se uska naam hata do.
   ========================================================== */
(()=>{
const lg=(id,stops,x2=0,y2=1)=>`<linearGradient id="ta-${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const D=`<defs>
${lg('gold',['#fff27a','#ffc21a','#f08a00'])}${lg('wood',['#e0551c','#9e2606'])}${lg('lid',['#c83b10','#6e1703'])}
${lg('pur',['#c77bff','#7b2be0'])}${lg('dpur',['#8a3df0','#4b119f'])}${lg('red',['#ff6258','#c40f1c'])}
${lg('leaf',['#9be83a','#168a32'],1,1)}${lg('wal',['#a35cff','#4c169f'],1,1)}${lg('blue',['#63b4ff','#1256d6'])}
<radialGradient id="ta-glow"><stop offset="0" stop-color="#e9b6ff" stop-opacity=".75"/><stop offset="1" stop-color="#b56cff" stop-opacity="0"/></radialGradient>
</defs>`;
const u=id=>`url(#ta-${id})`;
const gem=(c=['#ffb3ea','#ff4fc4','#e3109b','#99006d'])=>`<g stroke="${c[3]}" stroke-width="2" stroke-linejoin="round">
<path d="M18 8H46L60 25 32 58 4 25Z" fill="${c[2]}"/><path d="M18 8H46L42 25H22Z" fill="${c[0]}"/>
<path d="M18 8 4 25H22Z" fill="${c[1]}"/><path d="M46 8 60 25H42Z" fill="${c[1]}"/>
<path d="M22 25H42L32 58Z" fill="${c[1]}"/><path d="M42 25H60L32 58Z" fill="${c[3]}" opacity=".55"/></g>
<path d="M23 12h11l-2 6h-11z" fill="#fff" opacity=".75"/>`;
const BG=['#d9f6ff','#47b9ff','#1479e8','#073f9c'];
const star=`<path d="M32 4 40.5 22 60 24.5 45.5 38 49.5 57.5 32 48 14.500 57.500 18.500 38 4 24.500 23.500 22Z" fill="${u('gold')}" stroke="#a44b00" stroke-width="3" stroke-linejoin="round"/><path d="M31 13 26 26 15 28" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>`;
const coin=(x,y,r=15)=>`<g transform="translate(${x} ${y})"><ellipse cy="${r*.22}" rx="${r}" ry="${r*.72}" fill="#b85d00"/><ellipse rx="${r}" ry="${r*.72}" fill="${u('gold')}" stroke="#a44b00" stroke-width="1.5"/><ellipse rx="${r*.62}" ry="${r*.42}" fill="none" stroke="#fff6a0" stroke-width="2"/></g>`;
const chest=`<g stroke-linejoin="round">
<path d="M26 66V34Q26 8 60 8H128Q162 8 162 34V66Z" fill="${u('lid')}" stroke="${u('gold')}" stroke-width="7"/>
<ellipse cx="94" cy="68" rx="68" ry="36" fill="#3a0b55"/>
${[[30,38,.72,-20],[65,25,.85,-5],[110,31,.78,18],[44,56,.76,8],[85,48,.9,-12],[123,54,.64,25]].map(([x,y,s,r])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${gem(BG)}</g>`).join('')}
<path d="M18 84H170V142Q170 156 154 156H34Q18 156 18 142Z" fill="${u('wood')}" stroke="#6b1a00" stroke-width="3"/>
<path d="M18 105H170M18 130H170" stroke="#7b2105" stroke-width="3" opacity=".6"/>
<path d="M13 80H175V97H13Z" fill="${u('gold')}" stroke="#a44b00" stroke-width="3"/>
<path d="M36 97V155M152 97V155" stroke="#ffc21a" stroke-width="12"/>
<rect x="72" y="82" width="44" height="48" rx="12" fill="${u('gold')}" stroke="#9a4300" stroke-width="3"/>
<circle cx="94" cy="100" r="9" fill="#5b1b00"/><path d="M90 104h8l4 19h-16z" fill="#5b1b00"/></g>`;
const svg=(vb,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${D}${body}</svg>`;
const ART={
gem:gem(),
star_featured:star,
back:`<path d="M41 12 20 32 41 52" fill="none" stroke="#3b22b8" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M41 12 20 32 41 52" fill="none" stroke="#7b35f5" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
bell:`<g fill="#e98cff" stroke="#6a1fb8" stroke-width="3" stroke-linejoin="round"><circle cx="32" cy="53" r="7"/><path d="M8 49Q16 42 16 28Q16 9 32 9T48 28Q48 42 56 49Z"/><circle cx="32" cy="8" r="5"/></g><path d="M25 19Q21 23 22 34" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
wallet_icon:`${coin(27,13,13)}${coin(42,10,13)}<rect x="4" y="15" width="54" height="46" rx="12" fill="${u('wal')}" stroke="#2f0b70" stroke-width="3"/><rect x="10" y="21" width="42" height="34" rx="8" fill="none" stroke="#c99bff" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="38" y="30" width="24" height="20" rx="9" fill="#ff5ba8" stroke="#8d1453" stroke-width="3"/><circle cx="49" cy="40" r="5" fill="${u('gold')}" stroke="#a44b00" stroke-width="1.5"/>`,
daily_gift:`<g stroke="#8a3d00" stroke-width="2.5" stroke-linejoin="round"><rect x="10" y="29" width="44" height="31" rx="6" fill="${u('gold')}"/><rect x="5" y="19" width="54" height="15" rx="6" fill="#ffd84a"/><path d="M27 19H37V60H27Z" fill="#c96a00"/><path d="M32 19C8 22 8-2 25 6Q30 9 32 19C34 9 39 6 39 6C56-2 56 22 32 19Z" fill="#e58b00"/></g>`,
tk_calendar:`<rect x="7" y="10" width="50" height="51" rx="9" fill="#fff" stroke="#8e1b25" stroke-width="2.500"/><path d="M7 27V19Q7 10 16 10H48Q57 10 57 19V27Z" fill="${u('red')}"/><path d="M20 4V17M32 4V17M44 4V17" stroke="#7d8391" stroke-width="5" stroke-linecap="round"/><path d="M19 42 28 51 47 33" fill="none" stroke="#147b12" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 42 28 51 47 33" fill="none" stroke="#4fd42c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
tk_clapper:`<rect x="6" y="27" width="53" height="34" rx="7" fill="#2b2b3b" stroke="#11111c" stroke-width="2.500"/><g transform="rotate(-18 8 24)"><rect x="6" y="9" width="54" height="15" rx="4" fill="#f4f4fa" stroke="#11111c" stroke-width="2.500"/><path d="M17 10 27 23H38L28 10ZM39 10 49 23H58V19L51 10Z" fill="#2b2b3b"/></g><rect x="17" y="35" width="31" height="20" rx="7" fill="${u('red')}" stroke="#fff" stroke-width="2"/><path d="M28 39 39 45 28 51Z" fill="#fff"/>`,
title_gamepad:`<path d="M19 15H45C59 15 65 53 53 55C45 57 42 44 36 43H28C22 44 19 57 11 55C-1 53 5 15 19 15Z" fill="${u('pur')}" stroke="#43108f" stroke-width="3" stroke-linejoin="round"/><path d="M20 22V38M12 30H28" stroke="#fff" stroke-width="6" stroke-linecap="round"/><g fill="#fff"><circle cx="45" cy="21.500" r="4"/><circle cx="45" cy="38" r="4"/><circle cx="37" cy="30" r="4"/><circle cx="52" cy="30" r="4"/></g>`,
tk_megaphone:`<path d="M18 39 25 58Q28 63 34 59L30 39Z" fill="#e47700" stroke="#8b2b00" stroke-width="2.500"/><path d="M8 25 45 6V54L8 42Q2 33 8 25Z" fill="${u('red')}" stroke="#8b1200" stroke-width="2.500" stroke-linejoin="round"/><path d="M17 22V45" stroke="#ffd22c" stroke-width="7"/><ellipse cx="46" cy="30" rx="10" ry="25" fill="${u('gold')}" stroke="#9a4300" stroke-width="2.500"/><ellipse cx="47" cy="30" rx="4" ry="12" fill="#b91919"/><path d="M57 9 63 3M59 30H64M57 50 63 57" stroke="#ff9c13" stroke-width="4" stroke-linecap="round"/>`,
tk_clipboard:`<rect x="10" y="8" width="44" height="54" rx="8" fill="${u('pur')}" stroke="#43108f" stroke-width="2.500"/><rect x="16" y="16" width="32" height="40" rx="4" fill="#fff"/><rect x="22" y="3" width="20" height="14" rx="6" fill="${u('gold')}" stroke="#9a4300" stroke-width="2"/><path d="M21 28l3 3 6-7M21 43l3 3 6-7" fill="none" stroke="#2fb312" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 29H43M35 44H43" stroke="#8d7ab8" stroke-width="4" stroke-linecap="round"/>`,
nav_community:`<g stroke="#43108f" stroke-width="2.500"><circle cx="46" cy="21" r="10" fill="#c77bff"/><path d="M31 54Q29 35 46 35T62 54Z" fill="#c77bff"/><circle cx="23" cy="19" r="13" fill="${u('pur')}"/><path d="M2 59Q0 35 23 35T44 59Z" fill="${u('pur')}"/></g>`,
tk_video:`<rect x="3" y="11" width="58" height="44" rx="13" fill="${u('red')}" stroke="#8b1200" stroke-width="2.500"/><path d="M25 21 45 33 25 45Z" fill="#fff"/>`,
tk_bonus_chest:`<g transform="scale(.34) translate(0 12)">${chest}</g>`
};
const leaf=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0Q28-34 92-5Q73-8 76 6Q61-8 56 12Q43-6 36 17Q26-2 17 17Q11 2 0 0Z" fill="${u('leaf')}" stroke="#0d6424" stroke-width="2" stroke-linejoin="round"/></g>`;
const st=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s}) translate(-32 -32)">${star}</g>`;
const sp=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10Q1.500-1.500 10 0Q1.500 1.500 0 10Q-1.500 1.500-10 0Q-1.500-1.500 0-10Z" fill="#ffe66b"/>`;
const HEADER=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 180">${D}
<ellipse cx="215" cy="70" rx="185" ry="105" fill="${u('glow')}"/>
<g fill="#fff" opacity=".07">${[-70,-42,-14,14,42,70].map(a=>`<path transform="rotate(${a} 225 165)" d="M225 165 208-30H242Z"/>`).join('')}</g>
${leaf(62,72,-125,.8)}${leaf(78,72,-70,.85)}${leaf(52,82,-168,.65)}
${leaf(310,66,-100,.75)}${leaf(318,72,-48,.7)}${leaf(320,95,15,.55)}
<g stroke="#4a0ea0" stroke-width="2.500" stroke-linejoin="round">
<path d="M322 92H356L343 116 356 140H310Z" fill="${u('dpur')}"/>
<path d="M98 72Q225 48 342 66V128Q225 108 98 134Z" fill="${u('pur')}"/></g>
<path d="M105 80Q225 58 335 73M105 125Q225 99 335 120" fill="none" stroke="#f0c6ff" stroke-width="2" opacity=".7"/>
<g transform="translate(2 34) scale(.66)">${chest}</g>
${coin(25,133)}${coin(23,122)}${coin(27,111)}${coin(116,128)}${coin(114,117)}${coin(70,146,17)}${coin(96,145,13)}
<g transform="translate(14 140) rotate(-15) scale(.56)">${gem(BG)}</g><g transform="translate(120 132) rotate(15) scale(.42)">${gem(BG)}</g>
${st(124,98,.82)}${st(324,100,.78)}
${sp(49,26,.9)}${sp(135,12,.75)}${sp(305,18,1)}${sp(342,141,.55)}${sp(250,8,.5)}
</svg>`;

/* ---------- baaki app ke icons ---------- */
const tile=(a,b,body)=>`<linearGradient id="t" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><rect x="3" y="3" width="58" height="58" rx="19" fill="url(#t)" stroke="#fff" stroke-opacity=".55" stroke-width="2.5"/><path d="M13 20Q14 10 27 9H42Q51 10 52 18Q32 12 13 20Z" fill="#fff" opacity=".28"/><g fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
const note=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect width="50" height="26" rx="4" fill="#6fbd68" stroke="#1d5b22" stroke-width="2"/><rect x="4" y="4" width="42" height="18" rx="3" fill="#b9e5a9"/><circle cx="25" cy="13" r="7.5" fill="#4c9a48"/><text x="25" y="17.5" font-size="12" font-weight="800" text-anchor="middle" fill="#fff" font-family="sans-serif">₹</text></g>`;
const cash=n=>Array.from({length:n},(_,i)=>note(7,35-i*(n>4?5:7),-9)).join('')+`<path d="M26 ${42-(n-1)*(n>4?5:7)} l11-2 4 ${20+(n-1)*(n>4?5:7)} -11 2z" fill="${u('gold')}" stroke="#9a4300" stroke-width="1.5"/>`;
const trophy=`<g stroke="#9a4300" stroke-width="2.5" stroke-linejoin="round"><path d="M16 12H4Q3 31 21 34M48 12H60Q61 31 43 34" fill="none" stroke="#e99a00" stroke-width="5"/><path d="M28 38H36V50H28Z" fill="#e99a00"/><path d="M15 5H49V21Q49 41 32 41T15 21Z" fill="${u('gold')}"/><rect x="16" y="48" width="32" height="13" rx="4" fill="${u('dpur')}" stroke="#2f0b70"/></g><g transform="translate(20 9) scale(.375)">${star}</g>`;
const crown=`<g stroke="#9a4300" stroke-width="2.5" stroke-linejoin="round"><path d="M9 51 4 15 21 31 32 7 43 31 60 15 55 51Z" fill="${u('gold')}"/><rect x="9" y="48" width="46" height="11" rx="5" fill="#f5a400"/></g><circle cx="32" cy="39" r="6" fill="#ff4fc4" stroke="#99006d" stroke-width="2"/>`;
const die=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect width="50" height="50" rx="13" fill="#fff" stroke="#5424d0" stroke-width="3.5"/><g fill="#e3242b"><circle cx="14" cy="14" r="5"/><circle cx="36" cy="14" r="5"/><circle cx="25" cy="25" r="5"/><circle cx="14" cy="36" r="5"/><circle cx="36" cy="36" r="5"/></g></g>`;
const people=ART.nav_community;
Object.assign(ART,{
 mis_gem:gem(), stat_gem:gem(), wallet_gem:gem(), mis_gems:gem(),
 back_white:`<path d="M40 12 20 32 40 52" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
 chevron:`<path d="M23 11 45 32 23 53" fill="none" stroke="#7b35f5" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
 arrow_circle:`<circle cx="32" cy="32" r="29" fill="#fff"/><path d="M17 32H45M33 18 47 32 33 46" fill="none" stroke="#6a3de8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
 hamburger:`<path d="M10 16H54M10 32H54M10 48H54" stroke="#7b35f5" stroke-width="9" stroke-linecap="round"/>`,
 cash_stack:cash(4), bcash:cash(3), pack1:cash(3), pack2:cash(4), pack3:cash(4), pack4:cash(5), pack5:cash(5), pack6:cash(6),
 stat_trophy:trophy, mis_trophy:trophy, mis_trophy_big:trophy, icon_missions:trophy, tx_mission:tile('#c46cf5','#8327c4',`<path d="M20 15H44V26Q44 39 32 39T20 26ZM32 39V49M22 50H42"/>`),
 stat_star:star, level_crown:crown, crown_corner:crown,
 mis_gamepad:ART.title_gamepad, menu_gamepad:ART.title_gamepad, nav_games:ART.title_gamepad,
 title_community:people, icon_daily:ART.daily_gift, refer:ART.daily_gift,
 icon_play:die(9,9,.9,-12), dice:die(9,9,.9,-12), banner_art:die(8,12,.82,-15)+`<g transform="translate(27 -4) rotate(18) scale(.58)">${crown}</g>`,
 icon_shop:ART.nav_store=`<path d="M3 9H14L22 43H52L59 19H18" fill="#e4c8ff" stroke="#6a1fd8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g fill="#6a1fd8"><circle cx="26" cy="54" r="6"/><circle cx="48" cy="54" r="6"/></g>`,
 nav_home:`<g stroke="#43108f" stroke-width="3" stroke-linejoin="round"><path d="M11 27V58H53V27L32 9Z" fill="#e4c8ff"/><path d="M3 32 32 5 61 32 55 39 32 18 9 39Z" fill="${u('pur')}"/><rect x="24" y="37" width="16" height="21" rx="6" fill="${u('blue')}"/></g>`,
 nav_menu:`<path d="M10 16H54M10 32H54M10 48H54" stroke="#8b3df0" stroke-width="9" stroke-linecap="round"/>`,
 stats_chart:`<g stroke="#43108f" stroke-width="2.5"><rect x="6" y="34" width="14" height="26" rx="5" fill="#ff5ba8"/><rect x="25" y="18" width="14" height="42" rx="5" fill="${u('gold')}"/><rect x="44" y="4" width="14" height="56" rx="5" fill="${u('pur')}"/></g>`,
 opp_unknown:tile('#8b4dff','#3a1590',`<path d="M23 23Q23 13 32 13T41 23Q41 29 32 34V39M32 50V51"/>`),
 verified:`<circle cx="32" cy="32" r="29" fill="${u('blue')}"/><path d="M18 33 28 43 47 23" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
 copy:`<g fill="none" stroke="#c9a6ff" stroke-width="6" stroke-linejoin="round"><rect x="21" y="21" width="36" height="38" rx="9"/><path d="M12 44Q6 43 6 36V14Q6 5 15 5H35Q43 5 44 12"/></g>`,
 edit_pencil:tile('#a45cff','#5424d0',`<path d="M17 47 20 36 41 15 49 23 28 44ZM36 20 44 28"/>`),
 row_edit:tile('#a45cff','#5424d0',`<path d="M17 47 20 36 41 15 49 23 28 44ZM36 20 44 28"/>`),
 row_avatar:tile('#ff7ac8','#d01f8a',`<circle cx="32" cy="23" r="10"/><path d="M14 51Q14 37 32 37T50 51"/>`),
 support:tile('#43c6ff','#1463d6',`<path d="M14 38V30Q14 13 32 13T50 30V38M14 34H21V46H14ZM50 34H43V46H50Z"/>`),
 about:tile('#63b4ff','#1256d6',`<path d="M32 29V48M32 16V17"/>`),
 telegram:tile('#4fc3f7','#1282c4',`<path d="M13 30 51 14 43 50 31 40 24 47V35L44 21 19 34Z"/>`),
 plane:tile('#4fc3f7','#1282c4',`<path d="M13 30 51 14 43 50 31 40 24 47V35L44 21 19 34Z"/>`),
 set_settings:tile('#9aa7c2','#56627e',`<circle cx="32" cy="32" r="13"/><circle cx="32" cy="32" r="3"/><path d="M32 11V19M32 45V53M11 32H19M45 32H53M17 17 23 23M41 41 47 47M47 17 41 23M23 41 17 47"/>`),
 set_notifications:tile('#ffbe3b','#ee7b00',`<path d="M15 44Q20 40 20 29Q20 15 32 15T44 29Q44 40 49 44ZM29 51H35"/>`),
 set_sound:tile('#43d98a','#0f9456',`<path d="M14 25H22L33 15V49L22 39H14ZM42 23Q49 32 42 41"/>`),
 set_music:tile('#ff6fae','#cc1e6e',`<path d="M25 44V17L47 12V39"/><circle cx="19" cy="45" r="6"/><circle cx="41" cy="40" r="6"/>`),
 set_language:tile('#43c6ff','#1463d6',`<circle cx="32" cy="32" r="20"/><path d="M12 32H52M32 12Q18 32 32 52Q46 32 32 12"/>`),
 set_privacy:tile('#8b7cff','#4a35c8',`<path d="M32 11 49 18V31Q49 45 32 53Q15 45 15 31V18ZM24 31 30 37 41 25"/>`),
 set_terms:tile('#5aa0ff','#1c4fc0',`<path d="M17 13H47V51H17ZM25 24H39M25 33H39M25 42H33"/>`),
 set_logout:tile('#ff7373','#cf2031',`<path d="M28 13H15V51H28M27 32H51M42 22 52 32 42 42"/>`),
 tx_checkin:tile('#5fe03a','#1f9d0e',`<path d="M32 16V48M16 32H48"/>`),
 tx_ad:tile('#4aa0ff','#0a50d8',`<path d="M24 17 47 32 24 47Z"/>`)
});

/* ---------- bade images: logo, game cards, pool cards, banners ---------- */
const tx=(x,y,s,t,f,k='#3a1590',a='middle')=>`<text x="${x}" y="${y}" font-family="Poppins,Roboto,Arial,sans-serif" font-weight="900" font-size="${s}" text-anchor="${a}" fill="${f}" stroke="${k}" stroke-width="${s/7}" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const logo=(a,b)=>svg('0 0 320 190',`<ellipse cx="160" cy="100" rx="158" ry="90" fill="${u('glow')}"/><g transform="translate(125 0) scale(1.1)">${crown}</g>${die(14,70,.95,-18)}${die(262,66,.9,18)}${tx(160,125,a.length>7?44:62,a,u('gold'),'#4a0ea0')}${b?tx(160,174,b.length>8?36:46,b,'#fff','#4a0ea0'):''}`);
const scene=body=>svg('0 0 160 100',`<rect width="160" height="100" fill="${u('dpur')}"/><ellipse cx="80" cy="45" rx="90" ry="65" fill="${u('glow')}"/>${body}`);
const quad=['#e3242b','#1fa80e','#ffc21a','#1479e8'];
const card=(x,r,t,c)=>`<g transform="translate(${x} 17) rotate(${r} 22 33)"><rect width="44" height="66" rx="7" fill="#fff" stroke="#43108f" stroke-width="2"/><text x="22" y="48" font-size="42" text-anchor="middle" fill="${c}" font-family="sans-serif">${t}</text></g>`;
const BIG={
 tk_header:HEADER.replace(/<\/?span[^>]*>/g,''),
 dr_header:svg('0 0 340 130',`<ellipse cx="170" cy="65" rx="168" ry="85" fill="${u('glow')}"/><g transform="translate(4 24) scale(.6)">${chest}</g>${coin(20,116)}${coin(102,117)}<g transform="translate(300 20) rotate(15) scale(.5)">${gem()}</g><g transform="translate(296 82) rotate(-12) scale(.42)">${gem(BG)}</g>`)
};
const pool=(kind)=>{const g=kind=='g';return svg('0 0 360 170',`
 <rect x="3" y="3" width="354" height="164" rx="26" fill="${u(g?'dpur':'blue')}" stroke="${u('gold')}" stroke-width="5"/>
 <ellipse cx="140" cy="80" rx="175" ry="105" fill="${u('glow')}"/>
 <rect x="62" y="30" width="164" height="94" rx="28" fill="#1b0752" fill-opacity=".6" stroke="#c99bff" stroke-width="2"/>
 <g transform="translate(9 55) scale(.9)">${g?trophy:cash(4)}</g>
 <rect x="255" y="24" width="94" height="92" rx="25" fill="#1b0752" fill-opacity=".6" stroke="#c99bff" stroke-width="2"/>
 ${tx(302,48,14,'ENTRY','#fff')}
 <g transform="translate(232 6) scale(.62)">${g?gem():cash(3)}</g>
 <rect x="184" y="116" width="164" height="45" rx="22" fill="#2fb312" stroke="#b8ff8a" stroke-width="3"/>
 <path d="M202 126H329" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".3"/>${tx(266,149,27,'PLAY','#fff','#125c06')}`)};
BIG.pool_diamond_frame=pool('g');BIG.pool_cash_frame=pool('c');
const banner=(a,b,icn)=>svg('0 0 360 118',`<rect x="3" y="3" width="354" height="112" rx="26" fill="${u('pur')}" stroke="${u('gold')}" stroke-width="5"/><ellipse cx="250" cy="55" rx="160" ry="85" fill="${u('glow')}"/><g transform="translate(18 20) scale(1.22)">${icn}</g>${tx(228,58,a.length>12?25:31,a,u('gold'),'#4a0ea0')}${tx(228,89,16,b,'#fff','#4a0ea0')}`);
BIG.pool_banner=banner('LUDO POOLS','Choose a pool and play',die(9,9,.9,-12));
['carrom','teenpatti','snakes','chess','solitaire'].forEach(k=>BIG['pool_banner_'+k]=banner(k=='teenpatti'?'TEEN PATTI':k.toUpperCase(),'Coming soon',ART.title_gamepad));
BIG.rewards_banner=banner('BIG REWARDS','Play more, earn more',chest.replace('<g ','<g transform="scale(.34) translate(0 10)" '));

/* ---------- logo, avatar, game cards (pehle ye assets PNG se aate the) ---------- */
const big=(k,w,h,s)=>BIG[k]=s.replace('<svg ',`<svg width="${w}" height="${h}" `);
[['logo','LUDO','MASTERS'],['loading_logo','LUDO','MASTERS'],['logo_carrom','CARROM','MASTERS'],['logo_teenpatti','TEEN PATTI',''],['logo_snakes','SNAKES','& LADDERS'],['logo_chess','CHESS','MASTERS'],['logo_solitaire','SOLITAIRE','']]
 .forEach(([k,a,b])=>big(k,320,190,logo(a,b.replace('&','&amp;'))));
const face=(bg,skin,hair,shirt,girl)=>svg('0 0 100 100',`<rect width="100" height="100" fill="${bg}"/>${girl?`<path d="M20 48Q18 14 50 14T80 48L84 82H16Z" fill="${hair}"/>`:''}<path d="M14 100Q16 72 50 72T86 100Z" fill="${shirt}"/><rect x="42" y="62" width="16" height="16" rx="6" fill="${skin}"/><ellipse cx="50" cy="46" rx="25" ry="28" fill="${skin}"/><path d="M24 44Q20 14 52 15Q80 16 77 44Q68 28 54 28Q40 38 24 44Z" fill="${hair}"/><g fill="#2a1b3a"><circle cx="41" cy="48" r="3.5"/><circle cx="59" cy="48" r="3.5"/></g><path d="M40 60Q50 69 60 60" fill="none" stroke="#7a2a20" stroke-width="3" stroke-linecap="round"/>`);
[['#7fd8ff','#f4c08a','#4a2410','#e3242b'],['#ffc1e3','#f7cda0','#5a2a12','#7b2be0',1],['#b9f08a','#c98a5a','#1c1410','#1479e8'],['#ffd86b','#e9ab78','#2b1a3f','#1fa80e',1],['#c9b6ff','#f4c08a','#d96a12','#2a1b5e']]
 .forEach((f,i)=>BIG['av'+(i+1)]=face(...f));
BIG.avatar=BIG.av1;
big('game_ludo',160,100,scene(`<g transform="translate(40 10)"><rect width="80" height="80" rx="9" fill="#fff"/>${quad.map((c,i)=>`<rect x="${5+(i%2)*40}" y="${5+(i>1)*40}" width="30" height="30" rx="6" fill="${c}"/>`).join('')}</g>${die(108,52,.7,15)}`));
big('game_carrom',160,100,scene(`<rect x="42" y="12" width="76" height="76" rx="8" fill="#f3c989" stroke="#8a3d00" stroke-width="6"/><g fill="#2a1206"><circle cx="52" cy="22" r="6"/><circle cx="108" cy="22" r="6"/><circle cx="52" cy="78" r="6"/><circle cx="108" cy="78" r="6"/></g><circle cx="80" cy="50" r="15" fill="none" stroke="#8a3d00" stroke-width="2"/><g stroke="#2a1206"><circle cx="80" cy="50" r="5" fill="#e3242b"/><circle cx="80" cy="39" r="5" fill="#fff"/><circle cx="70" cy="56" r="5" fill="#222"/><circle cx="90" cy="56" r="5" fill="#fff"/></g>`));
big('game_teenpatti',160,100,scene(card(34,-18,'♠','#1b1b2b')+card(58,0,'♥','#d81420')+card(82,18,'♣','#1b1b2b')));
big('game_snakes',160,100,scene(`<g stroke="#ffd34c" stroke-width="5" stroke-linecap="round"><path d="M38 88 66 12M62 88 90 12M45 70H69M52 50H76M59 30H83"/></g><path d="M126 18C92 22 138 50 106 56S116 88 92 88" fill="none" stroke="#3fd23a" stroke-width="11" stroke-linecap="round"/><circle cx="126" cy="18" r="9" fill="#3fd23a"/><circle cx="129" cy="15" r="2.5" fill="#111"/>`));
big('game_chess',160,100,scene(`<g fill="#fff" stroke="#2f0b70" stroke-width="3" stroke-linejoin="round"><path d="M55 78 45 34 66 50 80 20 94 50 115 34 105 78Z"/><rect x="50" y="76" width="60" height="12" rx="5"/></g>`));
big('game_solitaire',160,100,scene(card(40,-10,'A♠','#1b1b2b')+card(76,10,'K♥','#d81420')));
ART.stat_lost=`<path d="M32 57C-6 34 4 8 20 8Q28 8 32 17Q36 8 44 8C60 8 70 34 32 57Z" fill="#ff5a6a" stroke="#8f1424" stroke-width="3"/><path d="M33 17 24 31 38 36 29 50" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`;

const cache={}, enc=s=>'data:image/svg+xml,'+encodeURIComponent(s);
window.CA={url(k){
  if(k in cache)return cache[k];
  const s=BIG[k]||(ART[k]&&svg('0 0 64 64',ART[k]));
  return cache[k]=s?enc(s):null;
}};
window.IMG=k=>CA.url(k)||'data:,';   /* PNG par wapas kabhi nahi jayega */

/* ---------- jahan code me seedha "assets/xyz.png" likha hai, use bhi code image se badlo ---------- */
const RE=/(^|[\s"'()=<>,;])[^\s"'()=<>,;]*?assets\/([\w-]+)\.(?:png|jpe?g|webp|gif)(?:\?[^\s"'()<>;]*)?/gi;
const safe=u=>u?u.replace(/["'() \n]/g,c=>'%'+c.charCodeAt(0).toString(16).padStart(2,'0')):'data:,';
const fix=v=>typeof v==='string'&&v.includes('assets/')?v.replace(RE,(m,b,n)=>b+safe(CA.url(n))):v;
const wrap=(proto,prop,ok)=>{const d=Object.getOwnPropertyDescriptor(proto,prop);
 Object.defineProperty(proto,prop,{configurable:true,enumerable:d.enumerable,get:d.get,set(v){d.set.call(this,!ok||ok(this)?fix(v):v)}})};
wrap(HTMLImageElement.prototype,'src');
wrap(Element.prototype,'innerHTML');
wrap(Node.prototype,'textContent',el=>el.nodeName==='STYLE');
const sa=Element.prototype.setAttribute;
Element.prototype.setAttribute=function(n,v){return sa.call(this,n,fix(v))};
const ih=Element.prototype.insertAdjacentHTML;
Element.prototype.insertAdjacentHTML=function(p,h){return ih.call(this,p,fix(h))};
const sp2=CSSStyleDeclaration.prototype.setProperty;
CSSStyleDeclaration.prototype.setProperty=function(n,v,p){return sp2.call(this,n,fix(v),p||'')};
document.querySelectorAll('style').forEach(s=>{s.textContent=s.textContent});

/* ---------- background + animations (sirf CSS) ---------- */
const stars=[[8,7],[23,19],[41,5],[67,12],[88,22],[14,44],[93,49],[6,72],[79,78],[52,93],[33,62],[72,37]].map(([x,y])=>`radial-gradient(circle at ${x}% ${y}%,rgba(255,255,255,.85) 0 1.2px,transparent 2.4px)`).join(',');
const css=document.createElement('style');
css.textContent=`
@keyframes caIn{from{opacity:0;transform:translateY(calc(16*var(--u))) scale(.96)}}
@keyframes caFloat{50%{transform:translateY(calc(-3*var(--u)))}}
@keyframes caGrow{from{transform:scaleX(0)}}
@keyframes caShine{0%,55%{transform:translateX(-160%) skewX(-20deg)}100%{transform:translateX(320%) skewX(-20deg)}}
@keyframes caNav{50%{transform:translateY(calc(-5*var(--u))) scale(1.15)}}
.ms-ban,.ms-r,.ms-ex,.dp-col,.dp-wide,.tk-login,.tk-row,.tk-bonus,.gc,.big,.pl-card,.pf-row,.row,.st{animation:caIn .45s cubic-bezier(.2,.9,.3,1.15) backwards}
:is(.ms-r,.dp-col,.tk-row,.gc,.big,.pl-card,.pf-row,.row,.st):nth-child(2){animation-delay:.06s}
:is(.ms-r,.dp-col,.tk-row,.gc,.big,.pf-row,.row,.st):nth-child(3){animation-delay:.12s}
:is(.ms-r,.dp-col,.tk-row,.big,.pf-row,.row):nth-child(4){animation-delay:.18s}
:is(.ms-r,.dp-col,.pf-row,.row):nth-child(5){animation-delay:.24s}
:is(.dp-col,.pf-row,.row):nth-child(n+6){animation-delay:.3s}
.ms-ic img,.dp-im img,.dp-wl img,.tk-ri img,.big>img{animation:caFloat 2.6s ease-in-out infinite}
.pf-ag{grid-template-columns:repeat(5,minmax(0,1fr))}
.ms-pb i{transform-origin:left;animation:caGrow .9s .3s ease-out backwards}
.ms-bt.g,.tk-b.g,.dp-btn,.dp-wb{position:relative;overflow:hidden}
.ms-bt.g::after,.tk-b.g::after,.dp-btn::after,.dp-wb::after{content:"";position:absolute;top:0;bottom:0;left:0;width:38%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:translateX(-160%);animation:caShine 2.8s ease-in-out infinite;pointer-events:none}
.ms-bt,.dp-btn,.dp-wb,.pn{transition:transform .12s}
.ms-bt:not(.off):active,.dp-btn:active,.dp-wb:active,.pn:active{transform:scale(.94)}
#nav button.on i{animation:caNav .5s ease}
@media(prefers-reduced-motion:reduce){#app *,#app *::after{animation:none!important}}
`;
document.head.appendChild(css);
})();
