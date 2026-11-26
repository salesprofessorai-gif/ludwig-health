import React from 'react';
import {Img, staticFile} from 'remotion';

// Official logo (transparent PNG, circle occupies the inner 78%); shown unaltered.
export const Logo: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => (
  <div style={{width: size, height: size, overflow: 'hidden', position: 'relative', ...style}}>
    <Img
      src={staticFile('logo.png')}
      style={{position: 'absolute', width: size / 0.78, height: size / 0.78, left: -size * 0.1225 / 0.78, top: -size * 0.1225 / 0.78}}
    />
  </div>
);
