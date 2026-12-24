//fetch
fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {data.forEach(product => {
    console.log(product.title);
    console.log(`Price: $${product.price}`);
  })})
  .catch(error => console.error('Error fetching data:', error));
    
    let selva = new Promise((resolve, reject) => {
        let girl_response="Yes";
        if(girl_response==="Yes"){
            resolve("Selva will marry the girl");
        } else {
            reject("Selva will not marry the girl");
        }
    });
    selva
    .then((result) => {
        console.log(result);
    })
    .then((result) => {
        console.log("Selva is happy");
    })