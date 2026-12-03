import { ArrowDownRight, ArrowUpRight, MapPin, PencilLine } from "lucide-react";

function Laptop() {
  return <svg viewBox="0 0 160 130" fill="none" stroke="#1a1a1a" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round">
    <path d="M30 19Q73 15 121 17L125 83L29 87Z" fill="#b5d6fa"/>
    <path d="M37 25L114 23L117 74L36 78Z" fill="#fffaf1"/>
    <path d="m29 86 96-4 22 18-135 6z" fill="#beddfa"/><path d="m12 106 135-6-4 6-127 7z" fill="#78a8da"/>
    <path d="m59 40-12 10 13 7m24-20-9 28m21-25 12 8-12 9M52 87l53-2m-66 8 71-3m-37 6 15-1"/>
    <path d="m7 34 9 3m-2-18 8 9m2-20 3 11"/>
  </svg>;
}
function Mug() {
  return <svg viewBox="0 0 140 135" fill="none" stroke="#1a1a1a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M40 20c-9-11 12-13 4-23m13 34c-9-11 13-15 7-26m14 21c-4-6 6-9 5-16" transform="translate(1 9)"/>
    <ellipse cx="66" cy="111" rx="47" ry="8" fill="#f6dc9e"/><path d="M89 55c38-17 38 29 6 32l1-8c20-3 18-23 0-16z" fill="#ffb77d"/>
    <path d="M28 47q5 52 16 58 20 12 41-1 8-7 12-56z" fill="#ffb77d"/><ellipse cx="62" cy="47" rx="35" ry="9" fill="#fff4db"/><path d="M34 50q24-12 55 0" fill="#76503c"/>
    <path d="m49 69 1 4m22-5 1 4m-18 9q7 8 14-2"/><path d="m36 64 3 17" stroke="#fff3d8"/>
  </svg>;
}
export function SketchCover() {
  return <section className="cover" id="top" aria-label="Introduction">
    <div className="doodle laptop" aria-hidden="true"><Laptop/><small>always building</small></div>
    <span className="spark spark-one" aria-hidden="true">✧</span>
    <span className="spark spark-two" aria-hidden="true">✦</span>
    <div className="doodle mug" aria-hidden="true"><Mug/><small>coffee &amp; code</small></div>
    <div className="cover-copy">
      <span className="volume"><PencilLine size={16}/> Developer&apos;s notebook <b>·</b> Vol. 01</span>
      <h1>Hey, I&apos;m <span>Peeyush<svg aria-hidden="true" viewBox="0 0 300 18" preserveAspectRatio="none"><path d="M4 13Q140 -1 296 7M42 16Q169 5 274 12"/></svg></span>.</h1>
      <p className="lead">A <mark>Full Stack &amp; AI Engineer</mark> with 3+ years building enterprise apps,<br className="desktop"/> search tools that cite their sources, and AI workflows.</p>
      <div className="actions"><a className="button orange" href="#project">Explore my work <ArrowDownRight size={21}/></a><a className="button" href="#contact">Get in touch <ArrowUpRight size={20}/></a></div>
      <div className="location"><MapPin size={15}/> Based in India <i/> Open to opportunities</div>
    </div>
  </section>;
}
