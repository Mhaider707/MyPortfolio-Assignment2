import RecordManager from '../RecordManager';

const projects = [
  {
    title: 'AI-Enabled Smart Vending Kitchen',
    image: 'smart-vending-kitchen.webp',
    imageAlt: 'AI-enabled smart vending kitchen project',
    role: 'I worked with a multidisciplinary team to design and prototype an automated smart vending kitchen.',
    outcome: 'Our prototype was designed to offer quick access to fresh meals in shared spaces. We won first place at the WIMTACH and Cenith Energy Hackathon.',
  },
  {
    title: 'AI-Powered Paramedic Assistant',
    image: 'paramedic-assistant.webp',
    imageAlt: 'AI-powered paramedic assistant project',
    role: 'I helped develop an AI-assisted interface for completing and submitting forms and presented the concept to a panel of industry professionals.',
    outcome: 'Our team developed a hackathon solution designed to help paramedics handle routine paperwork and access schedules and operational updates.',
  },
  {
    title: 'Library Management Database System',
    image: 'library-database.webp',
    imageAlt: 'Oracle SQL library management database project',
    role: 'I helped design the database in Oracle SQL and wrote queries using joins, filters, and aggregate functions.',
    outcome: 'The database organized books, authors, members, loans, returns, and fines so library records could be retrieved and analyzed.',
  },
];

const projectFields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'firstname', label: 'First Name', required: true },
  { name: 'lastname', label: 'Last Name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'completion', label: 'Completion Date', type: 'date', required: true },
  { name: 'description', label: 'Description', type: 'textarea', required: true },
];

export default function Projects({ session }) {
  return (
    <section>
      <h1>Projects</h1>

      {projects.map((project, index) => (
        <article key={project.image}>
          <h2>{project.title}</h2>
          <img
            src={`${import.meta.env.BASE_URL}${project.image}`}
            alt={project.imageAlt}
            width="320"
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : undefined}
            style={{ maxWidth: '100%', height: 'auto' }}
          />
          <p><strong>My role:</strong> {project.role}</p>
          <p><strong>Outcome:</strong> {project.outcome}</p>
        </article>
      ))}

      <RecordManager
        heading="Saved Projects"
        itemName="Project"
        endpoint="/api/projects"
        fields={projectFields}
        session={session}
      />
    </section>
  );
}