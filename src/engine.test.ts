import { strict as assert } from 'node:assert';
import { rules,scenarios } from './bank.ts';
import { grade,matchAnswer,makeAttempt,stats } from './engine.ts';
assert.ok(scenarios.length>=150); assert.ok(scenarios.filter(s=>s.grounds[0]==='No objection').length/scenarios.length>=.25);
for(const r of rules) assert.ok(scenarios.some(s=>s.grounds.includes(r.name)),r.name);
assert.equal(new Set(scenarios.map(s=>s.id)).size,scenarios.length);
assert.equal(matchAnswer('speculaton'),'Speculation'); assert.equal(matchAnswer('no foundation'),'Lack of foundation'); assert.equal(matchAnswer('no objection'),'No objection');
const overlap=scenarios.find(s=>s.grounds.length>1)!; assert.ok(overlap.grounds.every(g=>grade(overlap,g))); assert.equal(stats([makeAttempt(overlap,'No objection',2)]).missed,1);
console.log(`Passed: ${scenarios.length} scenarios, ${rules.length} categories, grading and progress checks.`);
