import { Button } from "@/components/ui/button";
 
import Link from "next/link";
import { prisma } from "@/lib/prisma";
export const dynamic="force-dynamic"

export default async function Home() {
  const snippet = await prisma.user.findMany();
  console.log(snippet);

  return (
    <div>
      <div className="text-7xl pt-10 ml-23 font-bold">Home</div>
      <div className="flex item-centre justify-between mx-23 pt-18">
        <div className="font-bold text-4xl mt-2">Snippet</div>
        <Link href="/createsnippet">
          <Button className="mt-5 h-12 w-25">New</Button>
        </Link>
      </div>
      {snippet.map((snippet) => (
        <div  key={snippet.id} className=" flex w-full item-centre justify-between font-bold text-4xl mt-4">
          <h1 className="pt-3"  >
            {snippet.title}
          </h1>
          <Link href={`/createsnippet/${snippet.id}`}>
            <Button className="mr-3 mt-5 h-12 w-25">view</Button>
            <Button variant="destructive" className="mt-5 h-12 w-25 ">
              Delete
            </Button>
          </Link>
          
        </div>
      ))}
    </div>
  );
}
