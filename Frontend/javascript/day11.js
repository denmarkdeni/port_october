
// do while 

let i = 1;
do{
    console.log(i);
    i++;
}
while(i <= 10);

// switch case

let status_code = 301;

switch(status_code){
    case 200: console.log("ok");break;
    case 301: console.log("path changed permanently");break;
    case 401: console.log("unauthorised");break;
    case 404: console.log("not found");break;
    case 500: console.log("server error");break;
    default: console.log("status code is invalid");
}

