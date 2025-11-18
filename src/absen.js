import React, { useEffect, useState } from "react";
import "./absen.css";

function Absen() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    user_id: "",
    status: "",
  });

  const [editData, setEditData] = useState(null);

  const API_URL = "http://localhost:5000/api/absen";

  // GET DATA
  const fetchAbsen = async () => {
    try {
      const res = await fetch(API_URL);
      const json = await res.json();

      // Pastikan data array
      setData(Array.isArray(json.data) ? json.data : []);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    fetchAbsen();
  }, []);

  // Handle input form tambah
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Tambah data
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      fetchAbsen();
      setForm({ user_id: "", status: "" });
    } catch (error) {
      console.error("Error tambah:", error);
    }
  };

  // Hapus data
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus data ini?")) return;

    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      fetchAbsen();
    } catch (error) {
      console.error("Error delete:", error);
    }
  };

  // Buka modal edit
  const openEdit = (item) => {
    // Hanya ambil field yang boleh di-edit
    setEditData({
      id: item.id,
      user_id: item.user_id,
      status: item.status,
      waktu_keluar: item.waktu_keluar || "",
    });
  };

  // Submit edit
  const handleEditSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch(`${API_URL}/${editData.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });

      setEditData(null);
      fetchAbsen();
    } catch (error) {
      console.error("Error edit:", error);
    }
  };

  return (
    <div className="absen-container">
      <h2>📅 Data Absen Pegawai</h2>

      {/* FORM TAMBAH */}
      <div className="card">
        <h3>Tambah Absen</h3>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>User ID</label>
            <input
              type="number"
              name="user_id"
              value={form.user_id}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Status Kehadiran</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              required
            >
              <option value="">-- Pilih Status --</option>
              <option value="hadir">Hadir</option>
              <option value="izin">Izin</option>
              <option value="sakit">Sakit</option>
            </select>
          </div>

          <button type="submit" className="btn-submit">Tambah</button>
        </form>
      </div>

      {/* TABLE */}
      <div className="card table-card">
        <h3>Daftar Absen</h3>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Tanggal</th>
              <th>Status</th>
              <th>Masuk</th>
              <th>Keluar</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {data.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.User?.username || "Tidak Ada"}</td>
                <td>{a.tanggal}</td>
                <td>{a.status}</td>
                <td>{a.waktu_masuk || "-"}</td>
                <td>{a.waktu_keluar || "-"}</td>
                <td>
                  <button className="btn-edit" onClick={() => openEdit(a)}>
                    Edit
                  </button>

                  <button className="btn-delete" onClick={() => handleDelete(a.id)}>
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* MODAL EDIT */}
      {editData && (
        <div className="modal-bg">
          <div className="modal-card">
            <h3>Edit Absen</h3>

            <form onSubmit={handleEditSubmit} className="form-modal">

              <div className="form-group">
                <label>User ID</label>
                <input
                  type="number"
                  value={editData.user_id}
                  onChange={(e) =>
                    setEditData({ ...editData, user_id: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Status Kehadiran</label>
                <select
                  value={editData.status}
                  onChange={(e) =>
                    setEditData({ ...editData, status: e.target.value })
                  }
                  required
                >
                  <option value="hadir">Hadir</option>
                  <option value="izin">Izin</option>
                  <option value="sakit">Sakit</option>
                </select>
              </div>

              <div className="form-group">
                <label>Waktu Keluar</label>
                <input
                  type="time"
                  value={editData.waktu_keluar}
                  onChange={(e) =>
                    setEditData({ ...editData, waktu_keluar: e.target.value })
                  }
                />
              </div>

              <button className="btn-submit" type="submit">Simpan</button>

              <button
                type="button"
                className="btn-close"
                onClick={() => setEditData(null)}
              >
                Batal
              </button>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}

export default Absen;
