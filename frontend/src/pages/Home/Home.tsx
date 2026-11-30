import Hero from "../../components/Hero";
import PageIntro from "../../components/PageIntro";
import StatsCard from "../../components/StatsCard";

const testimonials = [
  {
    quote: "The OTP flow was easy and I got matched with a donor in 5 minutes.",
    author: "Hamza, Receiver"
  },
  {
    quote: "Loved the severity tags. Admins called me as soon as I registered.",
    author: "Kiran, Donor"
  }
];

const Home = () => (
  <div className="layout-grid">
    <Hero
      title="Donate blood. Save lives."
      subtitle="One platform for donors, receivers, labs, and admins. Book appointments, track history, and print receipts in minutes."
      ctaPrimary={{ label: "Become a donor", to: "/signup" }}
      ctaSecondary={{ label: "Need blood?", to: "/receiver/request" }}
    />

    <section className="home__stats">
      <StatsCard label="Active donors" value="1,204" helper="+12 today" />
      <StatsCard label="Open requests" value="87" helper="32 urgent" />
      <StatsCard label="Partner labs" value="15" helper="5 cities" />
    </section>

    <PageIntro
      title="Loved by students & clinics"
      subtitle="A semester-friendly stack that still feels production ready."
    />

    <section className="home__testimonials">
      {testimonials.map((item) => (
        <blockquote key={item.author} className="card testimonial">
          <p>“{item.quote}”</p>
          <strong>{item.author}</strong>
        </blockquote>
      ))}
    </section>
  </div>
);

export default Home;

