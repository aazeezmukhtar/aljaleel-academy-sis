'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const controller = fs.readFileSync(path.join(__dirname, '..', 'controllers', 'resultController.js'), 'utf8');
const cases = [
  ['approval', 'const approveResults', 'const lockResults'],
  ['locking', 'const lockResults', 'const unlockResults'],
  ['publication', 'const publishBulkResults', 'module.exports']
];
const cohortCount = 'r.student_id IN (SELECT se.student_id FROM student_enrollments se WHERE se.class_id=? AND se.session=?)';
const cohortUpdate = 'student_id IN (SELECT se.student_id FROM student_enrollments se WHERE se.class_id=? AND se.session=?)';

for (const [name, start, end] of cases) {
  const from = controller.indexOf(start);
  const to = controller.indexOf(end, from);
  assert.ok(from >= 0 && to > from, `${name} handler must exist`);
  const body = controller.slice(from, to);
  assert.ok(body.includes(cohortCount), `${name} validation must count only the selected class/session enrollment cohort`);
  assert.ok(body.includes(cohortUpdate), `${name} status updates must leave former-class records untouched`);
}

process.stdout.write('PASS: Result approval, locking, and publication are scoped to the enrolled class/session cohort\n');
