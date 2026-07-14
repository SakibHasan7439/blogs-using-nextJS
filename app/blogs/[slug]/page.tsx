import DislikeButton from '@/app/ui/dislikeButton';
import React from 'react'

const BlogSlugPage = async ({ params } : {
  params: Promise<{ slug: string }>
}) => {

  const { slug } = await params;
  return (
    <div>
      BlogSlugPage : {slug}

      <DislikeButton blogSlug={slug} />
    </div>
  )
}

export default BlogSlugPage
