import { describe, expect, it } from 'vitest';
import {
  buildPreloadOrder,
  calculateScrollProgress,
  getFrameUrl,
  progressToFrameIndex,
} from '@/lib/hero-frames';
import { contactSchema } from '@/lib/contact';
import { computeLanguageDistribution } from '@/lib/github';
import { getFeaturedProjects, getProjectBySlug, projects } from '@/data/projects';

describe('Hero Frame Sequence Engine', () => {
  it('maps scroll progress forward and reverse accurately', () => {
    expect(progressToFrameIndex(0, 120)).toBe(0);
    expect(progressToFrameIndex(0.5, 120)).toBe(60);
    expect(progressToFrameIndex(1, 120)).toBe(119);
    // Out-of-bounds clamping
    expect(progressToFrameIndex(-0.4, 120)).toBe(0);
    expect(progressToFrameIndex(1.5, 120)).toBe(119);
  });

  it('normalizes scroll progress inside container bounds', () => {
    expect(calculateScrollProgress(0, 0, 1000)).toBe(0);
    expect(calculateScrollProgress(500, 0, 1000)).toBe(0.5);
    expect(calculateScrollProgress(1500, 0, 1000)).toBe(1);
    expect(calculateScrollProgress(100, 0, 0)).toBe(0);
  });

  it('formats zero-padded frame URLs', () => {
    expect(getFrameUrl('/hero-frames/desktop/frame-{index}.webp', 0)).toBe(
      '/hero-frames/desktop/frame-0001.webp'
    );
    expect(getFrameUrl('/hero-frames/desktop/frame-{index}.webp', 41)).toBe(
      '/hero-frames/desktop/frame-0042.webp'
    );
  });

  it('builds progressive preload order with keyframes first', () => {
    const order = buildPreloadOrder(16, 8);
    expect(order.slice(0, 2)).toEqual([0, 8]);
    expect(order).toHaveLength(16);
    expect(new Set(order).size).toBe(16);
  });
});

describe('Contact Validation Schema', () => {
  it('accepts valid inquiry payloads', () => {
    const res = contactSchema.safeParse({
      name: 'Alex Recruiter',
      email: 'alex@example.com',
      subject: 'AI Engineering Role',
      inquiryType: 'Job Opportunity',
      company: 'TechCorp',
      message: 'We would love to interview you for an AI Full Stack role.',
      honeypot: '',
    });
    expect(res.success).toBe(true);
  });

  it('rejects honeypot spam and invalid emails', () => {
    const spam = contactSchema.safeParse({
      name: 'Bot',
      email: 'bot@spam.com',
      subject: 'Offer',
      inquiryType: 'General Inquiry',
      message: 'Click this link for free money right now.',
      honeypot: 'http://spam.example',
    });
    expect(spam.success).toBe(false);

    const badEmail = contactSchema.safeParse({
      name: 'Alex',
      email: 'not-an-email',
      subject: 'Hello',
      inquiryType: 'General Inquiry',
      message: 'This is a valid length message.',
    });
    expect(badEmail.success).toBe(false);
  });
});

describe('Projects & GitHub Mapping', () => {
  it('contains verified featured projects and accurate Moonshine & Money classification', () => {
    const featured = getFeaturedProjects();
    expect(featured.length).toBeGreaterThanOrEqual(6);

    const moonshine = getProjectBySlug('moonshine-money');
    expect(moonshine).toBeDefined();
    expect(moonshine?.category).toBe('Three.js & 3D');
    expect(moonshine?.techStack).toContain('Three.js');

    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(projects.length);
  });

  it('computes language distribution excluding forks', () => {
    const stats = computeLanguageDistribution([
      { language: 'TypeScript', fork: false },
      { language: 'TypeScript', fork: false },
      { language: 'Python', fork: false },
      { language: 'Java', fork: true },
    ]);
    expect(stats[0]).toEqual({ language: 'TypeScript', count: 2, percentage: 67 });
    expect(stats[1]).toEqual({ language: 'Python', count: 1, percentage: 33 });
  });
});
