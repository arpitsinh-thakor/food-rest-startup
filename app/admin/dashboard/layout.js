import ProtectedRoute from "@/app/components/ProtectedRoute";


export default function AdminDashboardLayout({ children }) {
    return (
        <ProtectedRoute requireAdmin={true}>
            {
                children
            }
        </ProtectedRoute>
    )

}