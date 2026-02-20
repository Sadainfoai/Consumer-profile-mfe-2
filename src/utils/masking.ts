/**
 * Masking utilities for sensitive fields
 */

export interface MaskingRule {
  fieldName: 'mobile' | 'panOrId';
  maskChar: string;
  visibleDigits: number;
}

export const DEFAULT_MASKING_RULES: Record<string, MaskingRule> = {
  mobile: {
    fieldName: 'mobile',
    maskChar: '*',
    visibleDigits: 4,
  },
  panOrId: {
    fieldName: 'panOrId',
    maskChar: '*',
    visibleDigits: 4,
  },
};

/**
 * Masks a string value according to masking rules
 * @param value - Original unmasked value
 * @param rule - Masking rule to apply
 * @returns Masked string
 *
 * Example: maskValue('+919876543210', DEFAULT_MASKING_RULES.mobile) => '**********3210'
 */
export function maskValue(value: string, rule: MaskingRule): string {
  if (!value || value.length <= rule.visibleDigits) {
    return value;
  }

  const masked = rule.maskChar.repeat(value.length - rule.visibleDigits);
  const visible = value.slice(-rule.visibleDigits);

  return masked + visible;
}

/**
 * Gets accessible label for masked values (for screen readers)
 * @param fieldName - Field name ('mobile' or 'panOrId')
 * @param value - Original unmasked value
 * @returns Accessible label string
 *
 * Example: getMaskedLabel('mobile', '+919876543210') => 'Mobile ending in 3210'
 */
export function getMaskedLabel(fieldName: string, value: string): string {
  if (!value) return '';

  if (fieldName === 'mobile') {
    const lastDigits = value.slice(-4);
    return `Mobile ending in ${lastDigits}`;
  }

  if (fieldName === 'panOrId' || fieldName === 'panid') {
    const lastChars = value.slice(-4).toUpperCase();
    return `ID ending in ${lastChars}`;
  }

  return value;
}
