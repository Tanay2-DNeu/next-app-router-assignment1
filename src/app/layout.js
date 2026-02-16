import Header from '@/components/header';
import Footer from '@/components/footer';
import "./globals.css";

export const metadata= {
  title: "Next App Router Assignment",
  description: "Assignment using App Router",
};

export default function RootLayout({children})
{
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-100">
        <Header />
        <main className="grow container mx-auto px-4 py-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}