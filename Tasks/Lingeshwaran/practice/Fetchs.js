fetch("https://fakestoreapi.com/products")
.then((response) => response.json())
.then((data) => {
    console.log(data);
})
.catch((error) => {
    console.error("Error fetching data:", error);
}   )
 let selva=new Promise((resolve,reject)=>{
    let girl_response="ok";
    if(girl_response==="ok"){
        resolve("Jumping...");
    }
        else{
            reject("Crying...")
        }});
        selva.then((res)=>{console.log(res)})
        .catch((err)=>{console.log("Response="+err)})