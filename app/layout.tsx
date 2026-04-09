import Navbar from '@/components/Navbar';
// import Sidebar from '@/app/(dashboard)/register/Sidebar';
import Container from '@/components/global/Container';
import Providers from './providers';
import { Inter } from 'next/font/google';
import { ReduxProviderWrapper } from '../components/ReduxProviderWrapper';
import { ClerkProvider } from '@clerk/nextjs';
import './global.css';
const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY} afterSignOutUrl="/">
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ReduxProviderWrapper>
        <Providers>
          <Navbar />
          <Container className="py-20 px-4 sm:px-8 lg:px-16">
            {children}
          </Container>
        </Providers>
        </ReduxProviderWrapper>
      </body>
    </html>
    </ClerkProvider>
  );
}