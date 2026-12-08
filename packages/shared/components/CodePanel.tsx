import { Highlight, themes } from 'prism-react-renderer';

interface Props {
  code: string;
  language?: string;
}

export default function CodePanel ({ code, language = 'tsx' }: Props) {
  return (
    <div
      style={{
        flex: 1,
        overflow: 'auto',
        padding: 16,
        background: 'var(--code-bg)',
        position: 'relative',
      }}
    >
      <Highlight theme={themes.nightOwl} code={code} language={language}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={className}
            style={{
              ...style,
              margin: 0,
              padding: 16,
              borderRadius: 8,
              fontSize: 13,
              overflow: 'auto',
              background: 'transparent',
            }}
          >
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                <span
                  style={{
                    display: 'inline-block',
                    width: '2em',
                    color: '#666',
                    userSelect: 'none',
                  }}
                >
                  {i + 1}
                </span>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
      <button
        onClick={() => navigator.clipboard.writeText(code)}
        style={{
          position: 'absolute',
          top: 24,
          right: 24,
          padding: '4px 8px',
          fontSize: 12,
          cursor: 'pointer',
          background: 'rgba(255,255,255,0.1)',
          color: '#aaa',
          border: 'none',
          borderRadius: 4,
        }}
      >
        复制
      </button>
    </div>
  );
}
