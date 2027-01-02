// 曲モジュール⑥：それもいいね（曲データ・カード絵・ステージ絵・演出をこの1ファイルに集約）
(() => {
  "use strict";

  // ==================== 曲データ⑥：それもいいね（Wakeys / 原曲キーCメジャー・サビ全63音） ====================
  // C4=0 基準：A3=-3, C4=0, D4=2, E4=4, G4=7, A4=9, B4=11, C5=12, D5=14, Eb5=15, E5=16, F5=17
  const OFFSETS = [
    // どんどんのめり込んで (8)：どん・ど・ん・の・め・り・こ・んで
    7, 7, 4, 7, 9, 11, 12, 7,
    // この世界は (6)：こ・の・せ・か・い・は
    7, 7, 9, 7, 4, 0,
    // 誰もが (4)：だ・れ・も・が
    7, 0, 7, 0,
    // 人それぞれ (6)：ひ・と・そ・れ・ぞ・れ
    -3, -3, -3, 2, 4, 2,
    // どんどんのめり込んで (8)：どん・ど・ん・の・め・り・こ・んで
    7, 7, 4, 7, 9, 11, 12, 7,
    // この世界は (6)：こ・の・せ・か・い・は（2回目高音）
    7, 7, 16, 14, 12, 12,
    // 摩訶不思議ばかりだから (13)：ま・か・ふ・し・ぎ・ば・か・り・だ・か・ら・あ・あ
    9, 9, 12, 12, 9, 12, 9, 12, 9, 12, 15, 14, 12,
    // ちがっていても (6)：ち・がっ・て・い・て・も
    7, 9, 9, 9, 7, 7,
    // それもいいね！ (6)：そ・れ・も・い・い・ね
    7, 17, 17, 16, 14, 12
  ];

  // 「ちがっていても〜それもいいね！」以降は全員が満面の笑顔でバンザイ
  const HAPPY_STEP = 51;
  // 「摩訶不思議ばかりだから」：ジャンプが高くなり、虹と雲がはずむ
  const WONDER_STEP = 38;

  // ==================== 絵の道具箱 ====================
  // キャラは公式アニメMV（1280×720）で実測した px をそのまま座標に使う（足元の中央が原点・上がマイナス）
  const INK = "#141414";
  const LINE = `stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"`;
  const RAINBOW = ["#f24968", "#f58229", "#ffcf24", "#22a855", "#3b4bf2"];
  const n1 = (v) => Math.round(v * 10) / 10;

  // 点列を通るなめらかな閉曲線（Catmull-Rom → ベジェ）
  function blob(pts) {
    const n = pts.length;
    const at = (i) => pts[(i + n) % n];
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < n; i++) {
      const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      d += `C${n1(p1[0] + (p2[0] - p0[0]) / 6)},${n1(p1[1] + (p2[1] - p0[1]) / 6)} ${n1(p2[0] - (p3[0] - p1[0]) / 6)},${n1(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]},${p2[1]}`;
    }
    return `${d}Z`;
  }
  // もこもこの輪郭（点列は時計回り。step 間隔で外向きに bump だけふくらませる）
  function fuzz(pts, step, bump) {
    const n = pts.length;
    const at = (i) => pts[(i + n) % n];
    const line = [];
    for (let i = 0; i < n; i++) {
      const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      for (let k = 0; k < 12; k++) {
        const t = k / 12;
        const f = (a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t * t + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t * t * t);
        line.push([f(0), f(1)]);
      }
    }
    line.push(line[0]);
    const seg = line.slice(1).map((p, i) => Math.hypot(p[0] - line[i][0], p[1] - line[i][1]));
    const total = seg.reduce((a, b) => a + b, 0);
    const count = Math.max(6, Math.round(total / step));
    const marks = [];
    let i = 0, acc = 0;
    for (let k = 0; k < count; k++) {
      const want = (total * k) / count;
      while (acc + seg[i] < want) acc += seg[i++];
      const t = (want - acc) / seg[i];
      marks.push([line[i][0] + (line[i + 1][0] - line[i][0]) * t, line[i][1] + (line[i + 1][1] - line[i][1]) * t]);
    }
    let d = `M${n1(marks[0][0])},${n1(marks[0][1])}`;
    for (let k = 0; k < count; k++) {
      const a = marks[k], b = marks[(k + 1) % count];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      d += `Q${n1((a[0] + b[0]) / 2 + ((b[1] - a[1]) / len) * bump * 2)},${n1((a[1] + b[1]) / 2 - ((b[0] - a[0]) / len) * bump * 2)} ${n1(b[0])},${n1(b[1])}`;
    }
    return `${d}Z`;
  }
  const oval = (cx, cy, rx, ry) => Array.from({ length: 8 }, (_, i) => [cx + rx * Math.cos((i * Math.PI) / 4), cy + ry * Math.sin((i * Math.PI) / 4)]);

  const el = (cx, cy, rx, ry, fill, more = "") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
  const dot = (cx, cy, rx, ry, fill) => el(cx, cy, rx, ry, fill, 'stroke="none"');
  const p = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
  const ln = (d, w = 4, color = INK) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
  // ニコニコの閉じ目
  const smileEye = (x, y, r, w = 6) => ln(`M${x - r},${y + r * 0.5} Q${x},${y - r * 1.1} ${x + r},${y + r * 0.5}`, w);

  // ステージ側だけに id を付ける（カードと id が重複しないように）
  const idFor = (mode, id) => (mode === "stage" ? ` id="sm-${id}"` : "");
  const clip = (mode, id, shape, content) =>
    `<clipPath id="sm-clip-${id}-${mode}">${shape}</clipPath><g clip-path="url(#sm-clip-${id}-${mode})" stroke="none">${content}</g>`;
  // mode="stage" なら通常と笑顔を両方出力して切り替え、カードは指定のほうだけを描く
  function swap(key, mode, normal, happy) {
    if (mode !== "stage") return mode === "happy" ? happy : normal;
    return `<g id="sm-${key}-normal">${normal}</g><g id="sm-${key}-happy" style="display:none;">${happy}</g>`;
  }
  // 腕：いつもは「片手を上げて指さし＋もう片手はおなか」、笑顔のときは両手を上げる
  function arms(key, mode, axis, up, rest) {
    const mirror = `<g transform="translate(${axis * 2}, 0) scale(-1, 1)">`;
    return swap(`${key}-arm`, mode, rest, `${mirror}<g${idFor(mode, `${key}-armR`)}>${up}</g></g>`) +
      `<g${idFor(mode, `${key}-armL`)}>${up}</g>`;
  }

  // 人さし指を立てた手（手首が原点・上向き）
  const pointHand = (x, y, s, fill, w = 5.5, rot = 0) => `<g transform="translate(${x}, ${y}) rotate(${rot}) scale(${s})" stroke-width="${n1(w / s)}">
    ${p("M-14,2 C-21,-12 -20,-26 -15,-35 L-11,-61 C-9,-70 3,-69 3,-60 L1,-39 C10,-44 19,-38 17,-30 C22,-26 21,-19 17,-17 C18,-9 13,-3 9,2 Z", fill)}
    <path d="M1,-39 C-4,-34 -3,-28 3,-28 M17,-30 C12,-32 7,-31 3,-28 M17,-17 C12,-20 7,-18 4,-15" fill="none" stroke-width="${n1((w * 0.72) / s)}"/>
  </g>`;
  // おなかに当てた手（手首が原点・左向き）
  const restHand = (x, y, s, fill, w = 5.5, rot = 0) => `<g transform="translate(${x}, ${y}) rotate(${rot}) scale(${s})" stroke-width="${n1(w / s)}">
    ${p("M2,-13 C-14,-19 -30,-16 -42,-7 C-50,0 -47,5 -42,4 C-47,10 -42,15 -37,12 C-39,18 -33,21 -28,17 C-26,22 -18,21 -14,17 L2,14 Z", fill)}
    <path d="M-42,4 C-36,0 -30,-2 -24,-2 M-37,12 C-32,8 -27,6 -21,6" fill="none" stroke-width="${n1((w * 0.72) / s)}"/>
  </g>`;

  // ==================== ① ヴィーテ（科学ロボット） ====================
  function veete(mode) {
    const W = "#ffffff", COAT = "#dcdffa", HOT = "#ee1580", PINK = "#f26398", VIO = "#7b3fe4";
    const lens = (x) => el(x, -247, 25, 26, VIO, 'stroke-width="4.5"') + el(x, -247, 18, 19, "#ab86f7", 'stroke-width="3.5"');
    const normal = `${el(-19, -243, 10, 14, "#ffd21f", 'stroke-width="3"')}${dot(-17, -239, 7.5, 10.5, INK)}
      ${el(20, -243, 10, 14, "#ffd21f", 'stroke-width="3"')}${dot(18, -239, 7.5, 10.5, INK)}
      ${p("M-16,-219 Q0,-207 15,-219 Q9,-203 0,-203 Q-9,-203 -16,-219 Z", INK, 'stroke-width="3.5"')}`;
    const happy = `${smileEye(-28, -245, 12)}${smileEye(29, -245, 12)}
      ${p("M-22,-219 Q0,-210 21,-219 Q17,-196 0,-196 Q-17,-196 -22,-219 Z", INK, 'stroke-width="3.5"')}${dot(0, -201, 9, 4, "#ff4b5c")}`;
    const up = `${pointHand(-64, -193, 0.96, W)}
      ${p("M-91,-200 Q-66,-191 -44,-193 L-44,-170 L-36,-150 Q-60,-122 -80,-138 Q-92,-160 -91,-200 Z", COAT)}${ln("M-88,-178 Q-66,-170 -45,-172", 4)}`;
    const rest = `${p("M34,-190 Q64,-184 88,-152 Q88,-136 66,-130 L20,-116 L20,-154 L48,-156 L32,-168 Z", COAT)}${ln("M48,-156 L62,-157", 4)}${restHand(20, -136, 0.98, W)}`;
    return `<g ${LINE} stroke-width="5.5">
      ${p("M-17,-84 H3 V-34 H-17 Z", HOT)}${p("M3,-84 H23 V-34 H3 Z", HOT)}
      ${ln("M-16,-70 Q-7,-66 2,-70 M-16,-59 Q-7,-55 2,-59 M-16,-48 Q-7,-44 2,-48 M4,-70 Q13,-66 22,-70 M4,-59 Q13,-55 22,-59 M4,-48 Q13,-44 22,-48", 4)}
      ${p("M-48,0 C-52,-26 -40,-45 -21,-45 C-4,-45 4,-28 2,0 Z", VIO)}${p("M4,0 C2,-28 12,-46 32,-46 C52,-45 61,-24 57,0 Z", VIO)}
      ${p("M-47,-8 H2 V0 H-47 Z M4,-8 H57 V0 H4 Z", W, 'stroke-width="3.5"')}
      ${p("M-28,-184 H22 V-78 H-28 Z", HOT)}${dot(-3, -153, 23, 9, "#ff77ab")}${p("M-26,-163 H20 V-146 H-26 Z M-26,-124 H20 V-102 H-26 Z", "#ff77ab", 'stroke-width="3.5"')}
      ${p("M-30,-186 C-46,-182 -50,-172 -52,-150 L-68,-80 Q-46,-72 -25,-75 L-24,-160 L-36,-168 Z", COAT)}
      ${p("M24,-186 C42,-184 50,-172 52,-150 L74,-86 Q48,-72 19,-76 L18,-160 L32,-168 Z", COAT)}
      <g${idFor(mode, "vee-key")}>${p("M-6,-336 C-14,-346 -28,-352 -39,-348 C-51,-343 -51,-325 -40,-319 C-28,-314 -14,-321 -6,-328 Z M6,-336 C14,-346 28,-353 39,-350 C52,-345 52,-327 41,-321 C28,-316 14,-321 6,-328 Z", VIO)}
      ${el(-28, -334, 5, 5.5, "#00bdb2", 'stroke-width="4"')}${el(28, -336, 5, 5.5, "#00bdb2", 'stroke-width="4"')}</g>
      ${p("M-7,-300 V-341 Q0,-354 7,-341 V-300 Z", VIO)}
      ${p("M-70,-303 Q0,-316 70,-303 Q79,-301 77,-291 L52,-198 Q49,-188 40,-188 H-40 Q-49,-188 -52,-198 L-77,-291 Q-79,-301 -70,-303 Z", PINK)}
      ${lens(-29)}${lens(30)}${swap("vee", mode, normal, happy)}
      ${el(0, -226, 5.5, 5.5, HOT, 'stroke-width="3.5"')}
      ${p("M-4,-189 C-14,-200 -30,-201 -35,-196 C-31,-190 -33,-182 -31,-176 C-22,-170 -12,-174 -4,-183 Z M4,-189 C13,-201 28,-202 33,-197 C30,-190 32,-182 30,-176 C21,-170 12,-174 4,-183 Z", "#2eb85c", 'stroke-width="4.5"')}
      ${el(0, -186, 6, 7, "#2eb85c", 'stroke-width="4"')}
      ${arms("vee", mode, 0, up, rest)}
    </g>`;
  }

  // ==================== ② ポピン（歴史のひつじ） ====================
  function popin(mode) {
    const WOOL = "#fff2cc", BROWN = "#7c492d", RED = "#e82828";
    const normal = `${dot(-17, -128, 8, 9, INK)}${dot(17, -128, 8, 9, INK)}
      ${p("M-11,-112 Q0,-106 11,-112 Q7,-100 0,-100 Q-7,-100 -11,-112 Z", INK, 'stroke-width="3"')}`;
    const happy = `${smileEye(-21, -130, 10, 5.5)}${smileEye(21, -130, 10, 5.5)}
      ${p("M-15,-112 Q0,-106 15,-112 Q12,-95 0,-95 Q-12,-95 -15,-112 Z", INK, 'stroke-width="3"')}${dot(0, -99, 6.5, 3, "#ff4b5c")}`;
    const up = p(fuzz([[-36, -110], [-27, -104], [-26, -88], [-20, -74], [-28, -64], [-41, -72], [-46, -92]], 9, 2.4), WOOL, 'stroke-width="4.5"');
    const rest = p(fuzz([[-4, -76], [10, -84], [28, -88], [44, -82], [44, -68], [28, -62], [8, -62]], 9, 2.4), WOOL, 'stroke-width="4.5"');
    return `<g ${LINE} stroke-width="5">
      ${p(fuzz([[-22, -40], [-4, -40], [-3, -4], [-13, 0], [-24, -4]], 9, 2.2), WOOL, 'stroke-width="4.5"')}
      ${p(fuzz([[4, -40], [22, -40], [24, -4], [13, 0], [3, -4]], 9, 2.2), WOOL, 'stroke-width="4.5"')}
      ${p(fuzz([[-20, -92], [20, -92], [30, -66], [27, -38], [0, -28], [-27, -38], [-30, -66]], 10, 2.4), WOOL)}
      ${p("M-20,-80 Q0,-90 20,-80 C25,-50 14,-32 0,-32 C-14,-32 -25,-50 -20,-80 Z", "#ffffff", 'stroke-width="4"')}
      ${ln("M-4.5,-51 L4.5,-42 M4.5,-51 L-4.5,-42", 4)}
      ${p(fuzz([[-34, -182], [0, -190], [34, -182], [57, -160], [62, -130], [50, -102], [0, -88], [-50, -102], [-62, -130], [-57, -160]], 11, 2.8), WOOL)}
      ${p(fuzz([[-48, -188], [-36, -178], [-42, -160], [-58, -158], [-64, -174]], 9, 2.4), WOOL)}${p(fuzz([[48, -188], [64, -174], [58, -158], [42, -160], [36, -178]], 9, 2.4), WOOL)}
      ${p("M0,-150 C8,-163 24,-166 37,-160 C54,-152 57,-128 48,-111 C38,-94 18,-90 0,-90 C-18,-90 -38,-94 -48,-111 C-57,-128 -54,-152 -37,-160 C-24,-166 -8,-163 0,-150 Z", "#ffffff", 'stroke-width="4.5"')}
      ${ln("M-28,-143 Q-23,-149 -16,-146 M16,-146 Q23,-149 28,-143", 3.5)}
      ${swap("pop", mode, normal, happy)}
      ${el(0, -119, 4.5, 5, "#c9675c", 'stroke-width="3"')}
      ${ln("M-44,-151 L-8,-150 Q-7,-114 -24,-112 Q-42,-112 -44,-151 Z M44,-151 L8,-150 Q7,-114 24,-112 Q42,-112 44,-151 Z M-8,-147 H8 M-8,-141 H8", 6, RED)}
      ${p("M-26,-219 L-28,-185 Q0,-177 28,-185 L26,-219 Z", BROWN)}
      ${p("M-47,-227 L-4,-240 L48,-230 L10,-214 Z", BROWN)}
      <g${idFor(mode, "pop-tassel")}>${ln("M24,-224 Q42,-222 46,-212", 7)}${ln("M24,-224 Q42,-222 46,-212", 3, "#a5663f")}${p("M42,-213 L50,-213 L54,-196 L41,-195 Z", BROWN, 'stroke-width="4"')}</g>
      ${arms("pop", mode, 0, up, rest)}
    </g>`;
  }

  // ==================== ③ ウェイキー（旅するDJのクマ） ====================
  function wakey(mode) {
    const FUR = "#f48c36", RED = "#f23838", GREEN = "#18a832", GOLD = "#f5cc26", W = "#ffffff";
    const ear = (side) => {
      const cx = side * 112;
      return `<g${idFor(mode, side < 0 ? "wak-earL" : "wak-earR")}>${p(fuzz(oval(cx, -374, 38, 43), 12, 3), FUR)}
        ${el(side * 106, -374, 27, 31, INK, 'stroke="none"')}
        ${ln(`M${side * 106 - 17},-388 Q${side * 106 - 10},-396 ${side * 106 - 2},-397 M${side * 106 + 17},-360 Q${side * 106 + 10},-352 ${side * 106 + 2},-351`, 2.5, "#6b6b6b")}
        ${dot(side * 106, -374, 8.5, 9.5, "#f0304a")}${dot(side * 106, -374, 2.8, 3, INK)}</g>`;
    };
    const eye = (x, px) => el(x, -371, 15, 17, W, 'stroke-width="4.5"') + dot(px, -367, 11, 12.5, INK) + dot(px - 4, -373, 3.2, 3.6, W);
    const jaw = el(2, -325, 27, 23, W, 'stroke-width="4.5"');
    const normal = `${jaw}${p("M-23,-341 Q-8,-325 2,-329 Q14,-326 27,-343 Q17,-318 2,-317 Q-12,-318 -23,-341 Z", INK, 'stroke-width="4"')}
      ${eye(-23, -20)}${eye(25, 22)}`;
    const happy = `${el(2, -321, 30, 27, W, 'stroke-width="4.5"')}
      ${p("M-24,-339 Q2,-326 28,-340 Q26,-302 2,-300 Q-21,-302 -24,-339 Z", INK, 'stroke-width="4"')}${p("M-13,-309 Q2,-320 17,-309 Q11,-301 2,-301 Q-7,-301 -13,-309 Z", "#ff4b5c", 'stroke="none"')}
      ${smileEye(-24, -370, 14, 6.5)}${smileEye(27, -370, 14, 6.5)}`;
    const foot = (dir) => `<g transform="translate(${dir < 0 ? -56 : 46}, 0) scale(${-dir}, 1)">
        ${p("M-22,-66 Q0,-60 26,-68 L30,-34 Q30,-8 18,-4 L-40,-3 L-30,-40 Z", RED)}
        ${p("M4,-2 C10,-34 -8,-62 -34,-60 C-62,-58 -76,-30 -66,-3 Q-30,2 4,-2 Z", W)}${ln("M-66,-10 Q-30,-6 4,-10 L26,-14", 3.5)}
        ${p("M-6,-63 C-20,-74 -27,-66 -22,-60 Z M-4,-63 C10,-76 19,-68 13,-61 Z", W, 'stroke-width="3.5"')}</g>`;
    const cup = (x, tilt) => `<g transform="rotate(${tilt} ${x} -240)">${el(x, -240, 16, 21, GOLD, 'stroke-width="4.5"')}${el(x, -240, 9.5, 13.5, GOLD, 'stroke-width="3"')}${dot(x, -240, 3.5, 5.5, INK)}</g>`;
    const up = `${p("M-82,-280 C-104,-272 -117,-262 -118,-250 C-108,-236 -84,-238 -76,-250 Z", RED)}
      ${p(fuzz([[-112, -306], [-74, -306], [-66, -280], [-74, -256], [-98, -248], [-122, -264], [-122, -286]], 12, 3), FUR)}
      ${pointHand(-90, -316, 1.42, FUR)}
      ${p("M-116,-318 Q-92,-308 -70,-317 L-69,-302 Q-92,-293 -115,-303 Z", GREEN, 'stroke-width="4.5"')}`;
    const rest = `${p("M72,-288 C94,-278 112,-254 116,-226 Q100,-212 80,-222 Z", RED)}
      ${p(fuzz([[40, -234], [70, -240], [104, -236], [114, -214], [96, -194], [66, -190], [40, -196]], 12, 3), FUR)}
      ${restHand(22, -214, 1.42, FUR)}${p("M20,-236 Q32,-240 42,-235 Q46,-214 40,-194 Q30,-190 19,-194 Q26,-214 20,-236 Z", GREEN, 'stroke-width="4.5"')}`;
    return `<g ${LINE} stroke-width="5.5">
      ${p(fuzz([[-84, -112], [-34, -112], [-32, -62], [-82, -62]], 11, 2.6), FUR)}${p(fuzz([[18, -112], [76, -112], [74, -62], [22, -62]], 11, 2.6), FUR)}
      ${foot(-1)}${foot(1)}
      ${p("M-84,-160 H86 L88,-98 Q48,-86 12,-89 L-2,-122 L-16,-91 Q-60,-90 -100,-100 Z", W)}
      ${p("M-62,-296 C-78,-290 -84,-276 -84,-250 L-87,-152 Q0,-138 88,-150 L84,-250 C83,-276 78,-288 66,-296 Z", RED)}
      ${p("M-24,-202 H40 L52,-192 L42,-160 Q4,-156 -33,-160 L-40,-192 Z", RED, 'stroke-width="4.5"')}
      ${ln("M-37,-290 Q-41,-268 -30,-252 M41,-290 Q46,-268 36,-252", 13)}${ln("M-37,-290 Q-41,-268 -30,-252 M41,-290 Q46,-268 36,-252", 6, GOLD)}
      ${cup(-19, 12)}${cup(25, -12)}
      ${ear(-1)}${ear(1)}
      ${p(fuzz([[-60, -436], [0, -448], [66, -436], [78, -404], [78, -364], [62, -322], [0, -306], [-60, -322], [-75, -364], [-74, -404]], 12, 3), FUR)}
      ${p("M-62,-318 C-74,-312 -72,-300 -64,-300 C-72,-292 -66,-284 -56,-285 Q-30,-276 -4,-277 Q34,-277 66,-285 C80,-286 82,-296 74,-301 C84,-306 80,-320 68,-318 C44,-306 24,-300 14,-302 L-4,-288 L-20,-302 C-36,-304 -52,-310 -62,-318 Z", RED, 'stroke-width="5"')}
      ${p("M-18,-303 L-4,-289 L13,-303 Z", FUR, 'stroke-width="4"')}
      ${el(-47, -336, 28, 23, "#ffb27d", 'stroke-width="4.5"')}${el(54, -337, 28, 23, "#ffb27d", 'stroke-width="4.5"')}
      ${dot(-44, -344, 16, 10.5, "#ff7a92")}${dot(51, -345, 16, 10.5, "#ff7a92")}
      ${swap("wak", mode, normal, happy)}
      ${el(2, -346, 22, 14.5, W, 'stroke-width="4.5"')}${dot(2, -347, 11, 8.5, INK)}
      ${ln("M-37,-396 C-34,-408 -22,-413 -11,-408 M23,-408 C34,-413 44,-407 47,-396", 4.5)}
      ${p("M-38,-450 C-30,-478 -8,-491 16,-490 C50,-488 73,-466 73,-434 Q36,-424 6,-436 Q-14,-444 -38,-450 Z", GREEN)}
      ${p("M-22,-442 C-46,-462 -62,-474 -82,-472 C-102,-468 -110,-450 -102,-432 C-98,-424 -90,-418 -82,-417 C-76,-430 -62,-440 -42,-442 Z", GREEN)}
      ${ln("M-99,-456 C-86,-466 -68,-462 -44,-446", 4)}
      ${ln("M-28,-468 Q-28,-456 -22,-457 Q-17,-458 -16,-467 Q-16,-456 -10,-457 Q-4,-459 -3,-470", 5.5, W)}
      ${p("M-40,-444 L-62,-448 L-57,-438 L-74,-436 L-67,-428 L-83,-420 L-68,-412 L-54,-424 Z M60,-430 L78,-440 L76,-430 L88,-428 L80,-416 L66,-414 Z", FUR, 'stroke-width="4"')}${p("M-36,-441 L-60,-432 L-66,-408 L-40,-414 Z M52,-427 L78,-421 L72,-402 L50,-408 Z", FUR, 'stroke="none"')}
      ${arms("wak", mode, 1, up, rest)}
    </g>`;
  }

  // ==================== ④ マリーゴール（芸術のネズミ） ====================
  function marie(mode) {
    const YEL = "#ffdd1a", PINK = "#f7286b", VIO = "#ab63f5", GRN = "#25ab5e", AQUA = "#3cc8ea", INNER = "#f58d3d";
    const splat = (x, y, r, c, rot = 0) => `<path transform="translate(${x}, ${y}) rotate(${rot}) scale(${r / 10})" d="M-10,-2 C-9,-10 -2,-9 2,-8 C8,-9 12,-3 9,2 C10,8 4,10 0,8 C-6,11 -12,5 -10,-2 Z" fill="${c}" stroke="none"/>`;
    const ear = (side, spots) => {
      const cx = side * 48;
      const circle = `<circle cx="${cx}" cy="-229" r="35"/>`;
      return `<g${idFor(mode, side < 0 ? "mar-earL" : "mar-earR")}>${clip(mode, side < 0 ? "earL" : "earR", circle, `${dot(cx, -229, 36, 36, YEL)}${spots}`)}
        <circle cx="${cx}" cy="-229" r="35" fill="none"/>${el(side * 42, -219, 13, 13, INNER, 'stroke-width="4.5"')}</g>`;
    };
    const lashes = ln("M-31,-176 L-41,-184 M-34,-170 L-44,-174 M29,-176 L39,-184 M32,-170 L42,-174", 3.5);
    const normal = `${el(-20, -164, 12.5, 17, "#ffffff", 'stroke-width="4"')}${el(18, -164, 12.5, 17, "#ffffff", 'stroke-width="4"')}${dot(-17, -159, 8.5, 11.5, INK)}${dot(15, -159, 8.5, 11.5, INK)}${dot(-20, -165, 2.6, 3.2, "#fff")}${dot(12, -165, 2.6, 3.2, "#fff")}
      ${lashes}${p("M-9,-133 Q-1,-128 7,-133 Q5,-121 -1,-121 Q-7,-121 -9,-133 Z", INK, 'stroke-width="3"')}`;
    const happy = `${smileEye(-21, -163, 12)}${smileEye(19, -163, 12)}${ln("M-34,-160 L-43,-165 M32,-160 L41,-165", 3.5)}
      ${p("M-13,-134 Q-1,-128 11,-134 Q9,-117 -1,-117 Q-11,-117 -13,-134 Z", INK, 'stroke-width="3"')}${dot(-1, -121, 6, 3, "#ff4b5c")}`;
    const up = `${p("M-22,-104 C-38,-104 -46,-94 -44,-82 C-42,-72 -28,-72 -20,-82 Z", YEL, 'stroke-width="4.5"')}${splat(-36, -82, 4.5, GRN)}${pointHand(-38, -92, 0.62, YEL, 4.5)}${dot(-38, -90, 6, 5, YEL)}`;
    const rest = `${p("M20,-108 C38,-106 48,-92 44,-80 C38,-70 20,-70 4,-73 L4,-90 L22,-90 Z", YEL, 'stroke-width="4.5"')}${splat(34, -96, 5, PINK)}${splat(24, -79, 4.5, GRN)}${restHand(6, -81, 0.68, YEL, 4.5)}${dot(8, -81, 4, 6.5, YEL)}`;
    const headCircle = '<ellipse cx="0" cy="-170" rx="55" ry="52"/>';
    const bodyPath = "M-22,-118 H22 C28,-96 30,-70 22,-54 Q0,-42 -22,-54 C-30,-70 -28,-96 -22,-118 Z";
    const foot = (dir) => `<g transform="scale(${dir}, 1)">${p("M0,-54 H21 V-22 C34,-20 40,-8 34,-1 Q18,2 0,-1 Z", YEL)}${ln("M14,-1 V-11 M25,-1 V-11", 3.5)}</g>`;
    return `<g ${LINE} stroke-width="5">
      <g${idFor(mode, "mar-tail")}>${ln("M20,-58 C46,-44 62,-52 68,-74", 12)}${ln("M20,-58 C46,-44 62,-52 68,-74", 5, YEL)}
        ${p("M58,-74 C54,-92 62,-104 76,-114 C84,-100 84,-84 76,-72 Q66,-68 58,-74 Z", PINK, 'stroke-width="4"')}${p("M61,-90 C64,-100 69,-108 76,-114 C81,-106 82,-98 81,-91 Q75,-96 71,-89 Q66,-95 61,-90 Z", VIO, 'stroke-width="3"')}</g>
      ${foot(-1)}${foot(1)}${splat(-13, -36, 5, PINK)}${splat(12, -40, 5, GRN)}
      ${clip(mode, "marBody", `<path d="${bodyPath}"/>`, `${p(bodyPath, YEL)}${splat(-17, -58, 8, VIO)}${splat(14, -56, 8, PINK)}${splat(-2, -70, 6, GRN)}${p("M-30,-120 H30 V-78 H-30 Z", "#ffffff")}${p("M-30,-84 H30 V-76 H-30 Z", PINK)}`)}
      ${p(bodyPath, "none")}${ln("M-12,-116 Q0,-100 12,-116", 5, PINK)}
      ${ear(-1, splat(-28, -254, 13, VIO, 20) + splat(-78, -214, 11, PINK) + splat(-58, -258, 8, AQUA))}${ear(1, splat(24, -254, 12, GRN) + splat(78, -222, 13, VIO, 60) + splat(52, -262, 8, PINK))}
      ${clip(mode, "marHead", headCircle, `${dot(0, -170, 56, 53, YEL)}${splat(-4, -218, 16, PINK)}${splat(50, -146, 15, VIO, 80)}${splat(-51, -146, 13, GRN)}${splat(40, -200, 7, AQUA)}${splat(-37, -200, 5, VIO)}`)}
      <ellipse cx="0" cy="-170" rx="55" ry="52" fill="none"/>
      ${el(-1, -134, 20, 18, YEL, 'stroke-width="4"')}
      ${swap("mar", mode, normal, happy)}
      ${dot(-1, -146, 8, 6, INK)}
      ${ln("M-22,-140 L-42,-145 M-23,-134 L-43,-132 M20,-140 L40,-145 M21,-134 L41,-132", 2.6)}
      ${arms("mar", mode, 0, up, rest)}
    </g>`;
  }

  // ==================== ⑤ モッソ（自然の苔イエティ） ====================
  function mosso(mode) {
    const MOSS = "#1eb563", LEAF = "#22c25c", ORANGE = "#f28533";
    const lids = `${p("M-34,-313 Q-23,-330 -10,-315 Z M4,-315 Q17,-330 28,-313 Z", "#d7e34b", 'stroke-width="3.5"')}`;
    const normal = `${lids}${el(-21, -305, 11.5, 15, "#ffffff", 'stroke-width="4"')}${el(15, -305, 11.5, 15, "#ffffff", 'stroke-width="4"')}${dot(-19, -303, 7, 11, INK)}${dot(13, -303, 7, 11, INK)}${dot(-21, -308, 2.4, 3, "#fff")}${dot(11, -308, 2.4, 3, "#fff")}
      ${ln("M-33,-307 L-44,-312 M-33,-301 L-43,-301 M27,-307 L38,-312 M27,-301 L37,-301", 3.5)}
      ${p("M-18,-276 Q-3,-284 12,-276 Q9,-258 -3,-258 Q-15,-258 -18,-276 Z", INK, 'stroke-width="3.5"')}${dot(-3, -264, 7.5, 4.5, "#f5344a")}`;
    const happy = `${smileEye(-22, -304, 13)}${smileEye(17, -304, 13)}${ln("M-36,-300 L-46,-305 M31,-300 L41,-305", 3.5)}
      ${p("M-22,-277 Q-3,-284 16,-277 Q14,-249 -3,-249 Q-20,-249 -22,-277 Z", INK, 'stroke-width="3.5"')}${dot(-3, -257, 11, 6.5, "#f5344a")}`;
    const up = `${p("M-88,-246 C-100,-218 -104,-180 -96,-156 C-88,-138 -62,-140 -54,-158 C-46,-186 -48,-222 -56,-246 Z", MOSS)}${ln("M-86,-172 Q-84,-162 -76,-156 M-78,-178 Q-76,-170 -70,-165", 3.5)}${pointHand(-71, -243, 1.08, MOSS)}${dot(-73, -242, 12, 7, MOSS)}`;
    const rest = `${ln("M2,-164 C20,-161 38,-164 50,-172 M2,-133 C50,-126 86,-136 95,-158", 5.5)}${ln("M80,-178 Q78,-164 66,-156 M70,-182 Q68,-172 60,-166", 3.5)}${restHand(4, -148, 1.12, MOSS)}${dot(7, -148, 7, 12.5, MOSS)}`;
    return `<g ${LINE} stroke-width="5.5">
      ${p("M-54,-76 C-58,-58 -54,-44 -50,-30 H0 V-76 Z", MOSS)}${p("M54,-76 C58,-58 54,-44 50,-30 H0 V-76 Z", MOSS)}
      ${p("M-66,-10 C-70,-28 -52,-42 -34,-40 C-12,-39 2,-24 1,-8 C0,2 -60,4 -66,-10 Z", MOSS)}${p("M66,-10 C70,-28 52,-42 34,-40 C12,-39 -2,-24 -1,-8 C0,2 60,4 66,-10 Z", MOSS)}
      ${p("M-66,-352 C-78,-338 -80,-316 -74,-302 L-78,-298 L-70,-290 C-68,-272 -52,-266 -48,-250 C-46,-236 -56,-222 -72,-208 C-98,-186 -106,-150 -96,-118 C-86,-84 -50,-62 0,-62 C50,-62 84,-84 92,-118 C100,-152 88,-186 66,-208 C52,-222 42,-236 44,-250 C48,-266 64,-272 68,-290 L76,-298 L72,-304 C78,-318 78,-338 66,-352 Z", MOSS)}
      ${ln("M-62,-336 Q-68,-322 -62,-308 M-52,-332 Q-57,-321 -53,-311 M60,-336 Q66,-322 60,-308 M50,-332 Q55,-321 51,-311 M-40,-250 Q-32,-234 -40,-220 M-30,-250 Q-24,-238 -30,-226 M36,-250 Q28,-234 36,-220 M-34,-88 Q0,-70 34,-88 M-72,-130 Q-68,-118 -58,-112 M70,-122 Q66,-110 56,-104 M-44,-56 Q-42,-48 -36,-44 M44,-56 Q42,-48 36,-44", 3.5)}
      <g${idFor(mode, "mos-petals")}>
        ${el(-28, -383, 12, 16, ORANGE, 'transform="rotate(-14 -28 -383)" stroke-width="4.5"')}${el(26, -383, 12, 16, ORANGE, 'transform="rotate(14 26 -383)" stroke-width="4.5"')}${el(-1, -386, 13, 18, ORANGE, 'stroke-width="4.5"')}
        ${ln("M-36,-389 L-24,-392 M-36,-382 L-22,-385 M-5,-399 V-376 M3,-399 V-376", 3, "#ffb56b")}${dot(24, -390, 2, 2, "#ffd9a8")}${dot(30, -386, 2, 2, "#ffd9a8")}${dot(24, -381, 2, 2, "#ffd9a8")}
      </g>
      ${p("M0,-368 C-12,-382 -30,-384 -38,-378 C-52,-386 -64,-378 -60,-370 C-76,-368 -84,-352 -76,-344 C-68,-340 -60,-344 -56,-348 C-60,-338 -52,-332 -46,-336 C-40,-340 -36,-346 -34,-350 C-34,-338 -26,-332 -20,-338 C-16,-342 -14,-348 -13,-352 C-10,-340 -4,-332 2,-334 C8,-338 9,-346 9,-352 C14,-342 22,-334 29,-338 C34,-342 32,-350 31,-354 C38,-344 48,-336 55,-341 C59,-345 56,-350 53,-353 C62,-344 74,-342 77,-350 C80,-360 70,-368 60,-370 C64,-380 50,-386 38,-379 C28,-385 10,-382 0,-368 Z", LEAF)}
      ${ln("M-52,-366 Q-40,-370 -30,-364 M-62,-358 Q-52,-364 -44,-360 M52,-366 Q40,-370 30,-364 M62,-358 Q52,-364 44,-360 M-14,-368 Q-4,-362 -2,-352 M14,-368 Q6,-364 2,-356", 3.2)}
      ${swap("mos", mode, normal, happy)}
      ${p("M-3,-287 C-10,-293 -18,-288 -23,-289 C-29,-296 -38,-295 -40,-289 C-46,-288 -45,-280 -38,-280 C-36,-274 -28,-273 -25,-277 C-19,-271 -9,-273 -3,-281 C3,-273 13,-271 19,-277 C22,-273 30,-274 32,-280 C39,-280 40,-288 34,-289 C32,-295 23,-296 17,-289 C12,-288 4,-293 -3,-287 Z", MOSS, 'stroke-width="3.5"')}
      ${dot(-3, -290, 9.5, 7, INK)}
      ${arms("mos", mode, 0, up, rest)}
    </g>`;
  }

  // ==================== ⑥ ドーネ（音楽の旅人） ====================
  function dohne(mode) {
    const HAT = "#e5a624", HAIR = "#87402a", SKIN = "#fde3e1", RED = "#d3103f", BOOT = "#8a4128", BLUE = "#4f55f5";
    const poncho = "M-52,-288 C-78,-268 -104,-244 -108,-222 C-108,-190 -100,-164 -92,-142 Q-10,-134 76,-142 C90,-160 96,-186 92,-214 C84,-250 68,-276 50,-290 Z";
    const plaid = `${p(poncho, RED)}${ln("M-120,-250 Q0,-240 110,-256 M-120,-222 Q0,-212 110,-226 M-120,-194 Q0,-184 110,-196 M-120,-166 Q0,-156 110,-168 M-62,-290 Q-94,-220 -86,-130 M-40,-290 Q-60,-210 -54,-130 M-18,-290 Q-26,-210 -22,-130 M6,-290 Q12,-210 12,-130 M28,-290 Q46,-210 44,-130 M48,-290 Q82,-220 74,-130", 5, "#ff5265")}`;
    const fringeColors = ["#ffcf24", "#7b3fe4", "#22a855", "#f58229", "#3b4bf2", "#f24968"];
    const fringe = Array.from({ length: 21 }, (_, i) => {
      const x = -92 + i * 8.4;
      const y = -141 + 4.5 * (1 - ((x + 8) / 84) ** 2);
      return `<rect x="${n1(x - 4)}" y="${n1(y)}" width="8" height="13" rx="3.5" fill="${fringeColors[i % 6]}" stroke-width="2.6"/>`;
    }).join("");
    const eye = (x) => `${el(x, -383, 13, 18.5, "#ffffff", 'stroke-width="4"')}${dot(x, -381, 9.5, 14, INK)}${dot(x - 3, -388, 3, 4, "#fff")}`;
    const normal = `${eye(-29)}${eye(20)}${ln("M-41,-389 L-52,-394 M-42,-382 L-52,-383 M32,-389 L43,-394 M33,-382 L43,-383", 3.5)}
      ${ln("M-17,-355 Q-5,-338 9,-355", 4.5)}`;
    const happy = `${smileEye(-29, -380, 14)}${smileEye(20, -380, 14)}${ln("M-43,-375 L-52,-379 M34,-375 L43,-379", 3.5)}
      ${p("M-20,-357 Q-4,-350 12,-357 Q10,-335 -4,-335 Q-18,-335 -20,-357 Z", "#b3202f", 'stroke-width="4"')}${p("M-15,-354 Q-4,-349 7,-354 L6,-350 Q-4,-346 -14,-350 Z", "#ffffff", 'stroke="none"')}`;
    const up = `${p("M-60,-272 C-84,-262 -106,-240 -109,-218 Q-90,-204 -66,-214 Z", RED)}${ln("M-100,-238 Q-84,-232 -66,-236 M-84,-256 Q-88,-236 -84,-214", 4.5, "#ff5265")}
      ${p("M-92,-324 L-94,-236 Q-82,-222 -68,-236 L-66,-324 Z", SKIN, 'stroke-width="5"')}${pointHand(-79, -324, 1.08, SKIN, 5)}`;
    const rest = `${p("M50,-272 C76,-262 98,-232 94,-204 C76,-196 50,-200 22,-206 L24,-228 L48,-232 Z", RED)}${ln("M60,-262 Q74,-230 70,-200 M36,-216 Q64,-212 92,-220", 4.5, "#ff5265")}
      ${ln("M24,-228 L22,-206", 11)}${ln("M24,-226 L22.5,-208", 5, "#ffcf24")}${restHand(16, -217, 0.92, SKIN, 5)}`;
    return `<g ${LINE} stroke-width="5.5">
      ${p("M-34,-140 H2 V-84 H-32 Z", BLUE)}${p("M2,-140 H38 L36,-84 H2 Z", BLUE)}
      ${p("M-33,-100 L-16,-80 L2,-100 L2,-14 H-26 Z", BOOT)}${p("M2,-100 L20,-80 L37,-100 L30,-14 H2 Z", BOOT)}
      ${p("M-37,-4 C-40,-20 -28,-29 -17,-28 C-4,-27 3,-14 1,-3 Q-18,3 -37,-4 Z", BOOT)}${p("M41,-4 C44,-20 32,-29 21,-28 C8,-27 1,-14 3,-3 Q22,3 41,-4 Z", BOOT)}
      ${p("M-66,-376 C-86,-410 -100,-436 -98,-460 C-95,-484 -78,-494 -52,-496 C-24,-498 6,-512 34,-511 C64,-508 76,-488 76,-456 C76,-420 70,-400 68,-352 Q60,-338 48,-346 Z", HAT)}
      ${p("M-6,-480 C-34,-492 -66,-476 -73,-440 C-78,-408 -70,-386 -64,-364 C-62,-346 -62,-334 -70,-326 C-60,-318 -50,-322 -46,-324 C-40,-314 -28,-316 -22,-322 L14,-322 C20,-314 32,-314 38,-323 C44,-317 56,-318 64,-330 C56,-338 56,-350 58,-364 C66,-386 70,-412 64,-440 C56,-476 22,-492 -6,-480 Z", HAIR)}
      ${ln("M-54,-364 Q-52,-342 -50,-328 M-38,-344 Q-34,-332 -26,-326 M46,-364 Q44,-342 44,-328 M30,-344 Q26,-332 18,-326", 3.5)}
      ${p("M-20,-344 V-308 H14 V-344 Z", SKIN)}
      ${p("M-34,-304 C-32,-318 -14,-322 -4,-308 C6,-322 30,-320 36,-304 Z", RED, 'stroke-width="4.5"')}
      ${clip(mode, "poncho", `<path d="${poncho}"/>`, plaid)}${fringe}${p(poncho, "none")}
      ${p("M-34,-308 Q0,-300 36,-308 L58,-286 L-1,-258 L-60,-282 Z", HAT)}
      ${ln("M-13,-297 H11 M-13,-287 H11 M-11,-277 H9", 4)}${[-297, -287].map((y) => dot(-13, y, 4, 4, INK) + dot(11, y, 4, 4, INK)).join("")}${dot(-10, -277, 3.6, 3.6, INK)}${dot(8, -277, 3.6, 3.6, INK)}
      ${p("M-50,-392 C-64,-396 -70,-380 -64,-368 C-60,-360 -52,-360 -47,-366 Z M42,-392 C56,-396 62,-380 56,-368 C52,-360 44,-360 39,-366 Z", SKIN, 'stroke-width="4.5"')}
      ${p("M-54,-362 L-46,-346 L-54,-332 L-62,-346 Z M46,-362 L54,-346 L46,-332 L38,-346 Z", "#f2a04a", 'stroke-width="3.5"')}
      ${p("M-6,-453 C-18,-465 -42,-460 -48,-434 C-52,-410 -52,-388 -47,-366 C-40,-344 -20,-327 -4,-326 C12,-327 32,-344 39,-366 C44,-388 44,-410 38,-434 C32,-460 6,-465 -6,-453 Z", SKIN)}
      ${ln("M-6,-468 C-32,-478 -54,-466 -60,-432 C-63,-412 -60,-398 -57,-390 M-6,-468 C20,-478 44,-466 51,-432 C54,-412 52,-398 49,-390", 3.5)}
      ${ln("M-43,-408 Q-34,-420 -21,-416 M13,-416 Q26,-420 35,-408", 4)}
      ${ln("M-7,-376 Q-11,-366 -9,-362 L-3,-361", 3.5)}
      ${swap("doh", mode, normal, happy)}
      ${arms("doh", mode, -2, up, rest)}
    </g>`;
  }

  // ==================== 背景パーツ ====================
  // 虹は公式と同じく輪郭線なしの5色帯
  const rainbow = (cx, cy, rx, ry, w) => RAINBOW.map((c, i) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${n1(rx - w * i)}" ry="${n1(ry - w * i)}" fill="none" stroke="${c}" stroke-width="${w + 0.6}"/>`).join("");
  const CLOUD_L = "M4,42 C-14,24 6,2 32,8 C44,-16 82,-20 98,-4 C120,-14 144,0 140,18 C162,12 174,34 156,42 C146,50 136,48 130,46 C122,62 96,62 88,54 C74,68 48,64 44,52 C28,58 10,56 4,42 Z";
  const bush = (d, lines) => `<g ${LINE} stroke-width="2.4">${p(d, "#078f3f")}${ln(lines, 1.8)}</g>`;
  const grass = (x, y, s = 1) => `M${x},${y} q${9 * s},${-5 * s} ${18 * s},0 M${n1(x - 5 * s)},${y + 4 * s} q${13 * s},${-6 * s} ${28 * s},0`;

  // ==================== ホーム画面のカード絵 ====================
  // 曲名ラベル（上部中央）に顔が重ならないよう、ウェイキーは手前に大きく立つ構図
  const cardActor = (x, y, s, art) => `<g transform="translate(${x}, ${y}) scale(${s})">${art}</g>`;
  const CARD_SVG = `<svg viewBox="0 0 320 144" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="144" fill="#00bdb2"/>
  <g fill="#ffffff"><path transform="translate(6, 16) scale(0.32)" d="${CLOUD_L}"/><path transform="translate(236, 12) scale(0.26)" d="${CLOUD_L}"/></g>
  ${rainbow(160, 118, 132, 102, 12)}
  <g ${LINE} stroke-width="1.6">
    ${p("M-10,100 C40,92 110,106 160,108 C210,106 280,92 330,100 V150 H-10 Z", "#15a852")}
    ${p("M-10,150 V139 C40,118 100,111 160,111 C220,111 280,118 330,139 V150 Z", "#ec994a")}
  </g>
  ${cardActor(286, 140, 0.25, dohne("card"))}
  ${cardActor(238, 141, 0.25, mosso("card"))}
  ${cardActor(33, 140, 0.262, veete("card"))}
  ${cardActor(146, 164, 0.25, wakey("card"))}
  ${cardActor(86, 140, 0.262, popin("card"))}
  ${cardActor(199, 141, 0.25, marie("card"))}
</svg>`;

  // ==================== ステージ絵 ====================
  const SCALE = 0.395;

  const TWINKLES = [
    [152, 118, 11, "#fff6b0"], [330, 40, 13, "#ffffff"], [470, 26, 11, "#fff6b0"], [642, 74, 13, "#ffffff"],
    [800, 40, 12, "#fff6b0"], [955, 30, 11, "#ffffff"], [1130, 60, 13, "#fff6b0"], [1205, 150, 11, "#ffffff"]
  ];
  const twinkle = ([x, y, r, col]) =>
    `<path class="sm-twinkle" opacity="0" transform="translate(${x}, ${y})" fill="${col}" d="M0,${-r} Q${r * 0.16},${-r * 0.16} ${r},0 Q${r * 0.16},${r * 0.16} 0,${r} Q${-r * 0.16},${r * 0.16} ${-r},0 Q${-r * 0.16},${-r * 0.16} 0,${-r} Z"/>`;

  // クライマックスに舞う紙吹雪（公式MVと同じ、輪郭なしの小さな短冊）
  const CONFETTI_COLORS = ["#c45be0", "#4b50f5", "#22a855", "#ffcf24", "#f24968", "#ffffff"];
  const CONFETTI_COUNT = 34;
  const CONFETTI = Array.from({ length: CONFETTI_COUNT }, (_, i) =>
    `<rect class="sm-confetti" x="-4" y="-6.5" width="8" height="13" rx="2" fill="${CONFETTI_COLORS[i % CONFETTI_COLORS.length]}"/>`).join("");

  // キャラの共通ラッパー：透明の当たり判定つき（小さい子の指でも押しやすい）
  const actor = (key, x, y, hit, shadow, art) => `
  <g id="sm-${key}-root" transform="translate(${x}, ${y})">
    <ellipse id="sm-${key}-shadow" cx="0" cy="-1" rx="${shadow}" ry="5.5" fill="#a45a1c" opacity="0.5"/>
    <g id="sm-${key}-motion">
      <rect x="${-hit[0] / 2}" y="${-hit[1]}" width="${hit[0]}" height="${hit[1] + 6}" fill="#ffffff" fill-opacity="0"/>
      <g transform="scale(${SCALE})">${art}</g>
    </g>
  </g>`;

  const STAGE_SVG = `<svg id="scene-soremoiine" class="stage-svg" style="display:none;" viewBox="0 0 1280 260" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
  <rect x="-400" y="-400" width="2080" height="660" fill="#00bdb2"/>

  <!-- 5色の大きな虹（タップで弾む・後半は輝く） -->
  <g id="sm-rainbow-root">
    <g id="sm-rainbow-motion">
      ${rainbow(640, 218, 392, 188, 24)}
      <ellipse id="sm-rainbow-shine" cx="640" cy="218" rx="344" ry="140" fill="none" stroke="#ffffff" stroke-width="120" opacity="0"/>
    </g>
  </g>

  <!-- ふんわり雲（タップで弾む） -->
  <g id="sm-cloudL-root" transform="translate(120, 40)"><path d="${CLOUD_L}" fill="#ffffff" transform="scale(0.8)"/></g>
  <g id="sm-cloudR-root" transform="translate(1108, 62)"><path d="${CLOUD_L}" fill="#ffffff" transform="scale(0.72)"/></g>

  <!-- 緑の茂みと丘 -->
  ${bush("M-400,230 V150 C-300,120 -120,132 -60,152 C-30,130 24,134 40,160 C66,150 92,162 96,178 C124,170 150,182 152,196 C178,190 200,198 206,212 L206,232 Z", "M-20,162 q-18,10 -12,28 M22,172 q12,8 6,20 M78,178 q12,6 8,16 M130,192 q10,4 8,12")}
  ${bush("M1680,230 V150 C1580,120 1400,132 1340,152 C1310,130 1256,134 1240,160 C1214,150 1188,162 1184,178 C1156,170 1130,182 1128,196 C1102,190 1080,198 1074,212 L1074,232 Z", "M1300,162 q18,10 12,28 M1258,172 q-12,8 -6,20 M1202,178 q-12,6 -8,16 M1150,192 q-10,4 -8,12")}
  <g ${LINE} stroke-width="2.4">
    ${p("M-420,206 C-200,196 60,192 260,204 C400,212 520,218 640,218 C760,218 880,212 1020,204 C1220,192 1480,196 1700,206 V280 H-420 Z", "#15a852")}
    ${ln([grass(58, 214), grass(150, 208, 0.8), grass(-60, 220), grass(1196, 214), grass(1106, 208, 0.8), grass(1310, 220)].join(" "), 1.7)}
    <!-- オレンジの一本道（下端は #ec994a で鍵盤まわりへつながる） -->
    ${p("M-420,280 V256 C-160,254 40,240 230,220 C390,206 520,203 640,203 C760,203 890,206 1050,220 C1240,240 1440,254 1700,256 V280 Z", "#ec994a")}
  </g>

  <g id="sm-twinkles">${TWINKLES.map(twinkle).join("")}</g>
  ${actor("vee", 262, 248, [84, 146], 30, veete("stage"))}
  ${actor("wak", 560, 249, [118, 200], 50, wakey("stage"))}
  ${actor("pop", 398, 250, [84, 108], 20, popin("stage"))}
  ${actor("mos", 876, 249, [96, 162], 38, mosso("stage"))}
  ${actor("mar", 726, 250, [88, 112], 22, marie("stage"))}
  ${actor("doh", 1036, 248, [100, 206], 26, dohne("stage"))}
  <g id="sm-confetti" style="pointer-events:none;">${CONFETTI}</g>
</svg>`;

  // ==================== 共通エンジンの道具箱（ctx）と DOM 参照（どちらも init で受け取る） ====================
  let ctx = null;
  let rainbowMotion, rainbowShine, cloudL, cloudR, veeKey;
  let twinkleEls = [];
  let confettiEls = [];

  // ==================== 6人の60fps物理状態 ====================
  // cap＝ジャンプの天井、minX/maxX＝左右の限界（左は左上のホームボタンを避ける）
  const makeActor = (key, homeX, groundY, cap, grav, hopV, minX, maxX, maxStretch) => ({
    key, homeX, groundY, cap, grav, hopV, minX, maxX, maxStretch,
    x: homeX, targetX: homeX, j: 0, v: 0, rot: 0, targetRot: 0, sq: 0, sqv: 0, wave: 0,
    tapTimer: null, root: null, motion: null, shadow: null, armL: null, armR: null,
    normals: [], happies: [], shoulder: [0, 0], flaps: []
  });
  const vee = makeActor("vee", 262, 248, -64, 1500, 255, 170, 340, 1.1);
  const pop = makeActor("pop", 398, 250, -92, 1600, 310, 300, 480, 1.14);
  const wak = makeActor("wak", 560, 249, -36, 1350, 215, 470, 650, 1.05);
  const mar = makeActor("mar", 726, 250, -88, 1600, 300, 630, 810, 1.14);
  const mos = makeActor("mos", 876, 249, -52, 1400, 225, 790, 960, 1.09);
  const doh = makeActor("doh", 1036, 248, -28, 1350, 200, 950, 1120, 1.05);
  const actors = [vee, pop, wak, mar, mos, doh];
  vee.shoulder = [-44, -150];
  pop.shoulder = [-24, -72];
  wak.shoulder = [-84, -262];
  mar.shoulder = [-24, -92];
  mos.shoulder = [-74, -160];
  doh.shoulder = [-72, -238];

  const stage = {
    phase: 0, happy: false, glow: 0,
    rainbow: 0, rainbowV: 0,
    cloudL: 0, cloudLV: 0, cloudR: 0, cloudRV: 0
  };

  // タップ直後は笑顔、それ以外は曲の進行に合わせた表情（保存と復元をしないので競合しない）
  function refreshFace(a) {
    const smile = stage.happy || a.tapTimer !== null;
    for (const el of a.normals) el.style.display = smile ? "none" : "inline";
    for (const el of a.happies) el.style.display = smile ? "inline" : "none";
  }

  function setAllHappy(isHappy) {
    stage.happy = isHappy;
    actors.forEach(refreshFace);
  }

  function hop(a, velocity, squash) {
    if (a.j > a.cap * 0.75) a.v = Math.min(a.v, velocity);
    a.sqv = squash;
    a.wave = 1;
  }

  function snapStage() {
    for (const a of actors) {
      a.x = a.targetX;
      a.rot = a.targetRot;
      a.j = 0; a.v = 0; a.sq = 0; a.sqv = 0; a.wave = 0;
    }
    stage.glow = stage.happy ? 1 : 0;
    stage.rainbow = 0; stage.rainbowV = 0;
    stage.cloudL = 0; stage.cloudLV = 0;
    stage.cloudR = 0; stage.cloudRV = 0;
    applyTransforms();
  }

  // ==================== 物理状態 → SVG ====================
  function applyTransforms() {
    const { clamp } = ctx;
    const ph = stage.phase;
    const finale = ctx.isInFinale();

    actors.forEach((a, i) => {
      const x = clamp(a.x, a.minX, a.maxX);
      const idle = finale ? -Math.abs(Math.sin(ph * 5.4 + i * 0.7)) * 12 : -Math.abs(Math.sin(ph * 2.6 + i * 0.8)) * 2.4;
      const j = clamp(a.j + idle, a.cap, 0);
      const sx = clamp(1 - a.sq * 0.11, 0.9, 1.12);
      const sy = clamp(1 + a.sq * 0.13, 0.88, a.maxStretch);
      a.root.setAttribute("transform", `translate(${x.toFixed(1)}, ${a.groundY})`);
      a.motion.setAttribute("transform", `translate(0, ${j.toFixed(1)}) rotate(${a.rot.toFixed(1)}) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`);
      a.shadow.setAttribute("opacity", (0.5 * Math.max(0.35, 1 + j / 110)).toFixed(2));

      // 手ふり：音に合わせて左右へ。笑顔のときは外へ開いて大きくバンザイ
      const smile = stage.happy || a.tapTimer !== null;
      const wave = Math.sin(ph * (smile ? 9 : 5) + i) * (2 + a.wave * 7 + stage.glow * 4);
      const open = smile ? -15 : -2;
      const [px, py] = a.shoulder;
      a.armL.setAttribute("transform", `rotate(${clamp(open + wave, -28, 8).toFixed(1)} ${px} ${py})`);
      a.armR.setAttribute("transform", `rotate(${clamp(open - wave, -28, 8).toFixed(1)} ${px} ${py})`);

      // 耳・しっぽ・タッセル・頭の実はジャンプの勢いで揺れる
      const flap = clamp(a.v * 0.03, -9, 9) + Math.sin(ph * 3 + i) * 2;
      for (const [el, fx, fy, dir] of a.flaps) el.setAttribute("transform", `rotate(${(flap * dir).toFixed(1)} ${fx} ${fy})`);
    });

    // ヴィーテの頭のゼンマイがくるくる回る（横幅の伸び縮みで表現）
    const turn = Math.cos(ph * (1.4 + stage.glow * 2.6));
    veeKey.setAttribute("transform", `scale(${(0.62 + 0.38 * Math.abs(turn)).toFixed(3)}, 1)`);

    // 虹（中心 640,218 を支点に弾む）と、後半の輝き
    const rs = clamp(1 + stage.rainbow * 0.05 + stage.glow * Math.sin(ph * 4) * 0.008, 0.94, 1.05);
    rainbowMotion.setAttribute("transform", `translate(640, 218) scale(${rs.toFixed(3)}) translate(-640, -218)`);
    rainbowShine.setAttribute("opacity", (stage.glow * (0.14 + 0.12 * Math.sin(ph * 5))).toFixed(2));

    // 雲
    const clx = clamp(124 + Math.sin(ph * 0.22) * 16, 108, 140);
    const cly = clamp(40 + Math.sin(ph * 0.8) * 2.5 + stage.cloudL, 18, 62);
    const crx = clamp(1112 - Math.sin(ph * 0.19) * 18, 1094, 1130);
    const cry = clamp(58 + Math.sin(ph * 0.7 + 2) * 2.5 + stage.cloudR, 22, 80);
    cloudL.setAttribute("transform", `translate(${clx.toFixed(1)}, ${cly.toFixed(1)})`);
    cloudR.setAttribute("transform", `translate(${crx.toFixed(1)}, ${cry.toFixed(1)})`);

    // キラキラと紙吹雪（クライマックスだけ見える）
    twinkleEls.forEach((el, i) => {
      el.setAttribute("opacity", (stage.glow * (0.6 + 0.4 * Math.sin(ph * 5 + i * 1.7))).toFixed(2));
    });
    const showConfetti = stage.glow > 0.02;
    confettiEls.forEach((el, i) => {
      el.setAttribute("opacity", showConfetti ? stage.glow.toFixed(2) : "0");
      if (!showConfetti) return;
      const cx = 24 + ((i * 397) % 1232) + Math.sin(ph * 1.6 + i * 2.1) * 16;
      const cy = ((i * 83 + ph * (46 + (i % 5) * 9)) % 262) - 12;
      el.setAttribute("transform", `translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${(Math.sin(ph * 2.4 + i) * 38).toFixed(1)})`);
    });
  }

  // ==================== ステップごとのジャンプ＆ステップ演出 ====================
  function updateStage(step, immediate = false) {
    if (step === 0) {
      for (const a of actors) { a.targetX = a.homeX; a.targetRot = 0; }
      setAllHappy(false);
      if (immediate) snapStage();
      return;
    }

    const finale = step >= OFFSETS.length;
    const happy = step >= HAPPY_STEP;
    const wonder = step >= WONDER_STEP && !happy;
    setAllHappy(happy);

    if (finale) {
      // フィナーレ：定位置に集まって全員で大ジャンプ！
      for (const a of actors) { a.targetX = a.homeX; a.targetRot = 0; }
      if (!immediate) {
        for (const a of actors) hop(a, -a.hopV * 1.45, 3.4);
        stage.rainbowV = 9;
      }
    } else {
      // 1音ごとに左右へステップ。隣どうしが交互にかたむいて跳ねる
      const side = step % 2 === 0 ? 1 : -1;
      const tilt = happy ? 5.5 : 4;
      actors.forEach((a, i) => {
        const dir = i % 2 === 0 ? side : -side;
        const tall = a === wak || a === doh;
        a.targetX = a.homeX + side * (happy ? 14 : 10) + Math.sin(step * 0.8 + i * 1.3) * 7;
        a.targetRot = dir * (tall ? tilt * 0.55 : tilt);
        if (immediate) return;
        const lift = happy ? 1.25 : wonder ? 1.14 : 1;
        hop(a, -a.hopV * lift * (dir > 0 ? 1.1 : 0.72), dir > 0 ? 2.8 : 1.9);
      });
      if (!immediate) {
        stage.rainbowV = happy ? 6 : wonder ? 4 : 2;
        if (wonder && step % 4 === 2) { stage.cloudLV = -90; stage.cloudRV = -90; }
      }
    }

    if (immediate) snapStage();
  }

  // ==================== 60fps 物理更新（この曲がアクティブな間だけ呼ばれる） ====================
  function tick(dt) {
    stage.phase += dt;
    const ease = 1 - Math.exp(-10 * dt);

    for (const a of actors) {
      a.x += (a.targetX - a.x) * ease;
      a.rot += (a.targetRot - a.rot) * ease;
      if (a.j < 0 || a.v < 0) {
        a.v += a.grav * dt;
        a.j += a.v * dt;
        // 天井ガード（連打しても画面外に消えない）
        if (a.j < a.cap) { a.j = a.cap; if (a.v < 0) a.v = 0; }
        if (a.j >= 0) { a.j = 0; a.v = 0; a.sqv = -2.8; }
      }
      a.sqv += (-165 * a.sq - 15 * a.sqv) * dt;
      a.sq += a.sqv * dt;
      a.wave *= Math.exp(-2.6 * dt);
    }

    stage.glow += ((stage.happy ? 1 : 0) - stage.glow) * (1 - Math.exp(-6 * dt));
    stage.rainbowV += (-150 * stage.rainbow - 12 * stage.rainbowV) * dt;
    stage.rainbow += stage.rainbowV * dt;
    stage.cloudLV += (-60 * stage.cloudL - 7 * stage.cloudLV) * dt;
    stage.cloudL += stage.cloudLV * dt;
    stage.cloudRV += (-60 * stage.cloudR - 7 * stage.cloudRV) * dt;
    stage.cloudR += stage.cloudRV * dt;

    applyTransforms();
  }

  // ==================== 直接タップギミック（6人＋虹＋雲） ====================
  function bindTapGimmicks() {
    const bindActor = (a, color, sound) => {
      a.root.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        sound();
        hop(a, -a.hopV * 1.45, 3.3);
        if (a.tapTimer !== null) clearTimeout(a.tapTimer);
        a.tapTimer = setTimeout(() => {
          a.tapTimer = null;
          refreshFace(a);
        }, 620);
        refreshFace(a);
        ctx.spawnMiniSparkles(e.clientX, e.clientY, color);
      });
    };
    const chime = () => ctx.audio.playLeafChime(ctx.nextChimeIndex());
    bindActor(vee, "#c9a6ff", () => ctx.audio.playDojoPop());
    bindActor(pop, "#fff2cc", () => ctx.audio.playAcornPop());
    bindActor(wak, "#ffb066", () => ctx.audio.playAcornPop());
    bindActor(mar, "#ffdd1a", chime);
    bindActor(mos, "#8df0a8", () => ctx.audio.playDojoPop());
    bindActor(doh, "#ff8fa3", chime);

    const bindSky = (el, color, sound, bounce) => {
      el.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        sound();
        bounce();
        ctx.spawnMiniSparkles(e.clientX, e.clientY, color);
      });
    };
    bindSky(document.getElementById("sm-rainbow-root"), "#ffcf24", chime, () => { stage.rainbowV = 11; });
    bindSky(cloudL, "#ffffff", () => ctx.audio.playDojoPop(), () => { stage.cloudLV = -170; });
    bindSky(cloudR, "#ffffff", () => ctx.audio.playDojoPop(), () => { stage.cloudRV = -170; });
  }

  // ==================== フィナーレ演出：紙吹雪・音符・レコード盤・星が舞い降りる ====================
  const FINALE_COLORS = ["#f24968", "#f58229", "#ffcf24", "#22a855", "#4b50f5", "#c45be0"];

  function createFinaleSVG(kind, color) {
    if (kind === "record") {
      return `<svg viewBox="0 0 110 110" width="106" height="106" xmlns="http://www.w3.org/2000/svg">
        <circle cx="55" cy="55" r="48" fill="${INK}" stroke="#ffffff" stroke-width="3"/>
        <g fill="none" stroke="#8a8a8a" stroke-width="2" stroke-linecap="round">
          <path d="M20,40 A38,38 0 0 1 40,20 M27,43 A30,30 0 0 1 43,27 M90,70 A38,38 0 0 1 70,90 M83,67 A30,30 0 0 1 67,83"/>
        </g>
        <circle cx="55" cy="55" r="18" fill="${color}" stroke="#ffffff" stroke-width="2"/><circle cx="55" cy="55" r="4.5" fill="${INK}"/>
      </svg>`;
    }
    if (kind === "confetti") {
      const bits = [[24, 28, -22], [58, 16, 14], [88, 36, 32], [40, 60, 24], [74, 68, -16], [22, 88, 10], [56, 94, -30], [92, 92, 18]];
      return `<svg viewBox="0 0 110 110" width="112" height="112" xmlns="http://www.w3.org/2000/svg">
        <rect width="110" height="110" fill="#ffffff" fill-opacity="0"/>
        ${bits.map(([x, y, r], i) => `<rect x="-7" y="-11" width="14" height="22" rx="3" fill="${FINALE_COLORS[i % FINALE_COLORS.length]}" transform="translate(${x}, ${y}) rotate(${r})"/>`).join("")}
      </svg>`;
    }
    if (kind === "note") {
      return `<svg viewBox="0 0 110 110" width="100" height="100" xmlns="http://www.w3.org/2000/svg">
        <path d="M38,24 L88,12 L88,74 C88,86 78,93 67,92 C56,91 52,80 59,72 C64,66 71,65 77,67 L77,38 L49,45 L49,84 C49,96 39,103 28,102 C17,101 13,90 20,82 C25,76 32,75 38,77 Z" fill="${color}" ${LINE} stroke-width="4.5"/>
        <path d="M46,31 L80,23" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 110 110" width="102" height="102" xmlns="http://www.w3.org/2000/svg">
      <path d="M55,8 L68,38 L100,42 L76,64 L83,96 L55,80 L27,96 L34,64 L10,42 L42,38 Z" fill="${color}" ${LINE} stroke-width="4.5"/>
      <path d="M43,54 Q47,47 51,54 M59,54 Q63,47 67,54 M48,62 Q55,70 62,62" fill="none" ${LINE} stroke-width="3"/>
    </svg>`;
  }

  function spawnFinaleItem(ctx, forceStatic = false, preset = null) {
    const el = document.createElement("div");
    el.className = "falling-leaf";
    const kinds = ["confetti", "record", "note", "star", "confetti"];
    const kind = preset ? preset.kind : kinds[Math.floor(Math.random() * kinds.length)];
    el.innerHTML = createFinaleSVG(kind, FINALE_COLORS[Math.floor(Math.random() * FINALE_COLORS.length)]);

    const { width: vw, height: vh } = ctx.getViewportSize
      ? ctx.getViewportSize()
      : { width: window.innerWidth, height: window.innerHeight };
    const scale = preset ? preset.scale : Math.max(0.75, Math.min(1.22, (vh * 0.25) / 104));
    const startX = preset ? preset.x : vw * 0.14 + Math.random() * (vw * 0.7);
    const startY = preset ? preset.y : -130;
    const rotBase = preset ? preset.rot : (Math.random() - 0.5) * 30;

    el.style.left = "0px";
    el.style.top = "0px";
    el.style.transform = `translate3d(${startX}px, ${startY}px, 0) rotate(${rotBase}deg) scale(${scale})`;
    ctx.fxLayer.appendChild(el);

    let popped = false;
    el.addEventListener("pointerdown", (e) => {
      if (popped) return;
      popped = true;
      e.stopPropagation();
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      ctx.audio.playLeafChime(ctx.nextChimeIndex());
      el.remove();
      for (let i = 0; i < 8; i++) {
        ctx.spawnMiniSparkles(cx + (Math.random() - 0.5) * 30, cy + (Math.random() - 0.5) * 30, FINALE_COLORS[i % FINALE_COLORS.length]);
      }
    });

    if (forceStatic) return;
    const duration = 3100 + Math.random() * 900;
    const swayAmp = 44 + Math.random() * 44;
    const swayCycles = 2.0 + Math.random() * 1.0;
    const dir = Math.random() > 0.5 ? 1 : -1;
    const t0 = performance.now();
    function stepAnim(now) {
      if (popped || !el.isConnected) return;
      const p = (now - t0) / duration;
      if (p >= 1) { el.remove(); return; }
      const phase = p * Math.PI * swayCycles;
      const x = startX + dir * Math.sin(phase) * swayAmp;
      const y = startY + (vh + 260) * p;
      const rot = rotBase + dir * Math.sin(phase * 1.2) * 28;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale})`;
      requestAnimationFrame(stepAnim);
    }
    requestAnimationFrame(stepAnim);
  }

  // ==================== 初期化・後片付け・登録 ====================
  // カードとステージが DOM に入った後、エンジンから1回だけ呼ばれる
  function init(engineCtx) {
    ctx = engineCtx;
    const $ = (id) => document.getElementById(`sm-${id}`);
    for (const a of actors) {
      a.root = $(`${a.key}-root`);
      a.motion = $(`${a.key}-motion`);
      a.shadow = $(`${a.key}-shadow`);
      a.armL = $(`${a.key}-armL`);
      a.armR = $(`${a.key}-armR`);
      a.normals = [$(`${a.key}-normal`), $(`${a.key}-arm-normal`)];
      a.happies = [$(`${a.key}-happy`), $(`${a.key}-arm-happy`)];
    }
    // [要素, 付け根x, 付け根y, 向き]
    pop.flaps = [[$("pop-tassel"), 24, -224, 1.6]];
    wak.flaps = [[$("wak-earL"), -76, -372, -0.6], [$("wak-earR"), 78, -372, 0.6]];
    mar.flaps = [[$("mar-earL"), -30, -205, -0.9], [$("mar-earR"), 30, -205, 0.9], [$("mar-tail"), 20, -58, 1.6]];
    mos.flaps = [[$("mos-petals"), 0, -366, 0.7]];

    veeKey = $("vee-key");
    rainbowMotion = $("rainbow-motion"); rainbowShine = $("rainbow-shine");
    cloudL = $("cloudL-root"); cloudR = $("cloudR-root");
    twinkleEls = [...document.querySelectorAll("#sm-twinkles .sm-twinkle")];
    confettiEls = [...document.querySelectorAll("#sm-confetti .sm-confetti")];
    bindTapGimmicks();
  }

  // 画面遷移・フィナーレ終了時に、表情タイマーを確実に止める
  function clearTapTimers() {
    for (const a of actors) {
      if (a.tapTimer === null) continue;
      clearTimeout(a.tapTimer);
      a.tapTimer = null;
      refreshFace(a);
    }
  }

  window.registerPianoSong({
    id: "soremoiine",
    title: "それもいいね",
    ariaLabel: "Wakeys それもいいね",
    modeClass: "mode-soremoiine",
    offsets: OFFSETS,
    cardSvg: CARD_SVG,
    stageSvg: STAGE_SVG,
    previewPresets: {
      soremoiine: { step: 54, litKey: "w4" }
    },
    init,
    updateStage,
    tick,
    spawnFinaleItem,
    clearTapTimers
  });
})();
