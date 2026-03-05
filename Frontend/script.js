const api = "http://localhost:5000/products";


function isLoggedIn(){
  return !!localStorage.getItem("user");
}

async function loadProducts(){

  const res = await fetch(api);
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(p => {

    list.innerHTML += `
    
    <table class="table table-bordered mb-3">

    <tr>
    <td><b>Name</b></td>
    <td>${p.name}</td>
    </tr>

    <tr>
    <td><b>Price</b></td>
    <td>₹${p.price}</td>
    </tr>

    <tr>
    <td><b>Category</b></td>
    <td>${p.category}</td>
    </tr>

    <tr>
    <td><b>Updated</b></td>
    <td>${p.updatedAt ? new Date(p.updatedAt).toLocaleString() : "No update"}</td>
    </tr>

    <tr>
    <td colspan="2">

    ${isLoggedIn() ? `
      <button class="btn btn-warning btn-sm" onclick="editProduct('${p._id}')">Edit</button>
      <button class="btn btn-danger btn-sm" onclick="deleteProduct('${p._id}')">Delete</button>
    ` : ""}

    </td>
    </tr>

    </table>
    
    `;

  });

}


// EDIT
function editProduct(id){
  window.location.href = `edit.html?id=${id}`;
}


// DELETE
async function deleteProduct(id){

  await fetch(`${api}/${id}`,{
    method:"DELETE"
  });

  loadProducts();

}


// ADD PRODUCT
async function addProduct(){

  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const category = document.getElementById("category").value;

  const product = {name,price,category};

  await fetch(api,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify(product)
  });

  document.getElementById("name").value="";
  document.getElementById("price").value="";
  document.getElementById("category").value="";

  loadProducts();
}



function login(){

  const u=document.getElementById("username").value;
  const p=document.getElementById("password").value;

  if(u==="admin" && p==="1234"){

    localStorage.setItem("user","admin");

    document.getElementById("loginBox").style.display="none";
    document.getElementById("adminPanel").style.display="block";

  }else{

    alert("Wrong username or password");

  }

}



function logout(){

  localStorage.removeItem("user");

  document.getElementById("loginBox").style.display="block";
  document.getElementById("adminPanel").style.display="none";

}



if(localStorage.getItem("user")){

  document.getElementById("loginBox").style.display="none";
  document.getElementById("adminPanel").style.display="block";

}


loadProducts();