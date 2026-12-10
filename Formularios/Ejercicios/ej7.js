    let check = document.querySelectorAll("input[type='checkbox']");
    let sele = document.querySelector("select");

    let opt; let optText; 
    check.forEach(e => {
        e.addEventListener("change", (e) => {
            if(e.target.checked) {
                opt = document.createElement("option");
                opt.classList.add(e.target.value);
                optText = document.createTextNode(e.target.value);
                opt.appendChild(optText)
                sele.appendChild(opt);
                
            } else document.getElementsByClassName(e.target.value)[0].remove();
            
        })
    });