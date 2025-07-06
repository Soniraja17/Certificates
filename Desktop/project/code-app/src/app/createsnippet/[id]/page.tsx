import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import React from "react";
import { deletesnippet } from "@/app/actions/actions";


const details = async ({ params }: { params: Promise<{ id: string }> }) => {
  const id = parseInt((await params).id);
  const snippet = await prisma.user.findUnique({ where: { id: id } });
  console.log(snippet);
  if (!snippet) {
    return <div>not found</div>;
  }
  const deletea=deletesnippet.bind(null,snippet.id)
  return (
    <div>
      <div className="flex justify-between">
        <h1 className="font-bold text-4xl">{snippet.title}</h1>
        <div className="flex items-center justify-between gap-2 mx-2">
          <Link href={`/createsnippet/${snippet.id}/edit`}>
            <Button>Edit</Button>
          </Link>
          <form action={deletea}>
          <Button variant="destructive">Delete</Button>

          </form>

        </div>
      </div>
      <div className="border mt-5 h-100 ">{snippet.code}</div>
    </div>
  );
};

export default details;
