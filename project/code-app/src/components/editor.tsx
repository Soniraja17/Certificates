"use client";
import React from "react";
import { Editor } from "@monaco-editor/react";
import { useState } from "react";
import type { User } from "@prisma/client";
import { Button } from "@/components/ui/button";
// import {savesnippet} from "@/actions"
import { savesnippet } from "@/app/actions/actions";


const Editorsnippet = ({ snippet }: { snippet: User }) => {
  const [code, setcode] = useState(snippet.code);
  const changeEvent=(value:string="")=>{
    setcode(value);

  }

  const save= savesnippet.bind(null,snippet.id,code)
  return (
    <div>
      <form action={save} className="flex items-center justify-between gap-2">
        <h1 className="font-bold text-4xl">Your code editor</h1>

        <Button type="submit"> save</Button>
      </form>
      <Editor
        className="mt-5 "
        height="60vh"
        defaultLanguage="javascript"
        defaultValue={code}
        theme="vs-dark"
        onChange={changeEvent}
      />
    </div>
  );
};

export default Editorsnippet;
