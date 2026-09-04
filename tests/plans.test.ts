/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import test from 'node:test';
import assert from 'node:assert';
import { UCRETSIZ_FIYAT, PLUS_FIYAT, UCRETSIZ_OZELLIKLERI, PLUS_OZELLIKLERI } from '../src/lib/planlar.ts';
import { AZAMI_DOSYA_BOYUTU, VARSAYILAN_AYARLAR } from '../src/lib/types.ts';

test('Plan pricing and feature sets', () => {
  assert.strictEqual(UCRETSIZ_FIYAT, '0 ₺');
  assert.strictEqual(PLUS_FIYAT, '199 ₺');

  assert.ok(UCRETSIZ_OZELLIKLERI.length > 0, 'Free plan must have features listed');
  assert.ok(PLUS_OZELLIKLERI.length > UCRETSIZ_OZELLIKLERI.length, 'Plus plan must have more features than Free plan');
  assert.ok(PLUS_OZELLIKLERI.includes('Daha güçlü modeller (Pro)'), 'Plus plan must include Pro models');
});

test('Max file upload size limits', () => {
  assert.strictEqual(AZAMI_DOSYA_BOYUTU, 15 * 1024 * 1024, 'Max file size must be 15 MB');
});

test('Default settings schema integrity', () => {
  assert.strictEqual(VARSAYILAN_AYARLAR.tema, 'sistem');
  assert.strictEqual(VARSAYILAN_AYARLAR.enterIleGonder, true);
  assert.strictEqual(VARSAYILAN_AYARLAR.ekYonerge, '');
});
