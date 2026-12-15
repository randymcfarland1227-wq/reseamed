/* The project library. Each entry is one fully built-out project.
   Steps: t = what to do, d = the short version, how = step by step, tech = technique pages,
   fig = diagram (FIGS id, or 'id:1,2' for some panels), f = the detail that makes it look finished. */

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
    paramsNote: 'Defaults are Gap’s listed size for its logo tote (20″ wide, 14½″ tall, 7″ deep). Gap doesn’t list the strap drop, so measure yours: top of the bag to the top of the strap, hanging. Change any number and the cut list, steps and pattern update.',
    why: 'Why it will look finished: it’s fully lined (no raw edges anywhere), the jean outseams become matching stripes, and two rows of topstitching lock the straps.',
    settings: [['Needle', 'Denim 100/16'], ['Seams', 'Straight stitch 2.5, ½″ allowance'], ['Topstitching', 'Stitch length 3.5'], ['Thread', 'All-purpose polyester']],
    need: [
      ['2 pairs of adult pants', 'denim, canvas or twill; straight or relaxed leg. One pair of wide-leg pants also works (see Layout B).'],
      ['Lining, 1 yard', 'any sturdy cotton, or a lighter pair of pants'],
      ['Denim needle 100/16', 'regular needles skip stitches on 4 layers of denim'],
      ['Polyester all-purpose thread', 'in a color that matches, or jean gold for the topstitching'],
      ['Clips instead of pins', 'pins won’t get through the straps cleanly'],
      ['Seam ripper', 'to take a back pocket off whole'],
    ],
    cut: (st) => {
      const sw = (st.W + st.G + 1) / 2 + 0.5, sh = st.H + st.G / 2 + 1, pw = st.W + st.G + 1;
      const strapLen = Math.round((2 * st.drop + 3 + 4) * 2) / 2;
      return [
        ['Outer strips', 'Pant legs', 4, `${inch(sw)} × ${inch(sh)}`, 'Use the pattern. Flip it for 2 of the 4.'],
        ['or Outer panels (Layout B)', 'Wide pant legs', 2, `${inch(pw)} × ${inch(sh)}`, 'Leg length runs across the bag. No center seam.'],
        ['Lining', 'Lining fabric', 2, `${inch(pw)} × ${inch(sh)}`, 'Cut the corner squares out too.'],
        ['Straps', 'Leftover leg', 2, `5″ × ${inch(strapLen)}`, 'Folds to 1¼″ wide.'],
        ['Inner pocket', 'Back pocket of the jeans', 1, 'Unpick it whole', 'Its edges are already folded under.'],
      ];
    },
    phases: [
      ['Prep', [
        { t: 'Wash, dry and press both pairs of pants.', d: 'Hot wash so they’re done shrinking.', tech: ['pressing'],
          how: ['Empty the pockets. Wash both pairs and the lining fabric on hot.', 'Dry on high.', 'Press flat with steam. Anything you cut around a wrinkle comes out crooked.'] },
        { t: 'Open the legs.', d: 'Cut beside the inseam. Keep the outseam: it becomes a stripe on the bag.', fig: 'toteLeg', tech: ['seam-finish'],
          how: ['Lay the pants flat. Cut each leg off straight across, just below the crotch.', 'Cut along one side of the inseam, the full length of the leg, right beside its stitching.', 'Cut off the hem just above its stitching.', 'Open the leg flat, right side down, and press it.', 'Take one back pocket off with the seam ripper, whole, for the inner pocket.'],
          f: 'Cutting the hems off matters: thick hems fight the machine and make lumps.' },
        { t: 'Cut 4 outer strips.', d: 'One strip per leg, all four with the outseam in the same spot.', fig: 'toteLayout',
          how: ['Print the outer strip pattern and check the 2″ test square.', 'Lay an opened leg right side up. Put the pattern on it with the grain arrow running down the leg.', 'Slide the pattern sideways until the outseam sits where you want the stripe. Mark that spot on the pattern.', 'Cut two strips with the pattern face up and two with it face down, each with the outseam on the mark.', 'Snip the strap notches. Cut out the corner square at the bottom.', 'Layout B (wide-leg pants): cut 2 full panels from the cut list instead, with the leg running across the bag.'],
          f: 'Same outseam placement on all four = the bag looks designed, not pieced.' },
        { t: 'Cut the lining, straps and inner pocket.', d: 'Straps run down the leg, the strongest direction.',
          how: ['Lining: cut two panels at the size in the cut list. Cut a corner square out of each bottom corner using the corner pattern.', 'Straps: cut two 5″ strips down the leftover legs. If a leg is too short, join two pieces with a ½″ seam and plan that join to sit inside the bag.', 'Trim any loose threads from the unpicked pocket and press it flat, edges folded under.'] },
      ]],
      ['Sew', [
        { t: 'Join the strips into a front and a back.', d: '½″ seam on the center edges, pressed to one side, topstitched twice.', fig: 'toteFront', tech: ['straight-seam', 'pressing', 'topstitch'],
          how: ['Put two strips right sides together along the edges marked CENTER SEAM. Clip.', 'Sew at ½″.', 'Press the seam flat, then press both allowances to one side.', 'From the right side, topstitch on the side the allowances went to: one row ⅛″ from the seam, another at ⅜″.', 'Repeat with the other two strips for the back, with the allowances pressed the same way as the front.'],
          f: 'Two rows of topstitching beside the seam read like a real jeans seam.' },
        { t: 'Make the straps.', d: 'Four-fold: 5″ strip folds to 1¼″ with four layers.', fig: 'strap', tech: ['strap', 'topstitch'],
          how: ['Press each strip in half lengthwise and open it.', 'Press both long edges in to meet the center crease.', 'Fold in half again and press hard with steam. Clip.', 'Edgestitch both long sides at ⅛″, stitch length 3.5.', 'Lay the straps side by side and trim them to the same length.'],
          f: 'Sew both edges in the same direction so the strap doesn’t twist.' },
        { t: 'Sew the outer bag.', d: 'Sides and bottom at ½″, skipping the cut-out corners.', fig: 'box-corners:1', tech: ['straight-seam', 'pressing', 'thick-layers'],
          how: ['Put the front and back right sides together, center seams and corners matching. Clip.', 'Sew one side, the bottom, then the other side at ½″. Start and stop each seam at the edge of a cut-out, and lock both ends.', 'Slow down where the center seams cross at the bottom: that’s 4 layers of denim.', 'Press the seams open. A rolled towel inside the bag makes the side seams easier to press.'] },
        { t: 'Box the corners.', d: 'Side seam on top of bottom seam, sew straight across.', fig: 'box-corners:2,3,4', tech: ['box-corners', 'thick-layers'],
          how: ['Pull a cut-out corner open.', 'Flatten it so the side seam lies exactly on the bottom seam. Feel through the fabric that they line up.', 'Clip the raw edges together. They form one straight line.', 'Sew straight across at ½″, locking both ends. Sew it a second time on top of the first.', 'Repeat on the other corner.'],
          f: 'Off-center seams make a twisted bag. Line them up by feel before clipping.' },
        { t: 'Sew the lining.', d: 'Same as the outer bag, with the jeans pocket inside and a 6″ gap in the bottom.', tech: ['topstitch', 'box-corners'],
          how: ['Center the pocket on one lining panel, side to side, with its top 3½″ below the top edge. Pin.', 'Edgestitch it along its old stitch lines. Sew a small triangle at each top corner for strength.', 'Sew the lining panels together like the outer bag, but leave a 6″ gap in the middle of the bottom seam. Lock both sides of the gap.', 'Press the seams open, and press the gap’s edges under ½″ too. It makes closing it easy later.', 'Box both lining corners.'] },
        { t: 'Attach the straps.', d: (st) => `Strap ends stick up 1½″ above the top edge; inner edges ${inch(st.gap / 2)} either side of the center seam.`, fig: 'toteStraps',
          how: (st) => ['Turn the outer bag right side out.', `On the front, measure ${inch(st.gap / 2)} out from each side of the center seam at the top edge and mark. The strap’s inner edges go on these marks.`, 'Lay one strap end on the right side of the bag at a mark, with the strap hanging down over the bag and its end sticking up 1½″ past the top edge.', 'Lay the other end at the other mark the same way. Check the strap isn’t twisted.', 'Baste both ends at ⅜″ from the top edge.', 'Repeat on the back, lining the straps up with the front ones.'],
          f: 'Baste, don’t sew: the 1″ topstitching row is what will hold them.' },
      ]],
      ['Finish', [
        { t: 'Join outer and lining.', d: 'Outer bag inside the lining, right sides together, sew around the top.', fig: 'bag-out:1', tech: ['bag-out', 'thick-layers'],
          how: ['Turn the lining wrong side out. Keep the outer bag right side out with the straps pushed down inside it.', 'Slide the outer bag into the lining so the right sides face each other.', 'Match the side seams, then clip all the way around the top edge.', 'Sew around the top at ½″. Use the handwheel over the straps.', 'Trim the lining’s seam allowance to ¼″. Leave the denim’s at ½″.'] },
        { t: 'Turn and close.', d: 'Pull the bag out through the gap in the lining, then sew the gap shut.', fig: 'bag-out:2,3', tech: ['bag-out'],
          how: ['Pull the whole bag out through the gap in the lining.', 'Push out the boxed corners from inside.', 'Line up the gap’s folded edges and edgestitch them together at ⅛″.', 'Push the lining down into the bag.'] },
        { t: 'Press and topstitch the top.', d: 'Two rows: ⅛″ and 1″ from the top.', tech: ['topstitch', 'thick-layers', 'pressing'],
          how: ['Roll the top seam between your fingers so the lining sits ⅛″ inside and doesn’t show from outside. Press with steam.', 'Topstitch all around at ⅛″ from the top, starting at a side seam.', 'Topstitch again at 1″ from the top. This row crosses the strap ends and locks them in.', 'Pull the threads to the inside and knot them instead of backstitching.'],
          f: 'Go slow over the straps; turn the handwheel by hand if the machine hesitates.' },
        { t: 'Final press.', d: 'From the outside, with a press cloth.', tech: ['pressing'],
          how: ['Push the corners fully out.', 'Press the side seams and boxed corners from the outside, through a press cloth, with steam.', 'Stand the bag up and pinch the bottom edges: it should sit flat and square.'] },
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
    settings: {
      make: [['Needle', 'Universal 90/14 (100/16 for a blanket)'], ['Seams', 'Straight stitch 2.5, ½″ allowance'], ['Rib knit', 'Narrow zigzag 1.0 wide, 2.5 long'], ['Topstitching', 'Stitch length 3.0']],
      upgrade: [['Needle', 'Ballpoint 80/12 (sewing into knit)'], ['Seams', 'Straight stitch 2.5'], ['Edgestitching', 'Stitch length 3.0'], ['Patchwork', '¼″ seams']],
    },
    need: {
      make: [
        ['Your best-fitting hoodie', 'to trace. This is how you get a fit made for your size.'],
        ['3 yards flannel, or 4–5 men’s XL flannel shirts, or 1 blanket', 'blanket: cotton or wool, not fleece (fleece is stretchy; trace as-is)'],
        ['Separating zipper', 'length = your hoodie’s center front from neck seam to hem, minus 1″'],
        ['½ yard rib knit', 'for cuffs and waistband, or harvest it from the hoodie you trace'],
        ['1 yard twill tape, ½″', 'to cover the zipper tape inside'],
        ['Kraft or tracing paper', 'a roll is easiest'],
        ['Zipper foot', 'usually comes with the machine'],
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
          { t: 'Trace your hoodie.', d: 'Half front, half back, one sleeve, one hood side, plus ½″ seam allowance.', fig: 'trace-garment:1,2', tech: ['trace-garment'],
            how: ['Zip or button the hoodie closed and fold it in half down the center front. Lay it on paper, smoothed flat.', 'Trace half the front: center fold, neckline, shoulder, armhole, side seam, hem (the top of the waistband).', 'Trace half the back the same way.', 'Trace one sleeve from the armhole seam to the top of the cuff.', 'Trace one side of the hood, flattened.', 'Add ½″ seam allowance outside every line, and label each piece.'] },
          { t: 'Adjust for flannel.', d: '+½″ at the sides, the bicep and center front.', fig: 'trace-garment:3',
            how: ['Side seams: add ½″ to the side of the front and the back, top to bottom.', 'Sleeve: add ½″ to each side at the top (bicep), tapering to nothing at the cuff.', 'Center front: add ½″ for folding under along the zipper.', 'Hem and cuffs: no change. The rib knit pieces finish them.'],
            f: 'Skip this and it fits like a hoodie one size too small.' },
          { t: 'Check the hood and neckline.', d: 'The hood’s bottom edge must match the neckline length.', tech: ['trace-garment'],
            how: ['Measure the front neckline and back neckline seam lines, add them, and double it (you traced half).', 'Measure the bottom edge of the hood seam line, and double it (two hood pieces).', 'If the hood is longer, take the difference off its back edge. If shorter, add it there.'] },
          { t: 'Make a test version (recommended).', d: 'Cut the body and sleeves from an old sheet, baste, try on.',
            how: ['Cut front, back and one sleeve from an old sheet.', 'Sew them with a long stitch (4.0).', 'Try it on. Pin out extra or note where it’s tight, and change the paper pattern.'],
            f: 'One hour here saves your nicest flannel.' },
        ]],
        ['Fabric', [
          { t: 'Prewash twice on hot.', d: 'Flannel shrinks a lot. A wool blanket: wash cold if you want it to stay soft.', tech: ['pressing'],
            how: ['Wash and dry hot, twice.', 'Press everything flat before laying out the pattern.'] },
          { t: 'If using shirts: make yardage first.', d: 'Sew shirt panels into big rectangles, then lay the pattern on top.', tech: ['straight-seam', 'plaid-match', 'pressing'],
            how: ['Cut the back and both fronts off each shirt, removing buttons, plackets and pockets.', 'Sew panels together into rectangles big enough for each pattern piece, matching the plaid if it’s the same shirt.', 'Press the seams open.', 'Lay the pattern on top and plan where the seams fall: under the arm, at the side, not across the chest.'],
            f: 'Cutting pattern pieces from pieced fabric puts the seams where you choose them.' },
          { t: 'Cut single layer, matching the plaid.', d: 'Cut one, flip it onto the fabric to match the stripes, cut the second.', fig: 'plaid-match:1,2', tech: ['plaid-match'],
            how: ['Pick the main horizontal stripe and decide where it sits, about 2″ above the hem.', 'Cut one front. Flip it over onto the fabric, line up its stripes with the fabric’s, and cut the second front.', 'Cut the back with the main stripe at the same height as the fronts.', 'Cut the sleeves so the stripe at the underarm matches the front at the underarm.', 'Cut the hood pieces as a mirror pair, and the pocket on the bias if you want a diagonal plaid.'],
            f: 'Line up the main horizontal stripe at the hem on the fronts and back.' },
        ]],
        ['Sew', [
          { t: 'Make the pocket.', d: 'Self-lined, edgestitched, then topstitched onto the fronts.', fig: 'hoodiePocket', tech: ['bag-out', 'topstitch'],
            how: ['Cut the kangaroo pattern along its split line: each front gets its own half.', 'Sew each outer half and lining right sides together, leaving 3″ open at the bottom.', 'Clip the curves, turn, press. The gap closes when you edgestitch.', 'Place each half on its front with the bottom edge on the hem seam line and the center edge ¾″ from the center front fold.', 'Edgestitch the top, side and bottom. Leave the curved hand opening free. Sew a small triangle at each end of the opening.'] },
          { t: 'Sew the shoulders.', d: 'Fronts to back, flat-felled.', fig: 'flat-fell', tech: ['flat-fell', 'plaid-match'],
            how: ['Put each front on the back at the shoulder, right sides together. Pin.', 'Sew at ½″.', 'Trim the back’s allowance to ⅛″.', 'Fold the front’s allowance over it, press toward the back, and topstitch close to the fold.'],
            f: 'Flat-felled seams look like a store-bought shirt inside.' },
          { t: 'Make and attach the hood.', d: 'Hood and lining sewn at the front edge, turned, topstitched, then sewn to the neckline.', fig: 'hoodieLining', tech: ['bag-out', 'topstitch', 'seam-finish'],
            how: ['Sew the center back seam of the hood pieces, and of the lining pieces. Press open.', 'Put hood and lining right sides together. Sew along the front edge.', 'Turn so wrong sides are together. Press the front edge and topstitch it at ¼″.', 'Baste the bottom edges of hood and lining together at ⅜″.', 'Pin the hood to the neckline, right sides together, center back seams matching and the hood’s front edges ½″ in from the center front folds. Sew at ½″.', 'Zigzag the raw edges and press toward the body. Topstitch around the neckline.'] },
          { t: 'Set the sleeves in flat.', d: 'Sew each sleeve into its armhole before the sides are closed.', tech: ['flat-fell', 'plaid-match'],
            how: ['Lay the body open, right side up. Find the top of each sleeve (the shoulder point) and match it to the shoulder seam.', 'Pin the sleeve along the armhole, right sides together, easing the curves.', 'Sew at ½″ with the sleeve on the bottom.', 'Flat-fell toward the body.'] },
          { t: 'Close the sides.', d: 'From the cuff, under the arm, to the hem, in one seam.', tech: ['straight-seam', 'seam-finish', 'topstitch'],
            how: ['Fold the hoodie right sides together, matching the underarm seams and the plaid at the side.', 'Sew from the cuff, under the arm, to the hem at ½″.', 'Zigzag the allowances together, press them toward the back.', 'Topstitch from the hem up to the underarm, ¼″ from the seam.'] },
          { t: 'Add cuffs and waistband.', d: 'Rib loops, stretched to fit and sewn on.', fig: 'rib-bands', tech: ['rib-bands', 'seam-finish'],
            how: ['Sew each rib piece into a loop at the short ends. Fold it in half lengthwise, wrong sides together.', 'Mark quarters on each cuff and each sleeve opening.', 'Slip a cuff onto the right side of a sleeve, raw edges even, seam at the underarm. Match the marks.', 'Sew with the cuff on top, stretching it between marks, using a narrow zigzag.', 'Waistband: same, but it’s an open strip. Finish its ends ½″ in from the center front folds.', 'Zigzag the raw edges together and press toward the body.'],
            f: 'Stretch the rib, not the flannel. Divide both into quarters and clip so it gathers evenly.' },
          { t: 'Put in the zipper.', d: 'Center fronts folded under, zipper tape behind, topstitched ¼″ from the fold.', fig: 'sep-zipper', tech: ['sep-zipper', 'topstitch'],
            how: ['Fold each center front under ½″, from the hood’s neckline seam down through the waistband. Press.', 'Clip one zipper side behind one fold, teeth just showing, bottom stop at the bottom edge of the waistband.', 'Sew close to the fold with the zipper foot.', 'Close the zipper and mark where main stripes, the pocket edge and the waistband seam cross it. Open it, clip the other side to match, sew.', 'Topstitch both sides ¼″ from the fold.', 'Inside, cover each zipper tape edge with twill tape and edgestitch it down.'],
            f: 'Line up the plaid on both sides before you sew the second half.' },
        ]],
      ],
      upgrade: [
        ['Hood lining', [
          { t: 'Trace the hood.', d: 'One side, plus ½″ all round, cut twice in flannel as a mirror pair.', tech: ['trace-garment', 'plaid-match'],
            how: ['Lay the hood flat, side down. Trace around it.', 'Add ½″ all round.', 'Cut two in flannel: one face up, one flipped over.'] },
          { t: 'Sew the lining.', d: 'The two pieces joined along the curved center seam.', tech: ['straight-seam', 'pressing'],
            how: ['Put the two lining pieces right sides together along the curved back edge.', 'Sew at ½″. Clip into the curve every inch.', 'Press the seam open.'] },
          { t: 'Fit it in.', d: 'Inside the hood, wrong sides together, edges folded under, edgestitched.', fig: 'hoodieLining', tech: ['topstitch'],
            how: ['Slide the lining into the hood, wrong sides together, center seams matching.', 'Fold its front edge under ½″ so the fold sits just behind the drawstring channel’s stitching. Pin.', 'Fold the bottom edge under so it lands on the neckline seam. Pin.', 'Edgestitch the front edge at ⅛″ from the fold, through the hood.', 'Stitch the bottom along the neckline seam line, or by hand with a slip stitch.'],
            f: 'Stitching the bottom right in the neckline seam makes it disappear.' },
        ]],
        ['Pocket swap', [
          { t: 'Take off the old pocket.', d: 'Seam-rip it and keep it as a size check.',
            how: ['Unpick the old pocket’s stitching with a seam ripper.', 'Pull out the leftover thread ends.', 'Lay the old pocket on the kangaroo pattern and adjust the pattern to match if you like its size better.'] },
          { t: 'Make a self-lined flannel pocket.', d: 'Outer and lining sewn together, clipped, turned, pressed.', fig: 'bag-out:4', tech: ['bag-out'],
            how: ['Put the outer and lining right sides together.', 'Sew all round at ½″, leaving 4″ open at the bottom.', 'Clip the curves and trim the corners.', 'Turn it right side out. Press, tucking in the gap’s edges.'],
            f: 'Self-lining means the hand openings are clean without hemming.' },
          { t: 'Sew it on.', d: 'Covering the old stitch holes, edgestitched, hand openings free.', fig: 'hoodiePocket', tech: ['topstitch'],
            how: ['Pin it over the old pocket’s position so it covers the stitch holes.', 'Edgestitch the top, sides and bottom at ⅛″. This also closes the gap.', 'Leave the curved hand openings free.', 'Sew a few stitches back and forth at the top and bottom of each opening for strength.'] },
        ]],
        ['Patchwork back panel (optional)', [
          { t: 'Make the panel.', d: 'Squares or triangles from the templates, ¼″ seams.', fig: 'hst', tech: ['quarter-inch', 'hst', 'pressing'],
            how: ['Print the patch templates and cut squares or triangle squares.', 'Lay them out and photograph the layout.', 'Sew each row with ¼″ seams. Press row 1 to the left, row 2 to the right, and so on.', 'Sew the rows together. The opposite-pressed seams lock so the corners meet.'] },
          { t: 'Sew it on.', d: 'Edges pressed under, edgestitched to the back.', tech: ['topstitch'],
            how: ['Press the panel’s edges under ½″.', 'Lay the hoodie flat and pin the panel to the back, centered, below the hood.', 'Edgestitch around at ⅛″, keeping the hoodie flat as you sew.'],
            f: 'Keep it off the sleeves and sides: woven flannel on a stretchy area puckers.' },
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
    settings: [['Needle', 'Universal 80/12, quilting 90/14 for the layers'], ['Piecing', 'Straight stitch 2.2, ¼″ seams'], ['Quilting', 'Walking foot, stitch length 3.0'], ['Thread', 'Cotton or polyester, one color for all']],
    need: [
      ['Lightweight fusible interfacing', 'woven, like Pellon SF101. Amount in the cut list.'],
      ['12½″ square ruler, rotary cutter, mat', 'the one tool that makes every block identical'],
      ['Walking foot for your machine', 'feeds all 3 layers evenly so the quilt doesn’t pucker'],
      ['Your fabric', 'for sashing, border and binding. Amount in the cut list.'],
      ['Backing and batting', 'size in the cut list. Batting: check the package says quilting up to 10″ apart or more.'],
      ['Curved safety pins, 1 box', 'to hold the layers'],
      ['Press cloth', 'a scrap of plain cotton, to iron over prints'],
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
        { t: 'Wash and dry the shirts; prewash your fabric.', d: 'No fabric softener: it stops interfacing from sticking.',
          how: ['Wash all shirts and your fabric without fabric softener or dryer sheets.', 'Dry and press.', 'Lay the shirts out and pick which side of each (front or back print) goes in the quilt.'] },
        { t: 'Cut the shirts open.', d: 'Up both sides and across under the sleeves.', fig: 'interfacing:1',
          how: ['Cut up both side seams.', 'Cut across just under the sleeves and across the neckline, so the front and back come off as flat panels.', 'Keep any panel with a print you want; a back print can fill an empty spot.', 'Polos: cut a generous square around each logo.'] },
        { t: 'Interface before you cut blocks.', d: '13″ squares on tees, 7″ on polo logos, pressed from the back.', fig: 'interfacing:2,3', tech: ['interfacing'],
          how: ['Cut 13″ squares of interfacing for the tees and 7″ squares for the polos.', 'Lay a panel wrong side up. Center the interfacing over the back of the print, glue side down.', 'Cover with a press cloth. Press straight down 10 seconds, lift, move, overlap, until it’s all fused.', 'Let it cool flat. Turn it over and press once from the front through the press cloth.'],
          f: 'Never iron directly on a screen print. Press from the back or use a press cloth.' },
        { t: 'Cut the blocks.', d: 'Tees: 12½″. Polos: 6½″, then four sewn into one 12½″ block.', fig: 'quiltPolo', tech: ['quarter-inch', 'pressing'],
          how: ['Put the 12½″ ruler (or the paper template) on a tee panel, logo centered, and cut around it with the rotary cutter.', 'Check the logo sits a little above center if it’s a chest print: it looks better that way.', 'Polos: cut 6½″ squares with the logo centered.', 'Sew polo squares in pairs with ¼″ seams, press the seams in opposite directions, then sew the pairs together, matching the center.', 'Check every block measures 12½″. Trim if needed.'],
          f: 'Square ruler + rotary cutter beats scissors every time here.' },
      ]],
      ['Top', [
        { t: 'Lay it out.', d: 'All blocks on the floor; balance colors and busy prints; photo, then stack rows.', fig: 'quiltLayout',
          how: ['Lay all blocks out in the grid shown, on the floor or a bed.', 'Spread out the dark and the busy blocks so none sit side by side.', 'Take a photo.', 'Stack each row left to right and label it with a pinned note: row 1, row 2…'] },
        { t: 'Sew the rows.', d: 'Block, short sashing strip, block… ¼″ seams.', fig: 'sashing:1', tech: ['quarter-inch', 'pressing'],
          how: ['Sew a short sashing strip to the right side of each block except the last in the row.', 'Sew those units together in order.', 'Press the seams toward the sashing.', 'Check each row against the photo before going on.'] },
        { t: 'Join the rows with long sashing.', d: 'Mark each long strip where the block edges fall, then sew.', fig: 'sashing:2', tech: ['sashing', 'quarter-inch'],
          how: ['Lay a long strip under row 1 and mark where every block edge falls.', 'Sew the strip to the bottom of row 1.', 'Sew row 2 to the other side of the strip, matching its block edges to the marks. Pin at every mark.', 'Repeat down the quilt. Press toward the sashing.'],
          f: 'These marks are what keep the blocks in straight columns across the quilt.' },
        { t: 'Add the border.', d: 'Sides first, then top and bottom, measured through the middle.', fig: 'sashing:3', tech: ['sashing'],
          how: ['Measure the quilt top from top to bottom through the middle.', 'Cut two 3½″ side borders to that length. Pin at both ends and the middle, then ease in between. Sew.', 'Measure across the middle, side borders included. Cut top and bottom borders to that and sew them on the same way.', 'Press toward the border.'],
          f: 'Measuring the middle, not the edges, is how borders stay flat instead of wavy.' },
      ]],
      ['Quilt and bind', [
        { t: 'Make the sandwich.', d: 'Backing taped down, batting, top, pinned every 4–5″.', fig: 'pin-baste', tech: ['pin-baste'],
          how: ['Sew the backing pieces together if needed and press.', 'Tape the backing to a hard floor, right side down and taut.', 'Smooth the batting on top.', 'Center the top on it, right side up, and smooth it out from the middle.', 'Pin through all three layers every 4–5″, from the center out, keeping pins off the sashing seams.'] },
        { t: 'Quilt it.', d: 'Walking foot, stitch in the ditch along every sashing seam, center out.', fig: 'ditch', tech: ['ditch'],
          how: ['Put on the walking foot. Stitch length 3.0.', 'Start with the vertical sashing seam nearest the center. Stitch in the ditch from top to bottom.', 'Do the horizontal center seam next, then work outward in both directions.', 'Stitch in the ditch around the inside of the border.', 'Remove pins as you reach them.'],
          f: 'Roll the sides of the quilt so the bulk fits through the machine without dragging.' },
        { t: 'Square up.', d: 'Trim batting and backing even with the top.',
          how: ['Lay the quilt on the mat. Line a long ruler up with the edge of the border.', 'Trim the batting and backing even with the top.', 'Use the square ruler to check each corner is a right angle.'] },
        { t: 'Bind.', d: 'Strips joined, folded, sewn to the front, wrapped and stitched in the ditch.', fig: 'binding', tech: ['binding'],
          how: ['Join the 2½″ strips end to end with diagonal seams. Press open.', 'Press the long strip in half lengthwise.', 'Sew it to the front, raw edges at the quilt edge, at ⅜″, mitering each corner.', 'Join the two ends where they meet.', 'Press the binding away from the quilt, wrap it to the back, and clip.', 'From the front, stitch in the ditch beside the binding, catching it on the back.'],
          f: 'Press the binding away from the quilt before you wrap it. Corners come out crisp.' },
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
