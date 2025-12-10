function bmicalc() {
    const weight = document.getElementById("weight").value
    const height = document.getElementById("height").value
     
    const bmi = weight / (height * height)
   let result = ""
   if(bmi<18){
    result = " you are under weight"
   }else if (bmi>18 && bmi<25){
    result = " your weight is normal"
   } else {
    result = " you weight is too much"
   } 

} 
