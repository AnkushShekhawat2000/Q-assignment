export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <button className="footer-brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          quickeee<span>.</span>
        </button>
        <p>Thoughtfully picked essentials for everyday style.</p>
        <small>© {new Date().getFullYear()} Quickeee. Demo shopping experience.</small>
      </div>
    </footer>
  );
}
