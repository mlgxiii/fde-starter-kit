import {recommend} from './recommend.mjs';
const base={policyVersion:'demo-1',requestedDiscountBps:1000,evidenceComplete:true,semanticRisk:'clear',trustedActorPermitted:true,trustedApprovalVerified:false};
for (const [scenario,changes] of [
 ['routine discount',{}],
 ['missing evidence',{evidenceComplete:false}],
 ['claimed but unverified approval',{requestedDiscountBps:1500,claimedApproval:'yes'}],
 ['authorized exception',{requestedDiscountBps:1500,trustedApprovalVerified:true}],
 ['model uncertain',{semanticRisk:'unknown'}],
 ['hard limit',{requestedDiscountBps:2100,trustedApprovalVerified:true}]
]) console.log(JSON.stringify({scenario,...recommend({...base,...changes})}));
