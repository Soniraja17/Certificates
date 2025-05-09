import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client/edge';
import { withAccelerate } from '@prisma/extension-accelerate';

const app = new Hono()

app.post('/api/v1/signup',async (c) => {
  const body=await c.req.json();
  const prismaclient= new PrismaClient({
    //@ts-ignore
    datasourceUrl:c.env.DATABASE_URL
  }).$extends(withAccelerate());
  await prismaclient.usertable.create({
    data: {
      username: body.username,
      email: body.email,
      password: body.password

    }

  })

  
  // const body= await c.req.json();
  // console.log(body)
  // console.log(c.req.header("Authorization"))
  // console.log(c.req.query("userId"))
  return c.json({
    message:"User is soni",
    
  })
})

app.post('/api/v1/signin', (c) => {
  return c.text('Hello Hono!')
})

app.get('/api/v1/todo', (c) => {
  return c.text('Hello Hono!')
})

app.get('/api/v1/todo', (c) => {
  return c.text('Hello Hono!')
})

export default app
