import type { Metadata } from 'next';
import './globals.css';

const siteUrl = 'https://prince-eric-portfolio.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Prince Eric | Software Engineer, Founder & Entrepreneur',
    template: '%s | Prince Eric',
  },
  description: 'Prince Eric is a Nigerian software engineer, student-founder and entrepreneur building business systems, SaaS products, digital verification and useful digital experiences through Vector Codes.',
  applicationName: 'Prince Eric Portfolio',
  keywords: [
    'Prince Eric',
    'Prince Eric software engineer',
    'Nigerian software engineer',
    'Nigerian frontend developer',
    'Next.js developer Nigeria',
    'React developer',
    'Founder of Vector Codes',
    'Vector Codes',
    'Operra',
    'ABSU Trade',
    'Vector Control',
    'TESTIFY ONE',
    'TESTIFY ONE verification platform',
    'digital verification Nigeria',
    'business verification Nigeria',
    'software entrepreneur Nigeria',
  ],
  authors: [{ name: 'Prince Eric' }],
  creator: 'Prince Eric',
  publisher: 'Prince Eric',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Prince Eric',
    title: 'Prince Eric | Software Engineer, Founder & Entrepreneur',
    description: 'Explore the work, products and journey of Prince Eric — Nigerian software engineer and founder of Vector Codes.',
    locale: 'en_NG',
  },
  twitter: {
    card: 'summary',
    title: 'Prince Eric | Software Engineer, Founder & Entrepreneur',
    description: 'Nigerian software engineer and founder building business systems, SaaS products and useful digital experiences.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Prince Eric',
  jobTitle: 'Software Engineer & Entrepreneur',
  description: 'Nigerian software engineer, student-founder and entrepreneur building digital products and business systems.',
  url: siteUrl,
  email: 'mailto:vectorcodes15@gmail.com',
  sameAs: [
    'https://github.com/ericprince957-cloud',
    'https://www.linkedin.com/in/vector-codes-0a540141a/',
    'https://vectorcodes.com.ng',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Vector Codes',
    url: 'https://vectorcodes.com.ng',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var saved=localStorage.getItem("prince-portfolio-theme");var theme=saved==="light"||saved==="dark"?saved:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;}catch(e){}})();` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
