let tam = document.getElementById("tam")
let eng = document.getElementById("eng")
let mat = document.getElementById("mat")
let sci = document.getElementById("sci")
let soc = document.getElementById("soc")

function showForm() {
  const formSection = document.getElementById("data");
  formSection.style.display = "flex";
  formSection.scrollIntoView({ behavior: "smooth" });
}
function closeForm(){
  const formSection = document.getElementById("data");
  formSection.style.display = "none";
}

function PromptCheck(){
  let confirmation =window.prompt("Are you ready to check with Prompt(say yes or no)","yes");
  if(confirmation == "yes"){
    let mark1 =window.prompt("Enter your 'Tamil mark'");
    let mark2 =window.prompt("Enter your 'English mark'");
    let mark3 =window.prompt("Enter your 'Maths mark'");
    let mark4 =window.prompt("Enter your 'Science mark'");
    let mark5 =window.prompt("Enter your 'Social mark'");
    let add =Number(mark1)  + Number(mark2)  + Number(mark3)  + Number(mark4)  + Number(mark5) 
    let avrg = add/5;
    let grd;
    if(mark1 <= 100 && mark2 <= 100 && mark3 <= 100 && mark4 <= 100 && mark5 <= 100){
      if(avrg >= 90){
        grd = "A+";
        console.log(" your Grade is A+")
      }else if(avrg >=80 && avrg <=89){
        grd = "A";
        console.log(" your Grade is A")
      }
      else if(avrg >=70 && avrg <=79){
        grd = "B";
        console.log(" your Grade is B")
      }
      else if(avrg >=60 && avrg <=69){
        grd = "C";
        console.log(" your Grade is C")
      }
      else if(avrg >=50 && avrg <=59){
        grd = "D";
        console.log(" your Grade is D")
      }else{
        grd = "F";
        console.log(" your Grade is F")
      }
      window.alert(`Total Mark : ${add} \n Average Total : ${avrg} \n Your Grade is ${grd}`);
    }else{
      alert("Enter your input between 0 to  100")
    }
    
  }else{
    window.alert("Ok, We will check it Later, Have a nice day!" );
  }
 
 
}

function CheckGrade(){
  if(Number(tam.value) != " " && Number(eng.value) != " " && Number(mat.value) != " " && Number(sci.value) != " " && Number(soc.value) ){

    if(tam.value<=100 && eng.value<=100 && mat.value<=100 && sci.value<=100 && soc.value<=100){

      let total =Number(tam.value) + Number(eng.value) + Number(mat.value) + Number(sci.value) + Number(soc.value)  ;
      document.getElementById("total").value = "Total Mark:" + total;
      console.log(total)
      let avg = total/5
      console.log(avg);
      let grad;
      if(avg >= 90){
        grad = "A+";
        console.log(" your Grade is A+")
      }else if(avg >=80 && avg <=89){
        grad = "A";
        console.log(" your Grade is A")
      }
      else if(avg >=70 && avg <=79){
        grad = "B";
        console.log(" your Grade is B")
      }
      else if(avg >=60 && avg <=69){
        grad = "C";
        console.log(" your Grade is C")
      }
      else if(avg >=50 && avg <=59){
        grad = "D";
        console.log(" your Grade is D")
      }else{
        grad = "F";
        console.log(" your Grade is F")
      }
      document.getElementById("total").innerText = "Total Mark : " + total;
      document.getElementById("average").innerText = " Average Total : " + avg;
      document.getElementById("grd").innerText = "Your Grade is " + grad;
    }else{
      alert("Enter your input between 0 to  100")
    }
   
  }
  else{
    alert("Check Your Inputs")
  }
}

function ResetValue(){
  document.getElementById("tam").value =null;
  document.getElementById("eng").value =null;
  document.getElementById("mat").value =null;
  document.getElementById("sci").value =null;
  document.getElementById("soc").value =null;
  document.getElementById("total").innerText = " ";
  document.getElementById("average").innerText = " ";
  document.getElementById("grd").innerText = " ";
}