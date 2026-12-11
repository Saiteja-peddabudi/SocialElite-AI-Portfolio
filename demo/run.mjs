import {makeDemo} from './model.mjs';
const now=Date.parse('2030-01-01T00:00:00.000Z');
const demo=makeDemo({key:'synthetic-offline-demo-key',now:()=>now});
const d=demo.saveDraft({caption:'A sample sunset caption.',media:['https://media.example.invalid/sample.jpg']});
const at=new Date(now+60*60_000).toISOString();
console.log('OFFLINE SIMULATION — no upload or publication.');
console.log(JSON.stringify({profile:demo.profile(),draft:d,scheduled:demo.schedule({id:d.id,at,code:demo.codeFor(d.id,at)}),calendar:demo.calendar()},null,2));
