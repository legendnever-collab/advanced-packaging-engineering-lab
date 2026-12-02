/** Sample the labelled net overlay against independent metal geometry in one SVG.
 * Points are drawing units. This checks projected continuity, not impedance. */
export default function inspect(svg) {
  const metals = new Set(["#c38c48","#a4abb4","#737e8a"]);
  const geometry = [...svg.querySelectorAll("rect,ellipse,polyline")].filter(element =>
    !element.classList.contains("net") &&
    ["fill","stroke"].some(attr => metals.has((element.getAttribute(attr)||"").toLowerCase())));
  const nets = [...svg.querySelectorAll(".net")];
  const points = nets.map(net => {
    const count = Math.ceil(net.getTotalLength());
    return Array.from({length:count+1}, (_,i)=>net.getPointAtLength(i*net.getTotalLength()/count));
  });
  const gaps = points.flat().filter(p=>!geometry.some(element =>
    element.isPointInFill(p) || element.isPointInStroke(p)));
  const crossings = points[0]?.filter(p=>points[1]?.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<3)) || [];
  return {samples:points.flat().length,gaps:gaps.map(p=>[p.x,p.y]),crossings:crossings.length};
}
