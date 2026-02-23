function register(){

    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;
    
    if(!name||!email||!password){
    alert("Fill all fields");
    return;
    }
    
    const user={name,email,password};
    
    localStorage.setItem("user",JSON.stringify(user));
    
    alert("Registered successfully");
    
    window.location="login.html";
    }
    
    /* LOGIN */
    
    function login(){
    
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;
    
    const user=JSON.parse(localStorage.getItem("user"));
    
    if(!user){
    alert("No account found");
    return;
    }
    
    if(email===user.email && password===user.password){
    
    localStorage.setItem("loggedIn","true");
    
    alert("Login success");
    
    window.location="index.html";
    
    }else{
    alert("Invalid credentials");
    }
    
    }