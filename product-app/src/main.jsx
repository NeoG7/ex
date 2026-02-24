// ============================================
// ФРОНТЕНД ПРОГРАМЫН ЭХ ФАЙЛ
// ============================================

// React библиотек импорт хийх
import React from "react";

// React DOM - React-ийг HTML дээр үзүүлэхэд туслах
import ReactDOM from "react-dom/client";

// App компонент импорт хийх (App.jsx-ээс)
import App from "./App";

// CSS стилуудыг импорт хийх
import "./index.css";

// ============================================
// React программыг HTML-д үзүүлэх
// ============================================
// document.getElementById("root") = index.html дээрх id="root" элементийг олох
ReactDOM.createRoot(document.getElementById("root")).render(
  // React.StrictMode = алдаа олоход туслах шалгуур
  <React.StrictMode>
    {/* App компонентыг үзүүлэх */}
    <App />
  </React.StrictMode>
);