const f1=function(){
    console.log("anonymous function");
}
f1();
const f2=()=>{
    console.log("arrow function");
}
f2();
const f3=(a,b)=>a+b;
console.log(f3(10,20));
//callback function
const alert=()=>"emergency";
function sos(func){
console.log("sos function");
console.log(func());
}
//higher order function
sos(alert);