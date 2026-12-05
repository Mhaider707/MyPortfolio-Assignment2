import { useNavigate } from 'react-router-dom';

export default function Contact() {
  const navigate = useNavigate();
  const contactEmail = 'haider@example.com';

  function handleSubmit(event) {
    event.preventDefault();

    // Capture the five form fields before returning to Home.
    const contactMessage = Object.fromEntries(new FormData(event.currentTarget));
    navigate('/', { state: { contactMessage } });
  }

  return (
    <section>
      <h1>Contact Me</h1>

      <section className="contact-panel">
        <h2>Contact Information</h2>
        <p>
          Email: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </p>
      </section>

      <form className="contact-form" onSubmit={handleSubmit}>
        <p>
          <label htmlFor="firstName">First Name</label><br />
          <input id="firstName" name="firstName" type="text" required />
        </p>

        <p>
          <label htmlFor="lastName">Last Name</label><br />
          <input id="lastName" name="lastName" type="text" required />
        </p>

        <p>
          <label htmlFor="contactNumber">Contact Number</label><br />
          <input id="contactNumber" name="contactNumber" type="tel" required />
        </p>

        <p>
          <label htmlFor="email">Email Address</label><br />
          <input id="email" name="email" type="email" required />
        </p>

        <p>
          <label htmlFor="message">Message</label><br />
          <textarea id="message" name="message" rows="5" required />
        </p>

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}