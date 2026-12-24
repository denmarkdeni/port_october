for(let i=10;i<=20;i++){
    console.log("22 *"+i+"="+22*i);
}
for(let i=20;i>=10;i--){
    console.log(`22 * ${i} = ${22 * i}`);
}
for(let i=10;i>=1;i--){
    console.log(i);
}
let sum=0;
for(let i=1;i<=50;i++){
    if(i%2==0){
        sum+=i;
    }
}
console.log("Sum of even numbers from 1 to 50:", sum);