<script>
let a = document.querySelectorAll(".btn");
for(let i=0;i<a.length;i++){
    a[i].addEventListener("click",function(){
        this.style.background="#28a745";
        this.style.color="white";
        this.style.boxShadow="0 0 10px #28a745";
    });
    a[i].addEventListener("mouseover",function(){
        this.style.transform="scale(1.05)";
    });
    a[i].addEventListener("mouseout",function(){
        this.style.transform="scale(1)";
    });
}

let b = document.querySelectorAll(".feature-card");
for(let i=0;i<b.length;i++){
    b[i].addEventListener("mouseover",function(){
        this.style.background="#f0f8ff";
        this.style.borderRadius="10px";
        this.style.boxShadow="0 0 12px rgba(0,0,0,0.2)";
        this.style.transform="translateY(-5px)";
    });
    b[i].addEventListener("mouseout",function(){
        this.style.background="white";
        this.style.boxShadow="none";
        this.style.transform="translateY(0)";
    });
}

let c = document.querySelectorAll(".service-card");
for(let i=0;i<c.length;i++){
    c[i].addEventListener("mousedown",function(){
        this.style.transform="scale(0.95)";
        this.style.background="#e6e6e6";
    });
    c[i].addEventListener("mouseup",function(){
        this.style.transform="scale(1)";
        this.style.background="white";
    });
    c[i].addEventListener("mouseover",function(){
        this.style.boxShadow="0 0 15px rgba(0,0,0,0.25)";
    });
    c[i].addEventListener("mouseout",function(){
        this.style.boxShadow="none";
    });
}

let d = document.querySelectorAll("a");
for(let i=0;i<d.length;i++){
    d[i].addEventListener("mouseover",function(){
        this.style.color="#0077ff";
    });
    d[i].addEventListener("mouseout",function(){
        this.style.color="";
    });
}

let e = document.querySelectorAll(".contact-item");
for(let i=0;i<e.length;i++){
    e[i].addEventListener("mouseover",function(){
        this.style.background="#fafafa";
        this.style.padding="10px";
        this.style.borderRadius="8px";
    });
    e[i].addEventListener("mouseout",function(){
        this.style.background="";
        this.style.padding="";
        this.style.borderRadius="";
    });
}

let f = document.querySelectorAll(".nav-links li a");
for(let i=0;i<f.length;i++){
    f[i].addEventListener("mousedown",function(){
        this.style.opacity="0.5";
    });
    f[i].addEventListener("mouseup",function(){
        this.style.opacity="1";
    });
}

</script>
