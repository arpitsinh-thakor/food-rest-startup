"use client";

import { useEffect, useState } from "react";
import AddProduct from "@/app/components/AddProduct";
import SellerProductCard from "@/app/components/SellerProductCard";
import {SquarePlus, View, ListOrdered} from 'lucide-react'
import { useSelector } from "react-redux";
import ProductForm from "@/app/components/ProductForm";
import SellerOrders from "@/app/components/SellerOrders";
import { set } from "mongoose";
import Loader from "@/app/components/Shimmers/Loader";

const { feedData } = require("../../utils/constants");

export default function Dashboard() {
  const user = useSelector((state) => state.user);
  const userId = user?.user?.id || '';
  const [view, setView] = useState("add");
  const [products, setProducts] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(false);

  // Function to handle fetching products
  const fetchProducts = async () => {
    setLoading(true);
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
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (userId) {
      fetchProducts();
      // fetchOrders();
    }
  }, [userId, refresh]);

  useEffect(() => {
    setLoading(true);
    const checkVerification = async () => {
      try {
        const response = await fetch("/api/seller/checkVerification", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId }),
        });

        if (!response.ok) {
          throw new Error("Failed to check verification status");
        }

        const data = await response.json();
        setIsVerified(data.isVerified);
      } catch (error) {
        console.error("Error checking verification status:", error);
      } finally {
        setLoading(false);
      }
    };
    if (userId) {
      checkVerification();
    }
  }, [userId]);


  const tabStyle = (active) =>
    `py-3 px-4 rounded-md transition font-medium text-sm shadow-sm ${
      view === active
        ? "bg-white text-[#ff6b00]"
        : "bg-[#fef3e7] text-gray-700 hover:bg-white"
    }`;

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <Loader msg={"Loading Seller Dashboard....."}/>
      </div>
    );
  }
    

  if (!userId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please log in to access the dashboard</h1>
          <p className="text-gray-600">You need to be logged in to view your seller dashboard.</p>
        </div>
      </div>
    );
  }

  if (!isVerified) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Account Not Verified</h1>
          <p className="text-gray-600">Admin needs to verify your account before you can access the seller dashboard. Please contact support if you believe this is an error.</p>
        </div>
      </div>
    );
  }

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
                <div>
                  <SellerOrders />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
