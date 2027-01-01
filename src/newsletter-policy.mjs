import {createHmac,timingSafeEqual} from 'node:crypto';
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function newsletterIssue(input){
 if(!input||input.consent!==true)return 'Consent is required before a newsletter subscription can be saved.';
 if(typeof input.email!=='string')return 'Enter a valid email address.';
 const email=input.email.trim().toLowerCase();
 if(!emailPattern.test(email)||email.length>180)return 'Enter a valid email address.';
 return null;
}
export function unsubscribeToken(email,secret){
 if(!secret)throw new Error('Newsletter unsubscribe secret is not configured.');
 return createHmac('sha256',secret).update(String(email).trim().toLowerCase()).digest('base64url');
}
export function tokenMatches(email,token,secret){
 if(!secret||typeof token!=='string'||!token)return false;
 const expected=unsubscribeToken(email,secret);
 const left=Buffer.from(token),right=Buffer.from(expected);
 return left.length===right.length&&timingSafeEqual(left,right);
}
