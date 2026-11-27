'use client';
import { apiAsset, usePublic } from '@/lib/publicApi';

type Shot = { id: string; caption: string | null; image: string };
type Review = { id: string; quote: string; name: string; role: string | null; videoUrl: string | null; photo: string | null };
type Stories = { reviews: Review[]; video: Review | null };

/**
 * Screenshots and reviews added in Admin. Each block appears only when it has content, and screenshots are
 * labelled as unverified so they can never be read as the verified track record above them.
 */
export default function SharedContent() {
  const { data: shots } = usePublic<Shot[]>('/profit-shots');
  const { data: stories } = usePublic<Stories>('/testimonials');
  const reviews = stories?.reviews ?? [];

  return (
    <>
      {shots && shots.length > 0 && (
        <div className="shared">
          <h3>Shared screenshots (not verified)</h3>
          <p className="fine">No third party has checked these. They can leave out losing trades and are not a track record.</p>
          <ul className="shots" tabIndex={0} aria-label="Shared screenshots">
            {shots.map((shot) => (
              <li key={shot.id}>
                {/* eslint-disable-next-line @next/next/no-img-element -- served by the API */}
                <img src={apiAsset(shot.image)} alt={shot.caption || 'Screenshot shared without verification'} loading="lazy" />
                {shot.caption && <p className="fine">{shot.caption}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {(reviews.length > 0 || stories?.video?.videoUrl) && (
        <div className="shared">
          <h3>What learners say</h3>
          <p className="fine">Individual experiences. They are not typical results and do not predict yours.</p>
          <ul className="reviews">
            {reviews.map((review) => (
              <li className="card" key={review.id}>
                <blockquote>{review.quote}</blockquote>
                <p><b>{review.name}</b>{review.role ? ` · ${review.role}` : ''}</p>
              </li>
            ))}
          </ul>
          {stories?.video?.videoUrl && (
            <p><a className="btn btn-sm" href={stories.video.videoUrl} target="_blank" rel="noopener noreferrer">Watch {stories.video.name}’s video</a></p>
          )}
        </div>
      )}
    </>
  );
}
