
// function types 

// regular 
// anonymous 
// arrow 
// callback
// higher order

const f1 = function (){
    console.log("anonymous");
}
f1();

const f2 = ()=>{
    console.log("arrow");
    return 1;
};
console.log(f2());

const f3 = (a , b) => a+b;
console.log(f3(5,6));

const alert = () => "emergency";
function sos(func){
    console.log("sos");
    console.log(func());
}

sos(alert);

const f4 = alert();
console.log(f4);


