/**
 * Created by 11Hopem
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { createMuselumBackup, verifyMuselumBackupIntegrity } from '../src/lib/backupService.ts';

try {
  const meta = createMuselumBackup();
  const isValid = verifyMuselumBackupIntegrity();
  console.log(`[11 Muselum Backup Success] File: ${meta.backupFile}, Platform: ${meta.platform}, Plans: ${meta.plansCount}, Size: ${meta.fileSize} bytes, Verified: ${isValid}`);
} catch (err) {
  console.error('[11 Muselum Backup Error]:', err.message);
  process.exit(1);
}
