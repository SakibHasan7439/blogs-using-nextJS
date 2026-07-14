import Link from "next/link";
import LikeButton from "./ui/likeButton";

export default function Home() {
  return (
    <div>
        <h2>Next js blog application</h2>
        <Link href={"/blogs/authors"}>Blogs</Link>
        <LikeButton likes={2}/>
    </div>
  );
}
