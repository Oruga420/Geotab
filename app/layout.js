import './globals.css';
import { Fredoka } from 'next/font/google';

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-fredoka',
});

export const metadata = {
  title: 'Alejandro De La Mora | AI Solutions Architect',
  description:
    'Resume website for Alejandro De La Mora showcasing AI solutions architecture expertise, experience, and skills.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fredoka.variable}>
      <body className="page-body">
        <div className="page-bg" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
