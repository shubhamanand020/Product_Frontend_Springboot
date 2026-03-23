import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [product, setProduct] = useState({
    id: '',
    name: '',
    os: '',
    price: ''
  });

  const [products, setProducts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  const BASE_URL = 'http://localhost:9090/springapp1';

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/display`);
      setProducts(res.data);
    } catch (error) {
      console.error('Fetch Error:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        // When updating, we MUST send the ID
        await axios.put(`${BASE_URL}/update`, product);
        alert('Update successful');
        setIsEditing(false);
      } else {
        // When inserting, we remove the ID so Java doesn't crash on an empty string
        const { id, ...newProduct } = product;
        await axios.post(`${BASE_URL}/insert`, newProduct);
        alert('Insert successful');
      }
      setProduct({ id: '', name: '', os: '', price: '' });
      fetchProducts();
    } catch (error) {
      console.error('Operation Error:', error);
      alert('Operation failed. Check if Spring Boot is running on 9090.');
    }
  };

  const editProduct = (p) => {
    setProduct(p);
    setIsEditing(true);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="container mt-4">
      <div className="form-container">
        <h2 className="text-center mb-4">{isEditing ? 'Edit Product' : 'Add Product'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group row mb-3">
            <label className="col-sm-3 col-form-label">ID:</label>
            <div className="col-sm-9">
              <input
                type="number"
                name="id"
                className="form-control"
                value={product.id}
                onChange={handleChange}
                required
                disabled={isEditing}
                placeholder="Auto-generated on Insert"
              />
            </div>
          </div>
          <div className="form-group row mb-3">
            <label className="col-sm-3 col-form-label">Name:</label>
            <div className="col-sm-9">
              <input
                type="text"
                name="name"
                className="form-control"
                value={product.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-group row mb-3">
            <label className="col-sm-3 col-form-label">OS:</label>
            <div className="col-sm-9">
              <input
                type="text"
                name="os"
                className="form-control"
                value={product.os}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-group row mb-3">
            <label className="col-sm-3 col-form-label">Price:</label>
            <div className="col-sm-9">
              <input
                type="text"
                name="price"
                className="form-control"
                value={product.price}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="text-center">
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Update' : 'Insert'}
            </button>
            {isEditing && (
              <button
                type="button"
                className="btn btn-secondary ms-2"
                onClick={() => {
                  setIsEditing(false);
                  setProduct({ id: '', name: '', os: '', price: '' });
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <h3 className="text-center mt-5">Product List</h3>
      <table className="table table-bordered table-striped mt-3">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>OS</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.os}</td>
              <td>{p.price}</td>
              <td>
                <button className="btn btn-warning btn-sm" onClick={() => editProduct(p)}>
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;