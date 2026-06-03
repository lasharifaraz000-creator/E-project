// Sample Products

const products = [

{
name:"Haier Refrigerator",
brand:"Haier",
price:"$700",
category:"Refrigerator",
image:"https://via.placeholder.com/300x200"
},

{
name:"Samsung Washer",
brand:"Samsung",
price:"$550",
category:"Washing Machine",
image:"https://via.placeholder.com/300x200"
},

{
name:"LG Air Conditioner",
brand:"LG",
price:"$900",
category:"Air Conditioner",
image:"https://via.placeholder.com/300x200"
},

{
name:"Whirlpool Dryer",
brand:"Whirlpool",
price:"$650",
category:"Dryer",
image:"https://via.placeholder.com/300x200"
},

{
name:"Panasonic Microwave",
brand:"Panasonic",
price:"$200",
category:"Microwave Oven",
image:"https://via.placeholder.com/300x200"
}

];

const brandContainer =
document.getElementById("brandProducts");

if(brandContainer){

showProducts(products);

document
.getElementById("brandSelect")
.addEventListener("change", function(){

let selected = this.value;

if(selected === "all"){
showProducts(products);
}
else{
let filtered =
products.filter(
product => product.brand === selected
);

showProducts(filtered);
}

});

}

function showProducts(items){

if(!brandContainer) return;

brandContainer.innerHTML = "";

items.forEach(product => {

brandContainer.innerHTML += `
<div class="col-md-4">

<div class="card mb-3">

<img src="${product.image}" class="card-img-top">

<div class="card-body">

<h5>${product.name}</h5>

<p>${product.category}</p>

<p>${product.price}</p>

<button class="btn btn-primary">
View Details
</button>

</div>

</div>

</div>
`;

});

}