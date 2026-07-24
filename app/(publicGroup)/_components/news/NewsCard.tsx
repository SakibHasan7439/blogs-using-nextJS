import Image from "next/image";
import { CalendarDays, User } from "lucide-react";

type News = {
  id: string;
  title: string;
  content: string;
  thumbnail: string;
  isFeature: boolean;
  isPremium: boolean;
  authorId: string;
  tags: string[];
  status: string;
  createdAt: string;
  updatedAt: string;
};

interface NewsCardProps {
  news: News;
}

export default function NewsCard({ news }: NewsCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Thumbnail */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={news.thumbnail}
          alt={news.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute left-4 top-4 flex gap-2">
          {news.isFeature && (
            <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
              Featured
            </span>
          )}

          {news.isPremium && (
            <span className="rounded-full bg-yellow-500 px-3 py-1 text-xs font-semibold text-black">
              Premium
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4 p-5">
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {news.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h2 className="line-clamp-2 text-xl font-bold text-gray-900 transition-colors group-hover:text-blue-600">
          {news.title}
        </h2>

        {/* Description */}
        <p className="line-clamp-3 text-sm leading-6 text-gray-600">
          {news.content}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between border-t pt-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <User size={16} />
            <span>{news.authorId}</span>
          </div>

          <div className="flex items-center gap-2">
            <CalendarDays size={16} />
            <span>
              {new Date(news.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}