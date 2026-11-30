const Footer = () => (
  <footer className="footer">
    <div className="layout-grid footer__inner">
      <p>© {new Date().getFullYear()} LifeLine Blood Bank. All rights reserved.</p>
      <div className="footer__links">
        <a href="mailto:help@lifeline.org">help@lifeline.org</a>
        <span>Hotline: +92 300 000 0000</span>
      </div>
    </div>
  </footer>
);

export default Footer;

