import React, { Suspense } from 'react'
import NewsSkeleton from '../_components/news/newsSkelaton'
import PublicNewsList from '../_components/news/PublicNewsList'    

const NewsPage = () => {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-2xl font-semibold">Public News</div>
            <p className="text-sm text-muted-foreground">
                gorib news for our regular users.
            </p>
        </div>
        <Suspense fallback={<NewsSkeleton />}>
            <PublicNewsList />
        </Suspense>
    </div>
  )
}

export default NewsPage
