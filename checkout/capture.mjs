// Run from this folder. Read only the project's aggregate receipts, never the raw rows.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const dir = process.argv[2];
if (!dir) throw Error('Provide the path to the project results/tables/temporal_followup directory.');
const hashes = {};
function read(name) {
  const file = 'ulb_checkout99_' + name + '.json';
  const bytes = readFileSync(join(dir, file));
  hashes[file] = createHash('sha256').update(bytes).digest('hex');
  return JSON.parse(bytes);
}
const pair = read('pairs_stream'),
  rank = read('rank_stream').policies,
  final = read('agreement_stream').policies.with_activity;
const comparison = read('rank_agreement').policies.with_activity['paced_0.001_logistic_cat'];
assert.equal(final.mask_sha256, comparison.mask_sha256);
assert.equal(pair.outcomes.filtered.metrics.legitimate_flagged, 866);
const policies = [
  read('confirmation_stream').metrics,
  rank.filtered.metrics,
  rank.with_activity.metrics,
  final.metrics,
];
const {
  frauds: F,
  legitimate: L,
  rows: N,
  frauds_required_for_99_percent: goal,
  largest_legitimate_count_strictly_below_1_percent: limit,
} = final.metrics;
assert.equal(F + L, N);
assert.equal(goal, Math.ceil(0.99 * F));
assert.equal(limit, Math.ceil(0.01 * L) - 1);
const cases = policies.map((m) => {
  assert.equal(m.frauds, F);
  assert.equal(m.legitimate, L);
  assert.equal(m.frauds_flagged + m.legitimate_flagged, m.flags);
  return [m.frauds_flagged, m.legitimate_flagged];
});
const blocks = Object.entries(final.blocks_fraud_legitimate_and_legitimate_denominator).map(([h, a]) => [
  +h,
  ...a,
]);
[...cases[3], L].forEach((v, i) =>
  assert.equal(
    blocks.reduce((s, b) => s + b[i + 1], 0),
    v,
  ),
);
const bound = read('key_bound'),
  curve = bound.seven_score_static_minimum_legitimate_flags;
const maximum = Math.max(
  ...Object.keys(curve)
    .filter((k) => curve[k] <= limit)
    .map(Number),
);
assert.equal(maximum, bound.static_maximum_frauds_under_cap);
const stability = read('pairs_stability').results.five_minutes.filtered_fraud_count_histogram;
// Stop a refresh when the written argument or the illustrated matrix needs to change.
assert.deepEqual([F, L, maximum, curve[goal], stability[142]], [156, 111966, 149, 3047, 965]);
assert.deepEqual(cases, [
  [142, 988],
  [142, 714],
  [143, 822],
  [144, 943],
]);
assert.equal(blocks.filter((b) => b[2] * 100 >= b[3]).length, 1);
const snapshot = { N, F, L, goal, limit, cases, blocks, curve, maximum, stability, hashes };
writeFileSync(new URL('results.json', import.meta.url), JSON.stringify(snapshot, null, 2) + '\n');
