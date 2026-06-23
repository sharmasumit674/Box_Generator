let boxes = document.querySelector(".boxes");
let width = document.querySelector(".width");
let height = document.querySelector(".height");
let radius = document.querySelector(".border_radius");
let bgc = document.querySelector(".bgc");
let box_text = document.querySelector(".box-text");
let text_color = document.querySelector(".text-color");
let gap = document.querySelector(".gap");


const validateForm = () =>{
    let box = boxes.value;
    let wid = width.value;
    let hei = height.value;
    let rad = radius.value;
    let bg = bgc.value;
    let btext = box_text.value;
    let tcolor = text_color.value;
    let diff = gap.value;
    let hexPattern = /^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/

    if(box==="" || box<=0){
        alert("Enter valid box number");
        return;
    }
    if(wid==="" || wid<=0){
       alert("Enter valid width");
       return;
    }
    if(hei=="" || hei<=0){
        alert("Enter valid height");
        return;
    }
    if(rad==="" || rad <0){
        alert("Enter valid radius");
        return;
    }
    if(!hexPattern.test(bg)){
        alert("Enter valid bg-color");
        return;
    }
    if(btext===""){
        alert("Enter valid text");
        return;
    }
    if(!hexPattern.test(tcolor)){
        alert("Enter valid text-color");
        return;
    }

    if(diff==="" || diff<=0){
        alert("Enter valid radius");
        return;
    }

    return true;
}

const generateBox = (event)=>{
    event.preventDefault();
    
    let box = boxes.value;
    let wid = width.value;
    let hei = height.value;
    let rad = radius.value;
    let bg = bgc.value;
    let btext = box_text.value;
    let tcolor = text_color.value;
    let diff = gap.value; 

    let result = document.querySelector(".result");
    result.innerHTML = "";

    if(validateForm()){
        result.style.display = "flex";
        result.style.gap = diff + "px";
        result.style.flexWrap = "wrap"
        

        for(let i=1; i<=box; i++){
            let box = document.createElement("div");
            box.style.width = wid + "px"
            box.style.height = hei + "px"
            box.style.borderRadius = rad + "px"
            box.style.backgroundColor = bg
            box.innerText = btext
            box.style.color = tcolor
            box.style.display = "grid";
            box.style.placeItems = "center";

            result.appendChild(box)
            
        }
        
    }
    else{
        return;
    }


}