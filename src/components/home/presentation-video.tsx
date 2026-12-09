// Right after the story (antigone-reveal.tsx), whose last screen says it is
// below: the team's presentation video, in the iGEM Video Universe's
// own player (see src/lib/video-universe.ts for why it can't be a <video>).
const EMBED_SRC = 'https://video.igem.org/videos/embed/d82FJjXfa7VosX5jANjNWo';

export function PresentationVideo() {
  return (
    <section className="home-video" aria-label="Presentation video">
      <div className="home-video__frame">
        <iframe
          src={EMBED_SRC}
          title="Lund: Presentation Final (2026) [English]"
          allow="fullscreen"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
          loading="lazy"
        />
      </div>
    </section>
  );
}
