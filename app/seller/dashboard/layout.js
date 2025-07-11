'use client';
import ProtectedRoute from "@/app/components/ProtectedRoute";

export default function DashboardLayout({ children }) {
  return (
    <ProtectedRoute>
      {
        children
      }
    </ProtectedRoute>
  );
}
