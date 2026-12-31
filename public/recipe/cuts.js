const cutVisuals = (() => {
  const ink = '#513b2c', rust = '#d56936', gold = '#f4be64', leaf = '#799452'
  const ivory = '#fff7db', carrot = ['#ffcb77','#eb8a44',rust]
  const tofu = [ivory,'#f6d99c','#db9a5c'], ginger = ['#ffe393',gold,'#d98743']
  const path = (d, fill = 'none', stroke = ink, width = 2.1) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
  const line = (d, color = ink, width = 1.6) => path(d,'none',color,width)
  const guide = d => `<path d="${d}" stroke="${ink}" stroke-width="2" stroke-dasharray="4 4"/>`
  const ellipse = (x,y,rx,ry,fill,stroke = ink,width = 2.1) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
  const shadow = (x,y,w,h = 8) => `<g opacity=".09">${ellipse(x,y,w,h,ink,'none')}${ellipse(x,y,w*.81,h*.6,ink,'none')}</g>`
  const at = (x,y,body,angle = 0) => `<g transform="translate(${x} ${y}) rotate(${angle})">${body}</g>`
  const repeat = (n,draw) => Array.from({length:n},(_,i) => draw(i)).join('')
  const arrow = (x,y,angle = 0) => at(x,y,line('M-12 0H10M3 -7L11 0 3 7',rust,3),angle)
  // Front top left is (0,0). The depth axis projects up and to the right.
  const block = (w,h,d,colors = carrot) =>
    path(`M0 0h${w}v${h}H0Z`,colors[1]) +
    path(`M${w} 0l${d} -${d}v${h}l-${d} ${d}Z`,colors[2]) +
    path(`M0 0l${d} -${d}h${w}l-${d} ${d}Z`,colors[0])
  const crossCuts = (n,gap,d,h) => repeat(n,i => guide(`M${(i+1)*gap} ${h}V0l${d} -${d}`))
  const knife =
    path('M5 5H60V16H6Q-5 11 5 5Z','#784833') +
    line('M8 8H44','#ba8452',2) +
    ellipse(13,11,2,2,gold,'none') + ellipse(37,11,2,2,gold,'none') +
    path('M49 4H58V17H49Z',gold) +
    path('M58 3Q102 -1 162 3L165 47Q122 53 61 49Z','#ccd1c9') +
    path('M60 40Q111 44 165 38L165 47Q122 53 61 49Z','#fffdf2',ink,1.5) +
    line('M87 32L106 9M99 32L118 9','#f1f0e4',5) +
    ellipse(152,13,3,3,'#faf3e5',ink,1.4)
  const fillet = (cuts,edges) =>
    shadow(119,119,98,10) +
    path('M17 79L77 44L216 42L218 63Q218 67 211 72L170 110Q162 118 142 118L41 114Q20 113 18 101Z','#d97959') +
    line('M20 99Q25 105 44 105L147 110Q159 110 168 103L211 65','#ffd5a0',3) +
    path('M19 77Q25 67 61 39Q73 29 92 30L197 31Q228 34 210 51L169 90Q162 98 145 97L36 94Q10 93 19 77Z','#f7ad80') +
    line('M27 80L64 46Q75 36 90 36L165 37','#ffdbb2',3) + cuts + edges
  const slits = (n,second = false) => repeat(n,i => at(40+22*i,0,
    line('M0 88L48 40','#ffe5bc',4) + line('M-2 86L46 38','#9e4b31',2.7))) +
    (second ? repeat(4,i => at(39+13*i,84-13*i,
      line('M0 0l119 2','#ffe5bc',4) + line('M1 -2l119 2','#9e4b31',2.6))) : '')
  const roundCut = (x,y,r,inner = false) =>
    ellipse(x,y,r*.5,r,'#c9db83') + ellipse(x,y,r*.36,r*.84,inner ? '#688247' : '#f8edac','#91a457',1.4) +
    (inner ? line(`M${x} ${y-r*.68}q-${r*.36} ${r*.53} 0 ${r*1.15}`,'#445e37',2) :
      repeat(3,i => at(x,y,ellipse(0,-r*.35,1.5,r*.18,'#bdaf5a','none'),i*120)))
  // A shear changes the plane of each cut while leaving the stalk axis horizontal.
  const stalk = (length,r,positions = [],slant = 0,inner = false) =>
    `<g transform="skewX(${slant})">` +
    path(`M0 -${r}H${length}V${r}H0C-${r*.65} ${r} -${r*.65} -${r} 0 -${r}Z`,leaf) +
    line(`M-1 -${r*.63}h${length}M-4 -${r*.35}h${length*.67}`,'#c0d57c',2.5) +
    line(`M-4 ${r*.47}h${length}M0 ${r*.72}h${length}`,'#54703c',2.5) +
    positions.map(x => guide(`M${x} -${r}c-${r*.66} 0 -${r*.66} ${2*r} 0 ${2*r}`)).join('') +
    roundCut(length,0,r,inner) + '</g>'
  const leafSlice = path('M-53 5Q-8 -17 53 2V6Q21 23 -10 19Q-36 17 -53 9Z','#d47651') +
    path('M-53 5Q-6 -23 53 2Q-2 29 -53 5Z','#f5a279') +
    line('M-29 2Q-6 -6 21 0M-14 8Q9 11 29 5','#ffe3b8',2.4)
  const tileSlice = path('M-35 -5Q-24 8 6 2L35 -10V0L6 12Q-25 20 -35 4Z','#dbdc91') +
    path('M-35 -5L-7 -18Q11 -7 35 -10L6 2Q-22 10 -35 -5Z',ivory) +
    line('M-23 -6Q-13 0 0 -2M-16 -10Q-3 -5 10 -6','#aeb968')
  const diagonalPiece = path('M0 0L24 -28H63L39 0Z',gold) +
    path('M0 0H39V11H0Z','#ee9246') + path('M39 0L63 -28V-17L39 11Z',rust)
  const eggWedge = path('M-35 -6Q-9 45 38 -1L38 -6Z','#865037') +
    path('M-35 -6Q-3 -29 38 -6Q0 23 -35 -6Z','#c5763d') +
    path('M-19 -5Q-6 -18 17 -5Q-4 9 -19 -5Z','#8e914e',ink,1.6)
  const broken = path('M-22 -8L-9 -23L12 -21L24 -7L19 13L-7 18L-24 8Z','#e79a46') +
    path('M-22 -8L-9 -23L12 -21L24 -7L-1 4Z','#ffe196') +
    line('M-1 4L-7 18M12 -21L-1 4',ink,1.5)
  const minced = (n,size) => repeat(n,i => {
    const a = i*2.4, r = 53*Math.sqrt(i/n)
    return at(Math.round(r*Math.cos(a)),Math.round(r*Math.sin(a)*.46),
      path(`M-${size} 0L-1 -${size}H${size}L${size*.8} ${size*.75}L-${size*.66} ${size*.7}Z`,
        [ivory,'#ffdf8c',gold][i%3],ink,1.55),i*37)
  })
  const bladeCuts = fine =>
    shadow(113,116,92,10) +
    at(46,103,repeat(fine ? 5 : 3,i => at(0,-i*(fine ? 5 : 10),block(51,fine ? 4 : 9,fine ? 3 : 5,ginger))),-14) +
    at(19,50,knife,-10) + arrow(208,55,90) +
    at(155,101,fine ? minced(46,3.5) : minced(17,7.5))
  const slicedStack = fine =>
    shadow(66,113,54) + shadow(178,110,49) +
    at(14,86,repeat(fine ? 4 : 2,i => at(0,-i*(fine ? 5 : 14),
      block(73,fine ? 5 : 14,32,fine ? ginger : carrot))) +
      repeat(fine ? 6 : 2,i => at(0,-(fine ? 15 : 14),
        guide(`M${(i+1)*32/(fine ? 7 : 3)} -${(i+1)*32/(fine ? 7 : 3)}h73`))),12) +
    arrow(128,73) +
    repeat(fine ? 10 : 4,i => at(143+i%3*4,(fine ? 48 : 43)+i*(fine ? 7 : 20),
      block(68,fine ? 3.8 : 13,fine ? 3 : 8,fine ? ginger : carrot),[-16,-9,-12,-4][i%4]))
  const shrimp =
    path('M166 90Q185 79 202 83L198 97L221 102L213 116Q187 125 164 106Z',rust) +
    line('M173 100L197 91M175 104L208 108','#ffc783',3) +
    path('M31 105C10 48 76 15 129 38Q174 54 181 97L166 107Q133 74 101 83Q85 87 83 107Q52 124 31 105Z','#f7b789') +
    path('M33 104Q54 96 83 106Q56 126 33 104Z',ivory) +
    line('M55 45Q83 45 92 88M87 34Q114 46 112 81M123 37Q142 56 134 84M153 54Q163 70 152 93M172 74Q176 84 162 102','#b85d42',2.4)
  return [
    ['kidney',/腰子[^。，]*坡刀/,'腰花刀','Score kidney',
      '先斜刀剞，再换方向直刀剞，底部相连。最后按菜谱切断分片。',
      'Score at a slant, then across with the blade upright. Keep the base intact until you portion the kidney.',
      fillet(slits(6,true),repeat(6,i => at(38+22*i,95,line('M0 0l6 12','#96402c',2)))) +
      arrow(56,22,45) + arrow(192,98,0)],
    ['pocket',/夹刀片/,'夹刀片','Hinged slices',
      '第一刀切到近底处，第二刀切断。轻轻打开，两片底边相连。',
      'Stop just short of the base on the first cut. Cut through on the next, then open the joined pair.',
      shadow(63,111,54) + shadow(180,117,48) +
      at(14,54,block(76,52,24,['#f5ad82','#e98f6c','#cb6d50']) +
        line('M2 15H75L98 -8M2 34H75L98 11','#ffdeb1',8) +
        guide('M36 52V0L60 -24M56 42V0L80 -24')) +
      arrow(124,78) +
      path('M146 46L168 34L192 94L167 111Z','#ed9873') +
      path('M167 111L192 94L214 35L189 50Z','#ffc292') +
      path('M135 49L146 46L167 100L189 43L199 48L173 113H161Z','#f5ae86') +
      line('M146 66L154 63M155 89L163 86M184 73L192 76M176 94L183 96','#fff1c8',5) +
      line('M158 86L166 106L179 77',ink,1.6)],
    ['crosshatch',/十字花刀/,'十字花刀','Crosshatch',
      '先平行划一排，转向再划一排，刀纹相交，底部不断。',
      'Score parallel lines, then turn and score across them. Leave the base whole.',
      fillet(slits(6,true),'') + arrow(60,25,-45) + arrow(194,98)],
    ['skinGrid',/切[成为]?小?方块，皮不断/,'留皮切方格','Cut down to the skin',
      '肉皮朝下，纵横切出方格。每刀都切到接近肉皮处，让皮连成一片。',
      'Set the skin side down. Make a square grid through the meat, stopping just short of the skin so it stays in one piece.',
      shadow(119,125,95) +
      at(21,108,block(142,12,54,['#ffd29a','#d3693c','#9d5032']) +
        repeat(3,j => repeat(4,i => at(36*i+36-18*j,-75+18*j,
          block(34,39,16,['#ffb482','#ed856a','#bf6046']) +
          line('M2 28H33L48 13','#ffe7b9',7))))) +
      arrow(93,36,90) + arrow(129,36,90)],
    ['cross',/切十字刀|划十字|打个十字花/,'十字刀','Score a cross',
      '在指定位置划两刀，交点在中央，保持下方相连。',
      'Make two intersecting cuts centered on the marked spot. Keep the base attached.',
      shadow(120,121,70) +
      path('M100 80Q102 102 95 111Q118 126 146 111Q138 102 141 77Z','#ebbf82') +
      line('M107 95L104 111M117 97V114M131 96L133 109','#bd8250') +
      path('M42 81Q45 27 119 20Q190 19 198 78Q200 104 121 105Q45 103 42 81Z','#ad5d37') +
      path('M42 76Q49 19 119 20Q189 20 197 77C164 106 70 104 42 76Z','#db8b4e') +
      path('M76 44L119 56L164 37L129 60L166 78L119 65L77 85L109 61Z',ivory,ink,1.8) +
      line('M63 56L72 48M70 67L75 62M160 57L166 60M138 34L146 35','#f5bd74',3) +
      guide('M66 41L174 82M70 89L173 32')],
    ['shrimpBack',/虾[^。；炸]{0,20}(?:开背|从后背开刀|背切开)|开背去(?:虾)?线/,'虾开背','Slit the shrimp back',
      '沿虾背外弧划开，保留腹部相连。若有虾线，顺势挑净。',
      'Slit along the outer curve, leaving the belly connected. Lift out any remaining vein.',
      shadow(122,119,94) +
      shrimp + line('M37 91C26 29 139 15 174 95','#ffe5c6',7) +
      guide('M37 91C26 29 139 15 174 95') + arrow(119,20,90)],
    ['shell',/虾(?:仁)?(?:剥壳|去壳|去皮|剥出虾仁)|去掉虾壳|把虾壳去掉|虾脚，把皮剥了/,'剥虾壳','Shell shrimp',
      '从虾腹的软缝掀起虾壳，逐节向背部剥。要留尾时，剥到尾节就停。',
      'Lift the shell at the soft belly seam and peel each segment toward the back. Stop at the tail joint if keeping the tail.',
      shadow(125,129,95) + at(1,11,shrimp) +
      path('M35 108Q17 73 52 51Q80 48 92 96Q65 111 35 108Z','#ec8554') +
      line('M33 80Q47 65 57 65M43 90Q49 84 62 82','#ffbf7a',3) +
      path('M71 35Q87 16 113 14Q143 21 154 56L120 62Q104 36 71 35Z',rust) +
      line('M88 27Q113 24 128 52M105 20Q133 29 140 51','#ffbf7a',3) + arrow(173,40,-58)],
    ['devein',/虾线|开背去线/,'挑虾线','Devein shrimp',
      '找准背部的细线，从下方轻轻挑起，顺着虾背慢慢抽出。',
      'Locate the thin vein along the back. Lift it gently from underneath and pull it out in one piece.',
      shadow(121,128,91) + at(0,10,shrimp) +
      line('M37 99Q34 64 79 53Q101 48 117 22Q121 16 128 18Q145 24 150 66L171 99',ink,3) +
      path('M100 22L195 33Q201 37 195 39L111 27Z',gold) +
      line('M117 22Q121 16 128 18Q133 20 137 26',ink,3) + arrow(163,25,-90)],
    ['roll',/切[成为]?小?滚刀|滚刀切/,'滚刀块','Roll cut',
      '斜切一刀，滚动食材再斜切。粗处少进刀，尽量让每块大小相近。',
      'Cut on a bias, roll the ingredient and repeat. Take shorter cuts at the thick end for even pieces.',
      shadow(69,105,57) + shadow(175,121,49) +
      at(21,67,path('M0 -23L99 -15L71 23L0 25Q-19 0 0 -23Z','#ed893c') +
        line('M3 -12L75 -8M21 -4L57 -3','#ffd982',3) +
        path('M99 -15Q105 4 71 23Q67 5 99 -15Z',gold) +
        line('M9 12L71 12M8 6L35 6','#c05b2c',2) +
        guide('M65 -17L40 24'),6) +
      line('M44 28C16 36 17 116 49 122Q73 125 74 108M64 113L74 106L81 116',rust,3) +
      at(167,49,broken,20) + at(202,86,broken,-31) + at(151,101,broken,5)],
    ['willow',/切[成为]?柳叶/,'柳叶片','Willow-leaf slices',
      '顺着斜面薄片，片形狭长、两端收尖，像柳叶。',
      'Slice thinly on a slant to make long, narrow pieces tapering at both ends.',
      shadow(122,121,92) +
      path('M14 61L60 26L121 36L72 106L24 100Z','#ce7555') +
      path('M14 61L60 26Q89 22 121 36L72 81Q38 83 14 61Z','#f6aa7e') +
      path('M72 81L121 36Q132 69 72 106Z','#f9c195') +
      line('M25 66Q45 69 59 71M57 34L78 32','#ffe0a6',3) +
      guide('M36 95L39 76L85 28M54 102L55 80L102 30') +
      at(162,57,leafSlice,-30) + at(170,80,leafSlice,-23) + at(177,103,leafSlice,-12)],
    ['tile',/瓦片刀/,'瓦片刀','Curved cabbage slices',
      '菜帮顺着弧面放稳，斜着片薄，保留菜帮自然的弯度。',
      'Steady the cabbage rib and slice it thinly on a slant, preserving its natural curve.',
      shadow(72,116,58) + shadow(181,119,44) +
      path('M16 50Q28 12 69 36L122 79L95 109L51 99Z','#bbc879') +
      path('M22 44Q27 24 61 33L121 79L92 103L58 95Z',ivory) +
      line('M38 42L82 82M54 39L103 79M30 51L64 85','#b2bd78',3) +
      path('M51 92Q84 109 121 79L125 90Q87 124 55 103Z','#dbe09a') +
      guide('M42 79Q75 95 108 67M30 64Q61 81 96 57') +
      arrow(137,53) +
      at(184,52,tileSlice,-8) + at(179,77,tileSlice,2) + at(176,103,tileSlice,13)],
    ['bias',/斜(?:刀|着|著)?切(?!花刀)|切斜(?:刀|段|片)|斜刀片成/,'斜切','Bias cut',
      '刀口斜跨食材，角度保持一致。斜度越大，切面越长。',
      'Cut diagonally at a consistent angle. A more oblique cut gives a longer face.',
      shadow(64,109,52) + shadow(178,115,47) +
      at(44,72,stalk(57,26,[16,37],-33),9) +
      at(132,68,stalk(13,26,[],-33),9) +
      at(161,78,stalk(13,26,[],-33),9) +
      at(190,91,stalk(13,26,[],-33),9) + arrow(93,28,128)],
    ['across',/逆纹切|顶刀切/,'顶刀切','Crosswise cut',
      '刀口横过食材。切肉先看清肌肉纤维的走向，横切让纤维变短。',
      'Cut crosswise. For meat, identify the grain and slice across it to shorten the fibers.',
      shadow(117,116,100) +
      at(16,68,block(97,38,34,['#f8b490','#d97b5e','#ec9674']) +
        repeat(4,i => at(0,0,line(`M${9+i*7} -${6+i*7}q35 -4 86 0M5 ${8+i*7}q36 4 86 0`,'#ffe2b6',2))) +
        crossCuts(3,24,34,38)) +
      repeat(3,i => at(128+24*i,72+4*i,block(12,38,34,['#f6b187','#d47752','#f7a47d']) +
        line('M19 0L24 -5M30 -10L34 -14M19 10L24 5M30 0L34 -4M19 20L24 15M30 10L34 6','#ffe1b4',2),3)) +
      arrow(60,21)],
    ['diamond',/切[为成]?菱形/,'菱形块','Diamond cuts',
      '先切等宽的条，再沿同一斜度平行切下，切出菱形。',
      'Make strips of equal width, then cut parallel diagonals across them to form diamonds.',
      shadow(68,104,54) + shadow(178,119,47) +
      at(11,82,path('M0 0V-28H110V0Z',gold) + path('M0 0H110V11H0Z','#ee9246') +
        guide('M9 11V0L33 -28M46 11V0L70 -28M83 11V0L107 -28'),-9) +
      at(149,54,diagonalPiece,0) + at(136,85,diagonalPiece,0) + at(152,116,diagonalPiece,2)],
    ['triangle',/切[成为]?三角[块片]/,'三角块','Triangles',
      '先切方片或方块，再从一角斜切到对角。',
      'Start with a square slice or block. Cut diagonally from one corner to the opposite corner.',
      shadow(64,110,56) + shadow(177,116,51) +
      at(11,81,block(72,23,42,tofu) + guide('M0 0L114 -42')) +
      path('M135 73L164 29H228Z',ivory) +
      path('M135 73L228 29V45L135 89Z','#f0bc77') +
      path('M140 102L228 61L198 102V118H140Z','#f2cc88') +
      path('M140 102L228 61L198 102Z',ivory) +
      path('M198 102L228 61V77L198 118Z','#d9924a')],
    ['domino',/骨牌块|长方块|长条块|切为长方形的丁/,'长方块','Rectangular pieces',
      '先切等厚的片，再切宽条，横切成长边比短边长的方块。',
      'Make even slabs and divide them into broad strips. Cut across at longer intervals to form rectangles.',
      shadow(73,104,60) + shadow(175,119,47) +
      at(14,69,block(112,21,20,tofu) + crossCuts(1,56,20,21),6) +
      at(157,50,block(55,18,18,tofu),-8) +
      at(138,87,block(55,18,18,tofu),-12) +
      at(159,109,block(55,18,18,tofu),4)],
    ['wedge',/切[成为]?瓣/,'切瓣','Wedges',
      '先切半，切面朝下放稳，刀口朝中心分瓣。',
      'Halve first. Set each half flat side down and angle the cuts toward the center.',
      shadow(108,116,89) +
      path('M18 78Q9 42 51 26Q83 15 105 64Q114 117 62 116Q26 117 18 78Z','#77422c') +
      line('M28 65Q31 42 50 37','#d39251',5) +
      guide('M61 25Q22 73 61 116M61 25Q102 73 61 116') +
      arrow(124,71) + at(173,42,eggWedge,-17) + at(182,78,eggWedge,12) + at(162,110,eggWedge,-8)],
    ['scallion',/切小?葱花|葱花切好/,'切葱花','Scallion rounds',
      '葱管排齐，横着密切。轻落刀，葱圈不易压扁。',
      'Line up the stalks and slice thinly across them. A light cut keeps the rings round.',
      shadow(70,107,54) + shadow(171,118,47) +
      repeat(2,i => at(26-i*8,44+i*32,stalk(87,15,[59,66,73,80],0,true),10)) +
      [[154,42,-28],[186,42,56],[140,70,33],[175,67,-49],[206,76,23],[152,94,-66],[184,104,55],[133,111,24]]
        .map(([x,y,a]) => at(x,y,stalk(5,12,[],0,true),a)).join('')],
    ['score',/一字花?刀|打横刀|划上两刀|几道口子|切刀口|(?:打|走|切|改|开|斩|划|剃成?)花刀(?!后切片)|排排?刀|(?:表面|两面|鱼背|腹部)改刀|鸡翅(?:改刀|开刀)|每面也来两刀|剁出纹路|去皮划刀/,'划刀','Score',
      '浅划表面，控制刀口深浅，底下保持相连。按步骤指定的方向划刀。',
      'Make shallow, even cuts in the direction given in the step. Keep the underside intact.',
      fillet(slits(4),guide('M126 87L174 39M148 87L196 39')) + arrow(180,22,-45)],
    ['fillet',/鱼(?:身肉?|肉)(?:片下来|剔下来|切下)|沿脊骨分片|从两边片开|贴皮片下鱼肉|(?:去|剔)(?:鱼骨|中骨|掉鱼骨)|鱼[^。；]{0,18}(?:去骨|剔骨|剔掉骨头|去刺)|鱼骨(?:切下|剔了)|去掉骨刺|鱼刺去掉|鱼去鳞、内脏和骨/,'剔鱼骨','Remove fish bones',
      '顺着鱼骨走刀，刀刃贴骨，尽量把肉留在鱼片上。摸一遍，挑净细刺。',
      'Follow the contours of the bones with the blade close to the frame. Feel along the flesh for fine bones and remove them.',
      shadow(118,125,97) +
      path('M64 82L22 57L29 80L21 104L66 87Z',leaf) +
      path('M53 82Q101 41 179 63Q201 68 223 83Q207 106 173 114Q101 128 53 82Z','#f6b58a') +
      path('M171 61Q194 60 223 83Q203 106 171 114Q187 85 171 61Z','#a5b775') +
      ellipse(197,81,5,5,ivory) + ellipse(198,81,2,2,ink,'none') +
      repeat(6,i => at(75+i*16,84,line(`M0 0l11 -${8+i*2}M0 0l11 ${10+i*3}`,ivory,3))) +
      line('M58 82Q119 89 177 83',ivory,6) + guide('M61 78Q115 82 171 76') +
      path('M48 43Q109 -3 171 24L161 44Q107 36 48 49Z','#f0976a') +
      line('M76 35L91 42M95 27L111 39M117 21L132 37M139 21L152 38',ivory,2.4) + arrow(33,33,-90)],
    ['debone',/^(?!.*鱼[^。；]{0,18}(?:去骨|剔骨)).*(?:剔骨(?!鸡腿)|去骨(?!鸡腿)|肉完整剔下|把骨头剔|(?:鸭|鸡|猪蹄冷却后|鸡腿肉)脱骨|鸡胸的肉剔)/,'剔骨','Debone',
      '找准骨头和关节，沿骨边逐段剥离，筋腱处轻轻割开。按步骤保留皮或骨。',
      'Locate the bone and joints. Free the meat a little at a time, cutting the tendons close to the bone. Save skin or bones as directed.',
      shadow(117,116,96) +
      path('M16 86Q13 44 69 36Q101 27 136 48Q148 56 184 55Q211 69 198 88Q170 92 144 98Q111 123 61 113Q19 114 16 86Z','#e68d67') +
      path('M26 80Q35 51 78 46Q102 43 132 62Q156 69 186 65L185 79L138 85Q95 110 46 100Q29 95 26 80Z','#ffbf94') +
      line('M27 72Q50 47 68 50M45 104Q72 110 100 101','#ffe8c6',3) +
      path('M68 70C44 58 61 36 78 52Q91 40 100 59L178 51Q183 32 197 43Q212 33 220 48Q225 61 209 64Q202 81 186 66L94 78Q73 95 68 70Z',ivory) +
      line('M87 71L188 58','#d2ae79',3) +
      guide('M59 73Q70 98 98 85L179 73') + arrow(133,32,-90)],
    ['trim',/(?:鸡胸|牛|羊|猪|里脊|通脊)[^。；]{0,15}去[掉除]?筋/,'剔筋膜','Trim silverskin',
      '挑起筋膜一头，刀刃微朝膜面，贴着筋膜与肉之间慢慢片开。',
      'Lift one end of the membrane. Angle the edge slightly toward it and slide the blade between membrane and meat.',
      shadow(120,117,97) +
      path('M13 87Q24 54 106 65L178 77Q216 76 221 93Q214 123 156 119L44 110Q12 103 13 87Z','#ca6847') +
      path('M13 87Q22 55 83 55L177 59Q208 64 221 93L135 99Q92 90 13 87Z','#f5a079') +
      line('M44 75Q62 60 90 65M154 88L198 84M32 97L125 106','#ffd9ad',3) +
      path('M106 73L173 45L183 58Q160 78 106 73Z','#d3ded8') +
      path('M172 44L210 24Q223 21 225 34L183 59Z','#814827') +
      ellipse(192,43,2.5,2.5,gold,'none') + ellipse(212,32,2.5,2.5,gold,'none') +
      path('M21 80Q57 62 98 66Q128 62 144 20L164 27Q143 73 104 77Q61 72 21 80Z',ivory) +
      guide('M27 83Q66 77 103 81') + arrow(114,36,-57)],
    ['tenderize',/牛排拍松|里脊切前轻拍松|肉锤|拍一下肉|刀尖划几道口子，再拍一下/,'拍松肉片','Tenderize meat',
      '轻拍较厚处，逐处移开，肉片厚薄均匀、纤维松开就停。',
      'Tap thicker spots lightly, moving across the meat. Stop once it is even and the fibers have loosened.',
      shadow(123,116,92) +
      path('M29 83Q59 66 126 77Q180 59 211 87Q233 117 162 119L72 114Q28 115 29 83Z','#d1745c') +
      path('M29 83Q55 61 112 68Q196 53 211 87Q190 117 75 102Q48 103 29 83Z','#f9a97e') +
      line('M40 83Q55 99 88 92L116 97M164 72L189 81','#ffe5ba',3) +
      at(105,26,path('M-79 2H15V14H-79Q-93 8 -79 2Z','#a46435') +
        path('M0 -9H49V39L42 46L35 39L28 46L21 39L14 46L7 39L0 46Z','#aaa698') +
        path('M0 -9L12 -17H60L49 -9Z',ivory) +
        path('M49 -9L60 -17V32L49 39Z','#8f8b80') +
        line('M9 2H38M9 10H27','#f3ebcd',3),5) + arrow(184,42,90)],
    ['core',/去核|去掉果核/,'去核','Remove the pit or core',
      '看准果核的位置，沿核边把果肉分开，检查有没有残留的碎核。',
      'Locate the pit or core and separate the flesh close to its edge. Check for fragments.',
      shadow(119,122,91) +
      path('M71 34Q29 13 19 57Q12 90 44 117Q54 125 71 114Q87 126 99 115Q130 79 116 47Q107 19 71 34Z',rust) +
      path('M71 41Q26 19 25 63Q25 91 48 111L71 106L95 111Q118 83 111 54Q105 24 71 41Z',ivory) +
      line('M71 42L62 18',ink,4) + path('M67 28Q87 7 106 20Q91 34 67 28Z',leaf) +
      guide('M71 44C40 64 58 96 71 107C89 89 100 63 71 44Z') +
      ellipse(66,74,3,8,'#8c5829') + ellipse(77,68,3,8,'#8c5829') + arrow(139,75) +
      path('M181 43Q158 27 156 63Q153 96 175 114L194 110Q222 91 216 52Q211 27 188 42Q209 77 186 102Q169 80 181 43Z',gold)],
    ['seed',/瓜[^。；]{0,12}(?:去籽|去[点掉]?瓤|挖去瓜瓤|去心)|椒切?开?，?去籽|把苦瓜籽挖出来/,'去籽去瓤','Remove seeds or pith',
      '沿籽瓤与果肉的分界轻轻刮出，保留外层果肉。',
      'Follow the edge of the seed cavity and gently scrape out the center, preserving the firm flesh.',
      shadow(116,116,93) +
      path('M18 74Q45 60 120 67L211 57Q221 89 208 102Q169 117 80 115L31 110Q14 99 18 74Z',leaf) +
      path('M18 74Q45 44 190 44Q233 53 200 76Q114 103 28 89Z','#e8eda8') +
      path('M38 76Q48 59 174 54Q202 56 183 69Q95 86 38 76Z','#f4d67b','#a39040',1.5) +
      repeat(5,i => ellipse(64+13*i,69-i,3,2,ivory,'#a18846',1)) +
      line('M35 99Q98 110 193 92','#b0c76b',3) +
      path('M133 50Q140 38 165 39L207 14Q221 14 215 24L172 48Q159 70 135 64Q125 60 133 50Z','#cdd5ce') +
      line('M135 56Q144 63 162 48','#929a85',3) + arrow(97,40,170)],
    ['peel',/(?:苹果|萝卜|芋头|香芋|黄瓜|西瓜|丝瓜|山药|茄子|木瓜|姜|冬瓜|南瓜|金瓜|莴笋|红菜头|甘蔗|藕，?)(?:削去皮|削皮|去皮)/,'削皮','Peel',
      '把食材放稳，顺着外形薄薄削去表皮，刀口朝远离手指的方向走。',
      'Steady the produce and follow its contours with shallow strokes, moving the blade away from your fingers.',
      shadow(118,117,98) +
      path('M20 76Q16 55 42 51L198 71Q223 76 209 87L46 112Q20 116 20 76Z',rust) +
      path('M26 69Q36 49 111 70L205 80L54 95Q29 90 26 69Z',gold) +
      line('M48 63L126 74M33 74L83 75','#ffe396',3) +
      path('M89 54L141 16Q154 8 160 24L109 64Z','#895433') +
      path('M80 45L107 47L121 66L102 90L68 58Z','#c0c8c0') +
      path('M77 58L86 52L110 75L102 82Z',ivory) +
      path('M98 74Q141 108 132 116Q119 129 168 126L182 111Q144 119 147 104Q146 92 88 61Z','#f58b39') +
      line('M105 78Q140 100 139 108M149 122L168 118','#ffcc74',2.6) + arrow(172,52,6)],
    ['grate',/擦成?丝|刨成?丝/,'擦丝','Grate into shreds',
      '固定擦丝器，顺着长边推，擦出长丝。食材变短时用护手器。',
      'Secure the grater and use long strokes for long shreds. Switch to a hand guard as the piece gets shorter.',
      shadow(107,122,94) +
      path('M17 105L91 17H157L83 105V116H17Z','#9da994') +
      path('M17 105L91 17H157L83 105Z','#d4dcd2') +
      path('M83 105L157 17V28L83 116Z','#a6ad99') +
      repeat(4,i => repeat(4,j => at(93-i*13+j*12,32+i*16,path('M-5 3Q-1 -6 5 1Z','#7e8c78',ink,1.5)))) +
      path('M64 39Q55 25 37 32Q17 51 45 72Q73 84 94 63L100 47Z',rust) +
      line('M37 46L75 60M46 40L63 47',gold,3) + arrow(151,60,130) +
      repeat(7,i => at(119+i*3,95+i*5,line('M0 0Q29 -6 75 -1',i%2 ? rust : '#ed9540',4),i*3-25))],
    ['smash',/拍碎(?!的)|拍烂|拍松[姜葱蒜]|(?:葱|姜|蒜|芹菜|洋葱|草果|胡萝卜|葱段|姜片|蒜瓣)(?:片|块|段)?(?:（?用刀|（提前)?拍(?:一下|扁|好|松|破)/,'拍松拍碎','Bruise or crush',
      '食材放稳，用宽刀面轻压。拍松只需裂开，拍碎再多压几下。',
      'Steady the ingredient and press with the flat of a broad blade. Stop at a crack to bruise, or press further to crush.',
      shadow(108,116,87) +
      path('M61 99Q65 74 110 74Q123 74 134 64Q141 95 124 112Q90 133 61 99Z','#f8d28a') +
      line('M79 99Q94 115 117 103M98 91L92 99L104 101L99 109','#c47b3f',2.6) +
      path('M15 55L69 46L86 59L27 71Q8 72 15 55Z','#774331') +
      ellipse(33,62,3,2,gold,'none') + ellipse(55,57,3,2,gold,'none') +
      path('M67 44L83 42L96 56L79 59Z',gold) +
      path('M76 45L177 28L216 58L213 66L114 87L76 52Z','#9aaba5') +
      path('M76 45L177 28L216 58L114 80Z','#d6ded7') +
      line('M112 74L201 55M126 45L149 60M141 42L157 53','#fffdf1',4) +
      arrow(133,19,90) + line('M150 100L167 91M153 107L171 109M48 105L34 98',rust,3)],
    ['dice',/切[成为]?(?:[\d.–-]+厘米的|大小一致的|豌豆大小?的小?|筷子头|藕|虾|小|大|细)?(?:方|颗)?[丁粒]|切方块丁|切为小碎丁/,'切丁','Dice',
      '先切片，再切条。把条排齐，横切成丁，三次间距尽量一致。',
      'Cut slices, then sticks. Line up the sticks and cut across, keeping all three dimensions similar.',
      shadow(61,113,51) + shadow(175,119,49) +
      at(12,92,repeat(4,i => at(33-11*i,-33+11*i,block(66,15,10))) + crossCuts(3,16.5,43,15),7) +
      [[158,47,7],[184,53,12],[135,72,-4],[161,79,0],[191,86,-12],[137,101,14],[171,108,-4],[200,108,11]]
        .map(([x,y,a]) => at(x,y,block(16,16,10),a)).join('') + arrow(111,49)],
    ['julienne',/切[为成]?(?:细|宽|两厘米左右的|与豆芽等长等粗的|点姜|好葱姜)?丝|切得与面条一样细/,'切丝','Julienne',
      '先片薄，平铺或错开叠好，再顺着长边切出均匀的细丝。',
      'Make thin slices and lay them flat or slightly overlapping. Cut lengthwise into even shreds.',
      slicedStack(true)],
    ['strips',/^(?!.*(?:擀|酥皮|排叉|面团|剂子)).*切[成为]?(?:约?\d+毫米宽|[\d.]+厘米左右的宽|三指宽|筷子|一字|细长|[小细长宽])?条(?!块)/,'切条','Strips',
      '先切成片，片厚决定条的厚度。再顺长边平行下刀，控制条宽。',
      'Slice to the desired thickness, then make evenly spaced lengthwise cuts to set the width.',
      slicedStack(false)],
    ['segments',/^(?!.*(?:不要切段|滚刀|斜刀?切[成为]?[小两]?段)).*(?:[切斩][成为]?(?:短|长|寸|小|两|\d+cm左右的)?段|剪段)/,'切段','Segments',
      '长条食材对齐一端，横着切成长度相近的小段。',
      'Align one end of the stalks or long pieces, then cut crosswise at even intervals.',
      shadow(68,111,55) + shadow(176,121,46) +
      at(28,42,stalk(94,16,[32,64],0,true),9) +
      at(18,79,stalk(94,16,[32,64],0,true),9) +
      [[158,42,-16],[144,73,8],[191,65,31],[154,107,-7],[194,110,-28]]
        .map(([x,y,a]) => at(x,y,stalk(29,13,[],0,true),a)).join('')],
    ['cubes',/切[成为]?(?:适口|小|大)?方块(?!丁|，皮不断)|正方体|[寸分]的?见方/,'切方块','Cubes',
      '先切等厚的大片，再切等宽的条，最后横切成方块。',
      'Slice into slabs, then cut into bars as wide as the slabs are thick. Cut across into cubes.',
      shadow(72,116,58) + shadow(177,118,50) +
      at(14,80,block(78,31,46,tofu) + crossCuts(2,26,46,31) + guide('M15 -15H93V16M31 -31H109V0')) +
      at(160,47,block(30,30,17,tofu),6) +
      at(138,85,block(30,30,17,tofu),-6) + at(185,91,block(30,30,17,tofu),4)],
    ['puree',/料理机|搅拌机|打碎机|破壁机|打成[虾肉鸡鱼]?(?:泥|腻子|蓉|绒|茸|胶|酱|汁|浆)/,'搅打','Process or purée',
      '先分成小块，盖紧后分次搅打。打碎留颗粒，打蓉则继续至细滑。',
      'Start with small pieces and secure the lid. Pulse for a coarse texture or continue until smooth for a purée.',
      shadow(115,129,76) +
      path('M65 89H157L171 118Q166 130 111 130Q56 129 51 118Z',rust) +
      ellipse(111,114,12,9,ivory) + line('M111 108V112',ink,2) +
      path('M153 35H187Q212 35 201 62L189 83Q185 88 156 85L160 75H177L192 47H158Z','#91a284') +
      path('M48 33H174L164 88Q163 102 111 102Q58 102 57 88Z','#e4e6d4') +
      path('M56 61Q78 70 101 62Q143 54 166 64L160 86Q157 96 111 96Q69 96 61 86Z',gold,'#c17a39',1.5) +
      path('M106 42H116L121 79Q113 86 101 79Z','#adc1ae') +
      path('M114 78Q138 64 155 76L117 84Q88 94 70 77L104 81Z',ivory) +
      line('M63 46L66 68M156 46L154 56','#ffffff',3) +
      path('M43 29Q49 21 90 21L94 11H128L132 21Q167 21 179 29V38Q108 49 43 38Z',leaf) +
      line('M56 30Q109 34 166 30','#b8cd87',3) +
      line('M40 62Q22 71 41 80L52 82M45 74L52 82L42 87',rust,2.7)],
    ['mash',/全部碾碎|捣碎|捣成[姜蒜]泥|打成蒜泥|砸成蒜泥|臼子砸碎|用(?:菜)?刀碾碎/,'捣碎与碾压','Crush or pound',
      '先压开大块，再反复研压。需要成泥时，把边缘的颗粒拢回中心继续压。',
      'Break up large pieces first. For a paste, gather the coarse bits back into the center and press again.',
      shadow(118,125,83) +
      path('M52 67Q51 103 95 114L87 121Q122 130 158 121L148 114Q193 101 192 67Z','#b5be99') +
      line('M72 92Q89 107 128 107M98 116Q120 121 145 116','#718258',3) +
      ellipse(122,65,70,21,'#dde3bb') + ellipse(122,65,60,14,'#8d976e',ink,1.7) +
      path('M70 71Q77 55 91 58Q102 40 117 58Q147 45 170 72Q127 85 70 71Z','#ffe5a1') +
      path('M110 67Q109 52 124 45L173 14Q198 6 199 31L151 55Q135 82 110 67Z','#c4864b') +
      line('M127 50L179 21M117 60L126 56',gold,3) + arrow(89,31,90) +
      ellipse(41,112,10,6,ivory) + ellipse(66,121,8,4,gold)],
    ['minceMeat',/剁成(?:肉)?(?:馅|泥)|肉先细切再剁|手剁起胶|刀背锤碎|砸成泥/,'剁肉馅','Hand-mince meat',
      '先细切，再换方向反复剁。留颗粒还是剁成泥，以本步要求为准。',
      'Cut finely, then chop repeatedly from different directions. Keep some texture or work to a paste as directed.',
      shadow(121,119,87) +
      path('M38 102Q39 83 76 81Q106 55 152 74Q181 71 207 99Q195 115 128 118Q58 118 38 102Z','#df8765') +
      repeat(4,i => at(57+i*34,94+i%2*9,line('M-4 0L8 5L13 1M6 -5L18 -8L22 -4M20 5L26 2','#ffcc99',3))) +
      at(20,45,knife,-7) + arrow(199,49,90)],
    ['mince',/切[为成]?(?:细|蒜)?(?:末|蓉|蒜泥)|切点葱姜?米|混合切细|剁[为成]?(?:细|末)|剁碎成末/,'切末','Mince',
      '切成细丝后横切，拢起再换方向细切，直到颗粒均匀。',
      'Cut across fine shreds, gather the pieces and mince from another direction until evenly fine.',
      bladeCuts(true)],
    ['chop',/切[成为]?碎(?!的)|剁碎(?!的|成末)|切小碎块|切大颗粒|粗剁|略剁|切2两[春笋马蹄]+碎/,'切碎','Chop',
      '先分成小片，拢在一起换方向切，把较大的几块补切到相近大小。',
      'Cut small pieces, gather and chop across them. Go over the larger bits until the texture is even.',
      bladeCuts(false)],
    ['chunks',/^(?!.*(?:擀|面团|剂子|排叉)).*(?:[切剁][成为]?(?:大|小|厚|两)?块|切为和培根大小差不多的块)/,'切块','Chunks',
      '先放稳，厚处多切几刀。形状不必相同，块头尽量接近。',
      'Set the ingredient on a stable face. Divide thicker areas more finely so the pieces are similar in bulk.',
      shadow(66,110,51) + shadow(174,120,47) +
      path('M16 67Q31 25 71 31C101 35 125 76 108 99Q93 116 48 104Q8 97 16 67Z','#e8a853') +
      path('M16 67Q31 25 71 31Q97 36 106 60L85 86L31 87Q14 82 16 67Z','#ffe09b') +
      line('M29 67L34 60M79 45L84 49M57 94L64 96','#bd763d',3) +
      guide('M54 33L45 86L50 104M86 39L78 85L84 108M24 54L99 52') +
      at(166,49,broken,-8) + at(202,85,broken,19) + at(150,101,broken,-14)],
    ['slices',/^(?!.*(?:酥皮，切|擀薄|顶刀切|斜刀切)).*切[为成]?(?:约?[\d.]+(?:毫米|厘米|公分|mm|cm)(?:左右)?的?|一指宽的|一公分的|有点厚的|个|几)?(?:[小大长]方?|肉|鱼)?[厚薄]?片(?!丁)|肉可以厚切/,'切片','Slices',
      '食材放稳，每刀向前移相同距离。厚薄按本步要求调整。',
      'Steady the ingredient and advance by the same distance for every cut. Follow the thickness in the step.',
      shadow(66,106,54) + shadow(170,117,53) +
      at(29,67,stalk(71,31,[23,35,47,59]),6) +
      repeat(4,i => at(115+i*23,74+i*4,stalk(8,31),-7-i*4)) +
      arrow(64,21)],
    ['halve',/对半切|切[为成]?两半|切半|一切为二|对剖/,'对半切','Halve',
      '找准中心，放稳后沿中线切成两份。',
      'Find the center, steady the ingredient and cut through the middle into two halves.',
      shadow(119,118,90) +
      path('M21 75C15 42 48 23 75 34Q94 50 91 90Q77 127 44 112Q23 103 21 75Z',leaf) +
      line('M32 65Q32 51 46 46','#c1d97b',4) + guide('M66 33Q47 68 63 115') +
      arrow(107,70) +
      at(155,62,roundCut(0,0,39),25) + at(193,83,roundCut(0,0,39),-24)]
  ]
})()
