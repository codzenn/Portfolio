import Image from "next/image";
import { ArrowUpRight, Braces, Database, Sparkles, Github } from "lucide-react";
import { portfolioProjects, skillCategories, experienceItems, blogPosts, siteConfig, socialLinks } from "@/lib/data";
import { SketchCover } from "@/components/sketch-cover";
import { NoteForm } from "@/components/note-form";

const capabilities = [
  { title: "Full-stack apps", text: "From the first React screen to the last API call, I build the whole experience.", icon: Braces, label: "Interface to API" },
  { title: "Backend systems", text: "I build Spring Boot and FastAPI services, from vehicle logistics to transcript indexing.", icon: Database, label: "Under the hood" },
  { title: "Applied AI", text: "I build search tools that cite their sources and visual workflows for agents that call tools.", icon: Sparkles, label: "Retrieval & agents" },
];
function Title({page, title, note}: {page: string; title: string; note: string}) {
  return <div className="section-title"><div><span className="folio">PAGE {page}</span><h2>{title}</h2></div><span className="margin-note">{note}</span></div>;
}
function Tags({items}: {items: readonly string[]}) {
  return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>;
}

export default function Home() {
  return (
    <main id="content" className="notebook">
      <SketchCover/>
      <section id="about" className="chapter">
        <Title page="01 / ABOUT" title="What I do" note="A few things in my toolkit ↴"/>
        <div className="cards">{capabilities.map(({title,text,icon:Icon,label},i) => <article key={title} className={`cap paper c${i}`}>
          <span className="tape" aria-hidden="true"/><div className="card-top"><span className="icon-disc"><Icon size={29}/></span><span className="num">0{i+1}</span></div>
          <h3>{title}</h3><p>{text}</p><small>{label}</small>
        </article>)}</div>
        <details id="skills" className="notes"><summary>Inside my toolkit</summary>{skillCategories.map(c => <div className="tool-row" key={c.title}><strong>{c.title}</strong><Tags items={c.items}/></div>)}</details>
      </section>
      <section id="project" className="chapter"><Title page="02 / PROJECTS" title="Selected builds" note="From sketch to shipped ↴"/>
        {portfolioProjects.map((p,i) => <article key={p.title} className="project">
          <figure className="photo paper"><span className="tape"/><span className="pin"/><Image src={p.image} alt={p.alt} width={1440} height={p.image.endsWith(".webp") ? 900 : 810} sizes="(max-width: 760px) 92vw, 520px"/><figcaption>Fig. 0{i+1} / {p.title}</figcaption></figure>
          <div><span className="folio">{p.subtitle}</span><h3>{p.title}</h3><p>{p.description}</p>
          <div className="project-links"><a className="button" href={p.liveDemoUrl} target="_blank" rel="noreferrer">Live app <ArrowUpRight size={16}/></a><a href={p.githubUrl} target="_blank" rel="noreferrer"><Github size={16}/> Source code</a></div></div>
          <details className="notes build-notes"><summary>Read the build notes</summary><Tags items={p.stack}/><p><strong>Workflow: </strong>{p.workflow.join(" → ")}</p>
          <ul>{p.highlights.map(h=><li key={h}>{h}</li>)}</ul></details>
        </article>)}
      </section>
      <section id="experience" className="chapter"><Title page="03 / EXPERIENCE" title="My work history" note="3+ years of building"/>
        {experienceItems.map(e=><article key={e.company} className="entry"><small>{e.duration}</small><div><h3>{e.role}</h3><p>{e.company}</p><p>{e.achievements.at(-1)}</p><details className="notes"><summary>More about the platform</summary><ul>{e.achievements.slice(0,-1).map(a=><li key={a}>{a}</li>)}</ul></details></div></article>)}
        <article className="entry" id="education"><small>Education / 2019 - 2023</small><div><h3>B.Tech in Computer Science</h3><p>Maharshi Dayanand University, Rohtak · 79.05%</p></div></article>
        <a className="blog" href="/peeyush-kumar-resume.pdf" download>Download my résumé (PDF)</a>
      </section>
      <section id="writing" className="chapter"><Title page="04 / WRITING" title="Field notes" note="The Engineering Lab"/>
        {blogPosts.map((p,i)=><a className="article-link" key={p.href} href={p.href} target="_blank" rel="noreferrer"><span className="num">0{i+1}</span><div><small>{p.publishedAt} · {p.readTime}</small><h3>{p.title}</h3></div><ArrowUpRight/></a>)}<a className="blog" href="https://theengineeringlab.hashnode.dev/" target="_blank" rel="noreferrer">Visit the blog ↗</a>
      </section>
      <section id="contact" className="chapter"><div className="contact-sheet paper"><span className="pin"/><div><span className="folio">PAGE 05 / CONTACT</span><h2>Drop me a note.</h2><p>{siteConfig.availability}. Tell me what you&apos;re working on.</p><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><br/><a href={`tel:${siteConfig.phone.replaceAll(" ", "")}`}>{siteConfig.phone}</a><div className="project-links">{socialLinks.map(s=><a key={s.label} href={s.href} target="_blank" rel="noreferrer"><s.icon size={18}/>{s.label}</a>)}</div></div><NoteForm/></div></section>
    </main>
  );
}
