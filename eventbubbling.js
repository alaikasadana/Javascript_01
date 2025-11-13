 document.querySelector(".outer").addEventListener("click", display);

    function display(event){
      if(event.target.classList.contains("outer")){
        console.log("grandfather");
      }
      else if(event.target.classList.contains("middle")){
        console.log("father");
      }
      else if(event.target.classList.contains("inner")){
        console.log("son");
      }}