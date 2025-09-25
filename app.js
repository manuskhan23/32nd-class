// function abc(m,p){ //parameter
//     document.write("hello<br>")
//     document.write(m*p)
// }
// abc(20,30)//argument
// function sum(m,t){
// var add = m+t
// return add;
// }
// var sss=sum(2,10)
// document.write(sss)
// function mul(name){
//     var exp="hello my name is "+name
//     return exp;
// } 
// var result=mul("faraz")
// document.write(result)
// function sub(massage){
//     document.write(massage)
// }
// sub("hello world")
// function multiplication(table,range){
//     for(var i=1;i<=range;i++){
//         var result=table*i
//         document.write(table+" x "+i+" = "+result+"<br>")
//     }
//     // while loop
//     var i=1
//     while(i<=range){
//         var result=table*i
//         document.write(table+" x "+i+" = "+result+"<br>")
//         i++
//     }
//     var i=1
//     do{
//         var result=table*i
//         document.write(table+" x "+i+" = "+result+"<br>")
//         i++
//     }while(i<=range)
// }
// multiplication(+prompt("enter table"),+prompt("enter range"))
// swithch statement
var day=+prompt("enter your city")
switch(day){
    case "karachi";
    document.write("city of lights")
    br
    case "lahore";
    document.write("city of gardens")
    break
    case "islamabad";
    document.write("capital of pakistan")
    break 
    default;
    document.write("enter valid city")
}
function ccd{
    Swal.fire({
  title: "Good job!",
  text: "You clicked the button!",
  icon: "success"
});
}