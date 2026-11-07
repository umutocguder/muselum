/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { TelemetryLogger, scrubSensitiveData, toFirestoreFields } from '../src/telemetry/logger.ts';
import { FIREBASE_ECOSYSTEM_CONFIG } from '../src/telemetry/firebaseConfig.ts';

test('FIREBASE_ECOSYSTEM_CONFIG targets umutocgdr@gmail.com and hopem-software-cloud', () => {
  assert.equal(FIREBASE_ECOSYSTEM_CONFIG.account, 'umutocgdr@gmail.com');
  assert.equal(FIREBASE_ECOSYSTEM_CONFIG.projectId, 'hopem-software-cloud');
});

test('TelemetryLogger logs info, error and handles local storage safely', () => {
  const logger = new TelemetryLogger({ appName: '11muselum-test' });
  const entry = logger.info('Document analysis started', { docId: 'doc-123' });
  assert.equal(entry?.level, 'INFO');
  assert.equal(entry?.appName, '11muselum-test');

  const crash = logger.crash('Gemini parsing failure');
  assert.equal(crash?.level, 'CRASH');
  assert.equal(logger.inMemoryBuffer.length, 2);

  assert.doesNotThrow(() => {
    logger.getRecentLogs();
    logger.exportLogsAsJson();
    logger.clearLogs();
  });
});

test('scrubSensitiveData redacts sensitive keys, TCKN and credit card numbers', () => {
  const sensitivePayload = {
    username: 'muselumuser',
    password: 'supersecretpassword123',
    token: 'jwt-token-xyz',
    userTckn: '12345678901',
    payment: {
      creditCard: '4543 1234 5678 9012',
      cvv: '123',
      description: 'Subscription for user with TCKN 23456789012'
    }
  };

  const scrubbed = scrubSensitiveData(sensitivePayload) as any;
  assert.equal(scrubbed.username, 'muselumuser');
  assert.equal(scrubbed.password, '***REDACTED***');
  assert.equal(scrubbed.token, '***REDACTED***');
  assert.equal(scrubbed.payment.cvv, '***REDACTED***');
  assert.equal(scrubbed.payment.creditCard, '***REDACTED***');
  assert.equal(scrubbed.payment.description.includes('***TCKN_REDACTED***'), true);
});

test('toFirestoreFields correctly maps JavaScript types to Firestore REST types', () => {
  const sample = {
    title: 'Document Parsed',
    wordCount: 1500,
    confidence: 0.98,
    success: true,
    deletedAt: null,
    meta: { model: 'gemini-pro' }
  };

  const fields = toFirestoreFields(sample) as any;
  assert.equal(fields.title.stringValue, 'Document Parsed');
  assert.equal(fields.wordCount.integerValue, '1500');
  assert.equal(fields.confidence.doubleValue, 0.98);
  assert.equal(fields.success.booleanValue, true);
  assert.equal(fields.deletedAt.nullValue, null);
  assert.ok(fields.meta.stringValue.includes('gemini-pro'));
});

test('TelemetryLogger handles multi-level logging and collection routing', () => {
  const logger = new TelemetryLogger({ appName: 'muselum-multi-test' });

  const secLog = logger.security('API key authentication attempt', { ip: '127.0.0.1' });
  assert.equal(secLog?.level, 'SECURITY');
  assert.equal(secLog?.targetCollection, 'security_audit_logs');

  const teleLog = logger.telemetry('export_pdf_triggered', { pages: 5 });
  assert.equal(teleLog?.level, 'TELEMETRY');
  assert.equal(teleLog?.targetCollection, 'telemetry_logs');

  const visLog = logger.visitor('pricing_page', { source: 'organic' });
  assert.equal(visLog?.level, 'VISITOR');
  assert.equal(visLog?.targetCollection, 'visitor_logs');

  const perfLog = logger.performance('doc_ocr_latency', 250);
  assert.equal(perfLog?.level, 'PERF');

  assert.equal(logger.inMemoryBuffer.length, 4);
});
