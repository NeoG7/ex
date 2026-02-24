// ============================================
// БҮТЭЭГДЭХҮҮН УДИРДЛАГЫН БЭКЭНД СЕРВЕР
// ============================================
// Энэ сервер фронтенддээс ирсэн хүсэлтүүдийг хандалж,
// бүтээгдэхүүний мэдээллийг JSON файлд хадгалдаг.

// Express - вэб сервериийг үүсгэх библиотек
// Express нь хүсэлт-хариулт хандлахад маш их ашигладдаг
const express = require('express');

// Body-parser - POST хүсэлтийн JSON өгөгдлийг уншихад туслах
// Жишээ: { "name": "Keyboard", "price": 50 } гэсэн JSON авч унших
const bodyParser = require('body-parser');

// productsRepo.js файлаас функцуудыг авч ашиглах
// getAllProducts - бүх бүтээгдэхүүн авах
// addProduct - шинэ бүтээгдэхүүн нэмэх
// deleteProduct - бүтээгдэхүүн устгах
const { getAllProducts, addProduct, deleteProduct } = require('./repository/productsRepo');

// Express програм үүсгэх (app нь сервер болно)
const app = express();

// Сервер ажиллах портын дугаар
// 3000 нь тэдэнд явтай, хэрэв хүсвэл 3001, 3002 болгож өөрчилж болно
const port = 3000;

// ============================================
// CORS ТОХИРГОО
// ============================================
// CORS = Cross-Origin Resource Sharing
// Энэ нь ӨӨРЧЛӨЛТ юм.
// Хэрэв CORS байхгүй бол, фронтенд (Port 5175) бэкэндэд (Port 3000) 
// API дуудах боломжгүй байна.
// app.use() = өөрчлөлт нэмэх. Бүх хүсэлт энэ функцээр яваа.
app.use((req, res, next) => {
  // Бүх эх үүсвэрээс ("*" = аль ч портоос) хүсэлт авахыг зөвшөөрөх
  // Жишээ: Port 5175, Port 8000, Port 9000 эсвэл яачаас ч авч болно
  res.header("Access-Control-Allow-Origin", "*");
  
  // Хүлээн авч болох өгөгдлийн төрлүүд
  // "Content-Type: application/json" гэж фронтендээс ирсэн бол авна
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  
  // Зөвшөөрөгдөх HTTP арга заалууд
  // GET = уншиж авах
  // POST = шинэ өгөгдөл нэмэх
  // PUT = өгөгдөл өөрчлөх
  // DELETE = өгөгдөл устгах
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  
  // next() = дараачийн middleware эсвэл API руу явуулах
  // Хэрэв next() дуудахгүй бол, хүсэлт үүгээр зогсоно
  next();
});

// JSON өгөгдлийг уншиж боловсруулах
// POST хүсэлтээс { "name": "value", "price": 123 } гэсэн JSON авбал,
// req.body дээр дүн хүрэх болно: req.body.name, req.body.price
app.use(bodyParser.json());

// ============================================
// GET /products - Бүх бүтээгдэхүүнийг авах API
// ============================================
// Фронтендээс GET хүсэлт ирсэн үед энэ функц ажиллана
// Жишээ: http://localhost:3000/products орвол ажиллана
app.get('/products', (req, res) => {
  // getAllProducts() функцыг дуудаж бүх бүтээгдэхүүнийг авах
  // JSON форматаар хариулт буцаах
  // Жишээ: [{"id":1,"name":"Laptop","price":1200}, ...]
  res.json(getAllProducts());
});

// ============================================
// POST /products - Шинэ бүтээгдэхүүн нэмэх API
// ============================================
// Фронтендээс POST хүсэлт ирсэн үед энэ функц ажиллана
// Жишээ: fetch("/api/products", { method: "POST", body: {...} })
app.post('/products', (req, res) => {
  // req.body-с name (нэр) болон price (үнэ)-ыг авах
  // { name, price } = req.body гэх нь деструктуринг юм
  // Жишээ: req.body = { "name": "Keyboard", "price": 50 }
  // Тогтоо: name = "Keyboard", price = 50
  const { name, price } = req.body;
  
  // ҮЛГЭЛ ШАЛГАЛТ - name эсвэл price хоосон эсэх
  if (!name || !price) {
    // 400 = "Bad Request" - өгөгдөл буруу гэсэн алдаа
    // JSON форматаар алдаа мэссэж буцаах
    return res.status(400).json({ message: "name болон price шаардлагатай" });
  }
  
  // addProduct() функцыг дуудаж шинэ бүтээгдэхүүн нэмэх
  // { name: "Keyboard", price: 50 } передав дадаг
  // Функц ID үүсгэх болон JSON файлд хадгална
  const newProduct = addProduct({ name, price });
  
  // 201 = "Created" - өгөгдөл нэмэгдсэн гэсэн кодтой хариулт буцаах
  // Нэмэгдсэн бүтээгдэхүүнийг JSON форматаар ирүүлэх
  res.status(201).json(newProduct);
});

// ============================================
// DELETE /products/:id - Бүтээгдэхүүн устгах API
// ============================================
// :id = URL параметр
// Жишээ: DELETE /products/1 дарвал ID 1-ийн бүтээгдэхүүн устгана
app.delete('/products/:id', (req, res) => {
  // URL-аас ID авах
  // req.params.id = String юм, тоо биш
  // parseInt() = текстийг тоо болгон хувиргах
  // Жишээ: "3" -> 3 болно
  const productId = parseInt(req.params.id);
  
  // deleteProduct() функцыг дуудаж ID-ын бүтээгдэхүүн устгах
  // Хэрэв ID олдохгүй бол null буцаана
  const result = deleteProduct(productId);
  
  // Хэрэв ID олдохгүй бол алдаа буцаах
  if (!result) {
    // 404 = "Not Found" - олдсонгүй гэсэн алдаа
    return res.status(404).json({ message: "Бүтээгдэхүүн олдсонгүй" });
  }
  
  // 200 = "OK" - сайн болсон гэсэн кодтой хариулт буцаах
  res.json({ message: "Бүтээгдэхүүн устгагдлаа", product: result });
});

// ============================================
// Сервериг портоор эхлүүлэх
// ============================================
// app.listen(3000, ...) = 3000 портоор сервер ажилуулна
// Консолд мэссэж гарч ирнэ
app.listen(port, () => {
  console.log(`Server http://localhost:${port} дээр ажиллаж байна`);
});