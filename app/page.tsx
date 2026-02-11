import MobileHeader from '@/components/MobileHeader';
import FiqhCard from '@/components/FiqhCard';
import { getAllTopics } from '@/lib/db';
import { seedDatabase } from '@/lib/seed';

export const dynamic = 'force-dynamic';

export default function Home() {
  // Seed database on first load
  seedDatabase();
  
  const topics = getAllTopics();

  return (
    <div>
      <MobileHeader />
      
      {/* Desktop Header */}
      <div className="hidden md:block bg-gradient-to-r from-islamic-600 to-islamic-500 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Assalamu&apos;alaikum Warahmatullahi Wabarakatuh 👋</h1>
          <p className="text-islamic-100 text-lg">Selamat datang di website KUA Pecalungan. Ada yang bisa kami bantu?</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Main Content Cards */}
        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Materi Fiqih Dasar</h2>
          <div className="space-y-3">
            {topics.map((topic) => (
              <FiqhCard
                key={topic.id}
                title={topic.title}
                description={topic.description}
                icon={topic.icon}
                href={`/fiqih/${topic.slug}`}
              />
            ))}
          </div>
        </div>

        {/* Quick Access Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Layanan Kami</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-islamic-500 to-islamic-600 rounded-2xl p-6 text-white shadow-lg">
              <h3 className="text-2xl font-bold mb-2">Konsultasi Ustadz</h3>
              <p className="text-islamic-100 mb-4">Tanya jawab seputar fiqih dan keagamaan</p>
              <a
                href="/kontak"
                className="inline-block bg-white text-islamic-600 px-6 py-2 rounded-full font-semibold hover:bg-islamic-50 transition-colors"
              >
                Hubungi Kami
              </a>
            </div>
            <div className="bg-gradient-to-r from-islamic-600 to-islamic-700 rounded-2xl p-6 text-white shadow-lg">
              <h3 className="text-2xl font-bold mb-2">Lokasi KUA</h3>
              <p className="text-islamic-100 mb-4">Temukan lokasi kantor kami</p>
              <a
                href="/lokasi"
                className="inline-block bg-white text-islamic-600 px-6 py-2 rounded-full font-semibold hover:bg-islamic-50 transition-colors"
              >
                Lihat Lokasi
              </a>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Tentang KUA Pecalungan</h2>
          <p className="text-gray-600 leading-relaxed">
            Kantor Urusan Agama (KUA) Kecamatan Pecalungan melayani masyarakat dalam berbagai urusan keagamaan,
            termasuk pencatatan nikah, konsultasi fiqih, dan layanan keagamaan lainnya. Kami berkomitmen untuk
            memberikan pelayanan terbaik kepada masyarakat.
          </p>
        </div>
      </div>
    </div>
  );
}
