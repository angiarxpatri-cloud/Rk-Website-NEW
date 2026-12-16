import data from '../../content/site.json';
export const company={name:'RK Life Care Inc',email:data.email,office:data.office,factory:data.factory,phones:[data.phone,data.phone2],phoneLinks:[data.phone,data.phone2].map(p=>'tel:'+p.replace(/\s/g,'')),source:'https://rklifecare.com'} as const;
