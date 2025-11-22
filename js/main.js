

// Array ===> متغير بيحمل اكتر من قيمه 

// var names = ["sayed","ali","mahmoud",true,25]; 

// console.log(typeof names);  // object 

// var person  = {
//     firstName :"fares",
//     lastName : "ali",
//     color : "black",
//     salary : 3000,
//     isAdmin : true
// } 
// console.log( typeof person);

// var x=null;
// console.log(x);

//======================================


// function ===> block of statment 

// function getData (fname ="dina",color="yellow") {
//     console.log("My Name is" + fname + "And My color is" + color);
// }
// getData("ahmed","black");    
// getData("abdo","red");    
// getData();    
// getData("3of","green");  

// =========================================
// =========================================

// if statment 

// var  x = prompt("what is the price?");

// if(x>20){
//     alert("expensive");
// }else if (x==20) {
//     alert("cool");
// }else if(x<20){
//     alert("cheap");
// }else{
//     alert("Not A Number");
// }

//======================================
//======================================
//======================================

function convertDollar(){
    var dollar  = document.getElementById('dollar').value;
    var result = document.getElementById("result");

    if(dollar==""){
        result.innerHTML = "Enter Data";
        return false;
    }else if (isNaN(dollar)){
        result.innerHTML = "Enter Number Not Text";
        return false;
    }else if (dollar<0){
        result.innerHTML = "Enter Postive Number";
        return false;

    }else if (dollar==0){
        result.innerHTML = "Enter Number Than Zero";
        return false;
    }else{
        result.innerHTML = dollar*50 + "Egyption Bound";
        return false;
    }

}










    
    




