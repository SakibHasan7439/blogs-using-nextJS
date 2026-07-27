import React, { Suspense } from 'react'
import NewsSkeleton from '../_components/news/newsSkelaton'
import {PremiumNewsList} from '../_components/news/premiumNewsList'    
import { NewsSearchBar } from '../_components/news/NewsSearchbar'

const PremiumPage = async({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) => {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <NewsSearchBar />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-2xl font-semibold">Premium News</div>
            <p className="text-sm text-muted-foreground">
                Exclusive news for our subscribers.
            </p>
        </div>
        <Suspense fallback={<NewsSkeleton />}>
            <PremiumNewsList searchParams={searchParams} />
        </Suspense>
    </div>
  )
}

export default PremiumPage
