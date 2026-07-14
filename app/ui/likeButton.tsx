'use client'
 
export default function LikeButton({ }: { likes: number }) {
  return <button onClick={() => {
    console.log("Button clicked")
  }}>Like</button>
}