// function ka sentex 

// function ko call bhi karna padta hai bina call kiye output show nhi hota 

function ashu()
{
    // code
    console.log("my name is ashu");

}

 ashu()   // function call

 function bittu ()
 {
    console.log("hello bittu")

 }

 function vinne(){
    console.log("hii vinne")
 }

 vinne()
 bittu()  

//  yha pahele vinne call honga dosen't matter ki function pahele kaunsa bnaya matter is ki call pahle  kaunsa kiya hai 




     var username =   prompt("what is your name")

     alert( "your name is " + username)    // alert warning output show


     var firstname = prompt("what is your first name ")
     var secondname = prompt("what is your 2nd name ")

    alert(firstname)
    alert(secondname)
 
     
var a = prompt("enter num one")
var b = prompt(" enter num two")
alert(a+b)

// string ko number me convert karti hai 

// parseInt , parseFloat , number 
// tabhi ans aayenga  varna string me hi ans aayenga 

// for example ==>

function kuchhbhi(){
        
var a = parseInt(prompt("enter num one"))
var b = parseInt( prompt("enter num two"))
alert(a+b)
}

kuchhbhi()





                //    ==================  if else syntex  ======================


function bansal(){

if (condition){

   // on tru code will run 
}

else if (condition){

    //this will run after 1st if
}
else{

    //on false code will run
}

}

function age(){

    var age = prompt("enter your age")
    console.log(age)

    if(age>=18){
        console.log("you can vote ")
    }
    else{
        console.log("you cant vot")
    }
}

age()

function num(){
    var a = prompt("enter num")
    
    if(a%2==0){
       alert ("show even num")

    }
    else{
        alert("show odd num")
    }
}
num()




