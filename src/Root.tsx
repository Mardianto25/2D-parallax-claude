import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import data from '../scenes.json';

const total = data.scenes.reduce(
  (sum, scene) => sum + Math.round(scene.seconds * data.fps),
  0,
);

export const Root: React.FC = () => (
  <Composition
    id="Main"
    component={Video}
    durationInFrames={total}
    fps={data.fps}
    width={1080}
    height={1920}
  />
);
