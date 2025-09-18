import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "./store/store"; 

const Profile: React.FC = () => {
  const user = useSelector((state: RootState) => state.user);

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        background: "#f9f9f9",
      }}
    >
      <h2 style={{ marginBottom: "15px", color: "#333" }}> Thông tin người dùng</h2>
      <ul style={{ listStyle: "none", padding: 0, lineHeight: "1.8" }}>
        <li><strong>ID:</strong> {user?.id ?? "N/A"}</li>
        <li><strong>Họ tên:</strong> {user?.userName ?? "Chưa cập nhật"}</li>
        <li><strong>Giới tính:</strong> {user?.gender ?? "Chưa cập nhật"}</li>
        <li><strong>Ngày sinh:</strong> {user?.dateBirth ?? "Chưa cập nhật"}</li>
        <li><strong>Địa chỉ:</strong> {user?.address ?? "Chưa cập nhật"}</li>
      </ul>
    </div>
  );
};

export default Profile;
