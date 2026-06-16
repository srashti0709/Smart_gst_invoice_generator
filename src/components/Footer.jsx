export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-info">
          <p className="footer-name">Srashti Shakya</p>
          <p className="footer-email">
            <a href="mailto:srashtishakya07@gmail.com">srashtishakya07@gmail.com</a>
          </p>
        </div>
        <div className="footer-cta">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="digital-heroes-btn"
          >
            ✨ Built for Digital Heroes
          </a>
        </div>
        <p className="footer-copyright">
          © {new Date().getFullYear()} Smart GST Invoice Generator. Crafted with ❤️
        </p>
      </div>
    </footer>
  )
}
