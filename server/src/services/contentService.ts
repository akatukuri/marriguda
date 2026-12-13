import { contentRepository } from '../repositories/contentRepository.js';
import { PublishStatus } from '../generated/prisma/enums.js';
import type { z } from 'zod';
import type { createAttractionSchema, createEventSchema } from '../validations/schemas.js';

export const contentService = {
  async attractions() {
    const items = await contentRepository.attractions();
    return items.map((item) => ({
      slug: item.slug,
      name: item.name,
      category: item.category,
      description: item.summary,
      image: item.coverImageUrl ?? '',
      imageAlt: item.imageAlt ?? item.name,
    }));
  },
  async events() {
    const items = await contentRepository.events();
    return items.map((item) => ({
      slug: item.slug,
      title: item.title,
      dateLabel:
        item.startsAt?.toLocaleDateString('en-IN', { dateStyle: 'medium' }) ??
        'Details to be announced',
      category: item.category,
      description: item.summary,
      image: item.coverImageUrl ?? '',
      imageAlt: item.imageAlt ?? item.title,
    }));
  },
  async festivals() {
    const items = await contentRepository.festivals();
    return {
      data: items.map((item) => ({
        id: item.id,
        slug: item.slug,
        name: item.name,
        summary: item.summary,
        startsOn: item.startsOn?.toISOString().slice(0, 10) ?? null,
        endsOn: item.endsOn?.toISOString().slice(0, 10) ?? null,
      })),
    };
  },
  async gallery() {
    const items = await contentRepository.gallery();
    return {
      data: items.map((item) => ({
        id: item.id,
        image: item.imageUrl,
        imageAlt: item.altText,
        caption: item.caption,
        sortOrder: item.sortOrder,
      })),
    };
  },
  async projects() {
    const items = await contentRepository.projects();
    return {
      data: items.map((item) => ({
        id: item.id,
        slug: item.slug,
        title: item.title,
        summary: item.summary,
        startsOn: item.startsOn?.toISOString().slice(0, 10) ?? null,
        endsOn: item.endsOn?.toISOString().slice(0, 10) ?? null,
        image: item.imageUrl,
      })),
    };
  },
  async services() {
    const items = await contentRepository.services();
    return {
      data: items.map((item) => ({
        id: item.id,
        slug: item.slug,
        name: item.name,
        category: item.category,
        summary: item.summary,
        phone: item.phone,
        email: item.email,
        address: item.address,
        websiteUrl: item.websiteUrl,
        openingHours: item.openingHours,
      })),
    };
  },
  async testimonials() {
    const items = await contentRepository.testimonials();
    return {
      data: items.map((item) => ({
        id: item.id,
        quote: item.quote,
        authorName: item.authorName,
        authorLabel: item.authorLabel,
        approvedAt: item.approvedAt?.toISOString() ?? null,
      })),
    };
  },
  async createAttraction(input: z.infer<typeof createAttractionSchema>) {
    const { status, latitude, longitude, ...rest } = input;
    return contentRepository.createAttraction({
      ...rest,
      status: status === 'PUBLISHED' ? PublishStatus.PUBLISHED : PublishStatus.DRAFT,
      publishedAt: status === 'PUBLISHED' ? new Date() : null,
      latitude: latitude === undefined ? undefined : latitude,
      longitude: longitude === undefined ? undefined : longitude,
    });
  },
  async createEvent(input: z.infer<typeof createEventSchema>) {
    const { status, startsAt, endsAt, festivalId, ...rest } = input;
    return contentRepository.createEvent({
      ...rest,
      startsAt: startsAt ? new Date(startsAt) : null,
      endsAt: endsAt ? new Date(endsAt) : null,
      festival: festivalId ? { connect: { id: festivalId } } : undefined,
      status: status === 'PUBLISHED' ? PublishStatus.PUBLISHED : PublishStatus.DRAFT,
      publishedAt: status === 'PUBLISHED' ? new Date() : null,
    });
  },
};
