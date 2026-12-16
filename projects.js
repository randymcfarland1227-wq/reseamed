/* The project library. Written for a beginner: every step says why it matters,
   then one action per line, each with its own picture where one helps.
   Step fields: t = title, why = what it does for the finished piece, need = what to have
   in hand, do = actions (text, or [text, figure]), tip = the detail that makes it look
   finished, tech = technique pages. Figures: FIGS id, or 'id:2,3' for some panels. */

const HOUSE_RULES = [
  ['Wash it before you cut it.', 'Flannel, denim and cotton shrink. Let them shrink now, not after you’ve sewn.'],
  ['Iron every seam before another seam crosses it.', 'Ironing as you go is half of what makes homemade look bought.'],
  ['No cut edge shows, inside or out.', 'Every project here hides them: with a lining, a folded-over seam, or a binding.'],
  ['Go slow where it shows.', 'Longer stitches (3.0–3.5) on the outside, the foot’s edge as your guide, and knot threads instead of backstitching.'],
  ['Line things up on purpose.', 'Plaid matched at seams, quilt strips straight across, the tote’s jean seams matching on both sides.'],
  ['Test on a scrap first.', 'Same fabric, same number of layers, before every new kind of seam.'],
];

const PROJECTS = [
  /* ======================= TOTE ======================= */
  {
    id: 'tote',
    name: 'Pant-Leg Tote',
    sub: 'Old pants turned into a lined tote with the same shape as your Gap canvas tote.',
    icon: 'tote',
    fields: { 'You end up with': '20 × 14½ × 7″ lined tote', 'You use': '2 pairs of pants', Level: 'Good first project', Time: 'One afternoon' },
    params: {
      W: { label: 'Width', def: 20 }, H: { label: 'Height', def: 14.5 },
      G: { label: 'Bottom depth', def: 7 }, drop: { label: 'Strap drop', def: 11 },
    },
    paramsNote: 'These start at Gap’s listed size for its logo tote. Gap doesn’t list the strap drop (how far the strap rises above the bag), so 11″ is a guess: measure your own bag from the top edge to the top of the strap. Change a number and the cut list and pattern update.',
    finished: [
      'It’s lined, so no seam or cut edge shows inside or out.',
      'The outside seam of each jean leg becomes a matching stripe on the front and back.',
      'Two rows of stitching around the top hold the straps and keep the lining from peeking out.',
    ],
    settings: [
      ['Needle', 'Denim 100/16', 'A thicker, sharper needle. Regular ones bend or skip stitches on layers of denim.'],
      ['Seams', 'Stitch length 2.5, ½″ from the edge', 'The normal setting. Use the ½″ line on the metal plate under the needle.'],
      ['Topstitching', 'Stitch length 3.5', 'The stitching that shows on the outside. Longer stitches look neater there.'],
      ['Thread', 'All-purpose polyester', 'Strong and a little stretchy, so seams don’t snap.'],
    ],
    need: [
      ['2 pairs of adult pants', 'Denim, canvas or twill, with straight or relaxed legs. One pair of wide-leg pants also works.'],
      ['Lining fabric, 1 yard', 'Any sturdy cotton, or a lighter pair of pants. This makes the inside of the bag.'],
      ['Denim needle 100/16', 'Swap it into the machine before you start.'],
      ['Polyester all-purpose thread', 'Matching, or jean gold if you want the stitching to show like on jeans.'],
      ['Clips', 'Small clamps that hold layers together. Pins won’t go through the straps.'],
      ['Seam ripper', 'A small hooked tool for cutting stitches. You use it to take a back pocket off.'],
      ['Fabric scissors, iron, ruler, chalk', 'The basics.'],
    ],
    cut: (st) => {
      const sw = (st.W + st.G + 1) / 2 + 0.5, sh = st.H + st.G / 2 + 1, pw = st.W + st.G + 1;
      const strapLen = Math.round((2 * st.drop + 3 + 4) * 2) / 2;
      return [
        ['Outer strips', 'Pant legs', 4, `${inch(sw)} × ${inch(sh)}`, 'Use the printed pattern. Flip it over for 2 of the 4.'],
        ['or Outer panels (wide-leg pants)', 'Wide pant legs', 2, `${inch(pw)} × ${inch(sh)}`, 'Leg runs sideways across the bag. No center seam.'],
        ['Lining', 'Lining fabric', 2, `${inch(pw)} × ${inch(sh)}`, 'Cut the corner squares out too.'],
        ['Straps', 'Leftover leg', 2, `5″ × ${inch(strapLen)}`, 'Folds down to 1¼″ wide.'],
        ['Inner pocket', 'Back pocket of the jeans', 1, 'Unpick it whole', 'Its edges are already folded under.'],
      ];
    },
    phases: [
      ['Prep', [
        { t: 'Wash, dry and iron both pairs of pants.',
          why: 'Denim shrinks in its first few washes. If it shrinks after you sew, the bag twists and the lining bunches up. Ironing everything flat means you cut straight.',
          need: ['Both pairs of pants', 'Lining fabric', 'Iron'], tech: ['pressing'],
          do: [
            'Empty the pockets. Wash both pairs and the lining fabric on hot.',
            'Dry them on high heat.',
            ['Iron them flat with steam. Lift the iron and set it down rather than sliding it, so the fabric doesn’t stretch.', 'pressing:4'],
          ],
          tip: 'Wash the lining fabric too. If only the denim shrinks, the lining ends up baggy inside.' },
        { t: 'Cut the legs open into flat pieces.',
          why: 'You need flat fabric to cut from. Keeping the outside seam of each leg gives every piece a matching stripe, which is what makes the bag look designed.',
          need: ['Fabric scissors', 'Seam ripper'],
          do: [
            ['Lay the pants flat. Cut each leg off straight across, just below the crotch.', 'toteOpen:1'],
            ['Cut up the inseam (the seam on the inside of the leg), right beside its stitching. Leave the outseam (the outside seam) alone.', 'toteOpen:2'],
            ['Cut the hem off, just above its stitching, and open the leg out flat.', 'toteOpen:3'],
            'Iron each opened leg flat.',
            'With the seam ripper, take one back pocket off whole. Cut the threads, not the fabric. It becomes the pocket inside the bag.',
          ],
          tip: 'Cut the hems off. They’re four layers thick and cause lumps and broken needles.' },
        { t: 'Cut the four outer strips.',
          why: 'The front and the back of the bag are each two strips sewn together. Putting the outseam in the same spot on all four gives you matching stripes on both sides.',
          need: ['Printed outer strip pattern', 'Chalk or pen', 'Fabric scissors'],
          do: [
            'Check the printed pattern first: the test square on page 1 should measure exactly 2″. If it doesn’t, reprint at 100%.',
            ['Lay one opened leg right side up. Put the pattern on it with the grain arrow pointing down the length of the leg.', 'toteLayout'],
            'Slide the pattern sideways until the outseam sits where you want the stripe. Draw a line on the pattern over the outseam so you can repeat it.',
            'Cut two strips with the pattern printed side up, and two with it flipped printed side down. Flipping gives mirror pairs, so the stripes match left and right.',
            'Snip the small marks on the pattern edge (the notches) into the fabric, about ⅛″ deep. They show where the straps go later.',
            'Cut out the small square at the bottom corner of each strip. That missing square is what makes the flat bottom later.',
            'Wide-leg pants instead: cut 2 whole panels at the size in the cut list, with the leg running sideways across the bag.',
          ],
          tip: 'Cut one strip, then use it as the guide for the other three so they come out identical.' },
        { t: 'Cut the lining, straps and inner pocket.',
          why: 'The lining covers every seam inside, so the inside looks as good as the outside. Straps cut down the length of the leg won’t stretch when the bag is full.',
          need: ['Lining fabric', 'Corner pattern', 'Leftover leg fabric'],
          do: [
            'Lining: cut two rectangles at the size in the cut list.',
            'Put the corner pattern on each bottom corner of each rectangle and cut that square out. That’s four squares in all.',
            'Straps: from the leftover leg fabric, cut two strips 5″ wide, running down the length of the leg, at the length in the cut list.',
            'If a leg is too short for one strap, cut two pieces and sew them end to end ½″ from the edge. Put that join where it will sit inside the bag.',
            'Trim the loose threads off the back pocket and iron it flat, with its edges folded under the way they were.',
          ] },
      ]],
      ['Sew', [
        { t: 'Sew the strips into a front and a back.',
          why: 'Joining two strips gives you the full width of the bag. Two rows of stitching beside the seam hold it flat and copy the look of real jeans.',
          need: ['Denim needle in the machine', 'Clips'], tech: ['straight-seam', 'pressing', 'topstitch'],
          do: [
            ['Lay two strips right sides together, along the edges marked CENTER SEAM. Clip them every few inches.', 'straight-seam:1'],
            ['Sew them together ½″ from the edge: keep the edge of the fabric on the ½″ line on the metal plate. Lock the stitches at both ends.', 'straight-seam:2'],
            ['Iron the seam flat as it is. Then open the strips out and iron both seam allowances to the same side.', 'pressing:3'],
            ['Turn it right side up. Topstitch two rows on the side the allowances went to: one ⅛″ from the seam, one ⅜″ from it, stitch length 3.5.', 'topstitch:2'],
            'Do the same with the other two strips to make the back. Iron its allowances the same way as the front.',
          ],
          tip: 'Lengthen the stitch to 3.5 before topstitching. Longer stitches look neater and more like store-bought.' },
        { t: 'Make the two straps.',
          why: 'Folding the strip into four layers hides every cut edge and makes the strap thick enough to carry weight without stretching.',
          need: ['The two 5″ strap strips', 'Iron', 'Clips'], tech: ['strap', 'topstitch'],
          do: [
            ['Fold a strip in half the long way and iron a crease. Open it back up.', 'strap:1'],
            ['Fold both long edges in so they meet at the crease. Iron.', 'strap:2'],
            ['Fold it in half again along the crease, so the folded edges are hidden inside. Iron hard with steam and clip it. It should be 1¼″ wide.', 'strap:3'],
            ['Edgestitch both long sides, ⅛″ from the edge, stitch length 3.5.', 'strap:4'],
            'Sew both sides in the same direction, top to bottom, so the strap doesn’t twist.',
            'Lay the straps side by side and trim them to the same length.',
          ] },
        { t: 'Sew the outer bag together.',
          why: 'This turns two flat panels into a bag. Leaving the corner squares open is what lets you make the flat, boxy bottom next.',
          tech: ['straight-seam', 'thick-layers', 'pressing'],
          do: [
            'Lay the front and back right sides together. Line up the center seams, the sides and the cut-out corners. Clip.',
            ['Sew down one side, across the bottom and up the other side, ½″ from the edge. Start and stop each seam at the edge of a cut-out square, and lock both ends.', 'box-corners:1'],
            ['Where the center seams cross at the bottom it’s 4 layers of denim. Slow down, and turn the handwheel by hand if the machine struggles.', 'thick-layers:3'],
            ['Iron the seams open, one allowance each way. A rolled towel inside the bag helps you reach.', 'pressing:2'],
          ] },
        { t: 'Box the corners.',
          why: 'This is what gives the bag its 7″ deep flat bottom, so it stands up on its own like the Gap tote.',
          tech: ['box-corners'],
          do: [
            ['Pull one cut-out corner open so its edges make one straight line.', 'box-corners:2'],
            'Flatten it so the side seam sits exactly on top of the bottom seam. Feel through the fabric with your fingers to check they line up.',
            'Clip the edges together.',
            ['Sew straight across ½″ from the edge, locking both ends. Then sew over the same line a second time for strength.', 'box-corners:3'],
            ['Do the other corner the same way. Turned right side out, it makes a flat, square bottom.', 'box-corners:4'],
          ],
          tip: 'If the two seams don’t line up, the bag will twist. Take a second to line them up by feel before you clip.' },
        { t: 'Sew the lining, with the pocket inside.',
          why: 'The lining is a second bag that sits inside the first and hides every seam. The gap you leave in its bottom is how you’ll turn the whole bag right side out later.',
          need: ['Lining rectangles', 'The back pocket'], tech: ['topstitch', 'box-corners'],
          do: [
            ['Center the back pocket on one lining rectangle, side to side, with its top 3½″ below the top edge. Pin it.', 'totePocket'],
            'Sew around its sides and bottom on top of its old stitching. Leave the top open. Sew a small triangle at each top corner so it can’t tear.',
            'Lay the two lining rectangles right sides together. Sew the sides and bottom ½″ from the edge like the outer bag, but leave a 6″ gap in the middle of the bottom. Lock the stitches on both sides of the gap.',
            'Iron the seams open. Iron the edges of the gap under ½″ too, so they’re ready to close later.',
            ['Box both lining corners the same way as the outer bag.', 'box-corners:3'],
          ] },
        { t: 'Attach the straps.',
          why: 'The straps go on now, facing down, so they get caught in the top seam and come out pointing up. Measuring keeps both straps level.',
          need: ['Both straps', 'Ruler and chalk'],
          do: (st) => [
            'Turn the outer bag right side out.',
            [`On the front, measure ${inch(st.gap / 2)} out from each side of the center seam along the top edge, and mark both spots. The inside edge of the strap goes on each mark.`, 'toteStraps'],
            'Lay one strap end at a mark, on the right side of the bag, with the strap hanging down over the bag and its end sticking up 1½″ past the top edge.',
            'Lay the strap’s other end at the other mark the same way. Check it isn’t twisted.',
            'Baste both ends ⅜″ from the top edge with a long stitch (4.0). This only holds them in place for now.',
            'Do the same on the back, lining the straps up with the ones on the front.',
          ],
          tip: 'Hold the bag up by the straps before you go on. If one side hangs lower, fix it now.' },
      ]],
      ['Finish', [
        { t: 'Sew the lining to the outer bag.',
          why: 'Sewing the two bags together around the top, inside out, hides that seam between them. That’s how you get a clean top edge.',
          tech: ['bag-out', 'thick-layers'],
          do: [
            'Leave the lining wrong side out. Leave the outer bag right side out, with the straps pushed down inside it.',
            ['Slide the outer bag into the lining so their right sides face each other.', 'bag-out:1'],
            'Line up the side seams, then clip all the way around the top edge.',
            'Sew around the top ½″ from the edge. Go slowly over the straps, turning the handwheel by hand if you need to.',
            'Trim the lining’s seam allowance down to ¼″. Leave the denim’s at ½″. This keeps the top edge from getting bulky.',
          ] },
        { t: 'Turn it right side out and close the gap.',
          why: 'Pulling the bag through the gap flips everything, so the good sides show and every seam ends up hidden between the layers.',
          tech: ['bag-out'],
          do: [
            ['Reach into the gap in the lining, grab the bag, and pull the whole thing out through it.', 'bag-out:2'],
            'Push the corners out from the inside with your fingers.',
            ['Line up the ironed edges of the gap and sew them shut, ⅛″ from the edge.', 'bag-out:3'],
            'Push the lining down inside the bag.',
          ] },
        { t: 'Iron and topstitch the top edge.',
          why: 'Topstitching keeps the lining from creeping up and showing, and the second row locks the straps in so they can carry weight.',
          tech: ['topstitch', 'thick-layers'],
          do: [
            ['Roll the top seam between your fingers so the lining sits just inside, about ⅛″ below the edge. Iron it with steam all the way round.', 'toteTop:1'],
            'Topstitch around the top, ⅛″ from the edge, starting at a side seam.',
            ['Topstitch a second row 1″ from the top. This row goes through the strap ends and holds them.', 'toteTop:2'],
            ['Don’t backstitch where it shows. Pull the threads through to the inside and tie them in a knot.', 'topstitch:3'],
          ],
          tip: 'Over the straps it’s many layers thick. Go slow and turn the handwheel by hand.' },
        { t: 'Give it a final press.',
          why: 'A last steam press sets the seams and squares the corners. It’s most of what makes it look bought.',
          need: ['Iron', 'Press cloth'],
          do: [
            'Push the corners all the way out.',
            'Iron the side seams and corners from the outside, through a press cloth, with steam.',
            'Stand the bag up and pinch along the bottom edges. It should sit flat and square.',
          ] },
      ]],
    ],
    patterns: [
      { id: 'toteStrip', name: 'Outer strip', desc: 'Full size, with the strap marks and the corner cut-out.' },
      { id: 'toteCorner', name: 'Corner cut-out', desc: 'For the lining (and wide-leg panels).' },
    ],
  },

  /* ======================= HOODIE ======================= */
  {
    id: 'hoodie',
    name: 'Flannel Hoodie',
    sub: 'A hoodie made from flannel shirts or an old blanket, or flannel added to a hoodie you already have.',
    icon: 'hoodie',
    fields: { 'You end up with': 'Zip hoodie, or an upgraded hoodie', 'You use': 'Flannel shirts or a blanket', Level: 'Second or third project', Time: 'A weekend' },
    paths: {
      make: 'Make a new one',
      upgrade: 'Add flannel to one I have',
    },
    pathNote: {
      make: 'Flannel doesn’t stretch, so a pullover won’t fit over your head. That’s why this one is a zip-up.',
      upgrade: 'The easier way in: you add a flannel hood lining, a flannel pocket, and if you like, a patchwork panel on the back.',
    },
    finished: {
      make: [
        'The plaid lines up across every seam and across the zipper.',
        'Seams are folded over and stitched down, so the inside is as neat as the outside.',
        'Real rib knit at the cuffs and the bottom, like a store-bought hoodie.',
      ],
      upgrade: [
        'Flannel only goes where a hoodie doesn’t stretch (hood, pocket, back), so it lies flat.',
        'Every flannel edge is folded under or lined, so nothing frays.',
        'Everything is stitched ⅛″ from the edge, the neatest kind of stitching.',
      ],
    },
    settings: {
      make: [
        ['Needle', 'Universal 90/14 (100/16 for a blanket)', 'A medium needle for flannel. Go thicker for a heavy blanket.'],
        ['Seams', 'Stitch length 2.5, ½″ from the edge', 'The normal setting. Use the ½″ line on the metal plate.'],
        ['Rib knit', 'Zigzag, 1.0 wide, 2.5 long', 'A narrow zigzag stretches with the rib. A straight stitch would snap.'],
        ['Topstitching', 'Stitch length 3.0', 'Longer stitches look neater on the outside.'],
      ],
      upgrade: [
        ['Needle', 'Ballpoint 80/12', 'Its rounded tip slides between the hoodie’s knit threads instead of cutting them.'],
        ['Seams', 'Stitch length 2.5', 'The normal setting.'],
        ['Edgestitching', 'Stitch length 3.0', 'The stitching that shows. Longer looks neater.'],
        ['Patchwork', '¼″ from the edge', 'Patchwork uses narrower seams than clothes.'],
      ],
    },
    need: {
      make: [
        ['Your best-fitting hoodie', 'You trace it to make a pattern in your size.'],
        ['3 yards of flannel, or 4–5 men’s XL flannel shirts, or 1 blanket', 'A blanket should be cotton or wool, not fleece.'],
        ['Separating zipper', 'The kind that comes fully apart at the bottom, like a jacket’s. Length: your hoodie’s front from the neck seam to the bottom, minus 1″.'],
        ['½ yard of rib knit', 'The stretchy ribbed fabric for cuffs and the bottom band. Or cut it off the hoodie you trace.'],
        ['1 yard of ½″ twill tape', 'A flat cotton ribbon that covers the zipper edges inside.'],
        ['Large paper', 'Kraft paper or a roll of tracing paper, for the pattern.'],
        ['Zipper foot', 'A narrow presser foot that usually comes with the machine.'],
      ],
      upgrade: [
        ['A hoodie', 'Cotton or fleece, not super stretchy.'],
        ['1 yard of flannel, or 2 flannel shirts', 'Use the shirt backs: they’re the biggest pieces.'],
        ['Ballpoint needle 80/12', 'For sewing into the hoodie’s knit.'],
        ['Seam ripper', 'To take off the old pocket.'],
      ],
    },
    cut: {
      make: () => [
        ['Front', 'Flannel', 2, 'Your traced front + ½″ at center front', 'Mirror pair. Match the plaid at the bottom.'],
        ['Back', 'Flannel', 1, 'Traced back, on the fold', 'Fold the fabric and put the center line on the fold.'],
        ['Sleeve', 'Flannel', 2, 'Traced sleeve, widened', 'Plaid lines up with the front at the armpit.'],
        ['Hood', 'Flannel', 2, 'Traced hood', 'Mirror pair.'],
        ['Hood lining', 'Flannel or jersey', 2, 'Same as hood', ''],
        ['Kangaroo pocket', 'Flannel', 2, 'Use the pattern, cut on the split line', 'Outer and lining.'],
        ['Cuffs', 'Rib knit', 2, '75% of the sleeve opening + ½″, × 6″', 'Folds to 2¾″.'],
        ['Waistband', 'Rib knit', 1, '80% of the bottom edge + ½″, × 7″', 'Folds to 3¼″.'],
      ],
      upgrade: () => [
        ['Hood lining', 'Flannel', 2, 'Trace the hood + ½″ all round', 'Mirror pair.'],
        ['Kangaroo pocket', 'Flannel', 2, 'Use the pattern, or trace the old pocket', 'Outer and lining.'],
        ['Back panel (optional)', 'Patchwork', 1, 'Your size, + ½″ all round', 'Squares or triangles from the patch templates.'],
      ],
    },
    phases: {
      make: [
        ['Pattern', [
          { t: 'Trace your favorite hoodie.',
            why: 'Tracing a hoodie that already fits you is the easiest way to get a pattern in your size, with no measuring or math.',
            need: ['Your best-fitting hoodie', 'Large paper', 'Pencil and ruler'], tech: ['trace-garment'],
            do: [
              ['Zip the hoodie closed and fold it in half down the center front. Lay it on the paper and smooth it flat.', 'trace-garment:1'],
              'Trace half the front: along the fold, the neckline, the shoulder, the armhole, the side, and the bottom (where the waistband starts).',
              'Trace half the back the same way.',
              'Trace one sleeve, from the armhole seam to where the cuff starts.',
              'Lay the hood flat on its side and trace one side of it.',
              ['Draw a second line ½″ outside every traced line. That extra ½″ is the seam allowance. Label each piece.', 'trace-garment:2'],
            ] },
          { t: 'Add room for flannel.',
            why: 'Hoodie fabric stretches and flannel doesn’t. Without this extra room the flannel version fits about a size too small.',
            do: [
              ['Sides: add ½″ to the side edge of the front and the back, top to bottom.', 'trace-garment:3'],
              'Sleeve: add ½″ on each side at the top, where it’s widest, tapering down to nothing at the cuff.',
              'Center front: add ½″. It gets folded under for the zipper.',
              'Leave the bottom edge and the sleeve ends alone. The rib bands finish those.',
            ] },
          { t: 'Check the hood fits the neckline.',
            why: 'The bottom of the hood gets sewn to the neckline. If the two lengths don’t match, the hood puckers or comes up short.',
            need: ['Tape measure'],
            do: [
              'Measure the neckline of the front and back pieces along the inner line (where you’ll sew), not the outer cut line. Add them together, then double it, since you traced half.',
              'Measure the bottom edge of the hood the same way, and double it (there are two hood pieces).',
              'If the hood is longer, trim the difference off its back edge. If it’s shorter, add the difference there.',
            ] },
          { t: 'Sew a test version from an old sheet.',
            why: 'It’s cheap practice, and it shows you fit problems before you cut your good flannel. Recommended, not required.',
            need: ['An old bedsheet'],
            do: [
              'Cut a front, a back and one sleeve from the sheet.',
              'Sew them together with the longest stitch (4.0), so it’s easy to pull apart.',
              'Try it on. Pin anywhere that’s loose, mark anywhere that’s tight, and change the paper pattern to match.',
            ],
            tip: 'One hour here can save your nicest flannel.' },
        ]],
        ['Fabric', [
          { t: 'Prewash the flannel twice.',
            why: 'Flannel can shrink a full size. Washing first means it shrinks now, not after you’ve sewn it.',
            do: [
              'Wash and dry the flannel on hot. Then do it again.',
              'A wool blanket is the exception: wash it cold so it stays soft.',
              'Iron everything flat before you lay the pattern on it.',
            ] },
          { t: 'Using shirts? Sew them into big pieces first.',
            why: 'One shirt isn’t big enough for a hoodie piece. Joining shirt panels into rectangles gives you enough fabric, and you choose where the joins land. Using a blanket? Skip this step.',
            tech: ['straight-seam', 'plaid-match'],
            do: [
              'Cut the back and both fronts off each shirt. Cut away the buttons, the button strips and the pockets.',
              ['Sew panels together, ½″ from the edge, into rectangles big enough for each pattern piece. Line up the plaid where it’s the same shirt.', 'shirtPanels'],
              'Iron the seams open.',
              'Lay the pattern on top so the joins fall under the arm or at the side, not across the chest.',
            ] },
          { t: 'Cut the pieces, matching the plaid.',
            why: 'Plaid that lines up across seams is the clearest sign of careful sewing. Cutting one layer at a time is how you control it.',
            need: ['Paper pattern', 'Pins', 'Fabric scissors'], tech: ['plaid-match'],
            do: [
              'Pick the boldest horizontal stripe. Decide where it sits on the body, about 2″ above the bottom edge.',
              ['Cut one front from a single layer of fabric.', 'plaid-match:1'],
              ['Flip that piece over, lay it on the fabric so its stripes sit exactly on the stripes below, and cut the second front.', 'plaid-match:2'],
              'Cut the back with the bold stripe at the same height as on the fronts.',
              'Cut the sleeves so the stripe at the armpit matches the stripe at the armpit of the front.',
              'Cut the two hood pieces as a mirror pair (flip the pattern for the second), the two lining pieces, and the pocket.',
            ] },
      ]],
        ['Sew', [
          { t: 'Make the pocket and sew it on.',
            why: 'Lining the pocket with its own fabric hides the cut edges, so the hand openings look clean without any hemming.',
            need: ['Pocket pieces', 'Kangaroo pocket pattern'], tech: ['bag-out', 'topstitch'],
            do: [
              'Cut the pocket pattern along its split line, so each front gets its own half.',
              'Lay each pocket half and its lining right sides together. Sew all the way round ½″ from the edge, leaving 3″ open at the bottom.',
              ['Snip small cuts into the curves (not through the stitching), turn it right side out through the gap, and iron it.', 'bag-out:4'],
              ['Place each half on its front: bottom edge on the line where the waistband will join, center edge ¾″ from the center front edge.', 'hoodiePocket'],
              'Edgestitch the top, side and bottom, ⅛″ from the edge. That also closes the gap. Leave the curved hand opening free.',
              'Sew a few stitches back and forth at each end of the hand opening for strength.',
            ] },
          { t: 'Sew the shoulders.',
            why: 'This kind of seam (a flat-felled seam) wraps one edge around the other, so no cut edge shows inside and the seam is strong, like a store-bought flannel shirt.',
            tech: ['flat-fell', 'plaid-match'],
            do: [
              'Lay each front on the back at the shoulder, right sides together. Pin.',
              ['Sew ½″ from the edge. Trim the back’s seam allowance down to ⅛″.', 'flat-fell:1'],
              ['Open it out and lay both allowances toward the back, the long one on top.', 'flat-fell:2'],
              ['Fold the long allowance’s edge under, around the short one, and iron.', 'flat-fell:3'],
              ['Topstitch close to that fold.', 'flat-fell:4'],
            ] },
          { t: 'Make the hood and sew it on.',
            why: 'Lining the hood makes the inside soft and finished. Sewing the face edge first and turning it hides that seam completely.',
            need: ['Hood and hood lining pieces'], tech: ['bag-out', 'topstitch', 'seam-finish'],
            do: [
              'Sew the curved back seam of the two hood pieces, right sides together, ½″ from the edge. Do the same with the two lining pieces. Iron the seams open.',
              'Lay the hood and the lining right sides together and sew along the face edge.',
              ['Turn it so the wrong sides are together. Iron the face edge and topstitch ¼″ from it.', 'hoodieLining'],
              'Baste the bottom edges of the hood and lining together, ⅜″ from the edge, so they act as one layer.',
              'Pin the hood to the neckline, right sides together, back seams lined up, and the hood’s front edges ½″ in from the center front edges. Sew ½″ from the edge.',
              ['Zigzag the cut edges together so they can’t fray, and iron them toward the body. Topstitch around the neckline.', 'seam-finish:2'],
            ] },
          { t: 'Sew the sleeves on while it’s flat.',
            why: 'Sewing the sleeves on while the body is still open flat is much easier than sewing them into a tube.',
            tech: ['flat-fell'],
            do: [
              ['Lay the body open flat, right side up. Match the top of each sleeve to the shoulder seam.', 'setSleeve'],
              'Pin the sleeve along the armhole, right sides together. The curves won’t look like they fit: ease them together, pinning every inch or two.',
              'Sew ½″ from the edge with the sleeve on the bottom, against the machine.',
              ['Fold the seam over toward the body and topstitch it, the same way as the shoulders.', 'flat-fell:4'],
            ] },
          { t: 'Close the sides.',
            why: 'One long seam on each side closes the sleeve and the body together, so the underarm points line up.',
            tech: ['straight-seam', 'seam-finish', 'topstitch'],
            do: [
              'Fold the hoodie right sides together. Line up the underarm seams and the plaid at the sides. Pin.',
              ['Sew from the cuff, under the arm, down to the bottom edge, ½″ from the edge.', 'sideSeam'],
              ['Zigzag the two cut edges together so they can’t fray, and iron them toward the back.', 'seam-finish:3'],
              'Turn it right side out. Topstitch from the bottom up to the armpit, ¼″ from the seam.',
            ] },
          { t: 'Add the cuffs and waistband.',
            why: 'Rib knit stretches, so it hugs your wrists and hips like a store-bought hoodie, and it covers the cut edges at the ends.',
            need: ['Rib knit pieces', 'Zigzag set to 1.0 wide, 2.5 long'], tech: ['rib-bands', 'seam-finish'],
            do: [
              ['Sew each cuff piece into a loop at its short ends. Fold it in half the long way, wrong sides together.', 'rib-bands:1'],
              ['Mark quarters with pins on each cuff and on each sleeve end. The cuff is smaller on purpose.', 'rib-bands:2'],
              'Slide a cuff onto the right side of a sleeve end, cut edges lined up, its seam at the underarm. Match the pins.',
              ['Sew with the cuff on top, stretching the cuff (not the flannel) between pins, with the narrow zigzag.', 'rib-bands:3'],
              'The waistband works the same way, but it’s an open strip: its ends stop ½″ in from each center front edge.',
              'Zigzag the cut edges together and iron them toward the body.',
            ],
            tip: 'Stretch the rib, not the flannel. Dividing both into quarters is what makes it gather evenly.' },
          { t: 'Put in the zipper.',
            why: 'The zipper is what lets flannel work as a hoodie, since it won’t stretch over your head. Lining the plaid up across it is the finishing touch.',
            need: ['Separating zipper', 'Zipper foot', 'Twill tape'], tech: ['sep-zipper', 'topstitch'],
            do: [
              ['Fold each center front edge under ½″, from the hood seam down through the waistband. Iron.', 'sep-zipper:1'],
              ['Clip one side of the zipper behind one fold, teeth just showing, its bottom at the bottom of the waistband.', 'sep-zipper:2'],
              ['Put on the zipper foot and sew close to the fold.', 'sep-zipper:3'],
              ['Zip it closed. Mark on the other side where the bold stripes, the pocket and the waistband seam cross. Unzip, clip the second side to match, and sew it.', 'sep-zipper:4'],
              'Topstitch both sides ¼″ from the fold.',
              'Inside, lay twill tape over each zipper edge and edgestitch it down.',
            ] },
        ]],
      ],
      upgrade: [
        ['Hood lining', [
          { t: 'Trace the hood.',
            why: 'Tracing your own hood means the lining fits it exactly.',
            need: ['Paper', 'Pencil'], tech: ['trace-garment', 'plaid-match'],
            do: [
              'Lay the hood flat on its side. Trace around it.',
              'Draw a second line ½″ outside it. That’s the seam allowance.',
              'Cut two pieces from flannel: one with the paper face up, one with it flipped over.',
            ] },
          { t: 'Sew the lining pieces together.',
            why: 'Two flat pieces joined along a curve make the round shape of a hood.',
            tech: ['straight-seam', 'pressing'],
            do: [
              'Lay the two pieces right sides together along the curved back edge.',
              'Sew ½″ from the edge.',
              ['Snip small cuts into the curve every inch, not through the stitching, so it lies flat.', 'bag-out:4'],
              'Iron the seam open.',
            ] },
          { t: 'Sew the lining into the hood.',
            why: 'Folding the edges under hides the cut edges. Stitching the bottom right on the neckline seam makes that stitching disappear.',
            tech: ['topstitch'],
            do: [
              'Slide the lining into the hood, wrong sides together, center seams lined up.',
              ['Fold its front edge under ½″ so the fold sits just behind the stitching of the drawstring tunnel. Pin.', 'hoodieLining'],
              'Fold the bottom edge under so it lands on the neckline seam. Pin.',
              'Edgestitch the front edge ⅛″ from the fold, through the hood.',
              'Stitch the bottom right on top of the neckline seam.',
            ] },
        ]],
        ['Pocket swap', [
          { t: 'Take off the old pocket.',
            why: 'The flannel pocket goes in the same place, and the old one shows you the right size.',
            need: ['Seam ripper'],
            do: [
              'Cut the old pocket’s stitches with the seam ripper, a few at a time.',
              'Pull out the leftover bits of thread.',
              'Lay the old pocket on the kangaroo pattern. If you like the old size better, trace it instead.',
            ] },
          { t: 'Make the flannel pocket.',
            why: 'Lining the pocket with its own fabric gives clean hand openings without hemming.',
            tech: ['bag-out'],
            do: [
              'Lay the outer and lining pieces right sides together.',
              'Sew all the way round ½″ from the edge, leaving 4″ open at the bottom.',
              ['Snip into the curves and trim the corners, not through the stitching.', 'bag-out:4'],
              'Turn it right side out through the gap. Iron it, tucking the gap’s edges in.',
            ] },
          { t: 'Sew it on.',
            why: 'Covering the old needle holes hides them, and the extra stitches at the openings stop your hands from tearing it.',
            tech: ['topstitch'],
            do: [
              ['Pin it over the old pocket’s spot so it covers the old needle holes.', 'hoodiePocket'],
              ['Edgestitch the top, sides and bottom, ⅛″ from the edge. That also closes the gap.', 'topstitch:1'],
              'Leave the curved hand openings free.',
              'Sew a few stitches back and forth at the top and bottom of each opening.',
            ] },
        ]],
        ['Patchwork back (optional)', [
          { t: 'Make the patchwork panel.',
            why: 'Ironing each row’s seams in the opposite direction from the row above makes the corners nest together and meet in a neat point.',
            need: ['Printed patch templates', 'Flannel scraps'], tech: ['quarter-inch', 'hst', 'pressing'],
            do: [
              'Cut squares, or triangle squares, using the templates.',
              ['For triangle squares: lay two squares right sides together, draw a line corner to corner, sew ¼″ on each side, cut on the line, and iron open.', 'hst'],
              'Lay them out the way you like and take a photo.',
              'Sew each row ¼″ from the edge. Iron row 1’s seams to the left, row 2’s to the right, and so on.',
              'Sew the rows together.',
            ] },
          { t: 'Sew it onto the back.',
            why: 'The back is the part of a hoodie that stretches least, so woven flannel lies flat there instead of puckering.',
            tech: ['topstitch'],
            do: [
              'Iron the panel’s edges under ½″.',
              'Lay the hoodie flat and pin the panel to the back, centered, below the hood.',
              'Edgestitch around it, ⅛″ from the edge, keeping the hoodie flat as you go.',
            ],
            tip: 'Keep it off the sleeves and sides. Flannel on a stretchy part puckers.' },
        ]],
      ],
    },
    patterns: [
      { id: 'kangaroo', name: 'Kangaroo pocket', desc: 'Full size, with the split line for a zip-up.' },
      { id: 'patchTemplates', name: 'Patchwork templates', desc: '4″ square and triangle square.' },
    ],
  },

  /* ======================= QUILT ======================= */
  {
    id: 'quilt',
    name: 'Memory Quilt',
    sub: 'Your old t-shirts and polos in one quilt, framed by fabric you already have.',
    icon: 'quilt',
    fields: { 'You end up with': 'A throw quilt, sized from your shirts', 'You use': 'Tees, polos, your fabric', Level: 'Beginner, but patient', Time: '2–3 weekends' },
    params: {
      tees: { label: 'T-shirts', def: 16 }, polos: { label: 'Polo logos', def: 8 },
    },
    paramsNote: 'Each tee makes one 12″ square. Polo logos are small, so four of them make one square. The layout and amounts update when you change these.',
    finished: [
      'Every tee is stiffened from behind, so the squares stay square instead of stretching.',
      'Strips of your fabric frame each shirt, so the rows run dead straight.',
      'The edges are wrapped in a strip of fabric (the binding), like a store-bought quilt.',
    ],
    settings: [
      ['Needle', 'Universal 80/12, then quilting 90/14', 'The 80/12 for joining squares; the stronger 90/14 for sewing through all three layers.'],
      ['Seams', 'Stitch length 2.2, ¼″ from the edge', 'Quilts use narrower seams than bags or clothes.'],
      ['Quilting', 'Walking foot, stitch length 3.0', 'A walking foot feeds all three layers evenly, so nothing puckers.'],
      ['Thread', 'Cotton or polyester, one color', 'One color throughout keeps it simple.'],
    ],
    need: [
      ['Lightweight iron-on interfacing', 'A thin sheet with glue on one side, ironed onto the back of each tee so it stops stretching. Woven, like Pellon SF101. Amount in the cut list.'],
      ['12½″ square ruler, rotary cutter, cutting mat', 'A rolling blade and a clear square ruler. This is what makes every square identical.'],
      ['Walking foot for your machine', 'A presser foot that feeds the top layer along with the bottom one.'],
      ['Your fabric', 'For the strips between squares, the border and the binding. Amount in the cut list.'],
      ['Backing and batting', 'Backing is the fabric for the back. Batting is the soft middle layer. Sizes in the cut list.'],
      ['Curved safety pins, 1 box', 'To hold the three layers together while you sew.'],
      ['Press cloth', 'A scrap of plain cotton to iron through, so the prints don’t melt.'],
    ],
    cut: (st) => {
      const q = quiltMath(st.tees, st.polos);
      return [
        ['Layout', '', '', `${q.cols} × ${q.rows} squares`, `Finished quilt ${q.W}″ × ${q.H}″. ${q.spare ? q.spare + ' empty spot' + (q.spare > 1 ? 's' : '') + ': fill with a square of your fabric or a back print.' : ''}`],
        ['Tee squares', 'T-shirts', st.tees, '12½″ square', 'Iron the interfacing on first, then cut.'],
        ['Polo squares', 'Polos', st.polos, '6½″ square', 'Four of them sew into one 12½″ square.'],
        ['Interfacing', 'SF101 (20″ wide)', '', `${fmt(q.interfacingYd)} yd`, '13″ squares for tees, 7″ for polos.'],
        ['Short strips', 'Your fabric', q.sashPieces, '2½″ × 12½″', 'Between the squares in each row.'],
        ['Long strips', 'Your fabric', q.rows - 1, `2½″ × ${inch(q.innerW + 0.5)}`, 'Between the rows. Join strips end to end if needed.'],
        ['Border', 'Your fabric', 4, '3½″ wide', 'Measure across the middle of the quilt for the length.'],
        ['Binding', 'Your fabric', q.bindStrips, '2½″ × width of the fabric', 'Joined end to end.'],
        ['Your fabric total', '', '', `${fmt(q.fabricYd)} yd`, 'Strips, border and binding, at 42″ wide.'],
        ['Backing', 'Any cotton', '', `${q.W + 8}″ × ${q.H + 8}″`, `${fmt(q.backingYd)} yd of 42″ fabric, sewn together.`],
        ['Batting', '', '', `${q.W + 8}″ × ${q.H + 8}″`, `${q.battingName} size works.`],
      ];
    },
    phases: [
      ['Prep', [
        { t: 'Wash the shirts and your fabric.',
          why: 'Clean shirts take interfacing better, and prewashing stops your fabric shrinking unevenly later. Fabric softener leaves a coating that stops interfacing from sticking.',
          do: [
            'Wash all the shirts and your fabric. No fabric softener or dryer sheets.',
            'Dry and iron them.',
            'Lay the shirts out and decide which side of each goes in the quilt: the front print or the back print.',
          ] },
        { t: 'Cut the shirts open.',
          why: 'You need each print as a flat piece before you can stiffen it and cut it square.',
          need: ['Fabric scissors'],
          do: [
            ['Cut up both side seams.', 'interfacing:1'],
            'Cut across just under the sleeves and across the neckline, so the front and back come off as two flat pieces.',
            'Keep every piece with a print you like. A spare back print can fill an empty spot.',
            'Polos: cut a big square around each logo, bigger than 7″.',
          ] },
        { t: 'Iron interfacing onto the backs.',
          why: 'T-shirt fabric stretches. Interfacing makes it behave like regular cotton, so the squares stay square when you sew them.',
          need: ['Interfacing', 'Iron, no steam', 'Press cloth'], tech: ['interfacing'],
          do: [
            'Cut 13″ squares of interfacing for the tees and 7″ squares for the polos.',
            ['Lay a shirt piece print side down. Put the interfacing over the back of the print, bumpy glue side down.', 'interfacing:2'],
            ['Cover it with the press cloth. Press straight down for 10 seconds, lift, move over, and repeat, overlapping, until it’s all stuck.', 'interfacing:3'],
            'Let it cool flat. Turn it over and press once from the front, through the press cloth.',
          ],
          tip: 'Never iron straight onto a print. It melts. Iron from the back or through a cloth.' },
        { t: 'Cut the squares.',
          why: 'Every square has to be exactly the same size or the rows won’t line up. The square ruler makes that automatic.',
          need: ['12½″ square ruler (or the printed template)', 'Rotary cutter', 'Cutting mat'], tech: ['quarter-inch'],
          do: [
            ['Lay a tee piece on the mat. Put the ruler on it with the print centered. Chest prints look best a little above center.', 'quiltTrim'],
            'Hold the ruler down firmly and cut along each side with the rotary cutter, rolling away from you.',
            'Polos: cut 6½″ squares the same way, logo centered.',
            ['Sew four polo squares into one: sew two pairs ¼″ from the edge, iron each pair’s seam in opposite directions, then sew the pairs together, matching the middle.', 'quiltPolo'],
            'Measure every square. It should be 12½″. Trim any that are bigger.',
          ],
          tip: 'Ruler and rotary cutter beat scissors every time here.' },
      ]],
      ['Quilt top', [
        { t: 'Lay it out.',
          why: 'Planning first lets you spread out the dark and busy prints so no corner looks heavy. The photo becomes your map.',
          do: (st) => [
            [`Lay all the squares out on the floor or a bed in the grid shown: ${quiltMath(st.tees, st.polos).cols} across, ${quiltMath(st.tees, st.polos).rows} down.`, 'quiltLayout'],
            'Move them around so the dark and the busy ones aren’t side by side.',
            'Take a photo.',
            'Stack each row from left to right, and pin a note on each stack: row 1, row 2, and so on.',
          ] },
        { t: 'Sew the rows.',
          why: 'Short strips of your fabric between the squares frame each shirt and start building the grid.',
          need: ['Short strips'], tech: ['quarter-inch', 'pressing'],
          do: [
            ['Sew a short strip to the right edge of each square in the row, except the last one. Sew ¼″ from the edge.', 'sashing:1'],
            'Sew those pieces together in order to make the row.',
            'Iron the seams toward the strips.',
            'Check each row against your photo before you go on.',
          ] },
        { t: 'Join the rows.',
          why: 'Marking the long strips keeps the squares in straight columns. Without the marks, the columns drift sideways.',
          need: ['Long strips', 'Chalk', 'Pins'], tech: ['sashing', 'quarter-inch'],
          do: [
            ['Lay a long strip under row 1 and mark on it where every square’s edge falls.', 'sashing:2'],
            'Sew the strip to the bottom of row 1.',
            'Sew row 2 to the other side of the strip, lining its square edges up with your marks. Pin at every mark.',
            'Keep going down the quilt. Iron the seams toward the strips.',
          ],
          tip: 'These marks are what keep the squares in straight columns across the whole quilt.' },
        { t: 'Add the border.',
          why: 'The border frames the whole quilt. Measuring through the middle keeps the edges flat instead of wavy.',
          need: ['Border strips', 'Tape measure'], tech: ['sashing'],
          do: [
            ['Measure the quilt from top to bottom through the middle, not along the edge.', 'sashing:3'],
            'Cut two 3½″ side borders to that length. Pin at both ends and the middle, then pin in between, spreading any extra evenly. Sew.',
            'Measure across the middle, side borders included. Cut the top and bottom borders to that length and sew them on the same way.',
            'Iron the seams toward the border.',
          ] },
      ]],
      ['Quilt and bind', [
        { t: 'Make the quilt sandwich.',
          why: 'A quilt is three layers: top, soft batting, and backing. Pinning them flat now keeps the back from wrinkling when you sew through them.',
          need: ['Backing', 'Batting', 'Curved safety pins', 'Masking tape'], tech: ['pin-baste'],
          do: [
            'Sew the backing pieces together if needed, and iron.',
            ['Tape the backing to a hard floor, right side down, smooth and tight.', 'pin-baste:1'],
            ['Smooth the batting on top, then the quilt top, right side up. Smooth it out from the middle.', 'pin-baste:2'],
            ['Pin through all three layers about every 4–5″, starting in the middle and working out. Keep pins off the strip seams.', 'pin-baste:3'],
          ] },
        { t: 'Quilt it.',
          why: 'Stitching through all three layers holds the batting in place so it doesn’t bunch up in the wash. Stitching right in the seams hides the stitches.',
          need: ['Walking foot', 'Quilting needle 90/14'], tech: ['ditch'],
          do: [
            'Put on the walking foot. Set the stitch length to 3.0.',
            ['Start with the up-and-down strip seam nearest the middle. Sew right in the seam (“in the ditch”) from top to bottom.', 'ditch:1'],
            ['Sew the middle side-to-side seam next, then work outward in both directions.', 'ditch:2'],
            'Sew in the seam all the way around the inside of the border.',
            ['Take out the pins as you reach them. Roll up the sides so the bulk fits through the machine.', 'ditch:3'],
          ] },
        { t: 'Trim the edges straight.',
          why: 'Straight edges make the binding go on evenly.',
          need: ['Long ruler', 'Rotary cutter'],
          do: [
            'Lay the quilt on the mat. Line a long ruler up with the edge of the border.',
            'Trim the batting and backing even with the top.',
            'Check each corner with the square ruler. It should be a right angle.',
          ] },
        { t: 'Bind the edges.',
          why: 'Binding wraps the cut edges of all three layers in a neat strip of fabric. It’s the frame of the quilt.',
          need: ['Binding strips', 'Clips'], tech: ['binding'],
          do: [
            ['Join the 2½″ strips end to end: lay them at a right angle, sew corner to corner, trim to ¼″, and iron open.', 'binding:1'],
            ['Iron the long strip in half the long way, wrong sides together.', 'binding:2'],
            ['Sew it to the front of the quilt, cut edges along the quilt’s edge, ⅜″ from the edge. Stop ⅜″ before each corner.', 'binding:3'],
            ['At each corner, fold the strip up at an angle, then back down along the next edge, and keep sewing.', 'binding:4'],
            'Where the two ends meet, join them so it lies flat.',
            ['Iron the binding away from the quilt, wrap it to the back, and clip it. From the front, sew right in the seam beside it, catching it on the back.', 'binding:5'],
          ],
          tip: 'Iron the binding away from the quilt before you wrap it. The corners come out crisp.' },
      ]],
    ],
    patterns: [
      { id: 'quiltBlock12', name: 'Tee square 12½″', desc: 'Paper template with a window for centering the print.' },
      { id: 'quiltBlock6', name: 'Polo square 6½″', desc: 'Paper template.' },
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
