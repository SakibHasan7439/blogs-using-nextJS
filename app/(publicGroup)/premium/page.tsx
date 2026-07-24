import React, { Suspense } from 'react'
import NewsSkeleton from '../_components/news/newsSkelaton'
import {PremiumNewsList} from '../_components/news/premiumNewsList'    

const PremiumPage = () => {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-2xl font-semibold">Premium News</div>
            <p className="text-sm text-muted-foreground">
                Exclusive news for our subscribers.
            </p>
        </div>
        <Suspense fallback={<NewsSkeleton />}>
            <PremiumNewsList />
        </Suspense>
    </div>
  )
}

export default PremiumPage
