import { notFound } from 'next/navigation';
import MobileHeader from '@/components/MobileHeader';
import { getTopicBySlug, getQAByTopicId } from '@/lib/db';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function FiqihTopicPage({ params }: PageProps) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    notFound();
  }

  const qaList = getQAByTopicId(topic.id);

  return (
    <div>
      <MobileHeader />
      
      {/* Desktop Header */}
      <div className="hidden md:block bg-gradient-to-r from-islamic-600 to-islamic-500 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-4xl">{topic.icon}</span>
            <h1 className="text-4xl font-bold">{topic.title}</h1>
          </div>
          <p className="text-islamic-100 text-lg">{topic.description}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Mobile Topic Header */}
        <div className="md:hidden bg-white rounded-2xl p-4 shadow-lg mb-6">
          <div className="flex items-center space-x-3">
            <span className="text-4xl">{topic.icon}</span>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{topic.title}</h2>
              <p className="text-sm text-gray-600">{topic.description}</p>
            </div>
          </div>
        </div>

        {/* Q&A Section */}
        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Tanya Jawab</h2>
          {qaList.length > 0 ? (
            <div className="space-y-4">
              {qaList.map((qa) => (
                <div key={qa.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                  <h3 className="text-lg font-semibold text-islamic-700 mb-2 flex items-start">
                    <span className="text-islamic-600 mr-2">Q:</span>
                    <span>{qa.question}</span>
                  </h3>
                  <p className="text-gray-700 leading-relaxed pl-6">
                    <span className="font-semibold text-islamic-600">A:</span> {qa.answer}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">
              Belum ada tanya jawab untuk topik ini. Silakan hubungi ustadz untuk bertanya.
            </p>
          )}
        </div>

        {/* CTA Section */}
        <div className="mt-6 bg-gradient-to-r from-islamic-500 to-islamic-600 rounded-2xl p-6 text-white shadow-lg">
          <h3 className="text-2xl font-bold mb-2">Punya Pertanyaan Lain?</h3>
          <p className="text-islamic-100 mb-4">Silakan hubungi ustadz kami untuk konsultasi lebih lanjut</p>
          <a
            href="/kontak"
            className="inline-block bg-white text-islamic-600 px-6 py-2 rounded-full font-semibold hover:bg-islamic-50 transition-colors"
          >
            Hubungi Ustadz
          </a>
        </div>
      </div>
    </div>
  );
}
