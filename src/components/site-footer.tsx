export function SiteFooter() {
  return (
    <footer className="footer">
      <a href="/">
        LC<span>© {new Date().getFullYear()}</span>
      </a>
      <span>Built with curiosity. Verified with care.</span>
      <a href="#main">Back to top ↑</a>
    </footer>
  );
}
