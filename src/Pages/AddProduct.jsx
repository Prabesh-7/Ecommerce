import React, { useState } from 'react';

function AddProduct() {
  const [product, setProduct] = useState({
    name: '',
    size: '',
    category: '',
    price: '',
    stock: '',
    description: '',
  });

  const [imageFile, setImageFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', product.name);
    formData.append('size', product.size ? parseInt(product.size) : 0);
    formData.append('category', product.category);
    formData.append('price', product.price ? parseFloat(product.price) : 0);
    formData.append('stock', product.stock ? parseInt(product.stock) : 0);
    formData.append('description', product.description);
    formData.append('image', imageFile);

    try {
      const response = await fetch('http://localhost:8086/api/products', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        alert('Product added successfully!');
        setProduct({
          name: '',
          size: '',
          category: '',
          price: '',
          stock: '',
          description: ''
        });
        setImageFile(null);
      } else {
        const errorText = await response.text();
        console.error('Upload failed:', errorText);
        alert('Error: ' + errorText);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Something went wrong.');
    }
  };

  return (
    <form style={{marginTop:"200px"}}  onSubmit={handleSubmit} className="max-w-lg mx-auto p-4 bg-white shadow-md rounded-md">
      <h2 className="text-xl font-semibold mb-4 ">Add New Product</h2>

      <input type="text" name="name" placeholder="Product Name" value={product.name} onChange={handleChange} className="w-full mb-2 border p-2" required />

      <input type="number" name="size" placeholder="Size" value={product.size} onChange={handleChange} className="w-full mb-2 border p-2" required />

      <input type="text" name="category" placeholder="Category" value={product.category} onChange={handleChange} className="w-full mb-2 border p-2" />

      <input type="number" name="price" placeholder="Price" value={product.price} onChange={handleChange} className="w-full mb-2 border p-2" required />

      <input type="number" name="stock" placeholder="Stock" value={product.stock} onChange={handleChange} className="w-full mb-2 border p-2" />

      <textarea name="description" placeholder="Description" value={product.description} onChange={handleChange} className="w-full mb-2 border p-2" />

      <input type="file" accept="image/*" onChange={handleImageChange} className="w-full mb-4" required />

      <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded">Add Product</button>
    </form>
  );
}

export default AddProduct;
