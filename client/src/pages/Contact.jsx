import RecordManager from '../RecordManager';

const contactFields = [
  { name: 'firstname', label: 'First Name', required: true },
  { name: 'lastname', label: 'Last Name', required: true },
  { name: 'contactNumber', label: 'Contact Number', type: 'tel', required: true },
  { name: 'email', label: 'Email Address', type: 'email', required: true },
  { name: 'message', label: 'Message', type: 'textarea', required: true },
];

export default function Contact({ session }) {
  const contactEmail = 'haider@example.com';

  return (
    <section>
      <h1>Contact Me</h1>

      <section className="contact-panel">
        <h2>Contact Information</h2>
        <p>
          Email: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </p>
      </section>

      <RecordManager
        heading="Saved Contacts"
        itemName="Contact"
        endpoint="/api/contacts"
        fields={contactFields}
        session={session}
      />
    </section>
  );
}