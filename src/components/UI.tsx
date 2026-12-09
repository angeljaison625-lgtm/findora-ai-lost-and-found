import { ReactNode } from 'react'
export function Badge({children,tone='violet'}:{children:ReactNode;tone?:'violet'|'cyan'|'green'|'amber'|'red'}){return <span className={`badge ${tone}`}>{children}</span>}
export function EmptyState({title,text}:{title:string;text:string}){return <div className="empty"><div className="empty-icon">⌕</div><h3>{title}</h3><p>{text}</p></div>}
