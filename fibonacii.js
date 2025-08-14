let n=10;
let a=0,b=1;
for(let i=3;i<=n;i++)
{
    let fib=a+b;
    console.log(fib);
    a=b;
    b=fib;
}
