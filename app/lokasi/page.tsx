import MobileHeader from '@/components/MobileHeader';

export default function LokasiPage() {
  return (
    <div>
      <MobileHeader />
      
      {/* Desktop Header */}
      <div className="hidden md:block bg-gradient-to-r from-islamic-600 to-islamic-500 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Lokasi KUA</h1>
          <p className="text-islamic-100 text-lg">Temukan lokasi Kantor Urusan Agama Kecamatan Pecalungan</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {/* Location Info */}
          <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Alamat Kantor</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="font-semibold text-gray-900">Alamat Lengkap</p>
                  <p className="text-gray-600">
                    Jl. Raya Pecalungan No. XX<br />
                    Kecamatan Pecalungan<br />
                    Kabupaten Batang, Jawa Tengah<br />
                    51281
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="text-2xl">📞</span>
                <div>
                  <p className="font-semibold text-gray-900">Telepon</p>
                  <p className="text-gray-600">0283-XXXXXXX</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="text-2xl">📧</span>
                <div>
                  <p className="font-semibold text-gray-900">Email</p>
                  <p className="text-gray-600">kua.pecalungan@kemenag.go.id</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="text-2xl">⏰</span>
                <div>
                  <p className="font-semibold text-gray-900">Jam Operasional</p>
                  <p className="text-gray-600">
                    Senin - Kamis: 08:00 - 16:00 WIB<br />
                    Jumat: 08:00 - 16:30 WIB<br />
                    Sabtu - Minggu: Tutup
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Peta Lokasi</h2>
            <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126646.89726543876!2d109.6!3d-6.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTQnMDAuMCJTIDEwOcKwMzYnMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi KUA Pecalungan"
              />
            </div>
            <div className="mt-4">
              <a
                href="https://maps.google.com/?q=KUA+Pecalungan+Batang"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-islamic-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-islamic-700 transition-colors"
              >
                Buka di Google Maps
              </a>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 bg-gradient-to-r from-islamic-500 to-islamic-600 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-2xl font-bold mb-2">Butuh Bantuan?</h3>
            <p className="text-islamic-100 mb-4">
              Jika Anda memiliki pertanyaan atau memerlukan informasi lebih lanjut, jangan ragu untuk menghubungi kami.
            </p>
            <a
              href="/kontak"
              className="inline-block bg-white text-islamic-600 px-6 py-2 rounded-full font-semibold hover:bg-islamic-50 transition-colors"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
