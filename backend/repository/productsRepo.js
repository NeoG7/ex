// ============================================
// БҮТЭЭГДЭХҮҮНИЙ ӨГӨГДЛИЙН ХРАНИЛИЩЕ (Repository)
// ============================================
// Энэ файлд бүтээгдэхүүнүүдийг хадгалж, нэмдэг функцууд байна

// File system модуль импорт хийх (JSON файл уншихын тулд)
const fs = require('fs');
const path = require('path');

// Data.json файлын адрес
const dataFilePath = path.join(__dirname, '../data.json');

// JSON файлаас өгөгдлийг уншиж авах функц
function loadProducts() {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.log("Файл уншихад алдаа:", err);
    return [];
  }
}

// JSON файлд өгөгдлийг хадгалах функц
function saveProducts(products) {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(products, null, 2), 'utf8');
  } catch (err) {
    console.log("Файл хадгалахад алдаа:", err);
  }
}

// Анхны бүтээгдэхүүний жагсаалт - JSON файлаас уншина
let products = loadProducts();

// ============================================
// getAllProducts() - Бүх бүтээгдэхүүнийг авах функц
// ============================================
function getAllProducts() {
  // Бүх бүтээгдэхүүний жагсаалтыг буцаах
  return products;
}

// ============================================
// addProduct(product) - Шинэ бүтээгдэхүүн нэмэх функц
// ============================================
function addProduct(product) {
  // Шинэ ID үүсгэх (одоо байгаа бүтээгдэхүүний тоо + 1)
  // Жишээ: 2 бүтээгдэхүүн байгаа бол ID = 3 болно
  const newId = products.length + 1;
  
  // Шинэ бүтээгдэхүүний объект үүсгэх
  // ...product гэсэн синтакс нь дараалсан параметрүүдийг сунгаж авч байна
  // Энэ нь name болон price-ыг авна
  const newProduct = { id: newId, ...product };
  
  // Үүсгэсэн бүтээгдэхүүнийг жагсаалтад нэмэх
  products.push(newProduct);
    // JSON файлд өгөгдлийг хадгалах (байнга хадгалагдаж байна)
  saveProducts(products);
    // Нэмэгдсэн бүтээгдэхүүнийг буцаах (фронтенддээ явуулах)
  return newProduct;
}

// ============================================
// deleteProduct(productId) - Бүтээгдэхүүн устгах функц
// ============================================
// Фронтендээс DELETE /products/:id хүсэлт ирвэл уг функц ажиллана
function deleteProduct(productId) {
  // ID-ын бүтээгдэхүүнийг хайж оло
  // find() = нөхцөл үнэн болох эхний элемент буцаана
  // Жишээ: find(p => p.id === 3) = ID 3 болох бүтээгдэхүүн
  const product = products.find(p => p.id === productId);
  
  // Хэрэв ID олдохгүй бол null буцаана
  if (!product) {
    return null;
  }
  
  // ID-той бүтээгдэхүүнээс бусад бүхнийг хүлээн авч шинэ массив үүсгэх
  // filter() = нөхцөл үнэн болох бүх элемент авна
  // Жишээ: filter(p => p.id !== 2) = ID 2-ээс бусад бүхнийг авна
  products = products.filter(p => p.id !== productId);
  
  // JSON файлд өгөгдлийг хадгалах
  // Ингээд файлаас ID устгагдсан өгөгдөл хадгалагддаг
  saveProducts(products);
  
  // Устгагдсан бүтээгдэхүүнийг буцаах
  // Фронтенд энэ объектыг авч UI-д сүүлүүлсэн өгөгдлийг үзүүлэх
  return product;
}

// ============================================
// Функцуудыг экспорт хийх (server.js-д ашиглуулах)
// ============================================
module.exports = { getAllProducts, addProduct, deleteProduct };