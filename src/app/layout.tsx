import type { Metadata } from 'next'
import './globals.css'

const siteTitle = 'Sam Dunning | AI & Full-Stack Developer, Founder of MathMate'
const siteDescription =
  'Sam Dunning is an AI and full-stack developer and data scientist in Cork, Ireland. First Class Data Science graduate of University College Cork and founder of MathMate.'

// Structured data: tells search engines in their own format that this page
// is about one specific person, and which other profiles are the same person.
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://sdd.ie/#sam-dunning',
  name: 'Sam Dunning',
  url: 'https://sdd.ie',
  image: 'https://sdd.ie/images/profile-pic.jpg',
  givenName: 'Sam',
  familyName: 'Dunning',
  jobTitle: 'AI & Full-Stack Developer',
  hasOccupation: [
    { '@type': 'Occupation', name: 'Software Engineer' },
    { '@type': 'Occupation', name: 'Data Scientist' },
  ],
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: 'BSc Data Science and Analytics, First Class Honours',
    credentialCategory: 'degree',
    recognizedBy: { '@type': 'CollegeOrUniversity', name: 'University College Cork' },
  },
  description: siteDescription,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Cork',
    addressCountry: 'IE',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'University College Cork',
    url: 'https://www.ucc.ie',
  },
  worksFor: {
    '@type': 'Organization',
    name: 'MathMate',
    url: 'https://mathmate.ie',
    description: 'Online maths tutor for the Irish Junior Cycle and Leaving Cert curriculum',
    founder: { '@id': 'https://sdd.ie/#sam-dunning' },
  },
  award: 'yieldHUB Excellence in Data Science Award',
  knowsAbout: [
    'Data science',
    'Statistics',
    'Machine learning',
    'Large language models',
    'Full-stack web development',
    'React',
    'TypeScript',
    'Python',
  ],
  sameAs: [
    'https://github.com/SamPlayz6',
    'https://www.linkedin.com/in/sam-dunning/',
    'https://www.instagram.com/samdunning6/',
    'https://mathmate.ie/about',
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Sam Dunning',
  url: 'https://sdd.ie',
  author: { '@id': 'https://sdd.ie/#sam-dunning' },
}

// Says "this whole page is a profile of that one person", the page type
// search engines use for people.
const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: 'https://sdd.ie',
  name: siteTitle,
  mainEntity: { '@id': 'https://sdd.ie/#sam-dunning' },
}

export const metadata: Metadata = {
  metadataBase: new URL('https://sdd.ie'),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: 'Sam Dunning', url: 'https://sdd.ie' }],
  creator: 'Sam Dunning',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  icons: {
    icon: '/images/x-icon.png',
    shortcut: '/images/x-icon.png',
    apple: '/images/x-icon.png',
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: 'https://sdd.ie',
    siteName: 'Sam Dunning',
    type: 'website',
    images: [
      {
        url: '/images/profile-pic.jpg',
        width: 337,
        height: 421,
        alt: 'Sam Dunning',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/images/profile-pic.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Handlee&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
        />
      </head>
      <body className="font-kalam">{children}</body>
    </html>
  )
}
