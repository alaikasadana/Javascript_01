// HTTP Methods = get , post , delete , put , patch
// get = access , post = insert , delete = delete , put/patch = edit 

// fetch(url , method)
// async and sync 
//  async await 

// promise      (three states of promise)
    // ->reject 
    // ->pending
    // ->fulfill
// promise is handle in this way 
// .then()fulfill  .catch()-pending , reject

async function access(){
      let data = await fetch('https://jsonplaceholder.typicode.com/comments')
      let res = await data.json();
      console.log(res);
      }

access()


let result = document.querySelector('#hello')
let show = res.map((x)=>{

})