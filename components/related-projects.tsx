import Link from 'next/link';
import data from '@/content/site.json';
import {Photo} from './photo';
import {relatedProjects} from '@/lib/related-projects';
export function RelatedProjects({projectId}:{projectId:string}){
 const projects=relatedProjects(data.projects,projectId);if(!projects.length)return null;
 return <section className="related-projects" aria-labelledby="related-title"><div className="section-top"><div><p className="eyebrow">CONTINUE EXPLORING</p><h2 id="related-title">Related projects</h2></div><Link href="/projects" className="text-link">All projects ↗</Link></div><div className="news-grid">{projects.map(p=><Link href={'/projects/'+p.id} key={p.id}><Photo src={p.image} sizes="(max-width:760px) 88vw, 30vw" alt={p.title} loading="lazy"/><p className="eyebrow">{p.category}</p><h3>{p.title} ↗</h3></Link>)}</div></section>
}
