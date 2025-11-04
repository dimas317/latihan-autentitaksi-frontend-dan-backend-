import React, { useEffect, useState } from "react";
import { Table, Button, Container } from "react-bootstrap";
import api from "../api/api";
import AppNavbar from "../components/Navbar";
import FormModal from "../components/FormModal";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    stock: "",
    image: null,
  });
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem("token");

  // 🔹 Ambil data produk dari backend
  const fetchProducts = async () => {
    try {
      const res = await api.get("/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
    } catch (err) {
      console.error("Gagal memuat produk:", err);
    }
  };

  // 🔹 Simpan produk baru atau update produk (support gambar)
  const handleSave = async () => {
    if (!form.title || !form.price || !form.stock) {
      alert("Nama produk, harga, dan stok wajib diisi!");
      return;
    }

    if (form.price < 0 || form.stock < 0) {
      alert("Harga dan stok tidak boleh negatif!");
      return;
    }

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("stock", form.stock);

    if (form.image) {
      formData.append("image", form.image);
    }

    try {
      if (editId) {
        await api.put(`/products/${editId}`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
      } else {
        await api.post("/products", formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
      }

      setForm({ title: "", description: "", price: "", stock: "", image: null });
      setEditId(null);
      setShow(false);
      fetchProducts();
    } catch (err) {
      console.error("Gagal menyimpan produk:", err);
      alert("Gagal menyimpan produk!");
    }
  };

  // 🔹 Hapus produk
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus produk ini?")) return;
    try {
      await api.delete(`/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch (err) {
      alert("Gagal menghapus produk!");
    }
  };

  // 🔹 Edit produk (tampilkan modal)
  const handleEdit = (product) => {
    setForm({
      title: product.title,
      description: product.description,
      price: product.price,
      stock: product.stock,
      image: null, // reset supaya user bisa pilih file baru kalau mau
    });
    setEditId(product.id);
    setShow(true);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <AppNavbar />
      <Container className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Dashboard Produk</h3>
          <Button onClick={() => setShow(true)}>Tambah Produk</Button>
        </div>

        <Table striped bordered hover responsive>
          <thead className="table-dark">
            <tr>
              <th>No</th>
              <th>Gambar</th>
              <th>Nama Produk</th>
              <th>Deskripsi</th>
              <th>Harga</th>
              <th>Stok</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((product, i) => (
                <tr key={product.id}>
                  <td>{i + 1}</td>
                  <td>
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.title}
                        style={{
                          width: "70px",
                          height: "70px",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                    ) : (
                      <span className="text-muted">Tidak ada gambar</span>
                    )}
                  </td>
                  <td>{product.title}</td>
                  <td>{product.description}</td>
                  <td>Rp {Number(product.price).toLocaleString("id-ID")}</td>
                  <td>{product.stock}</td>
                  <td>
                    <Button
                      size="sm"
                      variant="warning"
                      className="me-2"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(product.id)}
                    >
                      Hapus
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center">
                  Belum ada produk.
                </td>
              </tr>
            )}
          </tbody>
        </Table>

        <FormModal
          show={show}
          handleClose={() => {
            setShow(false);
            setEditId(null); // ✅ reset mode edit
            setForm({
              title: "",
              description: "",
              price: "",
              stock: "",
              image: null,
            }); // ✅ reset form kosong
          }}
          form={form}
          setForm={setForm}
          handleSave={handleSave}
          editId={editId}
        />

      </Container>
    </>
  );
}

export default Dashboard;
