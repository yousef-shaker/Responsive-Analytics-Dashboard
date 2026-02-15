import React, { useEffect, useState } from "react";
import { Bell, User, Search, X, ArrowUpDown, Sun, Moon } from "lucide-react";

export default function DashboardUI() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [sortKey, setSortKey] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users
    .filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (!sortKey) return 0;
      return a[sortKey].localeCompare(b[sortKey]);
    });

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-black'} min-h-screen flex flex-col transition-colors duration-300 w-screen`}> {/* added w-screen */}
      <div className="flex flex-1 min-h-screen w-full">
        {/* Sidebar */}
        <aside className={`${darkMode ? 'bg-gray-800' : 'bg-white'} w-64 shadow-md hidden md:block` }>
          <div className="p-6 text-xl font-bold">MyDashboard</div>
          <nav className="px-4 space-y-3">
            {['Dashboard', 'Users', 'Reports', 'Settings'].map(item => (
              <div key={item} className={`p-2 rounded-lg hover:${darkMode ? 'bg-gray-700' : 'bg-gray-200'} cursor-pointer`}>
                {item}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <div className="flex-1 flex flex-col min-h-screen w-full">
          {/* Header */}
          <header className={`${darkMode ? 'bg-gray-800' : 'bg-white'} flex justify-between items-center shadow px-6 py-4 transition-colors duration-300`}>
            <h1 className="text-lg font-semibold">Analytics Dashboard</h1>
            <div className="flex items-center gap-4">
              <button onClick={() => setDarkMode(!darkMode)}>
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <Bell className="cursor-pointer" />
              <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center cursor-pointer">
                <User size={18} />
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="p-6 space-y-6 flex-1 w-full">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-white'} p-6 rounded-2xl shadow transition-colors duration-300`}>
                <h3 className="text-gray-500 text-sm">Total Users</h3>
                <p className="text-2xl font-bold mt-2">{users.length}</p>
              </div>
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-white'} p-6 rounded-2xl shadow transition-colors duration-300`}>
                <h3 className="text-gray-500 text-sm">Revenue</h3>
                <p className="text-2xl font-bold mt-2">$12,340</p>
              </div>
              <div className={`${darkMode ? 'bg-gray-700' : 'bg-white'} p-6 rounded-2xl shadow transition-colors duration-300`}>
                <h3 className="text-gray-500 text-sm">Active Sessions</h3>
                <p className="text-2xl font-bold mt-2">320</p>
              </div>
            </div>

            {/* Search */}
            <div className={`${darkMode ? 'bg-gray-700' : 'bg-white'} flex items-center gap-2 p-4 rounded-2xl shadow w-full md:w-1/3 transition-colors duration-300`}>
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full outline-none bg-transparent text-inherit"
              />
            </div>

            {/* Table */}
            <div className={`${darkMode ? 'bg-gray-700' : 'bg-white'} rounded-2xl shadow overflow-x-auto transition-colors duration-300 flex-1`}>
              {loading && <p className="p-4">Loading users...</p>}
              {error && <p className="p-4 text-red-500">{error}</p>}

              {!loading && !error && (
                <table className="w-full">
                  <thead className={`${darkMode ? 'bg-gray-600' : 'bg-gray-100'} text-left`}>
                    <tr>
                      <th className="p-4 cursor-pointer" onClick={() => setSortKey('name')}>Name <ArrowUpDown size={14} className="inline" /></th>
                      <th className="p-4 cursor-pointer" onClick={() => setSortKey('email')}>Email <ArrowUpDown size={14} className="inline" /></th>
                      <th className="p-4">Company</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className={`border-t hover:${darkMode ? 'bg-gray-600' : 'bg-gray-50'} cursor-pointer transition-colors duration-300`} onClick={() => setSelectedUser(user)}>
                        <td className="p-4">{user.name}</td>
                        <td className="p-4">{user.email}</td>
                        <td className="p-4">{user.company.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-white'} rounded-2xl p-6 w-96 relative transition-colors duration-300`}>
            <button className="absolute top-3 right-3" onClick={() => setSelectedUser(null)}>
              <X />
            </button>
            <h2 className="text-xl font-bold mb-4">User Details</h2>
            <p><strong>Name:</strong> {selectedUser.name}</p>
            <p><strong>Email:</strong> {selectedUser.email}</p>
            <p><strong>Phone:</strong> {selectedUser.phone}</p>
            <p><strong>Website:</strong> {selectedUser.website}</p>
            <p><strong>Company:</strong> {selectedUser.company.name}</p>
            <p><strong>City:</strong> {selectedUser.address.city}</p>
          </div>
        </div>
      )}
    </div>
  );
}
