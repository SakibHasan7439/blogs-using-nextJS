import NewsCard from "./NewsCard";


export async function PremiumNewsList() {
    
    const result = {
        success: true,
        data:  [
            {
                id: "1",
                title: "AI Revolution Continues to Transform the Tech Industry",
                content:
                "Artificial Intelligence is reshaping industries worldwide, helping businesses automate repetitive tasks, improve decision-making, and create innovative products. Experts believe AI adoption will continue to accelerate over the next decade.",
                thumbnail: "https://picsum.photos/seed/news1/800/450",
                isFeature: true,
                isPremium: false,
                authorId: "author_001",
                tags: ["AI", "Technology", "Innovation"],
                status: "published",
                createdAt: "2026-07-24T08:30:00Z",
                updatedAt: "2026-07-24T09:15:00Z",
            },
            {
                id: "2",
                title: "Bangladesh Startup Ecosystem Sees Record Investment",
                content:
                "Local startups attracted record funding this year as investors showed growing confidence in fintech, healthtech, and logistics companies across Bangladesh.",
                thumbnail: "https://picsum.photos/seed/news2/800/450",
                isFeature: false,
                isPremium: true,
                authorId: "author_002",
                tags: ["Startup", "Bangladesh", "Business"],
                status: "published",
                createdAt: "2026-07-23T14:20:00Z",
                updatedAt: "2026-07-23T15:10:00Z",
            },
            {
                id: "3",
                title: "Climate Change Drives New Renewable Energy Projects",
                content:
                "Governments and private companies are increasing investments in solar and wind energy to reduce carbon emissions and meet future energy demands.",
                thumbnail: "https://picsum.photos/seed/news3/800/450",
                isFeature: true,
                isPremium: true,
                authorId: "author_003",
                tags: ["Climate", "Renewable Energy", "Environment"],
                status: "draft",
                createdAt: "2026-07-22T11:45:00Z",
                updatedAt: "2026-07-23T10:00:00Z",
            },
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
            },
            ]
        };

        if (!result.success) {
            throw new Error("Failed to fetch premium news list");
        }

    return (
        <div className="space-y-8">
            {result.data.map((post) => (
                <NewsCard key={post.id} post={post} />
                ))
            }
        </div>
    )
}