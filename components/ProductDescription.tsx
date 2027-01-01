import {productDescriptionBlocks} from '../src/product-policy.mjs';
type Block={type:'heading'|'paragraph';text:string}|{type:'list';items:string[]};
function Blocks({blocks}:{blocks:Block[]}){return <>{blocks.map((b,i)=>b.type==='list'?<ul key={i}>{b.items.map((item,j)=><li key={j}>{item}</li>)}</ul>:b.type==='heading'?<h3 key={i}>{b.text}</h3>:<p key={i} style={{whiteSpace:'pre-wrap'}}>{b.text}</p>)}</>}
export function splitProductDescription(value:unknown){
 const blocks=productDescriptionBlocks(value) as Block[];
 const heading=blocks.findIndex((b,i)=>i>0&&b.type==='heading');
 const cut=heading>0?Math.min(heading,2):Math.min(blocks.length,2);
 return {intro:blocks.slice(0,cut),rest:blocks.slice(cut)};
}
export function ProductIntro({blocks}:{blocks:Block[]}){return blocks.length?<div className="product-intro"><Blocks blocks={blocks}/></div>:<p>For approved product documentation, specifications, supply and packaging information, contact our team.</p>}
export default function ProductDescription({blocks,name}:{blocks:Block[];name:string}){return blocks.length?<section className="product-description" aria-labelledby="product-description-title"><span className="eyebrow">Product details</span><h2 id="product-description-title">About {name}</h2><div className="product-description-body"><Blocks blocks={blocks}/></div></section>:null}
