import './globals.css';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Dial For Help',
  description: 'Find local services like electricians, plumbers, tutors, and tailors near you',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        {children}
        <Footer />
      </body>
    </html>
  );
}
