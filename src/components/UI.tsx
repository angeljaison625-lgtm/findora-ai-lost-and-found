export function Badge({children,tone='violet'}:{children:React.ReactNode;tone?:'violet'|'cyan'|'green'|'amber'|'red'}) { return <span className={`badge ${tone}`}>{children}</span> }
export function EmptyState({title,text}:{title:string;text:string}) { return <div className="empty"><SearchIcon/><h3>{title}</h3><p>{text}</p></div> }
function SearchIcon(){return <div className="empty-icon">⌕</div>}
