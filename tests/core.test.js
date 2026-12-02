const test=require('node:test');const assert=require('node:assert/strict');const c=require('../src/core');
const sample='Cliente: João Demo\nTelefone: (00) 00000-0000\nCódigo: 100001\nProtocolo: #12345678\nOrigem: Chat';
test('extracts customer fields',()=>assert.equal(c.extract(sample).protocol,'12345678'));
test('rejects missing identifiers',()=>assert.throws(()=>c.extract('Cliente: Demo')));
test('builds resolved record',()=>{const r=c.build(c.extract(sample),'Troca de senha');assert.equal(r.status,'Resolvido');assert.equal(r.resolution,'Mensagem quando finaliza o contato...');});
test('builds service order',()=>assert.ok(c.build(c.extract(sample),'Visita técnica').service));
test('rejects unknown category',()=>assert.throws(()=>c.build(c.extract(sample),'bad')));
test('finds fourth place',()=>assert.equal(c.ranking([{name:'Analista Demo',position:4}],'analista demo').position,4));
test('next day off crosses month',()=>assert.equal(c.nextDayOff([1],new Date(2026,11,31)).getMonth(),0));

test('normalizes configurable days',()=>assert.deepEqual(c.parseDays('15, 3; 5 9 3'),[3,5,9,15]));
test('rejects invalid days',()=>assert.throws(()=>c.parseDays('32, x')));
test('detects tomorrow across month',()=>assert.equal(c.dayOffState([1],new Date(2026,11,31)).tomorrow,true));
test('detects today',()=>assert.equal(c.dayOffState([3,5],new Date(2026,11,3)).today,true));
test('empty schedule',()=>assert.equal(c.dayOffState([],new Date(2026,11,2)).next,null));
