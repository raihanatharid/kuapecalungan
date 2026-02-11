import Link from 'next/link';

interface FiqhCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
}

export default function FiqhCard({ title, description, icon, href }: FiqhCardProps) {
  return (
    <Link href={href}>
      <div className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow flex items-center space-x-4 group">
        <div className="flex-shrink-0 w-14 h-14 rounded-full bg-islamic-100 flex items-center justify-center text-2xl group-hover:bg-islamic-200 transition-colors">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
          <p className="text-sm text-gray-600 line-clamp-1">{description}</p>
        </div>
        <div className="flex-shrink-0">
          <svg
            className="w-6 h-6 text-gray-400 group-hover:text-islamic-600 transition-colors"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
