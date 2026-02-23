function toggleProfile(){
    const box=document.getElementById("profileDropdown");
    box.style.display=box.style.display==="block"?"none":"block";
    }
    
    function showSection(id){
    
    document.querySelectorAll(".page").forEach(p=>{
    p.style.display="none";
    });
    
    document.getElementById(id).style.display="block";
    }
    
    function logout(){
    localStorage.removeItem("loggedIn");
    window.location="index.html";
    }
    
    /* ADD JOB */
    
    function addJob(){
    
    let jobs=JSON.parse(localStorage.getItem("jobs"))||[];
    
    const title=document.getElementById("title").value;
    const location=document.getElementById("location").value;
    const exp=document.getElementById("exp").value;
    
    jobs.push({title,location,exp});
    localStorage.setItem("jobs",JSON.stringify(jobs));
    
    alert("Job Added");
    }