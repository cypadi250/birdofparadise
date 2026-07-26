'client'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

// export const metadata = {
//   title: 'Bird of Paradise Motel | Luxury Accommodation in Kigali',
//   description: 'Experience luxury and comfort at Bird of Paradise Motel in the heart of Kigali. Beautiful rooms, fine dining, and excellent service.',
//   keywords: 'motel, hotel, Kigali, Rwanda, accommodation, luxury, restaurant',
//   authors: [{ name: 'Bird of Paradise Motel' }],
//   openGraph: {
//     title: 'Bird of Paradise Motel | Luxury Accommodation in Kigali',
//     description: 'Experience luxury and comfort at Bird of Paradise Motel in the heart of Kigali.',
//     url: 'https://birdofparadise.rw',
//     siteName: 'Bird of Paradise Motel',
//     images: [
//       {
//         url: '/logo.png',
//         width: 1200,
//         height: 630,
//         alt: 'Bird of Paradise Motel',
//       },
//     ],
//     locale: 'en_US',
//     type: 'website',
//   },
//   twitter: {
//     card: 'summary_large_image',
//     title: 'Bird of Paradise Motel | Luxury Accommodation in Kigali',
//     description: 'Experience luxury and comfort at Bird of Paradise Motel in the heart of Kigali.',
//     images: ['/logo.png'],
//   },
//   robots: {
//     index: true,
//     follow: true,
//   },
// }

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}