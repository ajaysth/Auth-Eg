import { useAuth } from "../context/useAuth";


const Dashboard = () => {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
                    Dashboard
                </h2>

                <p className="text-lg text-gray-600 text-center mb-8">
                    Welcome <span className="font-semibold text-blue-600">{user?.username}</span>
                </p>

                <div className="flex justify-center">
                    <button
                        onClick={logout}
                        className="px-6 py-2 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition duration-200"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
