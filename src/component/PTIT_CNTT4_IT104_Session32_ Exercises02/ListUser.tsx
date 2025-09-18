import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { User } from "./store/userReducer";

export default function ListUser() {
  const users = useSelector((state: any) => state.users);
  const dispatch = useDispatch();
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleDelete = (id: number) =>
    dispatch({ type: "DELETE_USER", payload: id });

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editingUser) return;
    const { name, value } = e.target;
    setEditingUser({ ...editingUser, [name]: value });
  };

  const handleSave = () => {
    if (editingUser) {
      dispatch({ type: "EDIT_USER", payload: editingUser });
      setEditingUser(null);
    }
  };

  return (
    <div>
      <h2>Danh sách người dùng</h2>
      <ul>
        {users.map((user: User) => {
          const isEditing = editingUser?.id === user.id;

          return (
            <li key={user.id}>
              {isEditing ? (
                <>
                  {["userName", "gender", "dateBirth", "address"].map((field) => (
                    <input
                      key={field}
                      name={field}
                      value={(editingUser as any)[field]}
                      onChange={handleEditChange}
                    />
                  ))}
                  <button onClick={handleSave}>Lưu</button>
                </>
              ) : (
                <>
                  <strong>{user.userName}</strong> - {user.gender} -{" "}
                  {user.dateBirth} - {user.address}
                  <button onClick={() => setEditingUser(user)}>Sửa</button>
                  <button onClick={() => handleDelete(user.id)}>Xóa</button>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
