// Product Data Variables
var productInputName = document.getElementById("productName");
var productInputPrice = document.getElementById("productPrice");
var productInputCate = document.getElementById("productCategory");
var productInputDesc = document.getElementById("productDescription");
var proData = document.getElementById("showData");

//Save Local Storage
var productList;
if (localStorage.product != null ) {
    productList = JSON.parse(localStorage.product);
} else {
    productList = [];
}

// ================== Create Product ==================
function createProduct(){
    var newProducts = {
      productName: productInputName.value,
      productPrice: productInputPrice.value,
      productCate: productInputCate.value,
      productDesc: productInputDesc.value,
      productImg: "/imgs/two-1.webp",
    };
    productList.push(newProducts);
    //Save Local Storage
    localStorage.setItem("product", JSON.stringify(productList));
    clearData();
    displayData();
    console.log(productList);

};
// ================== Clear Inputs ==================
function clearData() {
  productInputName.value = "";
  productInputPrice.value = "";  
  productInputCate.value = "";  
  productInputDesc.value = "";  
};
// ================== Display Products ==================
function displayData() {
    var box = "";
    for (var i = 0; i < productList.length; i++) {
           box += `    <div class="card col-md-6 shadow" style="width: 16rem;">
            <img src="/imgs/two-1.webp"  id="productImg"class="card-img-top" alt="ProductTitle">
            <div class="card-body">
                <h5 class="card-title">Product Name</h5>
                <p class="card-text">Name: ${productList[i].productName}</p>
                <p class="card-text">Price: ${productList[i].productPrice}</p>
                <p class="card-text">Category: ${productList[i].productCate}</p>
                <p class="card-text">Description:${productList[i].productDesc}</p>
            </div>
            <div class="buttons d-flex align-items-center justify-content-between m-2 ">
        <button class="btn btn-warning ">Updata</button>
        <button class="btn btn-danger text-white">Delete</button>
    </div>
        </div>`;
    }
 
        proData.innerHTML = box;
    }
    displayData();