import MobileHeader from '@/components/MobileHeader';
import FiqhCard from '@/components/FiqhCard';
import { getAllTopics } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default function FiqihPage() {
  const topics = getAllTopics();

  return (
    <div>
      <MobileHeader />
      
      {/* Desktop Header */}
      <div className="hidden md:block bg-gradient-to-r from-islamic-600 to-islamic-500 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Materi Fiqih</h1>
          <p className="text-islamic-100 text-lg">Pelajari dasar-dasar fiqih dalam Islam</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Pilih Topik Fiqih</h2>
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
      </div>
    </div>
  );
}
