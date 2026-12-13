import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Camera,
  Images,
  MapPin,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { JsonLd } from '../components/JsonLd/JsonLd';
import { PageMeta } from '../components/PageMeta/PageMeta';
import { GalleryCarousel } from '../components/GalleryCarousel/GalleryCarousel';
import { Reveal } from '../components/Reveal/Reveal';
import { galleryGroups, galleryImages, galleryShowcaseSlides } from '../features/gallery/content';
import type { GalleryImage } from '../features/gallery/content';
import { getCanonicalUrl } from '../utils/seo';
import styles from './GalleryPage.module.scss';

const featureThumbnail = (photo: GalleryImage) => photo.image.replace('w=1400', 'w=240');

export function GalleryPage() {
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const selectedPhoto = galleryImages.find((photo) => photo.id === selectedPhotoId) ?? null;
  const selectedIndex = galleryImages.findIndex((photo) => photo.id === selectedPhotoId);
  const eventsPhoto = galleryImages.find((photo) => photo.category === 'culture');
  const highlightsPhoto = galleryImages.find((photo) => photo.category === 'highlights');
  const galleryUrl = getCanonicalUrl('/gallery', window.location.origin);
  const imageStructuredData = {
    '@context': 'https://schema.org',
    '@graph': galleryImages.map((photo) => ({
      '@type': 'ImageObject',
      '@id': `${galleryUrl}#image-${photo.id}`,
      name: photo.title,
      contentUrl: photo.image,
      url: photo.image,
      caption: photo.caption,
      description: photo.alt,
      isPartOf: { '@id': `${galleryUrl}#webpage` },
    })),
  };

  if (!eventsPhoto || !highlightsPhoto) {
    throw new Error('Gallery feature images are missing from the gallery content.');
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedPhoto && !dialog.open) dialog.showModal();
    if (!selectedPhoto && dialog.open) dialog.close();
  }, [selectedPhoto]);

  const closeLightbox = () => setSelectedPhotoId(null);

  const moveLightbox = (direction: -1 | 1) => {
    if (selectedIndex < 0 || galleryImages.length === 0) return;
    const nextIndex = (selectedIndex + direction + galleryImages.length) % galleryImages.length;
    setSelectedPhotoId(galleryImages[nextIndex]!.id);
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveLightbox(1);
    }
  };

  const openLightbox = (photo: GalleryImage) => setSelectedPhotoId(photo.id);

  return (
    <div className={styles.page}>
      <PageMeta
        title="Marriguda Gallery | Village Highlights, Agriculture & Culture"
        description="Explore Marriguda village highlights, agriculture, festivals and culture, and infrastructure development."
      />
      <JsonLd data={imageStructuredData} />
      <section className={styles.featuredSection} aria-label="Featured gallery">
        <div className={`container ${styles.featuredLayout}`}>
          <GalleryCarousel
            slides={galleryShowcaseSlides}
            label="Marriguda village gallery highlights"
            variant="featured"
            controlsClassName={styles.galleryBottomControls}
          />
          <aside className={styles.featurePanel} aria-labelledby="gallery-feature-title">
            <div className={styles.featurePanelHeading}>
              <span className={styles.featurePanelIcon} aria-hidden="true">
                <Images size={19} />
              </span>
              <p className={styles.featureEyebrow}>Explore Marriguda</p>
            </div>
            <div>
              <h2 className={styles.featureTitle} id="gallery-feature-title">
                Featured Gallery
              </h2>
              <p className={styles.featureDescription}>
                Village life, shared celebrations and places worth discovering.
              </p>
            </div>
            <div className={styles.featureStats} role="group" aria-label="Gallery statistics">
              <div className={styles.featureStat}>
                <strong>{galleryImages.length}</strong>
                <span>Latest photo count</span>
              </div>
              <div className={styles.featureStat}>
                <strong>{galleryGroups.length}</strong>
                <span>Collections</span>
              </div>
            </div>
            <div className={styles.featureCards}>
              <a className={styles.featureCard} href="#festivals-culture">
                <img
                  src={featureThumbnail(eventsPhoto)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width="240"
                  height="240"
                />
                <span className={styles.featureCardCopy}>
                  <CalendarDays size={15} aria-hidden="true" />
                  <strong>Village Events</strong>
                  <span>Celebrations & culture</span>
                </span>
                <ArrowUpRight className={styles.featureCardArrow} size={17} aria-hidden="true" />
              </a>
              <a className={styles.featureCard} href="#village-highlights">
                <img
                  src={featureThumbnail(highlightsPhoto)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width="240"
                  height="240"
                />
                <span className={styles.featureCardCopy}>
                  <MapPin size={15} aria-hidden="true" />
                  <strong>Tourism Highlights</strong>
                  <span>Places & village life</span>
                </span>
                <ArrowUpRight className={styles.featureCardArrow} size={17} aria-hidden="true" />
              </a>
            </div>
            <p className={styles.featurePanelFooter}>
              <Camera size={15} aria-hidden="true" />
              Browse moments from across the village
            </p>
          </aside>
        </div>
      </section>

      <section className={styles.intro} aria-labelledby="gallery-intro-title">
        <div className={`container ${styles.introInner}`}>
          <Reveal>
            <div className={styles.introHeading}>
              <span className={styles.introIcon} aria-hidden="true">
                <Images size={21} />
              </span>
              <div>
                <p className={styles.eyebrow}>A village in every frame</p>
                <h2 id="gallery-intro-title">Stories of a place growing together</h2>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className={styles.introCopy}>
              Browse village highlights, farming, celebrations and development work. These images
              are illustrative placeholders until locally approved Marriguda photographs are added.
            </p>
          </Reveal>
          <nav className={styles.collectionNav} aria-label="Gallery collections">
            {galleryGroups.map((group) => (
              <a className={styles.collectionNavLink} href={`#${group.anchorId}`} key={group.id}>
                {group.title}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <p className={styles.photoCount}>
            <Camera size={15} aria-hidden="true" /> {galleryImages.length} moments to explore
          </p>
        </div>
      </section>

      <section className={styles.gallerySection} aria-label="Marriguda photo collections">
        <div className="container">
          <div className={styles.collectionList}>
            {galleryGroups.map((group, groupIndex) => {
              const photos = galleryImages.filter((photo) => photo.category === group.id);
              return (
                <section
                  className={styles.collection}
                  id={group.anchorId}
                  key={group.id}
                  aria-labelledby={`${group.id}-title`}
                >
                  <Reveal>
                    <div className={styles.collectionHeading}>
                      <div>
                        <p className={styles.eyebrow}>Collection 0{groupIndex + 1}</p>
                        <h2 id={`${group.id}-title`}>{group.title}</h2>
                        <p>{group.description}</p>
                      </div>
                      <span className={styles.collectionCount}>
                        {String(photos.length).padStart(2, '0')} photos
                      </span>
                    </div>
                  </Reveal>
                  <div className={styles.photoGrid}>
                    {photos.map((photo, index) => (
                      <Reveal
                        key={photo.id}
                        className={`${styles.photoReveal}${index === 0 ? ` ${styles.photoRevealFeatured}` : ''}`}
                        delay={(index % 3) * 0.06}
                        variant={index % 2 === 0 ? 'zoom-in' : 'fade-up'}
                      >
                        <article className={styles.photoCard}>
                          <button
                            className={styles.photoButton}
                            type="button"
                            aria-label={`Open image: ${photo.title}`}
                            onClick={() => openLightbox(photo)}
                          >
                            <span className={styles.photoImageWrap}>
                              <img
                                src={photo.image}
                                alt={photo.alt}
                                loading="lazy"
                                decoding="async"
                                width="1200"
                                height="900"
                                sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw"
                              />
                              <span className={styles.photoScrim} aria-hidden="true" />
                              <span className={styles.zoomHint} aria-hidden="true">
                                <Images size={18} />
                              </span>
                              <span className={styles.photoInfo}>
                                <span className={styles.photoCategory}>{group.title}</span>
                                <strong>{photo.title}</strong>
                                <span className={styles.photoCaption}>{photo.caption}</span>
                              </span>
                            </span>
                          </button>
                        </article>
                      </Reveal>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <p className={styles.placeholderNote}>
            Current gallery images are illustrative stock placeholders, not verified photographs of
            Marriguda. Replace them with locally approved images and captions before publication.
          </p>
        </div>
      </section>

      <section className={styles.shareSection}>
        <div className="container">
          <Reveal className={styles.shareCard}>
            <div>
              <p className={styles.eyebrow}>Your memories belong here</p>
              <h2>Help tell Marriguda’s story</h2>
              <p>
                Share a locally approved photograph, its story and the people who should be
                credited.
              </p>
            </div>
            <Link className="button button--primary" to="/contact">
              Share a photo <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label="Gallery image viewer"
        onCancel={(event) => {
          event.preventDefault();
          closeLightbox();
        }}
        onClose={() => setSelectedPhotoId(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeLightbox();
        }}
        onKeyDown={handleDialogKeyDown}
      >
        {selectedPhoto && (
          <div className={styles.lightboxContent}>
            <div className={styles.lightboxTopline}>
              <span>
                {galleryGroups.find((group) => group.id === selectedPhoto.category)?.title}
              </span>
              <button
                className={styles.lightboxClose}
                type="button"
                aria-label="Close image viewer"
                onClick={closeLightbox}
              >
                <X size={21} aria-hidden="true" />
              </button>
            </div>
            <div className={styles.lightboxImageWrap}>
              <button
                className={`${styles.lightboxArrow} ${styles.lightboxPrevious}`}
                type="button"
                aria-label="Previous image"
                onClick={() => moveLightbox(-1)}
              >
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.alt}
                loading="lazy"
                decoding="async"
                width="1400"
                height="1050"
              />
              <button
                className={`${styles.lightboxArrow} ${styles.lightboxNext}`}
                type="button"
                aria-label="Next image"
                onClick={() => moveLightbox(1)}
              >
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </div>
            <div className={styles.lightboxCaption}>
              <div>
                <h2>{selectedPhoto.title}</h2>
                <p>{selectedPhoto.caption}</p>
              </div>
              <span>
                {selectedIndex + 1} / {galleryImages.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
