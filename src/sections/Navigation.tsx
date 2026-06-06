export default function Navigation() {
  return (
    <nav
      className="fixed top-0 left-0 w-full z-50"
      style={{
        background: 'linear-gradient(to bottom, rgba(10,10,15,0.9) 0%, rgba(10,10,15,0) 100%)',
      }}
    >
      <div
        className="flex items-center justify-between w-full"
        style={{ padding: '20px 10vw' }}
      >
        <a
          href="#"
          className="no-underline"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '15px',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '1px',
          }}
        >
          SURGE
        </a>
        <div className="flex items-center" style={{ gap: '32px' }}>
          <a
            href="https://github.com/maksim-dzhigil/solana-yellowstone-stream-processor"
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline transition-opacity duration-200"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.3px',
              color: 'rgba(255,255,255,0.5)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#00d4aa')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
          >
            GitHub
          </a>
          <a
            href="https://github.com/maksim-dzhigil/solana-yellowstone-stream-processor#readme"
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline transition-opacity duration-200"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.3px',
              color: 'rgba(255,255,255,0.5)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#00d4aa')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
          >
            Documentation
          </a>
          <a
            href="https://github.com/maksim-dzhigil/solana-yellowstone-stream-processor/blob/main/CHANGELOG.md"
            target="_blank"
            rel="noopener noreferrer"
            className="no-underline transition-opacity duration-200"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.3px',
              color: 'rgba(255,255,255,0.5)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#00d4aa')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
          >
            Changelog
          </a>
        </div>
      </div>
    </nav>
  );
}
