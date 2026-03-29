// Part B: Product Data
let productCatalog = [
    {id:1, name:"Laptop", description:"High performance laptop", price:1200, category:"electronics", image:"images/laptop.jpg"},
    {id:2, name:"Smartphone", description:"Latest model smartphone", price:800, category:"electronics", image:"images/smartphone.jpg"},
    {id:3, name:"T-Shirt", description:"Cotton t-shirt", price:20, category:"clothing", image:"images/tshirt.jpg"},
    {id:4, name:"Jeans", description:"Denim jeans", price:40, category:"clothing", image:"images/jeans.jpg"},
    {id:5, name:"Book", description:"JavaScript guide", price:30, category:"books", image:"images/book.jpg"}
];

// Part C: Display Functions
function createProductCard(product){
    return `
    <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p class="price">$${product.price}</p>
        <p>Category: ${product.category}</p>
    </div>`;
}

function displayProducts(products){
    const grid = document.getElementById("product-grid");
    grid.innerHTML = "";  // Clear previous products

    products.forEach(p => {
        const cardHTML = createProductCard(p);
        // Append the card directly
        grid.innerHTML += cardHTML;
    });

    document.getElementById("resultsCount").textContent = `Results: ${products.length}`;
}

// Initial display
displayProducts(productCatalog);

// Part D: Search & Filter
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const clearFilters = document.getElementById("clearFilters");

function filterProducts(){
    let searchTerm = searchInput.value.toLowerCase();
    let category = categoryFilter.value;

    let filtered = productCatalog.filter(p => {
        let matchesSearch = p.name.toLowerCase().includes(searchTerm) || p.description.toLowerCase().includes(searchTerm);
        let matchesCategory = category === "all" || p.category === category;
        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}



searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
clearFilters.addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "all";
    displayProducts(productCatalog);
});