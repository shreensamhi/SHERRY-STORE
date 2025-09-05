var dressName = document.getElementById("dressName");
var dressCode = document.getElementById("dressCode");
var dressPrice = document.getElementById("dressPrice");
var dressDiscription = document.getElementById("dressDiscription");
var dressImage = document.getElementById("dressImage");
var rowData = document.getElementById("rowData");
var searchDressInput = document.getElementById("searchDressInput");
var addBtn = document.getElementById("addBtn");
var saveBtn = document.getElementById("saveBtn");
var indexDress;
var productList;
if (localStorage.getItem("products") != null) {
  productList = JSON.parse(localStorage.getItem("products"));
  displayProduct(productList);
} else {
  productList = [];
}

// add dress function

function addDress() {
  if(validateForm(dressName)&&validateForm(dressCode)&&validateForm(dressPrice)&&validateForm(dressDiscription)&&validateForm(dressImage)){
    var product = {
    name: dressName.value,
    code: dressCode.value,
    price: dressPrice.value,
    discription: dressDiscription.value,
    image: "imgs/" + dressImage.files[0]?.name,
  };
  productList.push(product);
  localStorage.setItem("products", JSON.stringify(productList));
  console.log(productList);
  clearForm();
  displayProduct(productList);
    addBtn.nextElementSibling.classList.add("d-none");

  }
  else{
    addBtn.nextElementSibling.classList.remove("d-none");
  }
}

// clear form
function clearForm() {
  dressName.value = null;
  dressCode.value = null;
  dressPrice.value = null;
  dressDiscription.value = null;
  dressImage.value = null;
  dressName.classList.remove('is-valid');
  dressCode.classList.remove('is-valid');
  dressPrice.classList.remove('is-valid');
  dressDiscription.classList.remove('is-valid');
  dressImage.classList.remove('is-valid');
}

// displayProduct
function displayProduct(arr, source = "all") {
  let cartoona = ``;
  for (let i = 0; i < arr.length; i++) {
    let realIndex = source === "search" ? arr[i].originalIndex : i;

    cartoona += `
      <div class="col-lg-4 col-md-12">
        <div class="card shadow">
          <img src=${arr[i].image} class="card-img-top w-100" alt="...">
          <div class="card-body">
            <h5 class="card-title">${arr[i].name}</h5>
            <p class="card-text">${arr[i].discription}</p>
            <p><span class="fw-bold">Price :</span> ${arr[i].price}</p>
            <p><span class="fw-bold">Code :</span> ${arr[i].code}</p>
            <button class="btn bg-warning me-4" onclick="displayUpdating(${realIndex})">Edit</button>
            <button class="btn bg-danger" onclick="deleteDress(${realIndex}, '${source}')">Delete</button>
          </div>
        </div>
      </div>
    `;
  }
  rowData.innerHTML = cartoona;
}


// Delete dresses
function deleteDress(indexD, source) {
  if (source === "search") {
    productList.splice(indexD, 1); 
    localStorage.setItem("products", JSON.stringify(productList));
    searchDress(); 
  } else {
    productList.splice(indexD, 1);
    localStorage.setItem("products", JSON.stringify(productList));
    displayProduct(productList);
  }
}


// Search Function
function searchDress() {
  let searchList = [];
  for (let i = 0; i < productList.length; i++) {
    if (productList[i].name.toLowerCase().includes(searchDressInput.value.toLowerCase())) {
      searchList.push({ ...productList[i], originalIndex: i }); 
    }
  }

  if (searchList.length == 0) {
    rowData.innerHTML = "<p class='text-danger fw-bold fs-4 text-center'>Not Found</p>";
  } else {
    displayProduct(searchList, "search");
  }
}


// display info of dress for updating
function displayUpdating(indexDU){
  dressName.value = productList[indexDU].name;
  dressCode.value = productList[indexDU].code;
  dressPrice.value = productList[indexDU].price;
  dressDiscription.value = productList[indexDU].discription;
  addBtn.classList.add("d-none");
  saveBtn.classList.remove("d-none");
  saveBtn.classList.add("d-block");
  indexDress = indexDU;
}

// updating data of dresses
function Update(){
  var updateProduct = {
    name: dressName.value,
    code: dressCode.value,
    price: dressPrice.value,
    discription: dressDiscription.value,
    image: "imgs/" + dressImage.files[0]?.name,
  };
  productList[indexDress] = updateProduct;
  localStorage.setItem("products", JSON.stringify(productList));
  clearForm();
  displayProduct(productList);
  saveBtn.classList.add("d-none");
  addBtn.classList.remove("d-none");
  addBtn.classList.add("d-block");
}

// validation for inputs
function validateForm(element){
  var regex = {
    dressName: /^[A-Z][\w]{3,10}\s?\w{0,10}$/,
    dressCode: /^[1-9][0-9]{2,7}$/,
    dressPrice: /^([1-9][0-9]{2,4}|100000)$/,
    dressDiscription: /^[\w ]{4,300}$/,
    dressImage: /^.{1,}\.(jpeg|png|svg|jpg)$/
  }
  
  if(regex[element.id].test(element.value)){
    element.classList.add('is-valid');
    element.classList.remove('is-invalid');
    element.nextElementSibling.classList.add('d-none');
    return true;
  }
  else{
    element.classList.add('is-invalid');
    element.classList.remove('is-valid');
    element.nextElementSibling.classList.remove('d-none');
    return false;
  }

}