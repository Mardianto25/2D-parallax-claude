import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import data from '../scenes.json';

const total = data.scenes.reduce(
  (sum, s) => sum + Math.round(s.seconds * data.fps),
  0
);

export const Root: React.FC = () => (
  <Composition
    id="Main"
    component={Video}
    durationInFrames={total}
    fps={data.fps}
    width={720}
    height={1280}
  />
);
