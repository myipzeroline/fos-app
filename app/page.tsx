import {Photo} from '@/components/photo';
import Link from 'next/link';
import {Recognition, ProjectEnquiry, Expertise} from '@/components/company';
import data from '@/content/site.json';

export default function Home() {
  const featured = ['103', '119', '123', '76'].map(id => data.projects.find(p => p.id === id)!);
  return <div className="architecture-home">
    <section className="opening-project" aria-labelledby="home-title">
      <Link href="/projects/76" className="opening-image" aria-label="Explore Mega Foodwalk">
        <Photo sizes="100vw" loading="eager" src={data.hero[11]} alt="Mega Foodwalk — sweeping roof and landscaped public space" fetchPriority="high" />
        <div className="opening-caption"><div><p className="eyebrow">SELECTED PROJECT / 01</p><h1 id="home-title">Mega Foodwalk</h1><p>Architecture · Thailand</p></div><span className="project-enter" aria-hidden="true">↗</span></div>
      </Link>
      <div className="opening-baseline"><span>FOUNDRY OF SPACE</span><span>ARCHITECTURE · INTERIOR · MASTER PLANNING</span><a href="#selected">SCROLL TO EXPLORE ↓</a></div>
    </section>
    <section className="section work-selection" id="selected">
      <div className="section-top"><div><p className="eyebrow">01 / PORTFOLIO</p><h2>Selected works</h2></div><Link className="text-link" href="/projects">View all projects ({data.projects.length}) ↗</Link></div>
      <div className="architectural-grid">{featured.map((p,i) => <Link className="architectural-project" href={'/projects/'+p.id} key={p.id}>
        <div className="project-photo"><Photo sizes="100vw" src={p.image} alt={p.title} loading="lazy" /></div>
        <div className="project-description"><span className="work-number">{String(i+1).padStart(2,'0')}</span><h3>{p.title}</h3><p>{p.category}<br/>{p.location}</p><span aria-hidden="true">↗</span></div>
      </Link>)}</div>
    </section>
    <div className="section"><Recognition/><Expertise/></div><section className="studio-note section"><p className="eyebrow">02 / THE PRACTICE</p><div><h2>Inventive spaces.<br/>Meaningful experiences.</h2><p>Foundry of Space [FOS] is a Bangkok-based design practice, specialising in architecture, interior and master planning. We aspire to create inventive, inspiring and joyful places for our better world.</p><Link className="text-link" href="/practice">About the practice ↗</Link></div></section>
    <Link href="/practice" className="studio-image"><Photo src={data.practice.officeImages[0]} alt="Inside the Foundry of Space studio" loading="lazy"/><span>OUR STUDIO / BANGKOK ↗</span></Link>
    <section className="section"><div className="section-top"><div><p className="eyebrow">03 / JOURNAL</p><h2>From the studio</h2></div><Link href="/news" className="text-link">All news ↗</Link></div><div className="news-grid">{data.news.slice(0,3).map(n=><Link href={'/news/'+n.slug} key={n.slug}><Photo src={n.images[0]} alt={n.title} loading="lazy"/><p className="eyebrow">{n.date}</p><h3>{n.title} ↗</h3></Link>)}</div></section>
    <div className="section"><ProjectEnquiry/></div>
  </div>;
}
