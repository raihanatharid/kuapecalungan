# KUA Pecalungan Website

Website resmi Kantor Urusan Agama (KUA) Kecamatan Pecalungan untuk informasi fiqih, layanan nikah, dan konsultasi keagamaan.

## Fitur

- 📚 **Materi Fiqih Dasar**: Thaharah, Shalat, Zakat, Puasa, Nikah, Muamalah
- 💬 **Tanya Jawab Fiqih**: Q&A seputar topik fiqih
- 📞 **Kontak Ustadz**: Formulir konsultasi dengan ustadz
- 📍 **Lokasi KUA**: Informasi lokasi dan jam operasional
- 📱 **Responsive Design**: Tampilan optimal di mobile dan desktop

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite (better-sqlite3)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Clone repository
git clone https://github.com/raihanatharid/kuapecalungan.git
cd kuapecalungan

# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
pnpm build
pnpm start
```

## Project Structure

```
kuapecalungan/
├── app/
│   ├── api/          # API routes
│   ├── fiqih/        # Fiqih pages
│   ├── kontak/       # Contact page
│   ├── lokasi/       # Location page
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Home page
├── components/       # React components
├── lib/              # Database and utilities
└── public/           # Static assets
```

## Database

The website uses SQLite for local development. The database is automatically initialized and seeded with sample data on first run.

### Schema

- `fiqh_topics`: Fiqih topic categories
- `fiqh_qa`: Questions and answers for each topic
- `contact_messages`: Contact form submissions

## Deployment

This project is configured for deployment on Vercel:

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

## License

© 2026 KUA Pecalungan. All rights reserved.
