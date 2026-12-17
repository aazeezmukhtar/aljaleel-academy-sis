'use strict';

// Pure unit tests for result scoring. No database, session, or production services.
const assert = require('assert');
const { computeResult, getGrade, getCompetitionRank } = require('../utils/resultHelper');

const cases = [
  { total: 100, grade: 'A' },
  { total: 70, grade: 'A' },
  { total: 69.99, grade: 'B' },
  { total: 60, grade: 'B' },
  { total: 59.99, grade: 'C' },
  { total: 50, grade: 'C' },
  { total: 49.99, grade: 'D' },
  { total: 40, grade: 'D' },
  { total: 39.99, grade: 'E' },
  { total: 30, grade: 'E' },
  { total: 29.99, grade: 'F' },
  { total: 0, grade: 'F' }
];

for (const item of cases) {
  assert.strictEqual(getGrade(item.total), item.grade, 'grade boundary for ' + item.total);
}

assert.deepStrictEqual(computeResult(20, 20, 60), { total: 100, grade: 'A' });
assert.deepStrictEqual(computeResult('15', '15', '40'), { total: 70, grade: 'A' });
assert.deepStrictEqual(computeResult(0, 0, 0), { total: 0, grade: 'F' });
assert.deepStrictEqual(computeResult(30, null, 40), { total: 70, grade: 'A' });
assert.deepStrictEqual(computeResult(30, '', null), { total: 30, grade: 'E' });
assert.deepStrictEqual(computeResult(null, 40, undefined), { total: 40, grade: 'D' });
assert.deepStrictEqual(computeResult(undefined, null, ''), { total: null, grade: null });
assert.deepStrictEqual(computeResult('invalid', 10, 20), { total: 30, grade: 'E' });

const rankingRows = [
  { student_id: 1, score: 550 },
  { student_id: 2, score: 545 },
  { student_id: 3, score: 539 },
  { student_id: 4, score: '539' },
  { student_id: 5, score: 530 }
];
assert.strictEqual(getCompetitionRank(550, rankingRows, 'score'), 1);
assert.strictEqual(getCompetitionRank(545, rankingRows, 'score'), 2);
assert.strictEqual(getCompetitionRank(539, rankingRows, 'score'), 3);
assert.strictEqual(getCompetitionRank('539', rankingRows, 'score'), 3);
assert.strictEqual(getCompetitionRank(530, rankingRows, 'score'), 5);
assert.strictEqual(getCompetitionRank(null, rankingRows, 'score'), 0);

console.log('Result helper unit tests passed (grade boundaries, score input handling, and competition ranking).');
