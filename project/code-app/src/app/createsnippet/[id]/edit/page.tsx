import React from 'react'
// import {Editorsnippet} from "@components/editor"
import Editorsnippet from '@/components/editor'
import { prisma } from '@/lib/prisma'

 



const edit = async ({params}:{params:Promise<{id:string}>}) => {
    const id= parseInt((await params).id)
    const snippet=await prisma.user.findUnique({
        where:{id:id}
    })

    

    if(!snippet) return(<h1>no found</h1>)
  return (
    <div>
       <Editorsnippet snippet={snippet}/>
    </div>
  )
}

export default edit