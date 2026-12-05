export const BASE_URL = 'https://rohit-sharma.dev';
const DEFAULT_DESCRIPTION =
  'Computer Science student building AI-powered products and real-world software. Exploring intelligent systems, full-stack development, and freelance work at ASTRA.';

export const DEFAULT_TITLE = 'Rohit Sharma — Computer Science Student | AI & Technology';
export const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.svg`;

export function personStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Rohit Sharma',
    givenName: 'Rohit',
    familyName: 'Sharma',
    jobTitle: 'Computer Science Student',
    description: DEFAULT_DESCRIPTION,
    url: BASE_URL,
    sameAs: [
      'https://github.com/rohit-sharma25',
      'https://www.linkedin.com/in/rohit-sharma225/',
      'https://www.instagram.com/rohiittt.s/',
    ],
    email: 'rohit.sharma.rnks@gmail.com',
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Software Development',
      'Full Stack Development',
      'Python',
      'React',
    ],
  };
}
