// ============================================================================
// CẤU HÌNH FIREBASE - HỆ THỐNG QUẢN LÝ HỘI VIÊN HỘI SINH VIÊN TRƯỜNG VẬT LIỆU
// ============================================================================
// HƯỚNG DẪN:
// 1. Mở Firebase Console -> Project Settings (biểu tượng bánh răng) -> kéo xuống mục "Your apps".
// 2. Chọn "Config" và copy khối "const firebaseConfig = { ... };"
// 3. Dán đè vào khối bên dưới rồi lưu file lại (xem chi tiết trong HUONG_DAN_CAI_DAT.md).
// ============================================================================

const firebaseConfig = {
 apiKey: "AIzaSyATa3kB8AiBpT7dZd0w42Z8YodLpgsGMGU",
  authDomain: "quan-ly-hsv.firebaseapp.com",
  projectId: "quan-ly-hsv",
  storageBucket: "quan-ly-hsv.firebasestorage.app",
  messagingSenderId: "951102740590",
  appId: "1:951102740590:web:0d5a726269e48547e9ae7f"
};

window.FIREBASE_CONFIG = firebaseConfig;
