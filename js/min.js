// string method
//var y = X.indexOf("l")
//var y = X.length ;
//var y = X.slice() ;
//var y = X.toUpperCase();
//var y = X.toLowerCase();
//var X = "hello world!";
//console.log(y);
 function getvaild(){
    var user = document.getElementById("user").value;       
    var email = document.getElementById("email").value;       
    var pass = document.getElementById("pass").value;       
    var confirm = document.getElementById("confirm").value;       
    var result = document.getElementById("result");       
   result.setAttribute("class","alert alert-danger text-center");
    document.getElementById("submit-form").setAttribute("class","btn btn-danger btn-block");
    if(user=="" && email=="" && pass==""&& confirm == ""){
 result.innerHTML="Enter Data";
 return false;
   }else if (user.length<5|| user.length>15){
    result.innerHTML="Enter 5-15 character";
    return false 
 
   }else if (email.indexOf("@",2)==-1){
        result.innerHTML="Enter Vaild Email";
        return false;

   }else if (pass.length<8){
 result.innerHTML = "Week Password";

   }else if (pass != confirm){
    result.innerHTML = "Matched Password";
   return false
}else {
    return true;
}
 }



