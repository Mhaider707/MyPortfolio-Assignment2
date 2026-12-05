export default function About() {
  const fullName = 'M. Haider Rahi';

  return (
    <section>
      <h1>About Me</h1>
      <img
        src={`${import.meta.env.BASE_URL}profile.jpg`}
        alt={`Portrait of ${fullName}`}
        width="220"
      />
      <p>
        I’m {fullName}, a software engineering-AI student interested in web
        development and artificial intelligence. I enjoy building applications
        and figuring out how the different parts work together.
      </p>
      <a href={`${import.meta.env.BASE_URL}resume.pdf`}>View my résumé (PDF)</a>
    </section>
  );
}