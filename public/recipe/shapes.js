// Each drawing is a 240 × 150 SVG fragment. Match specific forms before general dough work.
const shapeVisuals = (() => {
  const ink = '#513b2c', red = '#d56936', gold = '#f4be64', leaf = '#799452', blue = '#71969b';
  const dough = '#ffedbc', toast = '#ce8b4e', white = '#fffdf4', clay = '#e99768';
  const path = (d, fill = 'none', stroke = ink, width = 2.1) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const oval = (x, y, rx, ry, fill, stroke = ink) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}"/>`;
  const at = (x, y, body, scale = 1, angle = 0) =>
    `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${body}</g>`;
  const mark = (d, color = toast, width = 1.7) => path(d, 'none', color, width);
  const shade = (x, y, r) => oval(x, y, r, 6, '#e9dcc6', 'none');
  const arrow = (d, x, y, angle) => mark(d, red, 3.3) +
    at(x, y, path('M1 0L-10-6 -8 0 -10 6Z', red, red, 1), 1, angle);
  const next = arrow('M99 74H132', 134, 74, 0);
  const gloss = d => mark(d, white, 3.6);
  const board = shade(120, 128, 97) +
    path('M15 105V112Q14 121 25 122L208 126Q217 126 219 119L227 62 24 64Z', '#d19a60') +
    path('M15 105L27 42Q28 35 37 35L215 38Q228 38 227 47L217 111Q216 118 206 118L25 114Q14 114 15 105Z', '#f6d497') +
    mark('M31 103l30 1m-13-3h23M174 49h38M40 46h14m-18 4h33M176 108h22', '#ce965c', 1.5);
  const bowl = contents => shade(120, 131, 63) +
    path('M81 113V125C83 137 157 137 159 125V113Z', blue) +
    path('M33 62Q39 123 120 126Q202 124 207 62Z', '#d9e9df') +
    mark('M53 100Q119 140 187 100', blue, 4) +
    oval(120, 62, 88, 33, white) + oval(120, 62, 80, 26, '#a9c9c6', blue) +
    contents;
  const sticks = path('M110 71L169 10Q173 7 176 13L114 74Z M128 70L194 15Q200 15 199 21L132 74Z', '#c6874b') +
    mark('M162 19l4 4M184 26l4 5', red, 3.3);
  const flour = path('M46 70Q47 57 61 57Q75 43 93 48Q104 36 122 47Q140 41 153 51Q181 47 194 69Q180 86 121 87Q61 85 46 70Z', white);
  const filling = path('M-30 3Q-32-10-20-13Q-12-25-2-19Q9-24 16-15Q28-15 30-3Q37 9 22 12Q0 19-21 13Q-32 11-30 3Z', clay) +
    mark('M-21-5l6 2M-6 8l4-3M18 4l5 1M7-12l4 2', '#a34e2f', 2.8) +
    mark('M-9-10l6 3M8 3l4-5M-24 5l4 2', '#5d7d39', 4) + gloss('M-3-15l3-1M17-7l3 1');
  const sphere = (x, y, s = 1) => at(x, y, shade(1, 26, 28) + oval(0, 0, 28, 28, dough) +
    path('M-20 13Q7 33 24-8Q28 11 12 22Q-6 32-20 13', gold, 'none') +
    gloss('M-19-8Q-16-18-6-20') + mark('M12 12l4-4M8 16l1-1'), s);
  const wrapper = oval(0, 2, 41, 25, gold) + oval(0, -1, 41, 25, dough) +
    gloss('M-34-7Q-30-14-22-16');
  const bun = path('M-43 10Q-45-11-17-25Q-15-32-6-29Q0-37 8-29Q19-31 19-23Q52-3 42 20C34 43-34 41-42 20Z', dough) +
    mark('M-36 18Q0 42 35 18', gold, 5) +
    path('M-17-25Q-15-15-27-5M-10-27Q-2-19-12-2M-2-28Q9-18 4-4M8-29Q21-20 22-8M17-23Q25-20 31-10') +
    gloss('M-35 1q-4 7-1 12');
  const fillingCup = path('M-46-16Q-7-50 46-16L40 3H-37Z', gold) + at(0, -12, filling, 1.04) +
    path('M-46-16Q0 15 46-16Q40 34 0 34Q-40 33-46-16Z', dough) +
    mark('M-33 6Q-6 40 27 14', gold, 4) + gloss('M-35-4l4 6');
  const pinch = arrow('M15 32Q38 23 47 37', 48, 39, 56) + arrow('M107 32Q85 23 76 37', 75, 39, 124);
  const sticksInBowl = contents => bowl(contents + sticks + mark('M100 71q6 9 18 5m5-3q5 8 14 1', toast, 2.4));
  const coil = oval(0, 0, 25, 25, dough) +
    mark('M0 24C-26 25-31-15-6-18C20-22 25 11 5 14C-8 16-16 1-5-5Q6-10 7 2', toast, 3) +
    mark('M-12-8l3-3M9-10l4 4M-3 8l4 1M13 16l-4 3', leaf, 3);

  return [
    ['coneRoll', /从中心切到边缘，顺边卷起/,
      '沿切口卷成锥', 'Roll from a radial slit',
      '从圆心切到外缘，沿切口提起一边，绕着圆心卷。包住收口，撒粉后擀圆。',
      'Slit from the center to the rim. Lift one cut edge and roll around the center. Tuck in the seam, dust and roll flat.',
      shade(56, 124, 39) + oval(56, 78, 43, 43, gold) + oval(56, 75, 43, 43, dough) +
      mark('M38 46l4 4M63 43l6 1M23 70l6-1M77 70l1-5M32 90l3 4M66 91l4 2M84 89l3-4M46 61l-3 3M47 105l-4-2', leaf, 4) +
      path('M56 75V121L68 120Z', '#faf3e5') + path('M56 75L68 119Q81 116 86 104Z', '#f6ce83') +
      mark('M56 76V117', red, 3) + oval(56, 75, 2, 2, red, red) +
      arrow('M79 125C116 105 112 42 78 26', 76, 25, -158) + arrow('M111 75H136', 138, 75, 0) +
      shade(184, 124, 37) + path('M144 101L179 23Q182 18 185 23L224 101Z', '#f6ce83') +
      path('M144 101L179 23Q188 34 186 51Q199 73 215 83L224 101Z', dough) +
      path('M162 62Q183 53 186 50M152 83Q183 73 192 63M170 44L178 39', 'none', toast, 2.1) +
      oval(184, 101, 40, 20, dough) +
      mark('M214 90C235 109 181 129 154 106C136 89 197 79 204 98C210 110 176 114 168 102Q164 95 185 96', toast, 3.4) +
      mark('M174 65l4-2M189 77l5-2M165 91l3-1M194 112l4-1', leaf, 3.7)],

    ['doubleCoil', /两端向内卷成如意形|两边团成如意状/,
      '双卷如意形', 'Coil both ends inward',
      '把面片折成长条，轻轻拉长。两头往中间卷，把两个卷叠起来，再压扁擀圆。',
      'Fold into a strip and stretch gently. Coil both ends toward the middle. Stack the coils, press flat and roll out.',
      shade(60, 107, 47) + path('M34 92H86V101H34Z', '#f5c470') +
      at(34, 74, coil) + '<g transform="translate(86 74) scale(-1 1)">' + coil + '</g>' +
      arrow('M10 48Q24 25 47 45', 48, 46, 46) + arrow('M110 48Q96 25 73 45', 72, 46, 134) +
      arrow('M116 75H141', 143, 75, 0) +
      shade(188, 122, 39) +
      [95, 58].map(y => at(188, y,
        path('M-36 0V10Q-31 26 0 26Q31 26 36 10V0Z', gold) +
        '<g transform="scale(1.44 .65)">' + coil + '</g>')).join('') +
      arrow('M188 12V35', 188, 37, 90)],

    ['moonMold', /月饼模具(?:中压|按)|模具(?:按|压)出形状|拍点面粉，再放进模具/,
      '压模印花', 'Press a pastry mold',
      '轻撒面粉防粘，面坯居中，垂直按压，让花纹均匀印上去，再平稳脱模。',
      'Dust lightly with flour. Center the pastry and press straight down to imprint the pattern evenly, then release.',
      shade(59, 119, 43) + path('M16 62V105C17 126 101 126 102 105V62Z', '#bfdbd9') +
      oval(59, 62, 43, 14, white) +
      path('M52 27V61Q59 67 66 61V27Z', blue) + path('M34 20H84Q93 27 84 34H34Q25 27 34 20Z', '#9ebfbe') +
      mark('M26 81V104M37 85V109M49 87V111M62 87V111M75 85V109M88 81V104', blue, 3) +
      gloss('M21 73V94M37 24H60') + arrow('M20 18V45', 20, 47, 90) + arrow('M98 18V45', 98, 47, 90) +
      arrow('M109 79H128', 130, 79, 0) + shade(182, 118, 43) +
      path('M136 68V94C137 129 227 125 228 94V68Z', '#efad57') +
      mark('M142 83v18M152 88v21M166 92v21M182 94v21M198 92v21M212 88v21M222 83v18', '#ab6934', 2.5) +
      oval(182, 68, 46, 25, '#ffd284') + oval(182, 68, 40, 20, 'none', toast) +
      '<g transform="translate(182 68) scale(1 .59)">' +
      [0,60,120,180,240,300].map(angle => at(0, 0, path('M0 0Q-19-21 0-27Q19-21 0 0Z', dough, toast), 1, angle)).join('') +
      oval(0,0,7,7,gold,toast) + '</g>'],

    ['longZongzi', /长粽子|粽叶将其包成.{0,8}长条状/,
      '包长粽', 'Wrap a long zongzi',
      '米和馅铺成长条，四边留出叶子。把长边叠过来盖住米，折好两头再扎紧。',
      'Arrange rice and filling lengthwise, leaving a border. Overlap the long edges, tuck in the ends and tie.',
      path('M21 36Q74 7 219 23Q205 59 147 62L31 60Z', '#a2b966') +
      mark('M28 39Q163 45 212 27M110 22L153 39M105 54L136 40', '#57713c') +
      path('M54 38Q59 25 80 29L173 27Q188 29 182 44L76 52Q54 49 54 38Z', white) +
      mark('M78 38L160 35', '#b75c38', 9) + mark('M77 44l7 2M100 31l6 1M140 42l5-1m20-6l5 2', toast) +
      arrow('M9 41Q15 64 41 67', 43, 67, 7) + arrow('M229 35Q223 60 201 63', 199, 63, 170) +
      arrow('M120 56V77', 120, 79, 90) + shade(119, 126, 89) +
      path('M37 87L198 85 214 97 204 117 46 123 27 109Z', leaf) +
      path('M37 87L198 85 214 97 47 102Z', '#b3c574') + path('M46 122L47 102 27 109') +
      mark('M69 87l10 15-1 18M115 86l10 14-1 19M161 86l10 12-1 19', white, 4) +
      path('M124 100Q98 68 103 102L124 100Q155 76 151 93Q150 101 124 100Z', 'none', white, 2.7)],

    ['zongzi', /粽叶叠成三角|包成三角粽|粽叶包裹住|包起来用马莲绑紧/,
      '折粽叶', 'Fold a leaf cone',
      '叶边重叠，尖角捏紧。米面上留一截叶子，折下来盖住开口。',
      'Overlap the edges to close the tip. Leave enough leaf above the rice to fold over the opening.',
      shade(58, 125, 27) + path('M21 61Q32 29 24 13Q64 17 81 44L96 64 62 126Q59 132 55 126Z', leaf) +
      mark('M31 21L70 56M45 25L63 31M48 37L38 36', '#d1dc95') +
      oval(58, 59, 37, 19, '#4f703f') + oval(58, 62, 32, 13, white) +
      mark('M35 62l5-2M52 54l3 3M43 65l5 1M67 66l6 1M78 57l-3 3M57 68l3-3') +
      oval(60, 59, 7, 5, '#ae4e33') +
      path('M21 60Q46 78 96 60L60 128Z', '#a8bc63') +
      path('M96 60L60 128 49 109Q78 74 96 60Z', leaf) + mark('M37 78l19 34M84 74L62 115', '#576f38') +
      arrow('M64 10Q95 14 83 41', 82, 42, 113) + next +
      shade(182, 117, 43) + path('M140 99L169 40Q175 29 184 42L223 96Q224 107 194 116L143 108Z', leaf) +
      path('M140 99L174 36 194 116Z', '#abbf68') + mark('M149 94l23-44M187 58l24 37M166 100l16-29', '#546e36') +
      path('M153 70L186 83 208 74M150 77L188 90 211 81M188 90l5 24', 'none', white, 3.6)],

    ['pleat', /包饺子|包.{0,10}的饺子|饺子皮.{0,10}包|擀皮包馅.{0,9}饺子|擀成皮，把馅包进|擀薄皮，包馅封严/,
      '捏饺子边', 'Seal a dumpling',
      '馅放在皮中央，先捏合中点。两边可逐处捏褶，每道褶都跟背面压实。',
      'Center the filling and pinch the midpoint shut. For pleats, press each fold firmly against the back edge.',
      shade(55, 109, 39) + at(55, 75, wrapper) + at(55, 70, filling, .78) +
      arrow('M37 113Q54 125 56 97', 56, 95, -88) + arrow('M42 30Q56 21 57 45', 57, 46, 88) + next +
      shade(182, 108, 45) + path('M137 89Q145 39 181 38Q219 39 228 88Q204 119 155 103Q143 100 137 89Z', dough) +
      path('M137 89Q144 65 150 65Q146 51 160 53Q157 39 173 44Q180 31 189 42Q204 35 205 52Q219 52 217 66Q227 70 228 88Q212 57 182 58Q153 57 137 89Z', gold) +
      path('M150 65l7-1M160 53l5 8M173 44l1 14M189 42l-4 16M205 52l-7 9M217 66l-9-1') +
      gloss('M155 81Q162 68 179 68') + mark('M158 95Q188 107 214 91', gold, 4)],

    ['bun', /包包子|擀成包子皮|包馅料.{0,15}提拧翻|包好上锅喷点水/,
      '提褶包馅', 'Gather bun pleats',
      '托住底部，沿边提起一小段面皮，捏到上一褶上。边转边捏，逐渐收拢。',
      'Support the base. Lift a little of the rim, pinch it to the last fold and rotate as you work around.',
      shade(56, 113, 40) + at(56, 79, fillingCup, .92) + pinch + next +
      shade(182, 116, 39) + at(182, 79, bun) + arrow('M159 36C122 8 230 9 204 36', 203, 37, 134)],

    ['stuff', /塞入肉馅|馅酿入|酿进蘑菇|塞进苦瓜|馅塞进|肉丝塞进鱼|填入肉馅|填进肉馅/,
      '填入馅料', 'Stuff the cavity',
      '先把馅送到凹处，再一点点填到边缘，轻压让馅贴住内壁。',
      'Fill the deepest part first. Add small amounts toward the rim, pressing lightly against the sides.',
      shade(56, 117, 42) + path('M13 66Q13 116 55 118Q99 115 99 66Z', leaf) +
      oval(56, 66, 43, 22, '#cedc94') + oval(56, 66, 30, 13, '#617e45') +
      path('M24 68Q56 92 88 68L74 102Q55 115 37 101Z', dough) +
      mark('M45 82Q43 110 65 98L72 82', '#c99a55', 2) + at(55, 30, filling, .77) +
      arrow('M56 46V71', 56, 73, 90) + next + shade(183, 117, 41) +
      path('M140 66Q145 116 183 118Q223 116 226 66Z', leaf) +
      oval(183, 66, 43, 22, '#cedc94') + at(183, 59, filling) +
      path('M151 67Q183 86 215 67L203 102Q183 117 164 102Z', dough) +
      path('M157 72Q183 84 209 72L199 98Q183 111 167 98Z', clay) +
      mark('M168 83l3 6M190 95l6-6M180 87l3-3', '#5d7d39', 3.7) + gloss('M173 95l5 3')],

    ['patty', /压扁成面饼|成饼后压扁|丸子.{0,6}拍扁|糯米压扁|压扁的糖面|压扁擀圆|拍成饼|压成饼/,
      '压成饼', 'Flatten into a disc',
      '从中央轻压，转动着向外压，检查边缘是否一边厚一边薄。',
      'Press gently in the center. Rotate and work outward, checking the edge for uneven spots.',
      sphere(51, 81, 1.26) + next + shade(181, 114, 46) +
      path('M136 85V98C138 120 225 121 227 98V85Z', gold) + oval(181.5, 85, 45.5, 19, dough) +
      gloss('M148 82Q155 74 175 73') + mark('M197 98l5-1M207 95l4-2') +
      arrow('M181 25V63', 181, 65, 90) + arrow('M172 42Q159 47 151 65', 150, 66, 115) +
      arrow('M190 42Q204 47 212 65', 213, 66, 65)],

    ['ball', /(?:团|捏|攥|挤|攒|盘|汆|分)成(?:一个个的)?[大小]?(?:丸子|狮子头|球)|(?:团|捏|搓|做\d+个)丸子|丸子都挤|丸子团一团|狮子头团成型|(?:搓|揉|团)圆|整成一个一个的小圆球|肉馅团成团|团成小圆球/,
      '整形成球', 'Shape into balls',
      '先分份，收拢松散的边缘。转动每一份，把表面明显的裂缝轻轻合上。',
      'Portion first. Gather loose edges, turning each piece as you gently close visible cracks.',
      shade(53, 106, 35) + at(54, 77, filling, 1.2) + next +
      shade(181, 114, 38) + oval(181, 77, 36, 36, clay) +
      path('M151 88Q191 120 214 68Q218 106 185 111Q164 113 151 88', '#c87750', 'none') +
      gloss('M157 68Q162 54 178 51') + mark('M171 81l6-3M190 59l3 4M198 88l-5 5M161 89l4 3', '#a84c32', 3.2) +
      mark('M186 72l5 2M174 98l4 1', leaf, 4) +
      arrow('M141 54Q179 5 221 51', 222, 52, 50) + arrow('M222 100Q180 149 141 101', 140, 100, -130)],

    ['foldDough', /三折|折(?:成|叠成)?[34](?:折|层)|折叠|对折[1-4]?次|皮面折过来|平铺肉馅，再折|折起两边|横一折|叠层|来回折一下/,
      '折面片', 'Fold a dough sheet',
      '提起一边，对齐后放下，轻轻排出夹层里的空气。折几次按本步说明。',
      'Lift one edge, align it and lay it down, smoothing out trapped air. Follow the step for the fold count.',
      shade(120, 120, 92) +
      path('M24 101L75 60H210L165 104V117H24Z', gold) +
      path('M165 104L210 60V74L165 117Z', toast) + path('M24 101L74 60H210L165 104Z', dough) +
      mark('M28 109L164 111 207 68', white, 3.1) +
      path('M28 101L75 60H136Q136 39 123 27L77 69Q94 87 91 102Z', '#f6cf88') +
      path('M90 101Q84 85 66 80L31 80Q7 78 23 63L69 24Q76 19 87 22L123 27Q132 36 136 60Z', dough) +
      gloss('M31 61L68 31Q73 26 83 28') + mark('M112 95l28-27M122 96l16-16', '#e3b772') +
      arrow('M107 42Q167 1 174 54', 175, 56, 75)],

    ['rollUp', /卷起|卷到(?:下|宽)|包成花卷|卷馅|卷香椿|卷成(?:条|白菜卷)|从小边开始卷|卷紧后|裹成卷|烙饼卷上|从两头卷一下/,
      '卷起', 'Roll up',
      '起头先卷紧一圈，沿着整条边一起向前推，保持两头齐平。',
      'Tuck the first turn snugly. Advance the whole edge together so the ends stay even.',
      shade(118, 125, 98) + path('M21 111L84 45 215 48 146 125 21 121Z', gold) +
      path('M21 111L84 43 215 48 146 118Z', dough) +
      path('M46 104L96 52 196 54 145 110Z', clay, 'none') +
      mark('M69 94l8-2M119 99l6-3M97 86l4 2M152 92l6-5M134 85l4 2', leaf, 4.6) +
      path('M76 25L192 30Q217 30 217 57Q215 82 193 85L76 79Z', '#f8d186') +
      oval(76, 52, 27, 27, dough) +
      mark('M86 74C60 82 45 49 67 37C86 27 100 52 84 61C70 69 60 52 72 47Q78 44 80 50', '#bd7143', 5) +
      gloss('M101 36L183 40') + mark('M107 72l78 4', toast, 2.3) +
      arrow('M150 15C113 13 94 57 121 88', 122, 89, 48)],

    ['seal', /收口|捏好封口|捏严实|包馅封严|掐圆封好|包上馅封口|两头用虎口封|封好口/,
      '合拢收口', 'Pinch the seam shut',
      '有馅时先把馅往里拢，让两边的皮直接接触。沿缝逐段压合，查看两端有无缺口。',
      'Tuck any filling back so the edges touch. Press along the seam and check both ends for gaps.',
      shade(56, 115, 38) + at(56, 81, fillingCup, .9) + pinch + next +
      shade(181, 115, 41) + path('M141 94Q137 56 162 50L177 43Q184 38 193 46Q223 52 224 85Q227 115 184 116Q147 115 141 94Z', dough) +
      path('M149 79Q158 80 162 67Q169 72 177 58Q184 66 196 56Q199 65 215 64Q206 73 201 73Q191 70 187 76Q175 74 167 81Q157 78 149 79Z', '#f5ce80') +
      mark('M153 101Q184 121 212 97', gold, 4) +
      arrow('M157 24L171 51', 172, 53, 65) + arrow('M199 97L190 81', 189, 79, -118)],

    ['fillWrapper', /馅(?:料)?包(?:入|进)|(?:^|[^纸])包(?:上|入).{0,8}馅|包馅(?!不)|放上馅料|包约\d+克馅|包入枣泥|烧卖皮包|包住面心|馅(?:儿|料)?.{0,10}包好后|面剂子.{0,8}包起来|叶包肉馅|包上牛肉|包裹住牛排馅/,
      '包馅', 'Fill the wrapper',
      '馅放在皮中央，四周留出干净的边。托住底部把皮拢起，按菜谱整形。',
      'Center the filling, leaving a clean border. Cup the base and lift the edges around the filling.',
      shade(55, 110, 38) + at(55, 82, wrapper) + at(54, 78, filling, .72) +
      arrow('M54 19V51', 54, 53, 90) + next +
      shade(182, 115, 40) + at(182, 80, fillingCup, .93) +
      arrow('M140 48Q145 29 166 31', 168, 31, 7) + arrow('M226 48Q222 29 201 31', 199, 31, 173)],

    ['crumbs', /(?:蘸|沾|粘|裹)(?:上|一层)?面包(?:糠|丁)|面包丁里蘸匀/,
      '裹面包碎', 'Coat with breadcrumbs',
      '把食材放在碎屑上，两面和侧边都轻压一下，提起时让松散的碎屑落下。',
      'Set the piece on the crumbs. Pat both faces and the sides, then lift to let loose crumbs fall away.',
      shade(120, 121, 93) + oval(120, 96, 106, 31, '#b9d3cf') + oval(120, 94, 97, 24, white, blue) +
      path('M41 96Q60 74 116 78T201 99Q183 114 124 113T41 96Z', '#f7d898', toast, 1.5) +
      path('M61 83Q74 37 124 35Q169 33 184 71L182 84Q179 99 120 101Q64 102 61 83Z', toast) +
      path('M60 78Q64 57 86 46Q107 34 122 37Q148 31 169 48Q185 62 184 76Q176 93 120 91Q68 94 60 78Z', gold) +
      mark('M77 70l4 2m13-13l5-2m9 19l4 2m10-22l4 1m7 11l4-4m13 10l6-1m8-14l4 5M55 95l5-2m15 7l3 3m56 2l6 1m43-11l6 1', '#bc7235', 4.4) +
      mark('M93 77l4-2m7-25l5-2m11 15l1 4m15 11l4-1m4-26l4 1M88 105h5m69-2l6-1', white, 4.3) +
      arrow('M52 26L67 50', 68, 51, 57) + arrow('M188 24L175 45', 174, 46, 122) + arrow('M121 9V25', 121, 27, 90)],

    ['flourCoat', /裹(?:上|好|少许|一层)?(?:干|干淀|玉米淀|淀|红薯|面|米|生)?粉(?!浆)|(?:蘸|沾)(?:上|一遍|点|纯|一?层)?(?:生|面|淀|玉米淀?|薄)粉(?!浆|擀)|弹淀粉上去|拍(?:上|玉米淀|干淀|淀|吉士)?粉|(?:^|[^不])蘸粉/,
      '裹粉', 'Dredge in dry flour or starch',
      '按本步要求，轻拍或翻面沾粉。提起查看边角，补上漏粉处。',
      'Pat on the powder or turn the piece as directed. Lift to check the edges and cover any bare patches.',
      shade(120, 118, 95) + oval(120, 90, 105, 33, '#b7d3ce') + oval(120, 88, 96, 25, white, blue) +
      path('M40 91Q53 70 77 73T137 80Q174 69 201 91Q167 114 76 105Z', white, '#d9bd8c', 1.6) +
      path('M51 74Q58 58 78 61L109 73Q124 78 105 90L71 88Q47 84 51 74Z', clay) +
      mark('M63 68L88 74M78 80l12 4', '#ffd8b8', 3) +
      path('M139 92Q121 88 126 74L148 61 189 68Q203 77 185 88L175 94Z', dough) +
      path('M131 84Q120 74 132 65L150 56Q157 52 168 57L191 66Q198 74 186 79L172 86Z', white) +
      mark('M145 70l3-2m12 11h3m9-13l5 2M98 101l6-1m10-3h2m64 4l5-2', '#c6a86f', 2.4) +
      arrow('M74 49Q99-2 149 39', 151, 41, 42) + mark('M118 57l1 1M124 44l3 1M110 52l-4-3', toast, 2.2)],

    ['mixBatter', /调糊|调制脆皮糊|炸糊配方|(?:调|加水搅|玉米淀粉搅|和)(?:制)?成(?:脆皮|薄|稀|炸|面)?糊|加水和面糊|蛋清，一直搅打成糊|低筋面粉，用筷子打匀，加点冰块/,
      '调糊', 'Mix the batter',
      '把碗底的粉带起来，拌到看不见干粉，再提起筷子观察糊的稀稠。',
      'Sweep up any powder from the bottom. Once no dry pockets remain, lift the sticks to check the flow.',
      sticksInBowl(oval(120, 65, 76, 22, dough, '#cf9642') +
        path('M64 62Q74 47 104 49Q139 43 155 59Q135 50 114 59Q93 69 64 62Z', white, 'none') +
        mark('M69 72Q94 89 149 77Q173 70 164 60M93 61Q77 66 91 72', gold, 3.7)) +
      arrow('M86 20Q23 26 25 60', 25, 62, 92) + arrow('M155 108Q212 103 217 67', 218, 65, -79)],

    ['velvet', /(?:^|[^用不免])上浆|封浆|淀粉浆?[^。]{0,12}(?:抓匀|搅打均匀)[^。]{0,4}封(?:点|上|少许)?(?:香|鲜花椒)?油|抓入水淀粉，封葱油/,
      '上浆', 'Coat for velveting',
      '把粘连的食材拨开，轻轻翻抓。表面均匀挂上一层薄浆，碗底少有余浆。',
      'Separate the pieces and turn gently. Look for a thin, even film on each piece with little liquid left in the bowl.',
      at(0, 5, bowl(
        path('M49 67Q63 40 92 53Q116 36 147 55Q171 49 192 68Q180 88 114 87Q64 84 49 67Z', clay) +
        path('M65 58Q94 57 110 74L126 77M91 52Q139 56 149 81M117 50Q144 53 173 75M54 70L96 83') +
        gloss('M72 63l15 5M86 77l12 2M118 62l15 10M156 66l8 7')
      ), 1) +
      path('M117 24L188 9Q199 8 201 14L127 31Z M129 34L203 20Q211 19 212 26L134 41Z', toast) +
      path('M87 34Q102 12 128 21L146 34Q151 42 137 47Q115 44 108 37Q97 44 87 34Z', '#ffdbac') +
      path('M95 32Q107 19 124 25L140 36Q135 43 122 37L109 33Z', clay, 'none') +
      gloss('M99 29Q109 23 122 26') + arrow('M68 49Q57 27 80 25', 82, 25, -4)],

    ['doughRope', /搓成长条|搓条|揉成长条状|折揉成长条形/,
      '搓条', 'Roll a dough rope',
      '由中间往两边滚搓，粗细尽量一致。','Roll from the middle toward both ends, keeping the thickness even.',
      board + path('M35 76Q35 59 54 59H189Q206 59 206 76T189 94H54Q35 94 35 76Z', dough) +
      gloss('M51 67H184') + arrow('M110 44H59', 57, 44, 180) + arrow('M130 44H181', 183, 44, 0)],
    ['portions', /(?:分(?:为|成|出)?|切为|切成|掐成|攥成)[^。；，]{0,20}剂子?|分剂|揉成.{0,10}一个的小剂子|(?:每条|长条).{0,10}个.{0,2}剂子/,
      '分剂', 'Divide into portions',
      '可以先搓成粗细均匀的条，再按需要分份。若有克重，逐个称量调整。',
      'A log of uniform width makes portioning easier. Divide as directed and check each weight if specified.',
      board + path('M34 79Q36 58 65 59L118 60V95H57Q34 95 34 79Z', dough) +
      oval(118, 77.5, 10, 17.5, '#f4cb82') + gloss('M47 69Q52 65 67 65L104 66') +
      '<path d="M67 59Q52 74 65 95M94 59Q81 77 93 95" stroke="#a6784d" stroke-width="2" stroke-dasharray="4 4"/>' +
      [139,175].map((x,i) => at(x, 77 + i * 5,
        path('M0-17H21Q33-9 30 7Q28 17 21 17H0Z', dough) +
        oval(0, 0, 9, 17, '#f4cb82') + gloss('M8-11l10 1'), 1, i ? 5 : -6)).join('') +
      arrow('M111 20H158', 160, 20, 0)],

    ['rollOut', /[擀搟](?:开|薄|圆|长|大一点|皮|饺子皮|至|到|面皮|面[、，]|成(?!末)|面杖(?:擀开|搟成|轻轻从))|(?:边缘|面包|面皮|面杖|面块|面团|面上|^)[擀搟]一下|[擀搟]一下，两边薄/,
      '擀开', 'Roll out the dough',
      '从中间向外推，回到中间再换方向。根据本步要求调整中心和边缘的厚度。',
      'Roll from the middle outward. Return to the center and change direction, shaping the thickness as directed.',
      board + oval(118, 77, 71, 38, gold) + oval(118, 74, 71, 37, dough) +
      gloss('M69 57Q79 47 104 45') +
      at(118, 74, path('M-85-13H83V13H-85Q-97 0-85-13Z', '#bc7e47') +
        oval(83, 0, 7, 13, '#fac177') + oval(83, 0, 3, 7, 'none', '#a36b38') +
        mark('M-75-6H65M-56 4H-25M16 7H54', '#ebba75', 2.7), 1, -9) +
      arrow('M110 52L104 16', 104, 14, -99) + arrow('M126 98L132 133', 132, 135, 81)],

    ['proof', /保鲜膜发酵3天|(?:酵母|发面).{0,85}发酵|发面，牛奶|第一次的发酵|发到出现小蜂窝|包好上锅喷点水，再饧发|室温自然发酵/,
      '发面', 'Let the dough rise',
      '记下面团起初的位置，观察体积和细小气孔的变化。发到什么程度以本步为准。',
      'Note the starting height. Watch for expansion and small air pockets. Follow this step’s target for the rise.',
      shade(55, 112, 39) + shade(184, 112, 40) +
      [55, 184].map((x,i) => at(x, 0,
        path('M-42 44L-31 100Q0 117 31 100L42 44Z', '#d9e9df') + oval(0, 44, 42, 12, '#b6d2d0', blue) +
        path(i ? 'M-39 53Q-31 20 0 20Q32 20 39 53L30 99Q0 114-30 99Z' : 'M-34 77Q-17 49 18 62Q30 65 34 77L30 99Q0 114-30 99Z', dough) +
        (i ? [[-22,56,5],[0,40,7],[19,53,4],[7,67,4],[-8,80,5],[21,86,3],[-25,91,2]].map(([x,y,r]) => oval(x,y,r,r,'#f7ca70',toast)).join('') : '') +
        path('M-42 44L-31 100Q0 117 31 100L42 44M-41 45Q0 68 41 45', 'none', blue, 2.8) +
        '<path d="M-37 72Q0 90 37 72" stroke="#b15e34" stroke-dasharray="4 4"/>' +
        gloss('M-33 57l5 28'))).join('') + next + arrow('M225 61V24', 225, 22, -90)],

    ['knead', /揉(?:面|透|光|成(?:面团|团|软硬|光滑)|至(?:光滑|均匀|盆)|到(?:不粘手|表面光滑)|一揉|第一遍|第二遍)|(?:面团|克水|油面|好的面|面里|面光).{0,15}揉(?:匀|均匀|一下|至|一遍|进|搓)|反复折揉|和匀后反复揉搓|再揉(?:一次|\d+分钟|。)/,
      '揉面', 'Knead the dough',
      '用掌根往前推，折回后再转个方向。按本步要求控制揉的程度。',
      'Push forward with the heel of your hand. Fold back, turn and repeat to the texture specified.',
      board + shade(113, 112, 66) +
      path('M43 91Q37 68 71 55Q112 37 161 55Q184 62 184 88Q179 114 116 115Q65 115 43 91Z', '#f4c77d') +
      path('M57 96Q76 72 107 79Q155 88 178 65Q168 44 123 43Q76 38 56 64Q38 81 57 96Z', dough) +
      mark('M73 101Q107 116 158 100', '#d3a158', 2.4) +
      path('M214 19L180 19Q165 12 150 13L110 22Q99 24 93 31L68 48Q61 55 71 60L78 57L73 63Q70 72 81 71L90 65Q83 73 92 77Q96 79 104 72L112 66Q108 78 121 73L140 61Q147 62 156 69Q174 76 184 58L194 48 220 43', '#f6c496') +
      path('M78 57L102 39M90 65L113 45M112 66L128 51M102 32Q112 28 120 31M140 61Q133 59 128 64Q122 70 130 76Q140 83 157 79Q174 77 181 61', '#f6c496', '#95592e', 1.8) +
      path('M198 15L217 11 228 45 209 50Z', blue) + mark('M203 16l10 30', white, 2.1) +
      arrow('M79 28Q50 32 36 62', 35, 64, 118)],

    ['doughMix', /和面(?!粉|团|包|条|糊|都|前)|(?:搅|拌|打)成絮状|(?:水|面粉)和成.{0,5}面团/,
      '和面', 'Bring the dough together',
      '按配方加入液体，把四周的干粉往中间拢。边拌边查看碗底还有没有干粉。',
      'Add the liquid as directed. Draw dry flour inward from the sides and check the bottom as you mix.',
      sticksInBowl(flour + path('M76 62Q75 54 90 53L112 58Q121 52 138 58Q152 65 164 60Q170 77 155 78L121 81 101 77 84 79Q73 78 76 62Z', dough, '#c89857', 1.7) +
        mark('M85 69l13-5 11 4M129 62l-6 5M152 69l-8 3', toast, 2.5)) +
      path('M42 13Q47 24 58 20L71 13 80 18 70 29Q56 46 37 38L24 26Z', '#bbd6d0') +
      path('M26 24Q49 34 71 13L80 18Q56 47 24 26Z', white) +
      path('M77 20Q90 25 97 55L92 56Q85 33 72 25Z', '#b9dbe0', blue, 1.5) +
      arrow('M49 86Q79 106 110 96', 111, 96, -19)],

    ['restDough', /(?:^|[^置])[醒饧]面(?!之后|后)|[醒饧]发(?!好)|(?:盖严|盖好|再|盖上|揉面后|包好|面团|保鲜膜|饼|花卷|摔面|馒头|面皮|覆膜).{0,12}[醒饧](?:约|半|\d|一会|几分钟|。)|(?:^|，|。)[醒饧](?:约?\d+|一会|几分钟)|(?:折|面|粉).{0,12}发酵(?!好)|封点油，放20分钟|盖上保鲜膜20分钟|摔面，放置醒面/,
      '饧面', 'Rest the dough',
      '按菜谱静置，让面团松弛。盖住暂时不用的面，防止表面风干。',
      'Rest as directed to let the dough relax. Keep unused portions covered so the surface stays soft.',
      shade(100, 123, 80) + path('M22 95Q10 54 51 38Q87 18 143 37Q185 48 178 94Q168 121 98 123Q33 120 22 95Z', dough) +
      path('M17 66Q29 33 58 29Q101 11 149 32Q178 39 190 79L185 104Q168 82 152 88Q125 103 100 89Q80 80 61 91Q28 106 15 88Z', '#c4dfdc') +
      mark('M35 79Q42 50 62 36M74 80Q69 55 84 30M110 83Q107 54 101 31M151 80Q153 54 128 32', '#95beb9', 2.1) +
      mark('M18 80Q31 97 61 83Q81 72 102 82Q122 96 150 80Q170 74 187 92', blue, 3.8) +
      oval(183, 84, 39, 39, white) + oval(183, 84, 33, 33, 'none', blue) +
      path('M183 59V84L202 94', 'none', ink, 3.1) + oval(183, 84, 3, 3, red, red) +
      mark('M183 53v3m0 56v3m-31-31h3m56 0h3', ink, 2.4)]
  ];
})();
