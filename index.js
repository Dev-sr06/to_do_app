const topdiv=document.querySelector("#topdiv");
      let count=0;
      const todos=[];

     function Add_todo(){
      const inputel=document.querySelector("#inp");

     if(inputel.value.trim()!=="") {
           todos.push({
           id:count,
           title:inputel.value,
        })

        count++;
        inputel.value=" ";
        render();
     }else alert("please add some todo first");
     
    
     }

      function delete_todo(id){
          
        for(let i=0;i<todos.length;i++){
           if(todos[i].id==id){
              todos[i].id=-1;
              break;
           }
        }

        render();
      }

       function edit_todo(id,title,i){
           const inputel=document.querySelector("#inp");
           inputel.focus();
           inputel.value=title;
           
          const editbtn=document.querySelector("#edit");
          editbtn.addEventListener("click",()=>{
              if(inputel.value.trim()!==""){
                todos[i].title=inputel.value;
             render();}
          })

         
       }

     function render(){
        
        topdiv.innerHTML=" ";
          
      for(let i=0;i<todos.length;i++){
          if(todos[i].id!=-1){
          const newdiv=document.createElement("div");
          const spanel=document.createElement("span");
          const editbtn=document.createElement("button");
          const delbtn=document.createElement("button");

          delbtn.addEventListener("click",()=>delete_todo(todos[i].id));
          editbtn.addEventListener("click",()=>edit_todo(todos[i].id,todos[i].title,i));
          
          spanel.innerHTML=todos[i].title;
          delbtn.innerHTML="Delete";
          editbtn.innerHTML="Edit";

          
          newdiv.appendChild(spanel);;
          newdiv.appendChild(delbtn);
          newdiv.appendChild(editbtn);

          topdiv.append(newdiv);
          }
      }
     }
      