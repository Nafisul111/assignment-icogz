import { Plus, SquarePen, Trash2, X } from "lucide-react";
import React, { useState } from "react";
import Swal from 'sweetalert2';
import { th_arr } from "../utilities/StaticArray";

const ProductTable = ({ products, onEdit, onDelete }) => {
   
    return (
        <div className="overflow-x-auto bg-white rounded-lg shadow-md mt-6">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        {th_arr.length > 0 && th_arr.map((th_name, index) => {
                            return <th className="px-6 py-3 text-left text-md font-bold text-gray-500 uppercase tracking-wider">{th_name} </th>
                        })
                        }
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {products.map((product, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {index + 1}
                            </td>
                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                {product.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                                    {product.category}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                ${product.price}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {product.stock}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                                {product.description}

                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <button
                                    onClick={() => onEdit(index)}
                                    className="text-indigo-600 hover:text-indigo-900 mr-3 relative group"
                                    aria-label="Edit product"
                                >
                                    <SquarePen size={20} strokeWidth={2} />
                                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
                                        Edit Product
                                        <span className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45"></span>
                                    </span>
                                </button>
                                <button
                                    onClick={() => onDelete(index)}
                                    className="text-red-600 hover:text-red-900 relative group"
                                    aria-label="Delete product"
                                >
                                    <Trash2 size={20} strokeWidth={2} />
                                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
                                        Delete Product
                                        <span className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45"></span>
                                    </span>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const ProductManagement = () => {
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        price: "",
        stock: "",
        description: ""
    });

    const [products, setProducts] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const { name, category, price, stock } = formData;
        return (
            name.trim() !== "" &&
            category.trim() !== "" &&
            !isNaN(price) && parseFloat(price) > 0 &&
            !isNaN(stock) && parseInt(stock) >= 0
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) {
            alert("Please fill all required fields correctly.");
            return;
        }

        const productData = {
            ...formData,
            price: parseFloat(formData.price).toFixed(2),
            stock: parseInt(formData.stock)
        };

        if (editIndex !== null) {
            const updated = [...products];
            updated[editIndex] = productData;
            setProducts(updated);
            setEditIndex(null);
        } else {
            setProducts([...products, productData]);
        }

        resetForm();
        setIsFormOpen(false);
    };

    const resetForm = () => {
        setFormData({
            name: "",
            category: "",
            price: "",
            stock: "",
            description: ""
        });
    };

    const handleEdit = (index) => {
        setFormData(products[index]);
        setEditIndex(index);
        setIsFormOpen(true);
    };

    const handleDelete = async (index) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "No, cancel!",
        });

        if (result.isConfirmed) {
            const filtered = products.filter((_, i) => i !== index);
            setProducts(filtered);
            Swal.fire(
                "Deleted!",
                "Your product has been deleted.",
                "success"
            );
        } else if (result.dismiss === Swal.DismissReason.cancel) {
            Swal.fire(
                "Cancelled",
                "Your product is safe ",
                "error"
            );
        }
    };

    return (
        <>

            <div className="min-h-screen bg-gray-50 p-4 md:p-8 mt-24">
                <div className="max-w-6xl mx-auto">
                    <div className="flex gap-2 justify-between items-center mb-8">
                        <h1 className="text-xl xs:text-2xl sm:text-3xl font-bold text-gray-800">Product Management</h1>
                        <button
                            onClick={() => {
                                resetForm();
                                setEditIndex(null);
                                setIsFormOpen(true);
                            }}
                            className="bg-gradient-to-r whitespace-nowrap from-purple-600 to-indigo-600 text-white px-6 py-2 rounded-md shadow-md hover:shadow-lg transition-all"
                        >
                            Add Product
                        </button>
                    </div>

                    {isFormOpen && (
                        <div className="bg-white rounded-lg shadow-xl p-6 mb-8">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-semibold text-gray-800">
                                    {editIndex !== null ? "Edit Product" : "Add New Product"}
                                </h2>
                                <button
                                    onClick={() => {
                                        setIsFormOpen(false);
                                        resetForm();
                                        setEditIndex(null);
                                    }}
                                    className="text-gray-500 hover:text-gray-700"
                                >
                                    <X size={32} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter product name"
                                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                                        <select
                                            name="category"
                                            value={formData.category}
                                            onChange={handleChange}
                                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        >
                                            <option value="">Select a category</option>
                                            <option value="Electronics">Electronics</option>
                                            <option value="Clothing">Clothing</option>
                                            <option value="Home & Garden">Home & Garden</option>
                                            <option value="Books">Books</option>
                                            <option value="Toys">Toys</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Price ($) *</label>
                                        <input
                                            type="number"
                                            name="price"
                                            value={formData.price}
                                            onChange={handleChange}
                                            placeholder="0.00"
                                            min="0.01"
                                            step="0.01"
                                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity *</label>
                                        <input
                                            type="number"
                                            name="stock"
                                            value={formData.stock}
                                            onChange={handleChange}
                                            placeholder="0"
                                            min="0"
                                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                        <textarea
                                            name="description"
                                            value={formData.description}
                                            onChange={handleChange}
                                            placeholder="Enter product description"
                                            rows="3"
                                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end space-x-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsFormOpen(false);
                                            resetForm();
                                            setEditIndex(null);
                                        }}
                                        className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-6 py-2 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                    >
                                        {editIndex !== null ? "Update Product" : "Add Product"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {products.length > 0 ? (
                        <ProductTable products={products} onEdit={handleEdit} onDelete={handleDelete} />
                    ) : (
                        <div className="bg-white rounded-lg shadow-md p-8 text-center">
                            <svg
                                className="mx-auto h-12 w-12 text-gray-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            <h3 className="mt-2 text-lg font-medium text-gray-900">No products</h3>
                            {!isFormOpen && <>
                                <p className="mt-1 text-sm text-gray-500">Get started by adding a new product.</p>
                                <div className="mt-6">
                                    <button
                                        onClick={() => setIsFormOpen(true)}
                                        className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        <Plus size={18} strokeWidth={2} className="text-white pr-1" />
                                        {"New Product"}
                                    </button>
                                </div></>}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default ProductManagement;