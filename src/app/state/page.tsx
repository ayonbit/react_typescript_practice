"use client";
import { useState } from "react";

type UserType = {
  name: string;
  sessionId: number;
};
const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState<UserType | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setUsername(e.target.value);
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setUser({
      name: username,
      sessionId: Math.floor(Math.random() * 1000),
    });
  };

  return (
    <div className="p-2 h-screen">
      <h1 className="text-center text-xl font-semibold">USE STATE HANDLE</h1>
      {user ? (
        `${user.name} and  ${user.sessionId} is loggedIn`
      ) : (
        <form className="flex flex-col gap-2 w-1/4 mx-auto mt-10">
          <input
            type="text"
            className="border rounded-md px-3 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            placeholder="Username"
            onChange={handleChange}
          />
          <button
            type="submit"
            className="bg-gray-700 px-4 py-2 rounded-md text-white font-semibold"
            onClick={handleSubmit}
          >
            Login
          </button>
        </form>
      )}
    </div>
  );
};

export default LoginPage;
