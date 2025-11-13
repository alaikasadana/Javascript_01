let fn=0;
let sn=1;

    console.log(fn);
        console.log(sn);
for(let i=1; i<=8; i++){
   let next = fn+sn;
    console.log(next);
    fn=sn;
    sn=next;
}