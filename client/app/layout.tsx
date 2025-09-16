// client/app/layout.tsx
export const metadata = {
  title: "Planapp",
  description: "Next.js client ↔ private API",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
