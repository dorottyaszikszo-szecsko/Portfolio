import { useI18n } from '../i18n';
import { routePages as path, asset } from '../routes';
import { LocalizedLink } from '../components/LocalizedLink';
import { collections, type CollectionId } from '../content/collections';

export function Gallery({ id }: { id: CollectionId }) {
  const { t } = useI18n();
  const c = collections.find((c) => c.id === id);
  if (!c) throw new Error('Unknown collection');
  return (
    <>
      <section>
        <LocalizedLink className="text-link" to={path.creative}>
          {t('← Back to creative corner')}
        </LocalizedLink>
        <h1>{t(c.title)}</h1>
        <p className="intro">{t(c.description)}</p>
      </section>
      {c.images.length > 0 ? (
        <section aria-label={t(c.title) + t(' gallery')} className="grid-three gallery">
          {c.images.map((img) => (
            <figure className="panel white" key={img.src}>
              <a
                className="gallery-image-link"
                href={asset(img.src)}
                aria-label={t('View full size') + ': ' + t(img.alt)}
              >
                <img
                  src={asset(img.src)}
                  alt={t(img.alt)}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                />
              </a>
              {img.caption && <figcaption>{t(img.caption)}</figcaption>}
            </figure>
          ))}
        </section>
      ) : (
        <section className={'panel ' + c.tone}>
          <h2>{t('More to share soon.')}</h2>
          <p>{t('I’m putting together a few of my favourite pieces for this collection.')}</p>
        </section>
      )}
    </>
  );
}
