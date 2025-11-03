let a=10,b=20;
let op="sub";
function calculator(a,b,op){
    if(typeof a==="number" && typeof b==="number"){ 
        try{
            switch(op){
                case "add":
                    console.log(a+b);
                    break;
                case "sub":
                    console.log(a-b);
                    break;  
                case "mul":
                    console.log(a*b);
                    break; 
                case "div":
                    console.log(a/b);
                    break;
                case "mod":
                    console.log(a%b);
                    break;
            }
        }catch(e){
            console.log("Error: ",e.message);
        }
    }
    else
        console.log("Invalid input");
}
calculator(a,b,op);