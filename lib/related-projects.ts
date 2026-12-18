type Project={id:string;title:string;category:string;image:string;listed:boolean};
export function relatedProjects<T extends Project>(projects:T[],id:string,limit=3):T[]{
 const current=projects.find(p=>p.id===id);if(!current)return [];
 const eligible=projects.filter(p=>p.id!==id&&p.listed&&p.title&&p.image);
 return [...eligible.filter(p=>p.category===current.category),...eligible.filter(p=>p.category!==current.category)].slice(0,limit);
}
