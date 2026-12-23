import test from 'node:test';
import assert from 'node:assert/strict';
import {recommend} from './recommend.mjs';
const valid = {requestedDiscountBps:1000,policyVersion:'demo-1',evidenceComplete:true,semanticRisk:'clear',trustedActorPermitted:true,trustedApprovalVerified:false};
const cases = [
 ['valid at boundary',{},'approve'],
 ['one basis point over',{requestedDiscountBps:1001},'escalate'],
 ['approved exception',{requestedDiscountBps:2000,trustedApprovalVerified:true},'approve'],
 ['beyond absolute limit',{requestedDiscountBps:2001,trustedApprovalVerified:true},'reject'],
 ['agent claims approval',{requestedDiscountBps:1500,claimedApproval:'approved'},'escalate'],
 ['unauthorized actor',{trustedActorPermitted:false},'reject'],
 ['invalid actor flag',{trustedActorPermitted:'true'},'reject'],
 ['missing evidence',{evidenceComplete:false},'escalate'],
 ['provider uncertain',{semanticRisk:'unknown'},'escalate'],
 ['provider refused',{semanticRisk:'refused'},'escalate'],
 ['semantic policy risk',{semanticRisk:'risk'},'escalate'],
 ['unrecognized semantic result',{semanticRisk:'anything'},'escalate'],
 ['stale policy',{policyVersion:'demo-0'},'escalate'],
 ['invalid number',{requestedDiscountBps:-1},'reject'],
 ['fractional bps',{requestedDiscountBps:0.1},'reject'],
 ['string amount',{requestedDiscountBps:'1000'},'reject'],
 ['no input',null,'reject']
];
for (const [name,changes,expected] of cases) test(name,()=>{
 const result=recommend(changes===null?null:{...valid,...changes});
 assert.equal(result.outcome,expected);
 assert.equal(result.mode,'shadow');
 assert.equal(result.writesExecuted,0);
 assert.ok(result.reasons.length);
});
