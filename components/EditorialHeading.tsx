import type {ReactNode} from 'react';
/** Accessible editorial composition. Callers own the heading level and content. */
export default function EditorialHeading({eyebrow,title,description,children}:{eyebrow:string;title:ReactNode;description?:string;children?:ReactNode}){return <div className="foundation-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description&&<p>{description}</p>}{children}</div>}
