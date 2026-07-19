import { Button } from "@/components/ui/button";
import { getMe } from "@/service/getMe";

export default async function HomePage() {
  const user = await getMe();
  console.log("user", user);
  return (
    <div>
        <h2>Next js blog application</h2>
        <Button>Want to visit ?</Button>
    </div>
  );
}
