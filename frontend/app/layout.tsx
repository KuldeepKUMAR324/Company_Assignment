import "./globals.css";

export const metadata = {
  title: "Startup Benefits Platform",
  description: "Exclusive SaaS deals for startups",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {children}
      </body>
    </html>
  );
}
