/* The project library. Each entry is one fully built-out project.
   Steps: t = what to do, d = how, f = the detail that makes it look finished. */

const HOUSE_RULES = [
  ['Prewash anything you would wash later.', 'Flannel and cotton shrink. Do it before you cut, not after you sew.'],
  ['Press every seam before another seam crosses it.', 'Pressing is half of what makes homemade look bought.'],
  ['No raw edge shows, inside or out.', 'Line it, flat-fell it, or bind it. Every project here does one of the three.'],
  ['Topstitch long and slow.', 'Stitch length 3.0–3.5, the presser foot edge as your guide, and never backstitch where it shows: pull threads to the back and knot.'],
  ['Line things up on purpose.', 'Plaid matched at seams, sashing straight across the quilt, the jean outseams symmetrical on the tote.'],
  ['Test on a scrap first.', 'Same fabric, same layers, before every new kind of seam.'],
];

const PROJECTS = [
  /* ======================= TOTE ======================= */
  {
    id: 'tote',
    name: 'Pant-Leg Tote',
    sub: 'Old pants turned into a lined tote with your Gap canvas tote’s proportions.',
    icon: 'tote',
    fields: { Result: '20 × 14½ × 7″ lined tote', Uses: '2 pairs of pants', Level: 'Beginner+', Time: 'One afternoon' },
    params: {
      W: { label: 'Width', def: 20 }, H: { label: 'Height', def: 14.5 },
      G: { label: 'Bottom depth', def: 7 }, drop: { label: 'Strap drop', def: 11 },
    },
    paramsNote: 'Defaults are Gap’s listed size for its logo tote (20″ wide, 14½″ tall, 7″ deep). Gap doesn’t list the strap drop, so measure yours: top of the bag to the top of the strap, hanging. Change any number and the cut list and pattern update.',
    why: 'Why it will look finished: it’s fully lined (no raw edges anywhere), the jean outseams become matching stripes, and two rows of topstitching lock the straps.',
    need: [
      ['2 pairs of adult pants', 'denim, canvas or twill; straight or relaxed leg. One pair of wide-leg pants also works (see Layout B).'],
      ['Lining, 1 yard', 'any sturdy cotton, or a lighter pair of pants'],
      ['Denim needle 100/16', 'regular needles skip stitches on 4 layers of denim'],
      ['Polyester all-purpose thread', 'in a color that matches or a jean-gold for the topstitching'],
      ['Clips instead of pins', 'pins won’t get through the straps cleanly'],
    ],
    cut: (st) => {
      const sw = (st.W + st.G + 1) / 2 + 0.5, sh = st.H + st.G / 2 + 1, pw = st.W + st.G + 1;
      const strapLen = Math.round((2 * st.drop + 3 + 4) * 2) / 2;
      return [
        ['Outer strips', 'Pant legs', 4, `${inch(sw)} × ${inch(sh)}`, 'Use the pattern. Flip it for 2 of the 4.'],
        ['or Outer panels (Layout B)', 'Wide pant legs', 2, `${inch(pw)} × ${inch(sh)}`, 'Leg length runs across the bag. No center seam.'],
        ['Lining', 'Lining fabric', 2, `${inch(pw)} × ${inch(sh)}`, 'Cut the corner squares out too.'],
        ['Straps', 'Leftover leg', 2, `5″ × ${inch(strapLen)}`, 'Folds to 1¼″ wide.'],
        ['Inner pocket', 'Back pocket of the jeans', 1, 'Cut ¼″ outside its stitching', 'You get a ready-made pouch.'],
      ];
    },
    phases: [
      ['Prep', [
        { t: 'Wash, dry and press both pairs of pants.', d: 'Hot wash so they’re done shrinking.' },
        { t: 'Open the legs.', d: 'Cut right beside the inseam stitching, top to bottom. Leave the outseam: it becomes a stripe on the bag.', f: 'Cut the hem off each leg too. Thick hems fight the machine.' },
        { t: 'Cut 4 outer strips.', d: 'Lay the pattern on each opened leg with the leg running up and down. Put the outseam in the same spot on all four strips.', f: 'Same outseam placement on all four = the bag looks designed, not pieced.' },
        { t: 'Cut the lining, straps and inner pocket.', d: 'Straps can be pieced if a leg is short: put the join where it will sit inside the bag.' },
      ]],
      ['Sew', [
        { t: 'Join the strips into a front and a back.', d: 'Right sides together, ½″ seam on the center edges. Press both seam allowances to one side.', f: 'Topstitch from the right side, on the side the seam allowance is pressed to, at ⅛″ and ⅜″ from the seam. Reads like a real jeans seam.' },
        { t: 'Make the straps.', d: 'Press the 5″ strip in half lengthwise, open it, press both long edges to the center crease, fold again. You get 1¼″ with 4 layers.', f: 'Edgestitch both long sides at ⅛″, stitch length 3.5.' },
        { t: 'Sew the outer bag.', d: 'Front and back right sides together. Sew the sides and bottom at ½″, skipping the cut-out corners. Press the seams open.' },
        { t: 'Box the corners.', d: 'Pinch each cut-out corner flat so the side seam sits on top of the bottom seam. Sew straight across at ½″.', f: 'Line the two seams up exactly by feel before clipping. Off-center seams make a twisted bag.' },
        { t: 'Sew the lining.', d: 'Topstitch the jeans pocket pouch to one lining panel, centered and 3½″ below the top edge. Then sew the lining like the outer bag, but leave a 6″ gap in the bottom seam.' },
        { t: 'Attach the straps.', d: (st) => `Clip each strap to the outer bag at the notches, right sides together, strap hanging down. Let each end stick up 1½″ past the top edge. Strap inner edges sit ${inch(st.gap / 2)} from the center seam. Baste at ⅜″.`, f: 'Check that neither strap is twisted before you baste.' },
      ]],
      ['Finish', [
        { t: 'Join outer and lining.', d: 'Slide the outer bag (right side out) into the lining (wrong side out). Match the side seams, clip, and sew all around the top at ½″. Trim the lining seam allowance to ¼″.' },
        { t: 'Turn and close.', d: 'Pull the bag through the gap in the lining. Edgestitch the gap closed. Push the lining inside.' },
        { t: 'Press and topstitch the top.', d: 'Press the top edge so the lining sits just inside. Topstitch at ⅛″ and again at 1″ from the top.', f: 'The 1″ row is what locks the straps. Go slow over them; turn the handwheel by hand if the machine hesitates.' },
        { t: 'Final press.', d: 'Press the box corners and side seams from the outside with a press cloth.' },
      ]],
    ],
    patterns: [
      { id: 'toteStrip', name: 'Outer strip', desc: 'Full size, with strap notches and corner cut-out.' },
      { id: 'toteCorner', name: 'Corner cut-out', desc: 'One page. For Layout B and the lining.' },
    ],
  },

  /* ======================= HOODIE ======================= */
  {
    id: 'hoodie',
    name: 'Flannel Hoodie',
    sub: 'A hoodie made from flannel shirts or an old blanket, or flannel added to a hoodie you have.',
    icon: 'hoodie',
    fields: { Result: 'Zip hoodie or upgraded hoodie', Uses: 'Flannel shirts or a blanket', Level: 'Intermediate', Time: 'A weekend' },
    paths: {
      make: 'Make one',
      upgrade: 'Upgrade a hoodie I have',
    },
    why: {
      make: 'Why it will look finished: flannel doesn’t stretch, so this version is a zip-up (a pullover won’t fit over your head without stretch). Plaid is matched at every seam, seams are flat-felled, and real rib knit at the cuffs and hem.',
      upgrade: 'Why it will look finished: flannel goes where a hoodie doesn’t stretch (hood, pocket, back panel), every edge is folded under or self-lined, and everything is edgestitched at ⅛″.',
    },
    need: {
      make: [
        ['Your best-fitting hoodie', 'to trace. This is how you get a fit made for your size.'],
        ['3 yards flannel, or 4–5 men’s XL flannel shirts, or 1 blanket', 'blanket: cotton or wool, not fleece (fleece is stretchy; trace as-is)'],
        ['Separating zipper', 'length = your hoodie’s center front from neck seam to hem, minus 1″'],
        ['½ yard rib knit', 'for cuffs and waistband, or harvest it from the hoodie you trace'],
        ['Kraft or tracing paper', 'a roll is easiest'],
        ['Universal needle 90/14', 'or 100/16 for a blanket'],
      ],
      upgrade: [
        ['A hoodie', 'cotton or fleece, not super stretchy'],
        ['1 yard flannel, or 2 flannel shirts', 'cut from the back panels: they’re the biggest pieces'],
        ['Ballpoint needle 80/12', 'for sewing into the hoodie knit'],
        ['Seam ripper', 'to take off the old pocket'],
      ],
    },
    cut: {
      make: () => [
        ['Front', 'Flannel', 2, 'Your traced front + ½″ at center front', 'Mirror pair. Match the plaid at the hem.'],
        ['Back', 'Flannel', 1, 'Traced back, on the fold', ''],
        ['Sleeve', 'Flannel', 2, 'Traced sleeve, widened', 'Plaid lines up with the front at the underarm.'],
        ['Hood', 'Flannel', 2, 'Traced hood', 'Mirror pair.'],
        ['Hood lining', 'Flannel or jersey', 2, 'Same as hood', ''],
        ['Kangaroo pocket', 'Flannel', 2, 'Use the pattern, split for zip-up', 'Cut on the bias for a diagonal plaid.'],
        ['Cuffs', 'Rib knit', 2, '75% of the sleeve opening + ½″, × 6″', 'Folds to 2¾″.'],
        ['Waistband', 'Rib knit', 1, '80% of the hem + ½″, × 7″', 'Folds to 3¼″.'],
      ],
      upgrade: () => [
        ['Hood lining', 'Flannel', 2, 'Trace the hood + ½″ all round', 'Mirror pair.'],
        ['Kangaroo pocket', 'Flannel', 2, 'Use the pattern, or trace the old pocket', 'Outer + lining.'],
        ['Back panel (optional)', 'Patchwork', 1, 'Your size, + ½″ all round', 'Squares or triangles from the patch templates.'],
      ],
    },
    phases: {
      make: [
        ['Pattern', [
          { t: 'Trace your hoodie.', d: 'Fold it in half down the center. Trace half the front, half the back, one sleeve and one hood side. Add ½″ seam allowance everywhere.' },
          { t: 'Adjust for flannel.', d: 'Add ½″ at each side seam and ½″ on each side of the sleeve at the bicep, tapering to nothing at the cuff. Add ½″ at center front for the zipper.', f: 'Skip this and it will fit like a hoodie one size too small.' },
          { t: 'Check the hood.', d: 'Measure your traced neckline and the hood’s bottom edge. They must match. Fix the hood if not.' },
        ]],
        ['Fabric', [
          { t: 'Prewash twice on hot.', d: 'Flannel shrinks a lot. A wool blanket: wash cold if you want it to stay soft.' },
          { t: 'If using shirts: make yardage first.', d: 'Cut the back and front panels off each shirt, sew them into big rectangles, press, and then lay the pattern on top.', f: 'Cutting pattern pieces from pieced fabric puts the seams where you choose them.' },
          { t: 'Cut single layer, matching the plaid.', d: 'Cut one front, flip it over onto the fabric and match the plaid lines before cutting the second. Do the same for sleeves and hood.', f: 'Line up the main horizontal stripe at the hem on fronts and back.' },
        ]],
        ['Sew', [
          { t: 'Make the pocket.', d: 'Sew outer and lining right sides together all round, leaving 4″ open at the bottom. Turn, press, edgestitch at ⅛″ (this closes the gap). Topstitch to the fronts, bottom at the hem seam line.' },
          { t: 'Shoulders.', d: 'Sew fronts to back at the shoulders. Flat-fell: sew ½″, trim one side to ⅛″, fold the other over it, topstitch.', f: 'Flat-felled seams look like a store-bought shirt inside.' },
          { t: 'Hood.', d: 'Sew each hood’s center seam. Put hood and lining right sides together, sew the front edge, turn, press, topstitch ¼″. Baste the bottom edges together and sew the hood to the neckline.' },
          { t: 'Sleeves, flat.', d: 'Sew the sleeves into the armholes before closing the sides. Flat-fell.' },
          { t: 'Side and sleeve seams in one go.', d: 'From the cuff, under the arm, down to the hem. Serge or zigzag, then press toward the back and topstitch.' },
          { t: 'Cuffs and waistband.', d: 'Sew each rib piece into a loop, fold in half, stretch it to fit the opening and sew with a stretch stitch.', f: 'Stretch the rib, not the flannel. Divide both into quarters and clip so it gathers evenly.' },
          { t: 'Zipper.', d: 'Fold the center front edges under ½″, clip them to the zipper tape, sew with a zipper foot, then topstitch ¼″ from the fold. Cover the inside tape edge with twill tape.', f: 'Line up the plaid on both sides before you sew the second half.' },
        ]],
      ],
      upgrade: [
        ['Hood lining', [
          { t: 'Trace the hood.', d: 'Lay the hood flat, trace one side, add ½″ all round. Cut two in flannel, mirrored.' },
          { t: 'Sew the lining.', d: 'Sew the two lining pieces along the curved center seam. Press open.' },
          { t: 'Fit it in.', d: 'Put it inside the hood, wrong sides together. Fold the front edge under ½″ so it sits just behind the drawstring channel. Fold the bottom under at the neckline.', f: 'Edgestitch the front at ⅛″ from the fold. Stitch the bottom in the neckline seam so it disappears.' },
        ]],
        ['Pocket swap', [
          { t: 'Take off the old pocket.', d: 'Seam-rip it. Use it as a size check against the pattern.' },
          { t: 'Make a self-lined flannel pocket.', d: 'Outer and lining right sides together, sew all round leaving 4″ open at the bottom. Clip curves, turn, press.', f: 'Self-lining means the hand openings are clean without hemming.' },
          { t: 'Sew it on.', d: 'Cover the old stitch holes. Edgestitch at ⅛″ around the top, sides and bottom, leaving the hand openings free. Sew a few stitches back and forth at the top corners for strength.' },
        ]],
        ['Patchwork back panel (optional)', [
          { t: 'Make the panel.', d: 'Sew squares or triangles from the patch templates with ¼″ seams, pressing each row in alternate directions so the corners lock.' },
          { t: 'Sew it on.', d: 'Press the panel edges under ½″. Pin it flat on the back while the hoodie lies flat. Edgestitch at ⅛″.', f: 'Keep it off the sleeves and sides: woven flannel on a stretchy area puckers.' },
        ]],
      ],
    },
    patterns: [
      { id: 'kangaroo', name: 'Kangaroo pocket', desc: 'Full size, with the split line for a zip-up.' },
      { id: 'patchTemplates', name: 'Patchwork templates', desc: '4″ finished square and half-square triangle.' },
    ],
  },

  /* ======================= QUILT ======================= */
  {
    id: 'quilt',
    name: 'Memory Quilt',
    sub: 'Your old t-shirts and polos in one quilt, framed by fabric you already have.',
    icon: 'quilt',
    fields: { Result: 'Throw quilt (size from your shirt count)', Uses: 'Tees, polos, your fabric', Level: 'Beginner+, patient', Time: '2–3 weekends' },
    params: {
      tees: { label: 'T-shirts', def: 16 }, polos: { label: 'Polo logos', def: 8 },
    },
    paramsNote: 'Each tee is one 12″ block. Polo logos are small, so four of them make one 12″ block. The layout and the amounts below update as you change these.',
    why: 'Why it will look finished: every tee is backed with interfacing so it can’t stretch, blocks are framed with 2″ strips of your fabric so the rows run dead straight, and the edges are bound.',
    need: [
      ['Lightweight fusible interfacing', 'woven, like Pellon SF101. Amount in the cut list.'],
      ['12½″ square ruler, rotary cutter, mat', 'the one tool that makes every block identical'],
      ['Walking foot for your machine', 'feeds all 3 layers evenly so the quilt doesn’t pucker'],
      ['Your fabric', 'for sashing, border and binding. Amount in the cut list.'],
      ['Backing and batting', 'size in the cut list. Batting: check the package says quilting up to 10″ apart or more.'],
      ['Curved safety pins, 1 box', 'to hold the layers'],
    ],
    cut: (st) => {
      const q = quiltMath(st.tees, st.polos);
      return [
        ['Layout', '', '', `${q.cols} × ${q.rows} blocks`, `Finished quilt ${q.W}″ × ${q.H}″. ${q.spare ? q.spare + ' empty spot' + (q.spare > 1 ? 's' : '') + ': fill with a block of your fabric or a back print.' : ''}`],
        ['Tee blocks', 'T-shirts', st.tees, '12½″ square', 'Interface first, then cut.'],
        ['Polo squares', 'Polos', st.polos, '6½″ square', 'Sew four into one 12½″ block.'],
        ['Interfacing', 'SF101 (20″ wide)', '', `${fmt(q.interfacingYd)} yd`, '13″ squares for tees, 7″ for polos.'],
        ['Sashing strips', 'Your fabric', q.sashPieces, '2½″ × 12½″', 'Between blocks in each row.'],
        ['Long sashing', 'Your fabric', q.rows - 1, `2½″ × ${inch(q.innerW + 0.5)}`, 'Between rows. Piece strips if needed.'],
        ['Border', 'Your fabric', 4, '3½″ wide', 'Measure through the middle of the quilt, not the edges.'],
        ['Binding', 'Your fabric', q.bindStrips, '2½″ × width of fabric', 'Joined end to end.'],
        ['Your fabric total', '', '', `${fmt(q.fabricYd)} yd`, 'Sashing + border + binding, at 42″ wide.'],
        ['Backing', 'Any cotton', '', `${q.W + 8}″ × ${q.H + 8}″`, `${fmt(q.backingYd)} yd of 42″ fabric, seamed.`],
        ['Batting', '', '', `${q.W + 8}″ × ${q.H + 8}″`, `${q.battingName} size works.`],
      ];
    },
    phases: [
      ['Prep', [
        { t: 'Wash and dry the shirts; prewash your fabric.', d: 'No fabric softener: it stops interfacing from sticking.' },
        { t: 'Cut the shirts open.', d: 'Cut up both side seams and across just under the sleeves. Keep fronts and backs that have prints.' },
        { t: 'Interface before you cut blocks.', d: 'Fuse a 13″ square of interfacing to the back of each print area (7″ for polo logos). Press, don’t slide the iron, 10 seconds per spot.', f: 'Never iron directly on a screen print. Press from the back or use a press cloth.' },
        { t: 'Cut the blocks.', d: 'Center the 12½″ ruler (or paper template) on each logo and cut. Polos: 6½″ squares, then sew four into a 12½″ block with ¼″ seams.', f: 'Square ruler + rotary cutter beats scissors every time here.' },
      ]],
      ['Top', [
        { t: 'Lay it out.', d: 'Arrange all blocks on the floor or a bed. Balance color and busy prints. Take a photo, then stack each row in order and label it.' },
        { t: 'Sew the rows.', d: 'Block, short sashing strip, block… with ¼″ seams. Press seams toward the sashing.' },
        { t: 'Join the rows with long sashing.', d: 'Before sewing, mark on each long strip where the block edges will fall, using the row above as the guide.', f: 'These marks are what keep the blocks in straight columns across the quilt.' },
        { t: 'Add the border.', d: 'Measure the quilt through the middle, cut the side borders to that length, sew. Then measure the width the same way and add top and bottom.', f: 'Measuring the middle, not the edges, is how borders stay flat instead of wavy.' },
      ]],
      ['Quilt and bind', [
        { t: 'Make the sandwich.', d: 'Tape the backing to the floor, right side down and taut. Lay batting, then the top, right side up. Pin every 4–5″ with curved safety pins.' },
        { t: 'Quilt it.', d: 'Walking foot, stitch length 3.0. Stitch in the ditch along every sashing seam, center of the quilt outward.', f: 'Roll the sides of the quilt so the bulk fits through the machine without dragging.' },
        { t: 'Square up.', d: 'Trim batting and backing even with the top using the long ruler.' },
        { t: 'Bind.', d: 'Join binding strips on the diagonal, press in half lengthwise. Sew to the front with ⅜″ seams, mitering corners. Wrap to the back and stitch in the ditch from the front.', f: 'Press the binding away from the quilt before you wrap it. Corners come out crisp.' },
      ]],
    ],
    patterns: [
      { id: 'quiltBlock12', name: 'Tee block 12½″', desc: 'Paper template with a logo window. 4 pages.' },
      { id: 'quiltBlock6', name: 'Polo square 6½″', desc: 'One page.' },
    ],
  },
];

function quiltMath(tees, polos) {
  tees = Math.max(0, Math.round(tees || 0)); polos = Math.max(0, Math.round(polos || 0));
  const blocks = Math.max(1, tees + Math.ceil(polos / 4));
  // pick cols x rows near a 4:5 (wide:tall) shape that fits all blocks
  let best = null;
  for (let cols = 1; cols <= 10; cols++) {
    const rows = Math.ceil(blocks / cols);
    const W = 12 * cols + 2 * (cols - 1) + 6, H = 12 * rows + 2 * (rows - 1) + 6;
    const score = Math.abs(W / H - 0.8) + (cols * rows - blocks) * 0.04;
    if (!best || score < best.score) best = { cols, rows, W, H, score };
  }
  const { cols, rows, W, H } = best;
  const innerW = 12 * cols + 2 * (cols - 1), innerH = 12 * rows + 2 * (rows - 1);
  const sashPieces = (cols - 1) * rows;
  const sashStrips = Math.ceil(sashPieces / 3) + (rows - 1) * Math.ceil((innerW + 0.5) / 40);
  const borderStrips = Math.ceil((2 * (innerH + 0.5) + 2 * (innerW + 6.5)) / 40);
  const bindStrips = Math.ceil((2 * (W + H) + 15) / 40);
  const inches = sashStrips * 2.5 + borderStrips * 3.5 + bindStrips * 2.5;
  const qtr = (n) => Math.ceil(n * 4) / 4;
  const fabricYd = qtr(inches / 36 + 0.25);
  const backingYd = qtr((W + 8 > 40 ? 2 : 1) * (H + 8) / 36);
  const interfacingYd = qtr((tees * 13 + Math.ceil(polos / 2) * 7) / 36);
  const bw = W + 8, bh = H + 8;
  const battingName = bw <= 60 && bh <= 60 ? 'Crib/throw' : bw <= 72 && bh <= 90 ? 'Twin' : bw <= 90 && bh <= 108 ? 'Full' : 'Queen';
  return { cols, rows, W, H, innerW, innerH, sashPieces, bindStrips, fabricYd, backingYd, interfacingYd, battingName, spare: cols * rows - blocks };
}
