// fetch()

// api = application programming interface
// url(html page) vs api_url(endpoint)(data)

fetch("http://fakestoreapi.com/products/")
.then((res)=>res.json())
.then((data)=>{data.forEach((d)=>{
    console.log(`${d.id}. ${d.price}`);
})})
.catch((error)=>{console.log("Error happened : ",error.message)})

// Promise 

// will return guaranteed future value 
// after resolve(success) or reject(failure).
// resolve , reject , pending 

let selva = new Promise((resolve , reject)=>{
    let girl_response = "not ok";
    if (girl_response == "ok"){
        resolve("Jumping");
    }else{
        reject("Crying");
    }
});

selva
.then((res)=>{console.log(res)})
.catch((err)=>{console.log(err)})