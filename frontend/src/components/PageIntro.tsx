interface PageIntroProps {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

const PageIntro = ({ title, subtitle, align = "center" }: PageIntroProps) => (
  <div className={`page-intro page-intro--${align}`}>
    <h2>{title}</h2>
    {subtitle ? <p>{subtitle}</p> : null}
  </div>
);

export default PageIntro;

