'use client';
import ProtectedRoute from "@/app/components/ProtectedRoute";

export default function Orderayout({ children }) {
  return (
    <ProtectedRoute>
      {
        children
      }
    </ProtectedRoute>
  );
}
