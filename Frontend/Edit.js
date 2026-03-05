const api = "http://localhost:5000/products";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");



async function loadProduct() {
  const res = await fetch(api);
  const data = await res.json();

  const product = data.find(p => p._id === id);

  if (!product) {
    alert("Product not found");
    return;
  }

  document.getElementById("name").value = product.name;
  document.getElementById("price").value = product.price;
  document.getElementById("category").value = product.category;
}



async function updateProduct() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const category = document.getElementById("category").value;

  await fetch(`${api}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price, category })
  });

  alert("Product Updated");

  window.location.href = "index.html";
}


loadProduct();