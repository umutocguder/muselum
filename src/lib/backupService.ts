/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { UCRETSIZ_FIYAT, PLUS_FIYAT, UCRETSIZ_OZELLIKLERI, PLUS_OZELLIKLERI } from './planlar.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');

export const DATA_DIR = path.join(ROOT_DIR, 'data');
export const BACKUP_DIR = path.join(DATA_DIR, 'backups');
export const LATEST_BACKUP_PATH = path.join(BACKUP_DIR, 'muselum_latest_backup.json');
export const CHECKSUM_LOG_PATH = path.join(BACKUP_DIR, 'muselum_checksums.json');
export const SCHEMA_SQL_PATH = path.join(ROOT_DIR, 'supabase', 'schema.sql');

export function createMuselumBackup() {
  let schemaContent = '';
  if (fs.existsSync(SCHEMA_SQL_PATH)) {
    schemaContent = fs.readFileSync(SCHEMA_SQL_PATH, 'utf-8');
  }

  const payload = {
    version: '1.0.0',
    platform: 'Muselum AI Hukuk ve Belge Asistanı',
    timestamp: new Date().toISOString(),
    plans: {
      ucretsiz: {
        fiyat: UCRETSIZ_FIYAT,
        ozellikler: UCRETSIZ_OZELLIKLERI
      },
      plus: {
        fiyat: PLUS_FIYAT,
        ozellikler: PLUS_OZELLIKLERI
      }
    },
    schema: {
      available: !!schemaContent,
      length: schemaContent.length,
      sha256: schemaContent ? crypto.createHash('sha256').update(schemaContent).digest('hex') : null
    }
  };

  const rawJson = JSON.stringify(payload, null, 2);

  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }

  const sha256 = crypto.createHash('sha256').update(rawJson).digest('hex');
  const dateStr = new Date().toISOString().replace(/[:.]/g, '-');
  const timestampedPath = path.join(BACKUP_DIR, `muselum_backup_${dateStr}.json`);

  fs.writeFileSync(timestampedPath, rawJson, 'utf-8');
  fs.writeFileSync(LATEST_BACKUP_PATH, rawJson, 'utf-8');

  const metadata = {
    timestamp: new Date().toISOString(),
    platform: payload.platform,
    plansCount: Object.keys(payload.plans).length,
    sha256,
    fileSize: Buffer.byteLength(rawJson, 'utf-8'),
    backupFile: path.basename(timestampedPath),
    latestBackupFile: path.basename(LATEST_BACKUP_PATH)
  };

  let checksumLog = [];
  if (fs.existsSync(CHECKSUM_LOG_PATH)) {
    try {
      checksumLog = JSON.parse(fs.readFileSync(CHECKSUM_LOG_PATH, 'utf-8'));
      if (!Array.isArray(checksumLog)) checksumLog = [];
    } catch {
      checksumLog = [];
    }
  }

  checksumLog.unshift(metadata);
  if (checksumLog.length > 30) checksumLog = checksumLog.slice(0, 30);
  fs.writeFileSync(CHECKSUM_LOG_PATH, JSON.stringify(checksumLog, null, 2), 'utf-8');

  return metadata;
}

export function verifyMuselumBackupIntegrity() {
  if (!fs.existsSync(LATEST_BACKUP_PATH)) return false;

  try {
    const raw = fs.readFileSync(LATEST_BACKUP_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    return !!(
      parsed.plans &&
      parsed.plans.ucretsiz &&
      parsed.plans.plus &&
      parsed.schema &&
      parsed.schema.available
    );
  } catch {
    return false;
  }
}

export function restoreMuselumFromBackup() {
  if (!fs.existsSync(LATEST_BACKUP_PATH)) {
    throw new Error('Latest backup file does not exist');
  }

  const raw = fs.readFileSync(LATEST_BACKUP_PATH, 'utf-8');
  return JSON.parse(raw);
}
