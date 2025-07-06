"use server"

import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"

// import {prisma} from "@lib/prisma"

// export const savesnippet=async(id:number,code:string)=>{
//     const snippet= await prisma.user.update({
//         where:{
//             id:id,
//         }
//         data:{
//             code:code
//         }
//     });

// }
export const savesnippet= async(id:number,code:string)=>{
    await prisma.user.update({
        where:{
            id:id
        },
        data:{
            code:code 
        }
    })
    redirect(`/createsnippet/${id}`)
}

export const deletesnippet=async(id:number)=>{
    await prisma.user.delete({
        where:{
            id:id
        }
    })
    redirect("/")
}