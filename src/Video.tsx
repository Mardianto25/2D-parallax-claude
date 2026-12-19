import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import data from '../scenes.json';

type SceneProps = {
  image: string;
  caption: string;
  narration: string;
  voice: string;
  frames: number;
  index: number;
  fade: number;
};

const Scene: React.FC<SceneProps> = ({
  image,
  caption,
  narration,
  voice,
  frames,
  index,
  fade,
}) => {
  const frame = useCurrentFrame();
  const dir = index % 2 === 0 ? 1 : -1;

  const scale = interpolate(frame, [0, frames], [1.06, 1.2], {
    extrapolateRight: 'clamp',
  });
  const x = interpolate(frame, [0, frames], [-18 * dir, 18 * dir], {
    extrapolateRight: 'clamp',
  });
  const opacity =
    index === 0
      ? 1
      : interpolate(frame, [0, fade], [0, 1], {extrapolateRight: 'clamp'});

  const capOpacity = interpolate(frame, [6, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const capY = interpolate(frame, [6, 16], [-14, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity, backgroundColor: '#222'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img
          src={staticFile(image)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `translateX(${x}px) scale(${scale})`,
          }}
        />
      </AbsoluteFill>
      {caption ? (
        <div
          style={{
            position: 'absolute',
            top: 56,
            left: 36,
            padding: '12px 22px',
            background: '#fff',
            borderRadius: 14,
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 700,
            fontSize: 34,
            color: '#111',
            opacity: capOpacity,
            transform: `translateY(${capY}px)`,
            boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
          }}
        >
          {caption}
        </div>
      ) : null}
      {narration ? (
        <div
          style={{
            position: 'absolute',
            left: 36,
            right: 36,
            bottom: 150,
            padding: '14px 22px',
            background: 'rgba(0,0,0,0.6)',
            borderRadius: 16,
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 600,
            fontSize: 34,
            lineHeight: 1.3,
            textAlign: 'center',
            color: '#fff',
            opacity: capOpacity,
          }}
        >
          {narration}
        </div>
      ) : null}
      {voice ? <Audio src={staticFile(voice)} /> : null}
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => {
  const fade = Math.round(data.fadeSeconds * data.fps);
  let start = 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {data.scenes.map((s, i) => {
        const frames = Math.round(s.seconds * data.fps);
        const isLast = i === data.scenes.length - 1;
        // Beri ekor 'fade' frame agar scene berikutnya crossfade di atasnya
        const seqFrames = isLast ? frames : frames + fade;
        const from = start;
        start += frames;
        return (
          <Sequence key={i} from={from} durationInFrames={seqFrames}>
            <Scene
              image={s.image}
              caption={s.caption}
              narration={s.narration}
              voice={s.voice}
              frames={seqFrames}
              index={i}
              fade={fade}
            />
          </Sequence>
        );
      })}
      {data.music ? <Audio src={staticFile(data.music)} volume={0.2} /> : null}
    </AbsoluteFill>
  );
};
