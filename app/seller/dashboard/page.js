"use client";

import { useEffect, useState } from "react";
import AddProduct from "@/app/components/AddProduct";
import SellerProductCard from "@/app/components/SellerProductCard";
import {SquarePlus, View, ListOrdered} from 'lucide-react'
import { useSelector } from "react-redux";
import ProductForm from "@/app/components/ProductForm";

const { feedData } = require("../../utils/constants");

export default function Dashboard() {
  const user = useSelector((state) => state.user);
  const userId = user?.user?.id || '';
  const [view, setView] = useState("add");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [refresh, setRefresh] = useState(false);

  // Function to handle fetching products
  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/seller/getProducts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  }
  const fetchOrders = async () => {
    // commented out for now
    try {
      const response = await fetch("/api/seller/getOrders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId }),
      });
      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }
      const data = await response.json();
      setOrders(data.orders || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  }

  useEffect(() => {
    if (userId) {
      fetchProducts();
      // fetchOrders();
    }
  }, [userId, refresh]);


  const tabStyle = (active) =>
    `py-3 px-4 rounded-md transition font-medium text-sm shadow-sm ${
      view === active
        ? "bg-white text-[#ff6b00]"
        : "bg-[#fef3e7] text-gray-700 hover:bg-white"
    }`;

  return (
    <div className="min-h-screen w-full px-4 py-5 text-gray-900">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl text-gray-900 font-bold text-center mb-4 border-b pb-2">
          Seller Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            <button className={tabStyle("add")} onClick={() => setView("add")}>
                <SquarePlus className="inline-block mr-1" size={20} />
               <span>Add Product</span>
            </button>
            <button
              className={tabStyle("products")}
              onClick={() => setView("products")}
            >
              <View className="inline-block mr-1" size={20} />
              <span>Products</span>
            </button>
            <button
              className={tabStyle("orders")}
              onClick={() => setView("orders")}
            >
              <ListOrdered className="inline-block mr-1" size={20} />
              <span>Orders</span>
            </button>
          </div>

          {/* Main Content */}
          <div className="bg-[#fef3e7] md:col-span-3 p-6 rounded-xl shadow-lg space-y-6">
            {
              view === "add" && <ProductForm 
                                  onSuccess={() => {
                                    setRefresh(!refresh);
                                  }}
                                />
            }

            {view === "products" && (
              <div>
                <h2 className="text-xl font-semibold mb-4 border-b pb-2">
                  Your Products
                </h2>
                {products && products.length > 0 ? (
                  <div className="space-y-3">
                    {products.map((product) => (
                      <SellerProductCard
                        key={product._id}
                        product={product}
                        onSuccess={() => {
                            setRefresh(!refresh);
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No products added yet.</p>
                )}
              </div>
            )}

            {view === "orders" && (
              <div>
                <h2 className="text-xl font-semibold mb-4 border-b pb-2">
                  Your Orders
                </h2>
                <ul className="space-y-3">
                  <li className="p-3 bg-[#fef3e7] rounded-md">
                    🧾 Order 1 - Product 1
                  </li>
                  <li className="p-3 bg-[#fef3e7] rounded-md">
                    🧾 Order 2 - Product 2
                  </li>
                  <li className="p-3 bg-[#fef3e7] rounded-md">
                    🧾 Order 3 - Product 3
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
