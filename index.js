const btn = document.querySelector("#addButton");
const input = document.querySelector("#input");
const list = document.querySelector("#itemList");

btn.addEventListener("click", function(){
if(input.value === ""){
    alert("Please enter an item.");
}else{
  const li = document.createElement("li");
    const newButton = document.createElement("button");
    newButton.textContent = "Remove";
    li.textContent = input.value;
    li.appendChild(newButton);
    list.appendChild(li);
    input.value = "";
    newButton.addEventListener("click", function(){
        list.removeChild(li);
    })
}

})