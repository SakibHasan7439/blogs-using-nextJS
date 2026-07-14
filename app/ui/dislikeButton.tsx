"use client"
import React from 'react'

const DislikeButton = ({ blogSlug }: { blogSlug: string }) => {
  return (
    <button onClick={() => {
        console.log("Dislike button clicked", blogSlug)
    }}>
      Dislike - {blogSlug}
    </button>
  )
}

export default DislikeButton
