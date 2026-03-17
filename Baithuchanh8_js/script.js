let products = []

let newId = document.getElementById('product-code');
let newName = document.getElementById('product-name');
let newPrice = document.getElementById('product-price');

function addProduct() {
    let newProduct = {
        id: newId.value,
        name: newName.value.trim(),
        price: newPrice.value,
    }
    newProduct = products.push();
    
}