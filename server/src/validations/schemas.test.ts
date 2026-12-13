import { describe, expect, it } from 'vitest';
import { contactMessageSchema, createAttractionSchema } from './schemas.js';

describe('request validation', () => {
  it('trims contact fields and normalizes email addresses', () => {
    const result = contactMessageSchema.parse({
      name: '  A Village Visitor  ',
      email: ' VISITOR@example.com ',
      subject: ' A question ',
      message: ' Could you help me plan a visit? ',
    });
    expect(result.name).toBe('A Village Visitor');
    expect(result.email).toBe('visitor@example.com');
  });

  it('rejects non-canonical slugs and short content', () => {
    const result = createAttractionSchema.safeParse({
      slug: 'bad slug',
      name: 'x',
      category: 'Outdoors',
      summary: 'Short',
      body: 'Too brief',
    });
    expect(result.success).toBe(false);
  });
});
