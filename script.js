const headers = document.querySelectorAll(".accordion-header");
const checkboxes = document.querySelectorAll("input[type=checkbox]");

headers.forEach(header=>{
  header.onclick=()=>{
    const body=header.nextElementSibling;
    body.style.display = body.style.display==="block"?"none":"block";
  }
});

checkboxes.forEach(box=>{
  box.onchange=calculate;
});

function calculate(){
  let denda=0, penjara=0, impound=0;
  checkboxes.forEach(box=>{
    if(box.checked){
      denda+=Number(box.dataset.denda);
      penjara+=Number(box.dataset.penjara);
      impound+=Number(box.dataset.impound);
    }
  });
  document.getElementById("denda").innerText="$"+denda;
  document.getElementById("penjara").innerText=penjara;
  document.getElementById("impound").innerText=impound;
}

function resetAll(){
  checkboxes.forEach(box=>box.checked=false);
  calculate();
}