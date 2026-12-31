const garnishVisuals = (() => {
  const ink='#513b2c', ivory='#fffbee', gold='#f4be64', peach='#ffdf9b', rust='#d56936',
        red='#bf4c39', rose='#f4a08b', leaf='#799452', mint='#c6d699', blue='#71969b';
  const p=(d,f='none',s=ink,w=2.1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const o=(x,y,a,b,f,s=ink,w=2.1)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const at=(x,y,art,r=0,k=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${art}</g>`;
  const m=(d,s=ink,w=1.6)=>p(d,'none',s,w);
  const shade=(x,y,a,b=6)=>o(x,y,a,b,'#eaddc7','none');
  const arrow=p('M-14 -2H2V-7L14 0L2 7V2H-14Z',rust,'none');
  const guide=d=>`<path d="${d}" stroke="${blue}" stroke-dasharray="4 4" stroke-width="1.7"/>`;
  const board=shade(119,129,91,9)+p('M16 38Q16 29 27 29H211Q224 29 224 41V111Q224 126 209 126H29Q16 126 16 115Z','#bd8859')
    +p('M16 32Q16 22 27 22H211Q224 22 224 32V105Q224 117 209 117H29Q16 117 16 108Z','#f6d599')
    +m('M28 33H66M32 39H51M159 108H204M185 103H198M157 33H181','#d5a265',1.8);
  function vegetable(pointed,carrot) {
    const face=carrot?'#fa9b4b':pointed?ivory:'#ffecae', rim=carrot?rust:'#d69950';
    return (pointed
      ?p('M-60 0Q-2 -44 60 0Q2 43 -60 0Z',face)
        +p('M-50 3Q-8 18 51 2Q5 36 -50 3Z',rim,'none')
        +m('M-43 -4Q-3 -19 40 -5M-44 5Q-3 13 40 5',rim)
        +m('M-19 -13Q-3 -17 11 -15',ivory,2.7)
      :p('M-51 -7Q-48 -14 -33 -20Q-2 -34 32 -20Q53 -12 53 0Q53 11 32 20Q-3 33 -34 20Q-55 12 -51 -7Z',face)
        +p('M-48 5Q-6 26 49 4Q37 20 12 23Q-29 28 -48 5Z',rim,'none')
        +m('M-47 -7Q-5 -27 47 -6M-48 2Q-1 12 49 1M-26 -19Q1 -25 21 -19',rim)
        +m('M-32 -7Q-14 -13 6 -12',ivory,3));
  }
  function tapered(pointed) {
    return board+at(85,52,vegetable(pointed,false),-10)+at(146,87,vegetable(pointed,true),-9)
      +at(36,91,arrow,-40,.8)+at(199,48,arrow,136,.8);
  }
  const cob=p('M-24 25C-26 -4 -20 -55 0 -55C20 -55 26 -4 24 25Q23 45 0 45Q-23 45 -24 25Z',gold)
    +m('M-15 -44Q0 -37 15 -44M-19 -33Q0 -24 19 -33M-21 -21Q0 -12 21 -21M-23 -9Q0 1 23 -9M-24 4Q0 14 24 4M-24 17Q0 27 24 17M-22 30Q0 39 22 30','#a76524',1.6)
    +m('M-9 -51Q-18 -12 -13 41M0 -54V44M9 -51Q18 -12 13 41','#a76524',1.7)
    +m('M-6 -48L-5 -46M-8 -36L-7 -34M-9 -23L-8 -21M-10 -11L-9 -9M-10 1L-9 3M-10 15L-9 17M-9 28L-8 30','#ffefac',3.7);
  const husk=p('M0 0Q-33 -24 -21 -79Q-16 -59 2 -39Q12 -17 0 0Z',leaf)
    +m('M0 -4Q-16 -36 -19 -66M-6 -18L-16 -32M-10 -31L-8 -46M-1 -11L3 -24',mint,1.7);
  const cornHusk=shade(66,128,45)+shade(179,132,34)
    +at(48,70,cob,10,.9)+at(94,122,husk,21,.92)+at(123,73,arrow)
    +at(179,73,cob,8,1.08)+at(176,130,husk,-14,1.09)
    +'<g transform="translate(176 131) scale(-1 1) rotate(-22)">'+husk+'</g>'
    +p('M170 127L183 127L181 136L170 136Z',leaf);
  const cherry=o(0,0,13,11,red)+p('M-9 3Q4 9 11 -3Q10 8 2 9Q-6 10 -9 3Z','#942f2a','none')
    +m('M-7 -3Q-5 -7 0 -7','#ffe5cc',3.1);
  const plume=(f)=>p('M-56 0L-36 -16L-31 -10L-23 -22L-17 -15L-5 -26L1 -18L17 -26L19 -18L35 -21L34 -14L51 -11L45 -5L58 0L45 5L51 11L34 14L35 21L19 18L17 26L1 18L-5 26L-17 15L-23 22L-31 10L-36 16Z',f)
    +m('M-49 0Q-19 -3 42 0M-24 -2L-15 -10M-10 -2L1 -12M-25 0L-15 9M-10 0L2 11','#c98c48',1.8);
  const phoenixPlume=shade(128,126,83,10)
    +at(84,53,plume(ivory),-25,1.1)+at(142,84,plume(gold),-10,1.34)
    +at(86,92,plume(ivory),-8,1.1)+at(157,76,cherry,-8,1.28)
    +at(171,25,cherry)+at(166,47,arrow,103,.7);
  const cloud=p('M-34 6Q-41 -6 -26 -10Q-23 -26 -6 -20Q6 -37 18 -20Q35 -22 33 -8Q49 0 31 10H-23Q-32 10 -34 6Z',ivory)
    +m('M-22 5Q-7 -2 -18 -10Q-24 -12 -25 -5M6 -15C14 -24 26 -13 14 -7C1 -2 5 7 20 4',blue,2);
  const phoenixHead=at(187,97,cloud,-6,.87)+at(49,122,cloud,4,.82)
    +p('M83 56Q68 30 72 12Q87 17 94 39Q94 16 118 8Q110 26 105 35Q132 13 153 22Q126 35 112 55Z',rust)
    +m('M88 42L79 23M98 42L110 19M110 40L133 28',gold,2.4)
    +p('M64 67Q43 61 25 87Q46 78 65 82Z',gold)
    +p('M54 67C69 40 97 33 119 50C147 73 113 106 172 127Q102 152 97 103Q91 88 64 79Z','#c86646')
    +m('M65 63Q82 46 105 49M62 71Q82 82 98 80M89 86Q104 89 111 106M116 72Q106 107 140 122M122 67Q119 94 131 105M105 112Q117 133 143 132',rose,2)
    +p('M67 65Q82 49 105 57Q87 73 67 65Z',leaf)
    +o(84,61,4.8,4.8,'#284732')+o(83,59,1.6,1.6,ivory,'none')
    +at(75,89,cherry,-7)+at(185,51,cloud,3,1.02);
  const claw=p('M-7 -29L5 -32L8 -4L27 1L32 11L20 8L8 7L24 24L16 27L-1 13L-6 31L-16 33L-11 6L-28 15L-33 12L-25 3L-7 -5Z','#e7817f')
    +m('M-2 -23L1 0M-1 5L-8 20M3 5L15 17M-9 1L-21 7','#ffcfb7',2.6);
  const phoenixFeet=shade(54,109,40)+o(54,76,40,37,leaf)+o(54,70,40,36,ivory)
    +o(54,70,33,30,'#ed888a','#d86a68',1.3)
    +at(54,70,guide('M-6 -20L5 -23L7 -4L21 0L23 6L6 4L17 17L12 19L-1 10L-6 22L-11 23L-8 5L-22 11L-23 7L-17 1L-6 -4Z'))
    +at(116,71,arrow)+shade(189,127,36)+at(162,48,claw,14,.94)+at(194,92,claw,-9,1.03);

  const date=o(0,0,10,8,'#943d30')+m('M-5 -3Q-2 -6 2 -5','#efad77',2.1);
  function tier(y,r) {
    return p(`M${120-r} ${y}Q${114-r} ${y+24} 120 ${y+27}Q${126+r} ${y+24} ${120+r} ${y}Z`,'#f0cd91')
      +o(120,y,r,14,ivory)+m(`M${131-r} ${y+15}Q${144-r} ${y+20} 112 ${y+22}`,ivory,2.7);
  }
  const ricePagoda=shade(120,130,91,10)+tier(102,84)
    +at(80,104,date,-8)+at(111,109,date,9)+at(142,108,date,-7)+at(168,102,date,11)
    +tier(76,65)+at(88,79,date,4)+at(119,83,date,-7)+at(149,79,date,3)
    +tier(50,46)+at(106,56,date,5)+at(132,54,date,-5)+tier(25,28)
    +guide('M36 84L78 17M204 84L162 17')+at(193,44,arrow,-117);
  const lotusPetal=p('M0 0Q-27 -20 0 -62Q28 -23 0 0Z',ivory)
    +m('M0 -4Q-6 -25 0 -54M-6 -13L-10 -27M4 -14L9 -29','#edaf95',1.8);
  const lotusPond=shade(121,130,88,11)+o(120,96,108,39,blue)+o(120,92,108,39,ivory)
    +o(120,92,98,32,mint,blue,1.7)
    +m('M35 98Q65 113 114 105T194 99M98 119Q156 118 184 108',leaf,2.3)
    +p('M29 93Q35 64 78 76T167 80Q193 74 207 88L210 98Q185 92 165 100T79 98Q44 88 29 101Z',ivory)
    +m('M40 88L46 84M53 85L62 84M73 87L80 89M171 89L179 87M190 87L198 89','#cfa675',3.2)
    +[-68,-36,0,36,68].map(a=>at(118,82,lotusPetal,a,1.11)).join('')
    +o(118,83,37,17,gold)
    +m('M86 78L99 65L93 86L114 66L106 93L127 65L125 93L143 68L138 88L151 76','#c47623',2.6)
    +m('M86 84L108 75L107 89L132 77L131 89L149 81','#fff2ae',2.8)
    +[[99,71],[114,59],[132,65],[121,77]].map(([x,y])=>o(x,y,7,7.4,'#ffefbc')).join('')
    +p('M103 66L113 67L112 77L102 76ZM120 66L128 60L134 68L126 74ZM134 74L145 71L147 81L137 84Z','#ffe3a3',ink,1.6)
    +at(118,97,lotusPetal,-82,.76)+at(118,97,lotusPetal,82,.76);
  const pastryStamens=shade(57,113,41)+shade(176,113,41)
    +o(57,77,39,34,'#e19e46')+o(57,70,39,32,peach)
    +m('M24 83Q57 113 90 83','#b77232',1.6)
    +'<ellipse cx="57" cy="70" rx="27" ry="21" stroke="#b56237" stroke-width="2" stroke-dasharray="4 4"/>'
    +p('M54 48L85 22L92 31L67 49Z','#bdd6d4')+p('M80 21L101 6L111 17L92 33Z',rust)
    +o(96,19,2,2,ivory,'none')+at(116,74,arrow)
    +o(177,79,39,32,'#e5a547')+o(177,71,39,31,peach)
    +Array.from({length:16},(_,i)=>at(177,70,
      p('M-4 -11L-5 -22Q-1 -32 5 -22L4 -11Z',gold,'#865122',1.4),i*22.5)).join('')
    +o(177,70,15,13,'#ffdf8d')+m('M169 67Q173 62 180 64',ivory,3)
    +p('M138 124Q150 115 155 123L161 128Q150 126 145 133Z',gold)
    +p('M170 121Q183 116 194 123L184 130L174 128Z',peach);
  const ear=p('M-6 0C-14 -22 -28 -64 -1 -64C26 -64 13 -19 6 0Z','#dc6252')
    +m('M-4 -8Q-18 -59 -2 -59M5 -11Q15 -55 3 -59',rose,2.4);
  const edged=p('M-10 0C-18 -23 -35 -70 -1 -70C34 -70 17 -20 10 0Z',ivory)+ear;
  const rabbitEars=shade(52,121,39)+shade(181,120,35)
    +at(53,113,ear,-9,1.42)
    +p('M78 100Q72 76 84 56Q93 39 88 24L98 23Q107 39 94 62Q83 81 89 101Z',ivory)
    +m('M84 96Q79 80 91 57','#d1af89',1.8)+at(121,73,arrow)+at(174,113,edged,9,1.43)
    +m('M158 104Q141 76 148 54',blue,2.1)+at(148,54,arrow,-73,.56);
  const stick=p('M-3 0L-3 -49Q0 -54 3 -49L3 0Z',gold);
  const rabbitFace=shade(54,124,39)+shade(157,133,63,8)
    +at(44,98,edged,14,.97)+at(78,111,stick,-24,1.16)
    +p('M22 115Q20 78 47 78Q73 78 78 115Q53 128 22 115Z',ivory)
    +at(88,66,arrow,165,.72)
    +at(143,83,edged,-20,1.05)+at(176,83,edged,20,1.05)
    +p('M103 103Q96 70 129 64Q160 52 190 65Q222 72 216 104Q218 133 159 134Q98 133 103 103Z',ivory)
    +m('M124 81Q132 75 140 79M177 79Q185 75 193 81',ink,2.8)
    +o(134,91,6,7,ink)+o(185,91,6,7,ink)
    +o(132,89,2,2,ivory,'none')+o(183,89,2,2,ivory,'none')
    +p('M151 110L168 110L166 124H153Z','#fffdf6')+m('M159 113V123')
    +m('M143 107Q148 118 159 109Q171 118 176 107M159 105V109M136 107L112 103M136 111L114 115M182 107L205 103M182 111L204 115',ink,1.8)
    +p('M151 100Q159 95 167 100Q159 114 151 100Z',rose);
  const cabbageLeaf=p('M0 0Q-24 -25 -27 -55Q-35 -69 -23 -74Q-27 -90 -11 -89Q-2 -103 11 -91Q27 -94 26 -76Q39 -67 28 -57Q21 -21 0 0Z',leaf)
    +p('M-7 -1Q-13 -24 -8 -42L-17 -66L-5 -53L1 -76L4 -53L17 -68L8 -44Q15 -13 7 -1Z',ivory)
    +m('M0 -10V-44M-18 -71L-15 -82M14 -75L19 -81M18 -46L25 -57',mint,2);
  const stem=p('M-16 -18H16V0Q14 7 0 7Q-15 7 -16 0Z',ivory)+o(0,-18,16,6,ivory)
    +m('M-9 -8V-3M6 -8V0','#d6b28c',1.8);
  const roots=m('M-11 3C-14 15 -17 14 -24 22M-7 5Q-4 14 -11 26M-2 6Q-5 18 4 24M5 6Q13 12 13 23M10 3Q13 13 22 15','#87532e',2.7)
    +m('M-16 16L-21 15M-8 20L-4 25M13 16L18 22','#ac7345');
  const cabbageRoot=shade(76,132,51)+at(75,108,stem)
    +at(76,96,cabbageLeaf,0,.9)+at(76,100,cabbageLeaf,-24,.9)+at(76,100,cabbageLeaf,24,.9)
    +at(75,108,roots)+guide('M94 104L142 65M96 129L145 118')
    +o(181,88,46,48,'#fff6e2',blue)+at(181,85,stem,0,1.5)+at(181,85,roots,0,1.5)
    +m('M169 91L164 99M186 92L189 96M174 95L172 103','#d19c72',2.6);
  const dateBody=p('M-35 -2Q-30 -48 4 -49Q35 -45 37 -7Q40 47 0 47Q-39 42 -35 -2Z','#c85644')
    +m('M-6 -42Q-32 -23 -27 10Q-24 29 -10 37M0 -41Q-19 -15 -14 12Q-13 32 1 42M7 -41Q-2 -8 4 36M14 -39Q31 -9 19 27M24 -28Q39 -9 30 14','#ffb896',2.7)
    +m('M-18 -28Q-30 -13 -27 5',ivory,2.7);
  const dateHandle=p('M-6 0Q2 -11 -5 -25L2 -27Q11 -15 5 0Z',leaf)
    +m('M1 -5Q4 -10 2 -16',mint,2);
  const dateStem=shade(54,126,42)+shade(175,132,44)
    +at(54,77,dateBody,-12,.88)+at(43,29,dateHandle,-14,.85)
    +at(114,74,arrow)+at(173,79,dateBody,17,1.1)
    +at(187,32,dateHandle,16)+m('M176 36L184 40M193 41L200 37',ink,2);


  const measure=(x,y,value)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="15" font-family="sans-serif" fill="${ink}" stroke="none">${value}</text>`;
  return [
    ['trimBall',/削成球/,'修成圆球','Trim into spheres',
      '先去掉突出的棱角，转动着修圆。','Trim the corners and turn the piece to round off the remaining edges.',
      board + p('M32 62 62 46 89 58V92L60 103 32 91Z',mint) + m('M32 62 61 75 89 58M61 75V103')+at(117,76,arrow)+o(172,75,31,31,mint)+m('M151 70q4-13 17-15',ivory,4)],
    ['fishQuenelle',/做出橘瓣状/,'橘瓣形','Mandarin wedge',
      '用手和汤匙把鱼蓉拢成两头窄、中间满，一边弯曲的橘瓣形。','Use your hand and a spoon to form a curved wedge, full in the middle and tapered at the ends.',
      shade(117,108,84)+p('M35 45Q117 75 203 45 190 102 122 107 60 107 35 45Z',ivory)+p('M35 45Q120 10 203 45 118 80 35 45Z',peach)+m('M59 69Q82 102 130 96','#ca9857')],
    ['thickBeef',/牛肉切1cm以上的厚片/,'牛肉厚片','Thick beef slices',
      '这一步的厚度至少为1厘米。看侧面，不要把厚度当作宽度。','Each slice is at least 1 cm thick. Measure across the narrow edge.',
      shade(120,123,85)+p('M23 70 69 28 185 38 141 80Z','#f2a18c')+p('M23 70 141 80V115L23 105Z','#d7846c')+p('M141 80 185 38V73L141 115Z','#c76958')+m('M152 83h8v32h-8',blue)+measure(197,104,'≥1 cm')],
    ['ovalFood',/挖出橄榄形|团成椭圆形/,'团成椭圆','Form an oval',
      '中间饱满，两端逐渐收窄。看长轴和短轴的差别。','Keep the middle plump and taper both ends. Notice the difference between the long and short axes.',
      board+at(75,68,vegetable(false,false),-15,.75)+at(158,79,vegetable(false,false),-15,.75)],
    ['leafPress',/压成小叶片|粘上刚做好的小叶子|搓成水滴形/,'白菜叶与叶脉','Cabbage leaves & veins',
      '叶片上宽下窄。水滴形的白面压成叶脉，细端朝向叶尖。','Make the leaf wider at the top. Flatten a teardrop of pale dough to make a tapered rib.',
      board+p('M47 99Q24 51 47 50Q66 26 82 49Q102 47 75 99Z',mint)+at(117,70,arrow)+p('M159 99Q132 47 152 49Q170 26 187 48Q215 43 187 98Z',leaf)+p('M173 49Q187 105 173 103T173 49Z',ivory)+m('M154 62l15 15m19-17-13 16m13 2-12 10M157 79l13 10',ivory,3)],
    ['cucumberFrame',/黄瓜条摆成方形/,'黄瓜围框','Cucumber frame',
      '四边用黄瓜条围起来，豆腐放在中间。','Lay cucumber sticks along the four sides. Place the tofu mixture in the middle.',
      shade(120,129,73)+p('M61 21H177V129H61Z',mint)+p('M74 34H164V115H74Z',ivory)+m('M61 21l13 13m90 0 13-13m0 108-13-14m-90 0-13 14')+at(118,49,arrow,90)],
    ['apple',/整成苹果的形状/,'苹果造型','Apple form',
      '上端有浅窝，下端稍窄。图示只说明轮廓。','The top dips slightly at the center and the base narrows. Use the outline as a reference.',
      shade(120,128,58)+p('M120 42C49 0 45 118 99 125Q120 119 136 125C194 125 193 3 120 42Z','#e8845f')+m('M90 56q11-16 26-9',peach,5)+m('M119 42q0-16 9-22',ink,4)],
    ['flowerBase',/十字的花蒂/,'十字花蒂','Cross-shaped calyx',
      '两条短边交叉成十字，把交点贴在花苞底部。','Cross the short pieces and place their intersection under the flower bud.',
      board+p('M51 39h19v24h24v18H70v23H51V81H27V63H51Z','#a96b45')+at(119,72,arrow)+o(176,73,38,37,ivory)+p('M169 44h14v22h21v14h-21v21h-14V80h-22V66h22Z','#a96b45')],
    ['tieLinks',/每20公分系一段/,'灌肠分段','Sausage links',
      '沿肠衣每隔20厘米扎一道，保持分段均匀。','Measure 20 cm along the casing between ties.',
      board+p('M27 76Q25 49 47 51H91Q107 51 112 70Q119 51 137 51H188Q211 51 211 75T188 98H136Q119 98 112 81Q106 98 90 98H48Q27 98 27 76Z','#e2ae76')+m('M110 53l6 44m-8-19 9-5M30 44v-8h81v8',ink,2)+measure(70,27,'20 cm')],
    ['fishSize',/3.5厘米长、2厘米宽、1厘米厚/,'鱼片尺寸','Fish slice dimensions',
      '看长、宽、厚三个方向，尤其留意侧面的厚度。','Follow the three edges for length, width and thickness. Compare the side with the top face.',
      shade(119,125,84)+p('M39 70 90 30H202L151 70Z',ivory)+p('M39 70H151V102H39Z',peach)+p('M151 70 202 30V62L151 102Z',gold)+m('M39 109v6h112v-6M207 30h6v32h-6M32 65l-3-5 51-40 4 4',blue)+measure(95,135,'3.5 cm')+at(46,30,measure(0,0,'2 cm'),-37)+measure(199,90,'1 cm')],
    ['porkSize',/切2公分长，1公分宽/,'肉段长宽','Pork pieces',
      '从上面看，长2厘米、宽1厘米。原说明未给厚度。','From above, each piece measures 2 cm by 1 cm. The notes give no thickness.',
      shade(120,115,76)+p('M50 40H190V110H50Z','#eca081')+m('M52 55q22-8 126 5M68 81q59 2 120 18',peach,3)+m('M50 33v-6h140v6M198 40h6v70h-6',blue)+measure(120,20,'2 cm')+at(220,75,measure(0,0,'1 cm'),90)],
    ['oliveCut',/削成橄榄球形/,'橄榄球形','Rounded ovals',
      '把土豆和胡萝卜削得中间饱满，两端顺着弧线收窄。','Trim the potato and carrot into plump ovals that curve in toward both ends.',tapered(false)],
    ['shuttleCut',/鱼梭形/,'鱼梭形','Spindle shape',
      '山药和胡萝卜中段留宽，两头渐尖，再粘玉米粉。','Leave the yam and carrot broad in the middle and taper both ends before coating with corn flour.',tapered(true)],
    ['cornHusk',/黄色面团搓成玉米棒|拢子刻出叶脉|组合玉米棒和玉米叶/,'装饰小玉米','Miniature corn',
      '黄面团压出成排的玉米粒，薄绿面片刻出叶脉，再把叶片合到玉米棒上。','Impress rows of kernels in the yellow dough. Mark veins in the thin green dough and fit the husks to the cob.',cornHusk],
    ['phoenixPlume',/尾翎片/,'凤尾翎片','Phoenix tail plumes',
      '在蛋黄糕和蛋白糕的边缘刻出犬齿纹，尾翎上放半颗红樱桃。','Cut sawtooth edges into the yolk and egg-white cakes. Top the plume with half a red cherry.',phoenixPlume],
    ['phoenixHead',/凤眼：用炝黄瓜皮|上冠、下冠|凤头云/,'凤头装饰','Phoenix head',
      '炝黄瓜皮刻凤眼，胡萝卜做上冠，半颗红樱桃做下冠，蛋白糕刻成云纹。','Use seasoned cucumber skin for the eye, carrot for the upper crest, half a cherry for the lower crest and egg-white cake for the clouds.',phoenixHead],
    ['phoenixFeet',/凤爪：用心里美萝卜/,'萝卜刻凤爪','Carved phoenix feet',
      '用心里美萝卜刻出相连的爪趾，示意图展示分叉的轮廓。','Carve the feet from watermelon radish. The drawing shows how the toes can branch from a single piece.',phoenixFeet],
    ['ricePagoda',/叠成宝塔形状/,'宝塔年糕','Rice cake pagoda',
      '厚圆饼从下往上逐层缩小，层与层之间放枣。','Stack the thick discs from largest to smallest, placing jujubes between the layers.',ricePagoda],
    ['lotusPond',/组装至花蕊上方|组装莲子、荷花/,'藕带与荷花','Lotus arrangement',
      '炸藕丝做花蕊，上面放拌好的藕丁和鲜莲子，配上荷花和藕带。','Place the dressed lotus root dice and fresh seeds on the fried shreds at the flower’s center. Arrange with the lotus flowers and ribbons.',lotusPond],
    ['pastryStamens',/绕着圈刻出来花蕊/,'酥皮花蕊','Pastry flower center',
      '沿黄色酥皮绕圈刻出花蕊，去掉多余的面皮，再用粉色面皮包裹。','Carve around the yellow pastry to form the stamens. Trim off the excess before wrapping the center in pink pastry.',pastryStamens],
    ['rabbitEars',/兔子耳朵/,'酥皮兔耳','Pastry rabbit ears',
      '红酥皮切成上宽下窄的耳朵，用白酥皮条包边，蛋液封口。','Cut red pastry ears wider at the tips than at the base. Wrap the edges with white pastry strips and seal with egg wash.',rabbitEars],
    ['rabbitFace',/兔子身上按出眼睛/,'兔脸与耳撑','Rabbit face and ear supports',
      '按出眼睛轮廓，粘上面团做五官和胡须。烤干的面棍撑起耳朵。','Press outlines for the eyes. Add dough features and whiskers, then prop up the ears with baked dough sticks.',rabbitFace],
    ['cabbageRoot',/小圆柱型，加在白菜/,'白菜根须','Cabbage roots',
      '把白面团捏成小圆柱接在菜底，搓细须做根，刷少许可可粉。','Attach a small white dough cylinder to the base. Roll fine roots and brush them with a little cocoa powder.',cabbageRoot],
    ['dateStem',/叶绿素加面粉做枣把/,'蜜枣酥枣把','Jujube stem',
      '叶绿素和面粉做成绿色枣把，接在蜜枣酥的一端。','Mix flour with chlorophyll coloring, shape a green stem and attach it to one end of the date pastry.',dateStem]
  ];
})();
