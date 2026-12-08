import { animated, useChain, useSpring } from '@react-spring/web';
import { useEffect } from 'react';

const DURATION = 400;
const COLOR_REST = ['#f87171', '#60a5fa', '#4ade80'] as const;

export default function UseChain () {
  const [a, aApi] = useSpring(() => ({
    y: 0,
    config: { duration: DURATION },
  }));
  const [b, bApi] = useSpring(() => ({
    y: 0,
    config: { duration: DURATION },
  }));
  const [c, cApi] = useSpring(() => ({
    y: 0,
    config: { duration: DURATION },
  }));
  // useChain mutates each SpringRef so that starting them all in the same
  // tick runs them sequentially. It returns void; the trigger is calling
  // api.start(...) on every member of the chain.
  // Cast because react-spring v9 types SpringRef with a default `Lookup<any>`
  // generic that our narrower shapes cannot satisfy directly.
  useChain([aApi, bApi, cApi] as unknown as ReadonlyArray<never>);

  useEffect(
    () => () => {
      aApi.stop();
      bApi.stop();
      cApi.stop();
    },
    [aApi, bApi, cApi],
  );

  const play = () => {
    aApi.start({ y: 60 });
    bApi.start({ y: 60 });
    cApi.start({ y: 60 });
  };
  const reset = () => {
    aApi.start({ y: 0 });
    bApi.start({ y: 0 });
    cApi.start({ y: 0 });
  };

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
        <button onClick={play} style={{ padding: '8px 16px', cursor: 'pointer' }}>
          串联播放
        </button>
        <button onClick={reset} style={{ padding: '8px 16px', cursor: 'pointer' }}>
          串联复位
        </button>
      </div>
      <div style={{ display: 'flex', gap: 12, height: 140, alignItems: 'flex-end' }}>
        <animated.div style={{ ...a, background: COLOR_REST[0], width: 60, height: 60, borderRadius: 8 }} />
        <animated.div style={{ ...b, background: COLOR_REST[1], width: 60, height: 60, borderRadius: 8 }} />
        <animated.div style={{ ...c, background: COLOR_REST[2], width: 60, height: 60, borderRadius: 8 }} />
      </div>
    </div>
  );
}
