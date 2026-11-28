// ============================================================================
// CẤU HÌNH FIREBASE - HỆ THỐNG QUẢN LÝ HỘI VIÊN HỘI SINH VIÊN TRƯỜNG VẬT LIỆU
// ============================================================================
// HƯỚNG DẪN:
// 1. Mở Firebase Console -> Project Settings (biểu tượng bánh răng) -> kéo xuống mục "Your apps".
// 2. Chọn "Config" và copy khối "const firebaseConfig = { ... };"
// 3. Dán đè vào khối bên dưới rồi lưu file lại (xem chi tiết trong HUONG_DAN_CAI_DAT.md).
// ============================================================================

const firebaseConfig = {
  apiKey: "DAN_API_KEY_VAO_DAY",
  authDomain: "DAN_PROJECT_ID.firebaseapp.com",
  projectId: "DAN_PROJECT_ID",
  storageBucket: "DAN_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "DAN_MESSAGING_SENDER_ID",
  appId: "DAN_APP_ID"
};

window.FIREBASE_CONFIG = firebaseConfig;
