import { prisma } from '../configs/prisma.js';
import { PublishStatus } from '../generated/prisma/enums.js';
import type { Prisma } from '../generated/prisma/client.js';

const publishedFilter = { status: PublishStatus.PUBLISHED } as const;

export const contentRepository = {
  attractions: () =>
    prisma.attraction.findMany({
      where: publishedFilter,
      orderBy: { publishedAt: 'desc' },
      take: 60,
      select: {
        slug: true,
        name: true,
        category: true,
        summary: true,
        coverImageUrl: true,
        imageAlt: true,
      },
    }),
  events: () =>
    prisma.event.findMany({
      where: publishedFilter,
      orderBy: { startsAt: 'asc' },
      take: 60,
      select: {
        slug: true,
        title: true,
        category: true,
        summary: true,
        startsAt: true,
        coverImageUrl: true,
        imageAlt: true,
      },
    }),
  festivals: () =>
    prisma.festival.findMany({
      where: publishedFilter,
      orderBy: { startsOn: 'asc' },
      take: 60,
      select: { id: true, slug: true, name: true, summary: true, startsOn: true, endsOn: true },
    }),
  gallery: () =>
    prisma.galleryImage.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: 'asc' },
      take: 100,
      select: { id: true, imageUrl: true, altText: true, caption: true, sortOrder: true },
    }),
  projects: () =>
    prisma.communityProject.findMany({
      where: publishedFilter,
      orderBy: { startsOn: 'desc' },
      take: 60,
      select: {
        id: true,
        slug: true,
        title: true,
        summary: true,
        startsOn: true,
        endsOn: true,
        imageUrl: true,
      },
    }),
  services: () =>
    prisma.villageService.findMany({
      where: publishedFilter,
      orderBy: { category: 'asc' },
      take: 100,
      select: {
        id: true,
        slug: true,
        name: true,
        category: true,
        summary: true,
        phone: true,
        email: true,
        address: true,
        websiteUrl: true,
        openingHours: true,
      },
    }),
  testimonials: () =>
    prisma.testimonial.findMany({
      where: { status: PublishStatus.PUBLISHED, approvedAt: { not: null } },
      orderBy: { approvedAt: 'desc' },
      take: 20,
      select: { id: true, quote: true, authorName: true, authorLabel: true, approvedAt: true },
    }),
  createContactMessage: (data: Prisma.ContactMessageCreateInput) =>
    prisma.contactMessage.create({ data, select: { id: true } }),
  createAttraction: (data: Prisma.AttractionCreateInput) =>
    prisma.attraction.create({ data, select: { id: true, slug: true, status: true } }),
  createEvent: (data: Prisma.EventCreateInput) =>
    prisma.event.create({ data, select: { id: true, slug: true, status: true } }),
};
