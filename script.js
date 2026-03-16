let url = "http://localhost:3000/products"

let container = document.getElementById("data-list-wrapper")

function fetchData(){
fetch(url)
.then(res=>res.json())
.then(data=>displayData(data))
}

fetchData()

function displayData(data){

container.innerHTML=""

data.forEach(el=>{

let card=document.createElement("div")
card.className="card"

let img=document.createElement("img")
img.src=el.image

let title=document.createElement("h3")
title.innerText=el.title

let category=document.createElement("span")
category.className="category"
category.innerText=el.category

let founder=document.createElement("p")
founder.innerText="Founder: "+el.founder

let price=document.createElement("p")
price.className="price"
price.innerText="₹"+el.price


card.append(img,title,category,founder,price)

container.append(card)

})
}


// ADD
document.getElementById("add-pitch").addEventListener("click",()=>{

let obj={
title:document.getElementById("pitch-title").value,
image:document.getElementById("pitch-image").value,
category:document.getElementById("pitch-category").value,
founder:document.getElementById("pitch-founder").value,
price:document.getElementById("pitch-price").value
}

fetch(url,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(obj)
})
.then(()=>fetchData())

})


// UPDATE
document.getElementById("update-pitch").addEventListener("click",()=>{

let id=document.getElementById("update-pitch-id").value

let obj={
title:document.getElementById("update-pitch-title").value,
image:document.getElementById("update-pitch-image").value,
category:document.getElementById("update-pitch-category").value,
founder:document.getElementById("update-pitch-founder").value,
price:document.getElementById("update-pitch-price").value
}

fetch(`${url}/${id}`,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(obj)
})
.then(()=>fetchData())

})


// UPDATE PRICE
document.getElementById("update-price-pitch").addEventListener("click",()=>{

let id=document.getElementById("update-price-pitch-id").value
let price=document.getElementById("update-price-pitch-price").value

fetch(`${url}/${id}`,{
method:"PATCH",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({price})
})
.then(()=>fetchData())

})


// SORT
document.getElementById("sort-low").addEventListener("click",()=>{

fetch(`${url}?_sort=price&_order=asc`)
.then(res=>res.json())
.then(data=>displayData(data))

})

document.getElementById("sort-high").addEventListener("click",()=>{

fetch(`${url}?_sort=price&_order=desc`)
.then(res=>res.json())
.then(data=>displayData(data))

})


// FILTER
document.getElementById("filter-Food").addEventListener("click",()=>{

fetch(`${url}?category=Food`)
.then(res=>res.json())
.then(data=>displayData(data))

})

document.getElementById("filter-Electronics").addEventListener("click",()=>{

fetch(`${url}?category=Electronics`)
.then(res=>res.json())
.then(data=>displayData(data))

})

document.getElementById("filter-Personal").addEventListener("click",()=>{

fetch(`${url}?category=Personal Care`)
.then(res=>res.json())
.then(data=>displayData(data))

})


// SEARCH
document.getElementById("search-btn").addEventListener("click",()=>{

let type=document.getElementById("search-by-select").value
let value=document.getElementById("search-by-input").value

fetch(`${url}?${type}_like=${value}`)
.then(res=>res.json())
.then(data=>displayData(data))

})