import React from "react";
import { Modal, Button, Form } from "react-bootstrap";

function FormModal({ show, handleClose, form, setForm, handleSave, editId }) {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{editId ? "Edit Data" : "Tambah Data"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {/* ✅ Tambahkan tulisan khusus untuk mode tambah produk */}
        {!editId && (
          <div className="mb-3 text-center">
            <h5 className="fw-semibold text-primary">Penambahan Produk</h5>
          </div>
        )}

        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Judul</Form.Label>
            <Form.Control
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Masukkan judul"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Gambar Produk</Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              onChange={(e) =>
                setForm({ ...form, image: e.target.files[0] })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Deskripsi</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Masukkan deskripsi"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Harga</Form.Label>
            <Form.Control
              type="number"
              min="0"
              placeholder="Masukkan harga produk"
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Stok</Form.Label>
            <Form.Control
              type="number"
              min="0"
              placeholder="Masukkan jumlah stok"
              value={form.stock}
              onChange={(e) =>
                setForm({ ...form, stock: e.target.value })
              }
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Batal
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Simpan
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default FormModal;
