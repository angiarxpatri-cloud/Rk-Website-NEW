/** Runtime quality for extra visual effects. It does not replace the CMS motion mode. */
export function effectsTier({mode='auto',cores=8,saveData=false,fine=true,width=1440,reduced=false}={}){
 void reduced;
 if(mode==='off')return 'off';
 if(mode==='light'||saveData||!fine||width<1051||cores<=2)return 'light';
 if(cores<8||width<1440)return 'balanced';
 return 'high';
}
