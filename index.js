//import json server library
const jsonServer=require('json-server')


//create a server instance
const rBuilderServer=jsonServer.create()

// tell json server to use db-json as its data sourse 
const router=jsonServer.router('db.json')

// add usefull middlewares -cors,logging etc
const middleware=jsonServer.defaults()

rBuilderServer.use(router)
rBuilderServer.use(middleware)

const PORT=process.env.PORT ||3000

rBuilderServer.listen(PORT,()=>{
    console.log(`rbserver running at port ${PORT} and waiting for client request`);
    
})