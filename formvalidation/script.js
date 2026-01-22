const fname=document.getElementById("fname")
const lname=document.getElementById("lname")
const email=document.getElementById("email")
const password=document.getElementById("password")
const phonenumber=document.getElementById("phonenumber")
const submit=document.getElementById("submit")
const reset=document.getElementById("reset")
submit.addEventListener("click",()=>{
    let f=fname.value
    if(!(f.length>3 &&f.length<=20))
    {
        alert("Invalid firstname")
    }
     let l=lname.value
    if(!(l.length>3 &&l.length<=20))
    {
        alert("Invalid lname")
    }
    let emailT=email.value
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!(emailRegex.test(emailT)))
    {
        alert("Email is not correct")
    }
    let phoneT=phonenumber.value
    const phonenumberR=/^[6-9]\d{9}$/
    if(!(phonenumberR.test(phoneT)))
    {
        alert("Phone number is not correct")
    }
    let passwordT=password.value
    const passwordR=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    if(!(passwordR.test(passwordT)))
    {
        alert("Invalid Password")
    }
  




})
reset.addEventListener("click",()=>{
    fname.value=""
    lname.value=""
    email.value=""
    password.value=""
    phonenumber.value=""
})