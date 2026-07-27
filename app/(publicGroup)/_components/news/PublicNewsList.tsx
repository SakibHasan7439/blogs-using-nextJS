import { NewsCard } from "./NewsCard"

const PublicNewsList = () => {
    const result = {
        success: true,
        data: [
        {
            id: "4",
            title: "Global Football Championship Breaks Viewership Records",
            content:
            "The latest football championship attracted millions of viewers worldwide, setting new streaming and television audience records.",
            thumbnail: "https://picsum.photos/seed/news4/800/450",
            isFeature: false,
            isPremium: false,
            authorId: "author_004",
            tags: ["Sports", "Football", "World"],
            status: "published",
            createdAt: "2026-07-21T17:30:00Z",
            updatedAt: "2026-07-21T18:00:00Z",
        },
        {
            id: "5",
            title: "Scientists Discover Promising Treatment for Rare Disease",
            content:
            "Researchers announced encouraging clinical trial results for a new treatment targeting a rare genetic disorder, offering hope to thousands of patients.",
            thumbnail: "https://picsum.photos/seed/news5/800/450",
            isFeature: true,
            isPremium: false,
            authorId: "author_005",
            tags: ["Health", "Science", "Research"],
            status: "archived",
            createdAt: "2026-07-20T09:00:00Z",
            updatedAt: "2026-07-22T16:45:00Z",
        }
        ]
  }
  return (
    <div className="space-y-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {result.data.map((post) => (
                <NewsCard key={post.id} post={post} />
                ))
            }
        </div>
    </div>
  )
}

export default PublicNewsList
