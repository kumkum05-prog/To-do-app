console.log("To-Do App");

let todo=[];

let req= prompt("Please enter your request");


while(true){
    if(req=="quit"){
        console.log("quiting app")
        break;
    }

    if(req=="list"){
        console.log("-------------------")
        //print allitems in to do;
        for(let i=0;i<todo.length;i++){
            console.log(i,todo[i]);
        }
        console.log("-------------------")
        
    }

    else if(req=="add"){
        //add item in array
        
        let item =prompt("Please enter the task you want to add");
        todo.push(item);
        console.log(`${item} was added to the list`);
        
        

    }

    else if(req=="delete"){
        //delete the item from array
        
        item =prompt("Please enter the task you want to delete ");
        let index=todo.indexOf(item);
        todo.splice(index,1);
        console.log(`${item} was deleted successfully`);
        
        

        
    }
    else{
        console.log("Invalid request");
        console.log('use quit fo exit');
        
    }
    req= prompt("Please enter your request");
    
}
