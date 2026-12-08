
import { useState } from 'react';

interface BannerDemoProps {
  src: string;
  width: number;
  height: number;
}

function DisplayDemo({ src, width, height }: BannerDemoProps) {
  const [version, setVersion] = useState(0);

  const myClass = `banner-demo ad-${width}x${height}`

  return (
    <div
      className={myClass}
      style={{
        width: `${width}px`,
        height: `${height + 50}px`,
      }}
    >
      <iframe
        key={version}
        src={src}
        title="HTML5 banner preview"
        width={width}
        height={height}
        frameBorder="0"
        scrolling="no"
      />

      <button className="replayBttn" onClick={() => setVersion(v => v + 1)}>
        Replay
      </button>
    </div>
  );
}

export default DisplayDemo;
