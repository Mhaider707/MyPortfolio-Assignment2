import RecordManager from '../RecordManager';

const qualificationFields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'firstname', label: 'First Name', required: true },
  { name: 'lastname', label: 'Last Name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'completion', label: 'Completion Date', type: 'date', required: true },
  { name: 'description', label: 'Description', type: 'textarea', required: true },
];

export default function Education({ session }) {
  return (
    <section>
      <h1>Education</h1>

      <article>
        <h2>Software Engineering Technology-AI</h2>
        <p>Centennial College</p>
        <p>September 2025 – Present</p>
      </article>

      <article>
        <h2>Bachelor of Arts in Economics</h2>
        <p>Kabul University</p>
        <p>2016 – 2019</p>
      </article>

      <RecordManager
        heading="Saved Qualifications"
        itemName="Qualification"
        endpoint="/api/qualifications"
        fields={qualificationFields}
        session={session}
      />
    </section>
  );
}