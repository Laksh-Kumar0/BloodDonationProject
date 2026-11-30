import { Link } from "react-router-dom";

interface HeroProps {
  title: string;
  subtitle: string;
  ctaPrimary: { label: string; to: string };
  ctaSecondary?: { label: string; to: string };
}

const Hero = ({ title, subtitle, ctaPrimary, ctaSecondary }: HeroProps) => (
  <section className="hero">
    <div className="layout-grid hero__inner">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <div className="hero__actions">
        <Link to={ctaPrimary.to} className="btn-primary">
          {ctaPrimary.label}
        </Link>
        {ctaSecondary ? (
          <Link to={ctaSecondary.to} className="btn-outline">
            {ctaSecondary.label}
          </Link>
        ) : null}
      </div>
    </div>
  </section>
);

export default Hero;

