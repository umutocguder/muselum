/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {
  createMuselumBackup,
  verifyMuselumBackupIntegrity,
  restoreMuselumFromBackup,
  LATEST_BACKUP_PATH,
  CHECKSUM_LOG_PATH
} from '../src/lib/backupService.ts';

test('Muselum Backup: createMuselumBackup generates verified snapshot and checksums', () => {
  const meta = createMuselumBackup();
  assert.ok(meta.sha256, 'SHA256 must be present');
  assert.ok(meta.plansCount > 0, 'Plans count must be greater than zero');
  assert.ok(fs.existsSync(LATEST_BACKUP_PATH), 'Latest backup file must exist');
  assert.ok(fs.existsSync(CHECKSUM_LOG_PATH), 'Checksums log must exist');

  const content = fs.readFileSync(LATEST_BACKUP_PATH, 'utf-8');
  const computedHash = crypto.createHash('sha256').update(content).digest('hex');
  assert.strictEqual(computedHash, meta.sha256, 'SHA256 must match file content');
});

test('Muselum Backup: verifyMuselumBackupIntegrity validates active backup file', () => {
  const isValid = verifyMuselumBackupIntegrity();
  assert.strictEqual(isValid, true, 'Backup integrity should be valid');
});

test('Muselum Backup: restoreMuselumFromBackup parses and returns valid plans and schema', () => {
  const restored = restoreMuselumFromBackup();
  assert.ok(restored.plans, 'Plans must be present');
  assert.ok(restored.plans.ucretsiz, 'Free plan must be present');
  assert.ok(restored.plans.plus, 'Plus plan must be present');
  assert.ok(restored.schema, 'Schema metadata must be present');
});
