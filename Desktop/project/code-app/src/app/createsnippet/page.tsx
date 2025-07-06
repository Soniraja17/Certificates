// "use server";
// import { Label } from "@/components/ui/label";
// import React from "react";
// import { redirect } from "next/navigation";
// import { Textarea } from "@/components/ui/textarea";
// import { Button } from "@/components/ui/button";
// import { prisma } from "@/lib/prisma";

// function createsnippet() {
//   async function createsnippets(formData: FormData) {
//     "use server";
//     const title = formData.get("tittle") as string;
//     const code = formData.get("code") as string;

//     const respond = await prisma.snippet.create({
//       data: {
//         tittle: title,
//         code: code,
//       },
//     });

//     redirect("/");
//   }
//   return (
//     <form action={createsnippets} className=" mt-10">
//       <div className="font-bold text-7xl ">Create New Snippet</div>
//       <div>
//         <Label className="font-bold text-4xl mt-4">Tittle</Label>
//         <input
//           className="border-2 w-full h-12"
//           type="text"
//           id="tittle"
//           name="tittle"
//         />
//       </div>{" "}
//       <div>
//         <Label className="font-bold text-4xl mt-12">Code</Label>
//         <Textarea className="h-99" id="code" name="code" />
//       </div>
//       <Button type="submit" className="mt-5 h-12 w-25">
//         Create
//       </Button>
//     </form>
//   );
// }

// export default createsnippet;
import { Label } from "@/components/ui/label";
import React from "react";
import { redirect } from "next/navigation";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";

function CreateSnippet() {
  async function createsnippets(formData: FormData) {
    "use server";
    const title = formData.get("title") as string;
    const code = formData.get("code") as string;

    const respond = await prisma.user.create({
      data: {
        title: title,
        code: code,
      },
    });
    console.log(respond)

    redirect("/");
  }

  return (
    <form action={createsnippets} className="mt-10">
      <div className="font-bold text-7xl">Create New Snippet</div>
      <div>
        <Label htmlFor="title" className="font-bold text-4xl mt-4">
          Title
        </Label>
        <input
          className="border-2 w-full h-12"
          type="text"
          id="title"
          name="title"
        />
      </div>
      <div>
        <Label htmlFor="code" className="font-bold text-4xl mt-12">
          Code
        </Label>
        <Textarea className="h-96" id="code" name="code" />
      </div>
      <Button type="submit" className="mt-5 h-12 w-25">
        Create
      </Button>
    </form>
  );
}

export default CreateSnippet;
