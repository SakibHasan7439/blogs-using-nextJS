import { IPost } from "@/lib/types";
import { getPremiumNews } from "../../_actions/getPremiumNews";
import { NewsCard } from "./NewsCard";



export async function PremiumNewsList({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {

    const search = await searchParams;
    
    const result = await getPremiumNews({search});

        if (!result.success) {
            throw new Error("Failed to fetch premium news list");
        }

    return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {result.data.map((post: IPost) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}