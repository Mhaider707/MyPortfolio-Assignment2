import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section>
      <h1>Welcome to my portfolio</h1>
      <p>
        I’m a Software Engineering Technology – Artificial Intelligence student
        at Centennial College. This portfolio features my work in web development,
        databases, and AI.
      </p>
      <Link to="/about">Learn more about me</Link>
    </section>
  );
}