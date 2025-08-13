export const metadata = {
  title: "Consulting Insights",
  description: "Upload company reports for actionable consulting insights",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-neutral-100">{children}</body>
    </html>
  );
}
