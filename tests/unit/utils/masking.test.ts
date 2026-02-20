/**
 * Unit tests for masking utility functions
 * Tests sensitive field masking and accessible labels
 */

import { describe, it, expect } from 'vitest';
import { maskValue, getMaskedLabel, DEFAULT_MASKING_RULES } from '@/utils/masking';

describe('Masking Utilities', () => {
  describe('maskValue', () => {
    it('should mask mobile number showing last 4 digits', () => {
      const mobile = '9876543210';
      const rule = DEFAULT_MASKING_RULES.mobile;

      const masked = maskValue(mobile, rule);

      expect(masked).toBe('******3210');
      expect(masked).toHaveLength(mobile.length);
    });

    it('should mask PAN/ID showing last 4 characters', () => {
      const panId = 'ABCDE1234F';
      const rule = DEFAULT_MASKING_RULES.panOrId;

      const masked = maskValue(panId, rule);

      expect(masked).toBe('******234F');
      expect(masked).toHaveLength(panId.length);
    });

    it('should handle shorter values gracefully', () => {
      const shortValue = '123';
      const rule = DEFAULT_MASKING_RULES.mobile;

      const masked = maskValue(shortValue, rule);

      // Value is shorter than visibleDigits (4), so return as-is
      expect(masked).toBe('123');
      expect(masked).toHaveLength(shortValue.length);
    });

    it('should use custom mask character', () => {
      const value = '9876543210';
      const customRule = {
        fieldName: 'mobile',
        maskChar: '#',
        visibleDigits: 4,
      };

      const masked = maskValue(value, customRule);

      expect(masked).toBe('######3210');
      expect(masked).not.toContain('*');
    });

    it('should use custom visible digits count', () => {
      const value = 'ABCDEFGHIJ';
      const customRule = {
        fieldName: 'panId',
        maskChar: '*',
        visibleDigits: 2,
      };

      const masked = maskValue(value, customRule);

      expect(masked).toBe('********IJ');
    });

    it('should handle empty string', () => {
      const empty = '';
      const rule = DEFAULT_MASKING_RULES.mobile;

      const masked = maskValue(empty, rule);

      expect(masked).toBe('');
    });

    it('should preserve value length', () => {
      const values = ['9876543210', 'ABCDE1234F', '1234567890'];

      values.forEach((value) => {
        const rule = DEFAULT_MASKING_RULES.mobile;
        const masked = maskValue(value, rule);

        expect(masked).toHaveLength(value.length);
      });
    });
  });

  describe('getMaskedLabel', () => {
    it('should return accessible label for masked mobile', () => {
      const mobile = '9876543210';
      const label = getMaskedLabel('mobile', mobile);

      expect(label).toContain('Mobile');
      expect(label).toContain('3210');
      expect(label).toContain('ending');
    });

    it('should return accessible label for masked PAN/ID', () => {
      const panId = 'ABCDE1234F';
      const label = getMaskedLabel('panOrId', panId);

      expect(label).toContain('ID');
      expect(label).toContain('234F');
      expect(label).toContain('ending');
    });

    it('should handle different field names', () => {
      const value = '9876543210';

      const mobileLabel = getMaskedLabel('mobile', value);
      const panLabel = getMaskedLabel('panOrId', value);

      expect(mobileLabel).not.toBe(panLabel);
      expect(mobileLabel).toContain('Mobile');
      expect(panLabel).toContain('ID');
    });

    it('should be screen-reader friendly', () => {
      const mobile = '9876543210';
      const label = getMaskedLabel('mobile', mobile);

      // Should be readable and descriptive
      expect(label.length).toBeGreaterThan(10);
      expect(label).not.toContain('**');
    });

    it('should always show last 4 visible digits', () => {
      const testCases = [
        { field: 'mobile', value: '9876543210', expectedDigits: '3210' },
        { field: 'panOrId', value: 'ABCDE1234F', expectedDigits: '34F' },
      ];

      testCases.forEach(({ field, value, expectedDigits }) => {
        const label = getMaskedLabel(field, value);
        expect(label).toContain(expectedDigits);
      });
    });

    it('should handle short values gracefully', () => {
      const shortValue = '123';
      const label = getMaskedLabel('mobile', shortValue);

      expect(label).toBeDefined();
      expect(label.length).toBeGreaterThan(0);
    });
  });

  describe('DEFAULT_MASKING_RULES', () => {
    it('should define mobile masking rule', () => {
      expect(DEFAULT_MASKING_RULES.mobile).toBeDefined();
      expect(DEFAULT_MASKING_RULES.mobile.fieldName).toBe('mobile');
      expect(DEFAULT_MASKING_RULES.mobile.maskChar).toBe('*');
      expect(DEFAULT_MASKING_RULES.mobile.visibleDigits).toBe(4);
    });

    it('should define PAN/ID masking rule', () => {
      expect(DEFAULT_MASKING_RULES.panOrId).toBeDefined();
      expect(DEFAULT_MASKING_RULES.panOrId.fieldName).toBe('panOrId');
      expect(DEFAULT_MASKING_RULES.panOrId.maskChar).toBe('*');
      expect(DEFAULT_MASKING_RULES.panOrId.visibleDigits).toBe(4);
    });
  });
});
