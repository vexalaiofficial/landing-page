import './globals.css';

export const metadata = {
  title: 'LandingIQ | Build High-Converting Landing Pages',
  description: 'Create stunning landing pages in minutes. No coding required.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#000', color: '#fff', minHeight: '100vh' }}>{children}</body>
    </html>
  )
}
