import PageIntro from "../../components/PageIntro";

const pillars = [
  {
    title: "City → Branch intelligence",
    copy: "Receivers pick a city first, then instantly see matching branches."
  },
  {
    title: "Severity aware triage",
    copy: "Requests are tagged Low → Emergency to help admins prioritize."
  },
  {
    title: "OTP + email proof",
    copy: "All signups flow through email OTPs, logged in the PHP backend."
  }
];

const About = () => (
  <div className="layout-grid page-space">
    <PageIntro
      title="Built for transparent blood donations."
      subtitle="React + TypeScript on the front, PHP + MySQL at the core."
      align="left"
    />
    <div className="about__grid">
      {pillars.map((pillar) => (
        <article key={pillar.title} className="card about__card">
          <h3>{pillar.title}</h3>
          <p>{pillar.copy}</p>
        </article>
      ))}
    </div>
  </div>
);

export default About;

