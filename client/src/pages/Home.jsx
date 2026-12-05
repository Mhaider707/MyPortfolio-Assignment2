import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section>
      <h1>Welcome to my portfolio</h1>
      <Link to="/about">Learn more about me</Link>
    </section>
  );
}