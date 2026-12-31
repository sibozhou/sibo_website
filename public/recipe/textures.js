const textureVisuals = (() => {
  const ink='#513b2c', milk='#fff9e9', jade='#799452', blue='#71969b', ice='#d7e8e2',
        gold='#f4be64', rust='#d56936', amber='#aa4b25', tea='#863e29', clear='none';
  const p=(d,f=clear,s=ink,w=2.1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const o=(x,y,a,b,f,s=ink,w=2.1)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const line=(d,s=ink,w=1.7)=>p(d,clear,s,w);
  const place=(x,y,art,r=0,k=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${art}</g>`;
  const shade=(x,y,a,b)=>o(x,y,a,b,'#eadac0',clear);
  const dots=(coords,color)=>coords.map(([x,y,r])=>o(x,y,r,r,color,clear)).join('');
  const bubbles=(coords,f,s)=>coords.map(([x,y,r])=>place(x,y,
    o(0,0,r,r*.86,f,s,1.6)+(r>=5?line(`M-${r*.57} 0 Q-${r*.48} -${r*.48} 0 -${r*.51}`,milk):''))).join('');
  const wisp=p('M1 32C-15 19 10 15 0 0C19 13 -5 22 1 32','#cfbaa1',clear);
  const steam=place(80,20,wisp,-8,.74)+place(114,5,wisp)+place(151,15,wisp,8,.87);
  const plate=shade(124,118,84,15)+o(120,92,105,38,blue)+o(120,88,105,38,milk)
    +o(120,88,97,32,clear,blue,1.6)+o(120,88,85,25,'#e1e9db',blue,1.4);
  const bowl=(liquid)=>shade(122,135,61,9)
    +p('M28 91Q36 125 91 134L94 139H146L149 134Q204 125 212 91Z',blue)
    +p('M36 101Q61 118 120 118T204 101Q193 119 160 126Q90 142 47 114Z',ice,clear)
    +line('M93 135Q120 138 148 135')
    +o(120,91,92,23,milk)+o(120,92,84,17,ice,blue,1.5)
    +p('M39 96C57 77 182 77 201 96C185 113 55 114 39 96Z',liquid,ink,1.7);
  const wok=(f)=>shade(120,129,72,10)
    +p('M17 78Q30 128 120 132Q210 128 223 78Z','#53777c')
    +line('M39 103Q61 121 105 123',ice,2.8)
    +o(120,77,103,40,ice)+o(120,78,96,34,'#64898d')
    +p('M27 85C32 47 208 47 213 85C198 121 42 121 27 85Z',f);
  const chips=[['#ffe69b','#e9ae50','#fff8cc'],[gold,'#cb7b2e','#ffea98'],
    ['#d9863d','#9d4727','#ffc466'],['#9a482a','#682f22','#e78543']];
  function browned(i) {
    const [face,edge,light]=chips[i];
    const piece=p('M-39 -7Q-41 -13 -30 -16L16 -20Q32 -20 37 -9L40 3Q42 14 30 17L-18 22Q-34 23 -36 12Z',edge)
      +p('M-39 -7Q-41 -13 -30 -16L16 -20Q32 -20 37 -9L39 -2Q41 6 28 8L-23 14Q-36 14 -37 5Z',face)
      +p('M-34 -6Q-35 -11 -27 -12L7 -16Q-5 -11 -20 -10L-14 -8Q-28 -8 -34 -2Z',light,clear)
      +p('M-34 3Q-28 9 -20 6T-5 7Q4 9 12 3L22 4Q32 2 35 -5L35 1Q33 5 24 5L-22 11Q-32 11 -34 3Z',edge,clear)
      +dots([[-18,1,2.1],[-12,-2,1.1],[16,-9,2.2],[21,-7,1.3],[19,-4,1],[-29,-3,1],[0,2,1.4]],edge)
      +line('M28 -8L31 -4M-25 17L-17 16',light,2);
    return place(0,-21,plate)+shade(121,77,72,14)+place(80,52,piece,-26,.94)
      +place(158,52,piece,21,.97)+place(117,76,piece,-8,1.12)
      +line('M53 126H187','#caae88',1.6)+chips.map(([f],j)=>place(54+44*j,126,
        (i===j?o(0,0,16,16,milk)+p('M-4 -23H4L0 -19Z',ink,clear):'')+o(0,0,11,11,f,ink,1.7))).join('');
  }
  const caramel=wok('#a54822')
    +p('M31 85Q44 57 105 61C67 69 68 80 101 86Q131 94 174 82Q153 103 89 101Q44 99 31 85Z',rust,clear)
    +p('M36 83Q47 63 83 65Q43 79 72 91Q82 96 98 98Q49 95 36 83Z',gold,clear)
    +bubbles([[58,84,7],[78,72,4],[87,92,6],[99,70,8],[102,92,3],[119,80,4],[137,92,10],[162,76,6],[181,85,8],[193,75,4],[155,96,3]],'#df7e32',tea)
    +p('M105 64Q113 48 146 39L208 6Q220 2 222 15L158 51Q148 69 120 76Q102 79 105 64Z','#d69c62')
    +line('M166 36L211 12','#ffdea0',3)
    +p('M103 66Q108 53 124 51Q146 48 144 59Q142 68 130 71C121 74 128 87 120 87C112 87 119 74 110 74Q101 74 103 66Z',tea)
    +line('M110 64Q114 57 125 56',gold,2.7)
    +[gold,rust,tea].map((c,i)=>o(35+i*28,24,10,10,c)).join('');
  const reduce=shade(120,132,84,10)+steam
    +p('M23 52Q23 128 71 133H169Q217 128 217 52Z',blue)
    +p('M31 55Q34 119 73 126H167Q206 119 209 55Z',milk)
    +o(120,53,97,13,ice)+o(120,53,89,8,milk,blue,1.5)
    +'<path d="M37 73Q119 86 203 73" stroke="#b97c4e" stroke-dasharray="5 5"/>'
    +p('M44 100Q76 94 116 100T196 100Q186 124 167 126H73Q54 123 44 100Z',amber)
    +line('M58 103Q72 100 85 103M136 107Q163 108 184 103',gold,2.7)
    +bubbles([[86,98,7],[101,100,3],[153,102,5],[171,99,4]],rust,tea)
    +p('M114 64H126V82H135L120 96L105 82H114Z',rust);
  function sauce(stage) {
    const f=[gold,rust,amber][stage];
    const pour=[
      p('M83 53Q97 58 112 51Q104 58 101 66C98 73 92 72 92 65Q92 59 83 53Z',f)
        +p('M96 76Q106 88 96 89Q87 89 96 76Z',f)+line('M80 95Q97 102 114 95',milk,2),
      p('M77 52L115 50Q103 57 102 70L101 90Q102 95 111 96Q97 101 82 96Q93 95 93 89L92 67Q90 56 77 52Z',f)
        +line('M95 63L96 85','#ffd694',2.2),
      p('M72 51L118 46Q113 60 105 72Q99 80 112 86C129 93 120 100 103 100L81 99Q66 95 86 90C97 87 75 84 81 69Q87 58 72 51Z',f)
        +line('M87 90Q104 92 112 86M88 82Q92 86 101 86',tea)
        +line('M94 58C95 65 83 70 89 77M85 95Q99 97 105 94',gold,2.6)
    ][stage];
    return bowl(f)+line('M56 94Q64 90 77 90M141 101Q167 101 182 95','#ffe5a6',2.6)
      +p('M44 35C54 18 111 18 135 29L207 7Q220 3 224 13Q225 20 213 23L145 39C135 60 105 63 78 61Q40 58 44 35Z',blue)
      +p('M44 35C54 18 111 18 135 29L207 7Q218 4 221 12L139 34Q125 50 87 51Q42 51 44 35Z',ice)
      +line('M156 28L209 13',milk,3)
      +p('M47 39C60 26 108 26 135 35Q120 51 108 53L100 62Q93 63 86 55Q52 54 47 39Z',f,clear)
      +pour+p('M48 38C65 25 114 27 133 34Q125 48 107 51L85 53Q55 52 48 38Z',f,clear)
      +line('M47 38Q56 29 88 29Q113 28 134 34M48 39Q54 51 83 54M110 52Q128 47 134 35',ink,1.8)
      +line('M60 37Q71 33 87 34M95 34L100 35',milk,2.7);
  }
  function water(rolling) {
    const crest=rolling?'M36 69Q47 54 62 65Q71 72 81 59Q100 40 119 63Q133 76 151 55Q165 43 178 62Q186 70 204 60':'M36 67Q54 63 85 66T139 65T204 67';
    const air=rolling?[[49,83,7],[65,76,13],[89,94,9],[100,67,15],[81,107,4],[114,103,6],[125,82,9],[142,98,11],[159,64,17],[177,84,8],[194,71,6],[156,111,4],[122,114,3],[134,56,5],[69,50,5],[187,101,4]]
      :[[47,74,4],[48,90,2],[55,97,2.5],[59,106,3],[72,108,2],[80,113,3],[86,112,1.8],[112,86,2],[123,113,2.8],[131,111,2],[154,109,3],[166,97,2.5],[177,89,3],[183,102,3],[193,81,2],[194,66,5],[184,67,2.5]];
    return shade(120,134,81,9)+p('M30 69H10Q3 72 10 80L36 86M210 69H230Q237 72 230 80L204 86',blue)
      +p('M26 51Q27 122 62 134H178Q213 122 214 51Z',blue)
      +p('M35 51Q37 117 65 125H175Q203 117 205 51Z',milk)
      +o(120,51,94,11,ice)+o(120,51,86,6,milk,blue,1.3)
      +p(crest+'Q200 118 175 125H65Q41 117 36 69Z','#b3d5d5')
      +p('M56 108Q119 121 184 108Q179 119 171 120H69Q59 117 56 108Z','#88b3b5',clear)
      +bubbles(air,ice,'#46747d')+steam
      +(rolling?place(56,21,wisp,-24,.65)+place(185,10,wisp,20,.95)+line('M75 38L69 32M171 39L174 33M89 39V32',blue,2.4):line('M72 71Q91 73 105 71M130 72L148 70',milk,2.8));
  }
  const bubbling=wok(rust)+steam
    +line('M42 87Q61 104 113 103M158 101Q183 98 196 89',gold,3)
    +bubbles([[50,77,8],[65,86,4],[78,72,12],[95,86,5],[108,70,9],[129,85,15],[147,69,5],[162,75,10],[185,83,7],[166,94,5],[105,97,4]],'#f3a443',tea)
    +line('M119 56L115 47M128 54L130 44M137 58L144 51',tea,2.4);
  const foamPatch=p('M-31 4Q-35 -5 -25 -6Q-22 -16 -12 -11Q-4 -22 8 -12Q14 -17 22 -8Q35 -8 30 4Q21 11 11 8Q5 15 -8 9Q-20 14 -23 7Q-29 10 -31 4Z','#e8cfab')
    +bubbles([[-23,0,4],[-13,-5,5],[1,-8,6],[14,-3,4],[21,0,3],[-3,3,5]],milk,'#9f7655')
    +dots([[-14,3,2],[-8,-9,1.5],[9,3,2.5],[16,4,1.4],[7,-4,1.6]],'#a27957');
  const slick=p('M-32 2C-32 -5 -11 -13 -2 -8C3 -5 26 -11 31 -3C39 9 6 6 1 9Q-25 14 -32 2Z',gold,'#9c6028',1.7)
    +line('M-23 0Q-17 -5 -8 -4M14 -3L22 -3',milk,2.6);
  function skimming(fat) {
    const patch=fat?slick:foamPatch;
    return wok('#f7e1ac')+place(71,76,patch,-8,.79)+place(142,92,patch,3,.58)
      +place(179,77,patch,-4,.43)
      +bubbles([[76,91,3],[87,96,4],[64,90,2],[154,69,3],[164,65,2]],fat?gold:milk,'#a27957')
      +line('M96 87Q113 89 121 84M102 91Q114 95 128 89',milk,2.4)
      +p('M134 54L209 7Q221 2 223 15L143 64Z',blue)
      +line('M165 40L212 11',ice,2.6)
      +p('M62 56Q104 40 159 46Q158 72 124 76Q72 86 62 56Z',blue)
      +place(110,51,o(0,0,49,13,ice),-6)
      +place(110,51,patch,-6,1.28)
      +line('M71 65Q87 76 113 73',milk,2.2)
      +p('M105 80Q113 90 105 91Q98 91 105 80Z','#f7e1ac',ink,1.5);
  }
  const redOil=wok('#e36b2e')+place(95,14,wisp,5,.94)+place(132,23,wisp,10,.68)
    +p('M52 81Q53 70 74 70Q81 62 96 67Q103 57 121 65Q150 55 156 69Q173 63 175 73Q195 76 181 86Q174 96 152 91Q147 101 130 94Q112 103 92 95Q66 99 67 90Q50 90 52 81Z','#9e3f23')
    +line('M43 78Q46 70 63 68M54 92Q67 101 93 104M157 103Q185 101 193 88M181 71L191 75','#ffd58a',3.4)
    +line('M78 80L85 75M97 88L113 84M121 72L138 70M147 84L154 86M162 77L168 76',rust,4)
    +dots([[70,84,2],[82,88,2.7],[103,75,2],[122,90,2],[118,78,3],[165,83,2],[146,77,2]],gold)
    +bubbles([[44,84,3],[99,64,4],[143,94,5],[181,83,3]],rust,tea);
  const belly=p('M-35 -14Q-20 -19 -1 -16T34 -17L36 12Q21 17 -4 14T-35 15Z','#ffe2ae')
    +p('M-35 -14Q-20 -19 -1 -16T34 -17V-9Q18 -6 -1 -10T-35 -8Z',rust)
    +p('M-35 0Q-18 -6 0 -1T35 -1V7Q21 12 0 6T-35 9Z','#bb6748',ink,1.6)
    +line('M-28 -4L-19 -6M12 -5L23 -4',milk,2.4);
  const rendered=wok('#f2cb77')+place(76,56,belly,-19,.89)+place(159,54,belly,16)+place(111,84,belly,5,1.04)
    +bubbles([[57,82,5],[69,87,3],[78,95,4],[160,86,7],[173,89,4],[185,80,4],[156,96,3]],'#fff4b3','#af7330')
    +line('M47 58L40 52M57 40L55 31M111 30L115 19M127 31L133 25M187 38L195 30',rust,2.5);
  const translucent=plate+place(0,5,p('M45 90Q65 32 93 21Q112 49 89 94Z',jade)
    +line('M56 85L89 33','#c6d69b',2.8)
    +p('M49 82Q62 31 99 28Q122 57 105 93Q76 104 49 82Z',milk)
    +line('M94 33Q63 48 58 86M102 38Q79 49 75 91M106 49Q93 62 91 90','#c9a975',2.3)
    +p('M140 92Q150 29 186 19Q204 47 181 94Z',jade)
    +line('M149 89L181 32','#dce8af',2.8)
    +p('M138 82Q151 31 188 28Q211 57 194 93Q165 104 138 82Z','#fff6cb99')
    +line('M183 33Q152 48 147 86M191 38Q168 49 164 91M195 49Q182 62 180 90','#95854a',1.7)
    +line('M163 56Q170 45 179 40M185 61L190 54',milk,3)
    +p('M110 50H124V44L136 55L124 66V60H110Z',rust));
  const sticks=p('M95 49L204 5Q210 4 211 12L97 54ZM104 64L219 17Q225 16 226 24L106 69Z','#c08349')
    +line('M193 11L198 16M207 23L211 29');
  const bind=bowl('#d88669')+sticks
    +p('M48 97Q47 87 59 87Q60 78 72 81Q86 81 92 65Q82 62 85 54Q81 43 94 43Q99 31 108 39Q119 30 126 39Q142 39 138 51Q143 61 128 65Q116 75 137 80Q145 70 156 80Q168 77 173 89Q185 89 188 99Q115 116 48 97Z','#eca488')
    +line('M109 66Q107 78 97 83M114 72Q112 82 121 88M77 94Q89 85 94 90M124 46Q134 42 133 50M145 87Q154 83 161 90','#ad5338',2.5)
    +line('M99 44Q105 39 110 44M92 56L97 54M101 69L95 78M64 89L69 87',milk,2.6)
    +dots([[104,51,2],[113,58,2.8],[76,85,2.4],[130,92,3],[150,99,2],[173,95,2.8],[110,96,2],[121,50,1.9],[89,98,2.3]],jade)
    +p('M104 64L219 17Q225 16 226 24L106 69Z','#c08349')+line('M207 23L211 29');
  const eggSet=wok('#f7b735')
    +p('M51 84Q43 68 70 62Q76 48 98 54Q114 39 137 54Q161 46 173 66Q201 72 185 89Q172 102 155 95Q134 109 119 98Q105 106 89 96Q64 102 51 84Z','#ffe598')
    +p('M63 84Q80 91 87 73T120 62Q108 64 113 75Q118 86 98 96Q108 87 98 84Q87 101 63 84ZM123 87Q139 84 140 69Q150 58 164 66Q150 68 159 79Q172 90 182 80Q180 95 160 91Q146 77 141 90Q135 96 123 87Z',gold,ink,1.6)
    +line('M60 73Q66 65 78 65M87 60L97 59M123 58L131 60M121 93Q131 97 138 95M174 70L181 76',milk,3)
    +place(96,15,wisp,5,.76)+place(141,6,wisp,7,.92);
  const gel=plate+shade(124,97,62,12)
    +p('M66 40L121 24L176 40L181 93L123 110L61 91Z','#e58050')
    +p('M121 54L176 40L181 93L123 110Z','#bf5a38')
    +p('M66 40L121 24L176 40L121 56Z','#ffb975')
    +line('M77 41L117 29M74 49L72 73M72 80V83M130 61L164 52M129 65L130 97','#ffdfb0',3.2)
    +bubbles([[97,79,4],[109,86,2],[152,69,4],[145,75,2]],'#f8b379',rust)
    +line('M56 29Q48 41 52 53M45 25Q37 36 40 49M186 30Q194 42 190 54M198 26Q205 37 202 50',tea,2.2);
  const coat=bowl('#ffe4a4')
    +p('M70 32L132 52Q151 59 144 76Q138 88 126 78Q117 75 117 83C116 96 108 91 106 82Q105 73 94 69L62 59Q42 50 54 36Q59 29 70 32Z','#f8dca0')
    +p('M66 38L134 61Q140 63 135 70Q132 74 122 69L63 50Q52 45 60 39Z','#d99064','#9f5f3d',1.5)
    +line('M58 54L85 63M123 57L134 60M86 92Q92 96 102 95M127 93Q144 97 151 94',milk,3)+sticks
    +p('M69 67Q78 81 69 82Q60 81 69 67Z','#f9de9d',ink,1.7);
  const whipped=bowl(milk)
    +p('M53 96Q46 83 64 78Q78 74 73 58Q91 61 92 75Q116 71 108 48Q133 52 134 76Q149 87 155 63Q167 69 168 83Q189 82 188 98Q118 117 53 96Z','#fffdf6')
    +line('M59 90Q83 87 81 73M96 87Q122 83 120 63M130 97Q158 96 159 79','#bab69f',2.4)
    +p('M146 35L201 6Q216 3 214 16L154 45Z',blue)+line('M163 30L201 10',ice,2.5)
    +place(123,48,o(0,0,31,19,'#fffdf6')+o(0,0,31,10,clear)+line('M-31 0H31M26 -7V7'),-25)
    +p('M93 59Q104 43 114 50Q129 45 131 58Q126 55 122 62Q115 71 113 60Q97 64 93 59Z','#fffdf6');


  const cool=place(-4,5,bowl('#eda559'),0,.93)
    +line('M55 93Q71 87 94 88M135 95L156 92',milk,2.7)
    +place(68,18,wisp,-18,1.48)+place(111,29,wisp,5,1.08)+place(147,43,wisp,12,.66)
    +p('M176 18Q182 13 189 18V56H201L183 78L164 56H176Z',blue)
    +line('M181 24V47',ice,2.8)
    +line('M31 62H63Q72 62 69 54Q67 50 61 53M43 71H93M106 71H142',blue,2.2);
  const snow=Array.from({length:6},(_,i)=>place(0,0,line('M0 0V-18M-6 -15L0 -10L6 -15','#487887',2.6),i*60)).join('');
  function fridge(frozen) {
    const tray=p('M58 74H153L149 105Q149 111 141 111H70Q63 111 63 105Z',milk)
      +p('M66 88Q73 84 82 86T99 86T120 85T144 86L142 104H70Z',frozen?'#96c2cd':gold,clear)
      +p('M55 73Q54 66 60 66H151Q157 66 156 73V78H55Z',frozen?blue:jade)
      +line('M66 72H93',milk,2.2);
    return shade(123,135,96,8)
      +p('M34 24Q34 12 46 12H165Q177 12 177 24V129H34Z',blue)
      +p('M45 23H166V118H45Z',ice)
      +p('M177 13L212 25Q218 27 218 36V127L177 135Z',milk)
      +p('M185 41L209 46V109L185 113Z',ice,blue,1.7)
      +line('M186 79H209M45 111H166',blue,3)+tray
      +(frozen?place(104,44,snow)+place(65,49,snow,13,.58)+place(144,48,snow,-14,.58)
          +line('M80 101L87 93H99L104 100L112 94H129',milk,2.7)
        :place(106,43,snow,0,.89)+line('M63 37H82M128 37H147M69 49H82M128 49H141',blue,2.3)
          +line('M76 91H91M99 91L104 91',milk,2.7));
  }
  const husk=o(0,0,6,5.6,rust)+o(1,-1,2.8,2.4,tea,clear)+line('M-3 -1Q0 -5 3 -2',gold,1.6);
  const groundSpice=shade(117,130,98,10)
    +p('M25 62Q29 100 63 116L57 128H124L119 116Q150 101 155 62Z',blue)
    +line('M44 87Q58 106 84 111M70 122H111',ice,3)
    +o(90,61,65,20,milk)+o(90,61,57,13,blue)
    +place(51,60,husk,-8)+place(68,57,husk,4)+place(60,66,husk,10)+place(82,64,husk,-8)
    +p('M84 72Q82 57 116 43L167 9Q183 5 187 22L135 58L124 71Q96 76 84 72Z','#d8a26d')
    +line('M102 59L164 18','#ffdfa8',3)
    +line('M93 39Q113 29 123 16M108 41L127 27',amber,2.1)
    +p('M149 79L170 86L173 79L184 94L166 99L168 93L147 85Z',rust)
    +p('M133 126L161 111Q170 101 183 108L220 126Q174 139 133 126Z','#c16c39')
    +line('M149 123L163 116M168 116L173 113',gold,2.2)
    +dots([[161,124,1.5],[176,120,1.7],[170,126,1.2],[183,116,1.6],[194,123,1.3],[189,120,1.3],[202,130,1.7],[152,130,1.4],[214,132,1.5]],tea);
  const curd=p('M-22 4Q-25 -7 -13 -6Q-7 -18 2 -11Q15 -16 16 -5Q27 0 20 7Q13 15 4 11Q-6 17 -11 10Q-21 13 -22 4Z','#ffde7e')
    +p('M-19 4Q-9 8 -5 2Q5 -6 13 1Q5 1 4 6Q-7 12 -19 4Z',gold,clear)
    +line('M-13 -2Q-9 -8 -2 -7M7 -7L11 -5',milk,2.6)
    +line('M-9 6Q-5 -2 5 0',amber,1.5);
  const eggCurds=wok('#94b4b3')+place(69,72,curd,-20)+place(116,72,curd,9,.94)
    +place(163,76,curd,12,1.17)+place(97,90,curd,8,1.19)+place(132,93,curd,-17,.79)
    +p('M50 36L142 36L208 6Q221 3 222 17L148 51Q101 72 50 42Z','#ce9356')
    +line('M161 35L211 12','#ffe4a1',2.8)
    +place(73,34,curd,9,.92)+place(110,28,curd,-8)+place(94,42,curd,7,.86)
    +line('M30 47L32 34M39 48L43 38',amber,2.3);
  const glazed=p('M-26 -12L-8 -23L26 -15L24 13L7 23L-27 13Z','#fab967')
    +p('M-26 -12L7 -3L26 -15L24 13L7 23L-27 13Z','#df8b46')
    +p('M7 -3L26 -15L24 13L7 23Z','#bd6530')
    +p('M-27 -13L-8 -24L27 -16L26 -3Q17 4 16 -2Q12 -5 9 2C4 11 -2 -6 -9 -1Q-14 8 -19 -3Q-20 -8 -27 -7Z',rust)
    +line('M-18 -14L-7 -19L4 -16M-15 -10L2 -6L14 -12','#ffe2ac',2.5)
    +dots([[-5,5,1.8],[-12,7,1.5],[2,12,1.2],[16,9,1.3]],tea);
  const sauceCoat=plate+o(120,92,80,19,rust)
    +place(74,87,glazed,-7,.87)+place(163,83,glazed,11,.87)+place(119,96,glazed,5,.83)
    +place(0,-6,sticks)+place(107,43,glazed,-13,1.19)
    +p('M104 58L219 11Q225 10 226 18L106 63Z','#c08349')+line('M207 17L211 23')
    +p('M108 71Q116 82 108 82Q100 82 108 71Z',rust,ink,1.5);
  const heatOil=wok('#f8cf70')
    +line('M46 83Q57 73 79 74T122 74M69 92Q84 86 105 91T148 90M129 99Q162 92 173 98',milk,3.3)
    +line('M53 88Q65 81 85 82M108 80L119 80M165 88Q181 89 191 81','#ce8030',2)
    +p('M138 80L174 36L179 42L142 82Z',ice)
    +o(187,36,31,30,blue)+o(187,36,25,24,milk)
    +line('M168 36H172M174 23L177 26M187 18V22M200 23L197 26M206 36H202',ink,2)
    +line('M187 41L193 25',rust,3)+o(187,41,3.4,3.4,rust);
  const flame=p('M0 0Q-16 -2 -9 -19Q-7 -12 -5 -13Q-2 -19 -3 -31Q13 -19 10 -8Q9 -1 0 0Z',rust)
    +p('M-1 -2Q-7 -4 -2 -10L1 -17Q8 -6 2 -2Z',gold,clear);
  function burner(high) {
    const fire=(high?[.8,1.15,1.38,1.15,.8]:[.4,.48,.57,.48,.4])
      .map((s,i)=>place(64+28*i,106,flame,0,s)).join('');
    return shade(120,132,94,9)+p('M38 116L52 102H188L202 116V127H38Z',blue)
      +line('M38 116H202',ink,2)+line('M49 122H91',ice,2)
      +p('M21 55Q29 63 50 67L54 104H43L40 74Q25 71 21 55ZM219 55Q211 63 190 67L186 104H197L200 74Q215 71 219 55Z',blue)
      +p('M21 27Q30 65 120 65Q210 65 219 27Z','#57797b')
      +o(120,26,99,17,ice)+o(120,26,89,10,'#91b0ac')
      +line('M44 46Q71 58 106 58',ice,2.7)+fire
      +o(120,122,14,14,milk)+place(120,122,line('M0 4V-9',rust,4),high?52:-52);
  }

  return [
    ['pale',/微黄|浅黄|淡黄|略黄/,'微黄','Pale gold',
      '薄边刚泛黄，大面还很浅。','The thin edges are just turning yellow. Most of the surface is still pale.',browned(0)],
    ['golden',/金黄|金色/,'金黄色','Golden',
      '看表面大部分，颜色像蜂蜜，边缘稍深。','Look for a honey-gold surface with slightly darker edges.',browned(1)],
    ['toasted',/焦黄|微焦/,'焦黄或微焦','Toasted edges',
      '焦黄比金黄深。若只要微焦，留意刚出现的褐色斑点。','Toasted areas are deeper than gold. For light browning, look for the first brown spots.',browned(2)],
    ['auburn',/枣红|褐色|棕红/,'褐色与枣红色','Brown to mahogany',
      '枣红色是在深褐色里透出红调，像干红枣的皮。','For the red-brown stage, look for the mahogany tint of a dried red date.',browned(3)],
    ['caramel',/炒糖色|熬制?糖色|焦糖色|糖色出小泡|炒白砂糖，糖黄/,'糖色变化','Caramel stages',
      '糖液从浅金转琥珀，再转红褐。按本步指定的颜色或泡形判断。','Syrup darkens from pale gold through amber to red-brown. Follow the color or bubble cue in this step.',caramel],
    ['reduce',/收汁|收浓|收膏/,'收汁','Sauce reduction',
      '对照锅壁上原来的汤汁水位。水分蒸发，液面降低，汤汁渐浓。','Check the original liquid line on the pan. As water evaporates, the level falls and the sauce concentrates.',reduce],
    ['thinGlaze',/勾个?薄芡|薄薄勾芡|稍微勾[点个]?芡/,'薄芡','Light glaze',
      '汁在勺上轻挂一层，倾斜时仍能轻快滴落。','The sauce leaves a thin film on the spoon and still drips freely when tilted.',sauce(0)],
    ['thicken',/^(?!.*(?:薄薄|稍微)勾).*勾(?:(?:个|点淀粉|生粉|第一次)?芡(?!用)|入?(?:玉米)?淀粉|汁)|玻璃芡/,'勾芡','Starch thickening',
      '淀粉受热后，汁变得顺滑，舀起时能挂在勺上。','As the starch heats, the sauce takes on a smooth sheen and starts to coat the spoon.',sauce(1)],
    ['thick',/^(?!.*(?:揉至|搅拌至|打至|抓到)).*(?:浓稠|[粘黏]稠)/,'浓稠','Thick consistency',
      '倾斜勺子，汁缓慢落下，落痕稍停才摊平。','Tilt the spoon. The sauce falls slowly and leaves a trail that lingers briefly before leveling out.',sauce(2)],
    ['simmer',/微开|微沸|水稍微有一点冒泡/,'微开','Bare simmer',
      '锅边冒出零星小泡，液面轻颤。','Small bubbles rise here and there around the edges. The surface barely trembles.',water(false)],
    ['rolling',/滚开|水开翻滚/,'滚开','Rolling boil',
      '大泡从锅底连续升起，整片水面都在翻动。','Large bubbles rise continuously from below, churning the whole surface.',water(true)],
    ['bubbling',/冒(?:小|大|鱼眼)泡|糖色出小泡|(?:均匀|开始|至)冒泡|冒泡时|熬到起泡|起泡后(?:加葱姜|倒回)/,'冒泡','Bubbling sauce',
      '看汁面鼓起再破开的泡。鱼眼泡是圆而饱满、轮廓清楚的泡。','Watch the bubbles swell and burst. “Fish-eye” bubbles have distinct, rounded domes.',bubbling],
    ['skimFoam',/浮沫|血沫|撇沫|打沫/,'浮沫','Surface foam',
      '灰白色小泡聚成片浮在汤上，勺沿贴着汤面轻轻撇起。','Look for clusters of pale gray foam. Slide the lip of the ladle just under them to skim.',skimming(false)],
    ['skimFat',/浮油|撇(?:去表面的|撇)?油/,'浮油','Surface fat',
      '浮油是发亮的油珠或油膜。勺沿贴着表面，少带汤。','Look for glossy beads or slicks of fat. Skim shallowly to leave the broth behind.',skimming(true)],
    ['redOil',/出红油|反油|油脂析出|油重新浮到酱面|西红柿炒至出油|炒番茄酱，炒出油/,'油酱分离','Oil separating',
      '酱料边缘渗出透亮的油，逐渐连成小片，颜色随酱料而变。','Look for glossy beads of oil pooling along the edges of the paste. Their color depends on the sauce.',redOil],
    ['rendered',/煸至?出油|板油.*煎出油|五花肉.*炒出油|猪油析出/,'煸出油','Rendering fat',
      '肥肉逐渐收缩，肉片周围透亮的油越来越多。','The fatty layers shrink as clear, glistening fat collects around the pieces.',rendered],
    ['translucent',/半透明|肥肉变透明|颜色透明/,'透亮','Turning translucent',
      '看薄处，原先发白的地方开始透光，能隐约看见下层的颜色。','Check the thin parts. As the cloudy color fades, a hint of the layer beneath shows through.',translucent],
    ['bind',/(?:肉|馅|虾|上浆).*上劲|搅打至?上劲|抓(?:匀至|至)?上劲|上劲了放冰箱|(?:肉|馅).*(?:搅拌至|打至|抓到|抓揉至)[粘黏]稠/,'上劲','Sticky and cohesive',
      '搅动时阻力增加，提起一部分，周围的肉也黏着跟起来。','Mixing takes more effort. Lift a portion and the surrounding pieces cling to it.',bind],
    ['eggSet',/蛋[白液]?(?:稍微|彻底)?凝固|蟹豆腐凝固|炒至凝固|稍微凝固一会翻面|稍微凝固了加少许油|蒸到凝固细嫩/,'蛋液凝固','Eggs setting',
      '蛋液受热后逐渐定形，刚凝固时还有部分蛋液在流动。','As the eggs heat, they begin to hold their shape. Some liquid still flows at the first sign of setting.',eggSet],
    ['gel',/冷藏至完全凝固|汤冻稍微凝固|凝固后取出[^。]*方块/,'冷却成冻','Gel setting',
      '初凝时还有轻微流动，完全凝固后轻晃会颤动，能保持形状。','A partly set gel still flows a little. Once set, it quivers and holds its shape.',gel],
    ['coat',/裹[上满]?(?:蛋|面|脆浆|脆皮)?糊|挂糊|蘸(?:上面)?糊|抓上淀粉糊|沾一层薄粉再粘糊/,'挂糊','Batter coating',
      '提起食材，看要挂糊的那一面，糊应均匀连成一层。','Lift the piece and look for an even, continuous layer of batter on the side being coated.',coat],
    ['cool',/待凉|晾凉|放凉|凉透|冷却/,'放凉','Cooling',
      '热气会逐渐变淡。大块食材和浓汤的中心通常比表面凉得慢。','Steam fades as food cools. The center of a large piece or a pot of thick soup usually cools more slowly than the surface.',cool],
    ['chill',/冷藏|^(?!.*(?:冰箱里?(?:冷)?冻|冻在冰箱)).*冰箱/,'冷藏','Refrigeration',
      '冷藏时把食材放在冰箱冷藏室里，容器之间留些空隙，方便冷气流通。','For chilling, use the refrigerator compartment. Leave some space between containers for cold air to circulate.',fridge(false)],
    ['freeze',/^(?!.*未列冷冻).*(?:冷冻|冰箱里?冻|冻在冰箱|冰柜)/,'冷冻','Freezer',
      '看清这一步是短暂降温、定型还是冻硬，按菜谱要求取出。','Check whether this step calls for a brief chill, firming up, or freezing solid. Follow the cue in the recipe.',fridge(true)],
    ['groundSpice',/(?:花椒|孜然|白芷|香叶|香料粉).*(?:[碾打磨制]成粉|[碾磨]碎)|焙香磨碎的花椒/,'香料研磨','Grinding spices',
      '先压裂颗粒，再磨到指定粗细。要磨成粉时，留意有没有整粒或大片硬壳。','Break up the whole spices first, then grind to the texture called for. For powder, check for whole seeds or large husks.',groundSpice],
    ['eggCurds',/炒鸡蛋|鸡蛋(?:翻炒|，?炒散|，成大块)|鸡蛋.{0,18}炒(?:碎|嫩)|炒成嫩蛋|蛋液，快速翻成块|小火推鸡蛋/,'蛋液成块','Egg curds',
      '蛋液凝成柔软的块，翻动时能保持形状。要大块就轻推，要碎些就边炒边拨散。','Soft curds hold together as you turn them. Fold gently for large pieces or stir them apart for smaller ones.',eggCurds],
    ['sauceCoat',/芡汁(?:均匀|裹|亮而均匀)|裹(?:上炒好的|上汤|一层汤|满)?汁|挂(?:上酱|汁|住肉块)|酱将肉丝完全裹均匀/,'挂汁','Sauce coating',
      '翻动食材，看看各面是否都挂着一层均匀的汁，边角也有光泽。','Turn a piece to check that the sauce clings evenly, with a sheen all the way to the edges.',sauceCoat],
    ['heatOil',/^(?!.*(?:冒烟|照搬|烟点|偏高|不宜|低油温|油温降)).*(?:油温|油热后|油热至|油烧[到至]|烧油至)/,'油温','Heating oil',
      '油变热时流动更快，表面可能出现细纹。要核对具体温度，用油温计，探针别碰锅底。','Warm oil flows more freely and may shimmer. For a temperature reading, keep the probe in the oil and clear of the pan base.',heatOil],
    ['lowFlame',/(?:^|[^中])小火|微火|文火/,'小火','Low heat',
      '用较低的火力，燃气灶的火苗短而稳。调小火后，厚锅仍会继续传热。','Use a low setting. On a gas burner the flames are short and steady. Heavy pans retain heat when you turn the burner down.',burner(false)],
    ['highFlame',/(?:^|[^中能])大火|旺火|猛火/,'大火','High heat',
      '火力强，加热快，留意食材上色和汤汁蒸发的速度。燃气灶的火苗集中在锅底。','Watch for rapid browning or evaporation. On a gas burner, keep the taller flames under the pan.',burner(true)],
    ['whipped',/蛋泡糊|固体泡沫状/,'蛋清打发','Whipped whites',
      '蛋清变白，泡沫细密，提起打蛋器能带出小尖。','The whites turn opaque with fine, close bubbles. Lift the whisk to see a small peak.',whipped]
  ];
})();
