import {db,indexes,close} from '../src/cms/db.mjs';
try{const d=await db();await indexes(d);console.log('RK Life Care indexes verified/created.')}finally{await close()}
