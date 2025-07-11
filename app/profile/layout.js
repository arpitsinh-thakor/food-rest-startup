'use client';
import ProtectedRoute from "@/app/components/ProtectedRoute";

export default function ProfileLayout({ children }) {
  return (
    <ProtectedRoute>
      {
        children
      }
    </ProtectedRoute>
  );
}
