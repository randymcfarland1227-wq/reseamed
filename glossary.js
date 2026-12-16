/* Sewing words, in plain English. Any of these words in a step becomes tappable.
   k = the words to look for (lowercase), fig = optional picture (FIGS id). */

const GLOSSARY = [
  { id: 'right-side', name: 'Right side', k: ['right side', 'right sides', 'right side up', 'right side out'], fig: 'basics:1',
    def: 'The good side of the fabric, the side that shows when it’s finished. “Right side out” means the good side is facing you on the outside.' },
  { id: 'wrong-side', name: 'Wrong side', k: ['wrong side', 'wrong sides', 'wrong side out'], fig: 'basics:1',
    def: 'The back of the fabric, the side that ends up hidden on the inside.' },
  { id: 'rst', name: 'Right sides together', k: ['right sides together'], fig: 'basics:2',
    def: 'Lay two pieces with their good sides facing each other. You sew on the back, and when you open it out the seam is hidden.' },
  { id: 'wst', name: 'Wrong sides together', k: ['wrong sides together'],
    def: 'Lay two pieces back to back, so the good sides face out on both sides.' },
  { id: 'seam', name: 'Seam', k: ['seam', 'seams'],
    def: 'The line of stitching that joins two pieces of fabric.' },
  { id: 'sa', name: 'Seam allowance', k: ['seam allowance', 'seam allowances', 'allowance', 'allowances'], fig: 'basics:3',
    def: 'The strip of fabric between the cut edge and the stitching. “½″ from the edge” means the stitching runs ½″ in from the cut edge.' },
  { id: 'raw-edge', name: 'Raw edge / cut edge', k: ['raw edge', 'raw edges', 'cut edge', 'cut edges'], fig: 'basics:3',
    def: 'An edge you cut with scissors. It frays, so it always ends up hidden inside a seam, a fold, a lining or a binding.' },
  { id: 'iron', name: 'Iron vs. press', k: ['iron', 'ironing', 'press', 'pressing', 'pressed'], fig: 'pressing:4',
    def: 'In sewing, “press” means set the iron down, hold a few seconds, lift, move. Don’t slide it back and forth: that stretches the fabric out of shape.' },
  { id: 'iron-open', name: 'Iron a seam open', k: ['iron the seams open', 'iron the seam open', 'seams open', 'seam open'], fig: 'pressing:2',
    def: 'After sewing, spread the two seam allowances apart, one to each side, and iron them flat from the back.' },
  { id: 'press-cloth', name: 'Press cloth', k: ['press cloth'],
    def: 'A scrap of plain cotton you lay between the iron and the fabric, so prints don’t melt and dark fabric doesn’t go shiny.' },
  { id: 'lock', name: 'Lock the stitches', k: ['lock the stitches', 'lock both ends', 'locking both ends', 'lock', 'backstitch', 'backstitching'], fig: 'straight-seam:3',
    def: 'At the start and end of a seam, sew 3 stitches forward, 3 back, then carry on. It ties the thread off so the seam can’t unravel. Many machines have a button for it.' },
  { id: 'topstitch', name: 'Topstitch', k: ['topstitch', 'topstitching', 'topstitched'], fig: 'topstitch:2',
    def: 'Stitching on the outside, where it shows, usually beside a seam or edge. It holds things flat and gives the finished look. Use a longer stitch (3.0–3.5).' },
  { id: 'edgestitch', name: 'Edgestitch', k: ['edgestitch', 'edgestitching', 'edgestitched'], fig: 'topstitch:1',
    def: 'Topstitching very close to an edge or fold, ⅛″ away. Let the inside edge of the presser foot run along the fold.' },
  { id: 'baste', name: 'Baste', k: ['baste', 'basting', 'basted'],
    def: 'Sew with a long stitch (4.0 or the longest) just to hold things in place. It gets covered or pulled out later.' },
  { id: 'clips', name: 'Clips', k: ['clip', 'clips', 'clipped'],
    def: '“Clip it” means hold layers together with small plastic clamps instead of pins. They’re better for thick layers like denim.' },
  { id: 'snip-curves', name: 'Snip the curves', k: ['snip small cuts into the curves', 'snip into the curves', 'snip small cuts into the curve'], fig: 'bag-out:4',
    def: 'Small cuts into the seam allowance on a curve, stopping just before the stitching. They let the curve lie smooth once it’s turned right side out.' },
  { id: 'notch', name: 'Notches', k: ['notch', 'notches'],
    def: 'Small marks on a pattern’s edge. Snip them into the fabric (⅛″ deep) so you know where to line things up later.' },
  { id: 'grain', name: 'Grain', k: ['grain', 'grain arrow'],
    def: 'The direction the threads run. The grain arrow on a pattern should run along the length of the fabric, so the piece hangs straight and doesn’t stretch.' },
  { id: 'fold', name: 'On the fold', k: ['on the fold'],
    def: 'Fold the fabric in half and put the pattern’s center line right on the fold. You get one wide, matching piece with no seam down the middle.' },
  { id: 'inseam', name: 'Inseam and outseam', k: ['inseam', 'outseam', 'outseams'], fig: 'toteOpen:2',
    def: 'On pants, the inseam runs down the inside of each leg and the outseam down the outside.' },
  { id: 'hem', name: 'Hem', k: ['hem', 'hems'],
    def: 'The folded and stitched edge at the bottom of pants, sleeves or a shirt.' },
  { id: 'lining', name: 'Lining', k: ['lining', 'linings'],
    def: 'A second layer sewn inside, so you never see the seams or cut edges on the inside.' },
  { id: 'interfacing', name: 'Interfacing', k: ['interfacing'], fig: 'interfacing:2',
    def: 'A thin sheet with glue dots on one side. Ironed onto the back of stretchy fabric (like a t-shirt), it stops it stretching.' },
  { id: 'zigzag', name: 'Zigzag stitch', k: ['zigzag', 'zigzag stitch'], fig: 'seam-finish:2',
    def: 'A stitch that goes side to side. Sewn along a cut edge it stops fraying; on stretchy fabric it stretches without snapping.' },
  { id: 'stitch-length', name: 'Stitch length', k: ['stitch length'],
    def: 'A dial on the machine. Bigger number = longer stitches. 2.5 is normal, 3.0–3.5 for stitching that shows, 4.0 for basting.' },
  { id: 'presser-foot', name: 'Presser foot', k: ['presser foot', 'foot'],
    def: 'The metal foot that holds the fabric down under the needle. Lift it to put fabric in, lower it to sew.' },
  { id: 'handwheel', name: 'Handwheel', k: ['handwheel'], fig: 'thick-layers:3',
    def: 'The wheel on the right side of the machine. Turn it toward you to move the needle by hand, one stitch at a time.' },
  { id: 'plate', name: 'Metal plate (throat plate)', k: ['metal plate', 'throat plate', '½″ line'], fig: 'straight-seam:2',
    def: 'The metal plate under the needle, with lines marking how far from the needle each one is. Keep the fabric edge on the line you need.' },
  { id: 'seam-ripper', name: 'Seam ripper', k: ['seam ripper'],
    def: 'A small tool with a sharp hook that cuts stitches. Slide it under a stitch and push.' },
  { id: 'rotary', name: 'Rotary cutter', k: ['rotary cutter'],
    def: 'A round blade on a handle, like a pizza cutter. Use it on a cutting mat, against a ruler, rolling away from you.' },
  { id: 'flat-fell', name: 'Flat-felled seam', k: ['flat-felled seam', 'flat-fell'], fig: 'flat-fell:3',
    def: 'A seam where one allowance is folded around the other and stitched down, so no cut edge shows. Like the side seams on jeans.' },
  { id: 'box', name: 'Boxed corner', k: ['box the corners', 'boxed corners', 'box both lining corners', 'box'], fig: 'box-corners:2',
    def: 'Flattening a bag’s corner into a triangle and sewing across it, which makes a flat bottom.' },
  { id: 'gap', name: 'Turning gap', k: ['gap'], fig: 'bag-out:2',
    def: 'An opening you leave in a seam on purpose, so you can turn the piece right side out through it. You sew it shut afterwards.' },
  { id: 'ease', name: 'Ease', k: ['ease'],
    def: 'Fitting a slightly longer edge to a shorter one by spreading the extra evenly as you pin, so it doesn’t pucker.' },
  { id: 'rib', name: 'Rib knit', k: ['rib knit', 'rib'], fig: 'rib-bands:1',
    def: 'Stretchy ribbed fabric, like a hoodie’s cuffs and bottom band.' },
  { id: 'zipper-foot', name: 'Zipper foot', k: ['zipper foot'],
    def: 'A narrow presser foot that lets the needle sew right next to zipper teeth.' },
  { id: 'twill-tape', name: 'Twill tape', k: ['twill tape'],
    def: 'A flat cotton ribbon. Here it covers the zipper edges inside.' },
  { id: 'walking-foot', name: 'Walking foot', k: ['walking foot'],
    def: 'A presser foot that pulls the top layer along with the bottom one, so thick layers don’t shift or pucker.' },
  { id: 'batting', name: 'Batting', k: ['batting'],
    def: 'The soft, fluffy middle layer of a quilt.' },
  { id: 'backing', name: 'Backing', k: ['backing'],
    def: 'The fabric on the back of a quilt.' },
  { id: 'sandwich', name: 'Quilt sandwich', k: ['quilt sandwich', 'sandwich'], fig: 'pin-baste:2',
    def: 'The three quilt layers stacked: backing, batting, then the quilt top.' },
  { id: 'ditch', name: 'In the ditch', k: ['in the ditch'], fig: 'ditch:1',
    def: 'Sewing right inside a seam line. The stitches sink into the seam and disappear.' },
  { id: 'binding', name: 'Binding', k: ['binding'], fig: 'binding:5',
    def: 'A folded strip of fabric wrapped around the outside edge of a quilt to cover the cut edges.' },
  { id: 'plaid', name: 'Matching plaid', k: ['plaid'], fig: 'plaid-match:3',
    def: 'Cutting pieces so the stripes line up across seams.' },
  { id: 'mirror', name: 'Mirror pair', k: ['mirror pair'],
    def: 'Two pieces that are left and right versions of each other. Cut one, flip the pattern over, cut the other.' },
];

const termById = (id) => GLOSSARY.find((g) => g.id === id);
const TERM_INDEX = (() => {
  const keys = [];
  for (const g of GLOSSARY) for (const k of g.k) keys.push([k, g.id]);
  keys.sort((a, b) => b[0].length - a[0].length);
  const map = new Map(keys);
  const rx = new RegExp('(?<![\\w-])(' + keys.map(([k]) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\w-])', 'gi');
  return { map, rx };
})();

/* Wrap the first use of each sewing word in an escaped string. `used` is shared across a step,
   so a word is only tappable the first time it appears. */
function linkTerms(escaped, used) {
  return escaped.replace(TERM_INDEX.rx, (m) => {
    const id = TERM_INDEX.map.get(m.toLowerCase());
    if (m === 'Gap') return m; // the store, not the turning gap
    if (!id || used.has(id)) return m;
    used.add(id);
    return `<button type="button" class="term" data-term="${id}">${m}</button>`;
  });
}
