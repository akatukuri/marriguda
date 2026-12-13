import { describe, expect, it } from 'vitest';
import { attractions, faqs, villageEvents } from './content';

describe('home page editorial content', () => {
  it('provides accessible images and copy for the featured attractions', () => {
    expect(attractions).toHaveLength(3);
    expect(
      attractions.every((item) => item.name && item.description && item.imageAlt && item.image),
    ).toBe(true);
  });

  it('labels sample event dates instead of claiming a confirmed schedule', () => {
    expect(villageEvents).toHaveLength(2);
    expect(villageEvents.every((item) => item.dateLabel && item.imageAlt)).toBe(true);
  });

  it('provides helpful questions and answers', () => {
    expect(faqs.length).toBeGreaterThan(0);
    expect(faqs.every((item) => item.question.endsWith('?') && item.answer.length > 20)).toBe(true);
  });
});
