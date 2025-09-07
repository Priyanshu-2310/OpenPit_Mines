import React, { useState } from "react";
import { Mail, Bell, Search } from "lucide-react";

const Navbar = ({ user }) => {
  const [search, setSearch] = useState("");

  if (!user) {
    return <h1 className="text-white">Loading...</h1>;
  }

  return (
    <div className="flex items-center rounded-lg text-white justify-between mt-2 bg-zinc-800 px-4 py-2 shadow-sm">
      {/* Search Box */}
      <div className="flex items-center w-1/3 bg-gray-100 rounded-full px-3 py-2">
        <Search className="h-4 w-4 text-gray-500" />
        <input
          type="text"
          placeholder="Search task"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="ml-2 bg-transparent outline-none w-full text-sm text-black"
        />
        <span className="ml-2 text-xs text-gray-400 bg-gray-200 px-2 py-0.5 rounded">
          ⌘F
        </span>
      </div>

      {/* Right Side Icons + Profile */}
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-full hover:bg-zinc-700">
          <Mail className="h-5 w-5 text-white" />
        </button>
        <button className="p-2 rounded-full hover:bg-zinc-700">
          <Bell className="h-5 w-5 text-white" />
        </button>

        {/* Profile */}
        <div className="flex items-center space-x-2">
          <img
            src="/images/logoo.jpg"
            alt="avatar"
            className="h-8 w-8 rounded-full object-cover"
          />
          <div className="text-sm text-right">
            <p className="font-medium capitalize">{user.firstName}</p>
            <p className="text-zinc-300 text-xs">{user.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
