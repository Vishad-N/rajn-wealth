'use client';
import { apiAsset, usePublic } from '@/lib/publicApi';

export default function Gallery() {
  const { data, failed } = usePublic('/gallery');
  const images = data?.images ?? [];
  return (
    <section className="page">
      <header><span className="label">Gallery</span><h1 className="h-l">Behind the <span className="hl">desk.</span></h1></header>
      {failed && <p className="rd-error" role="alert">The gallery could not be loaded. Please try again in a minute.</p>}
      {!failed && !data && <p className="rd-note" role="status">Loading…</p>}
      {data && images.length === 0 && <p className="rd-note">No photos have been added yet.</p>}
      <ul className="grid">
        {images.map((image) => (
          <li key={image.id}>
            {/* eslint-disable-next-line @next/next/no-img-element -- served by the API */}
            <img src={apiAsset(image.image)} alt={image.caption || 'Gallery photo'} loading="lazy" />
            {image.caption && <p className="rd-note">{image.caption}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
