import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = login(username, password);
    if (success) {
      navigate('/admin/dashboard');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white">Admin Login</h1>
        
        <div className="bg-yellow-100 dark:bg-yellow-900/20 border-l-4 border-yellow-500 text-yellow-700 dark:text-yellow-300 p-4 rounded-md" role="alert">
          <div className="flex">
            <div className="flex-shrink-0">
              <span className="material-icons text-xl">info</span>
            </div>
            <div className="ml-3">
                <p className="font-bold">Demo Project Notice</p>
                <div className="text-sm mt-2 space-y-2">
                    <p>This is a demonstration admin panel. You can log in with:</p>
                    <ul className="list-disc list-inside">
                        <li>Username: <code className="font-mono font-bold bg-yellow-200 dark:bg-yellow-800/50 px-1 rounded">admin</code></li>
                        <li>Password: <code className="font-mono font-bold bg-yellow-200 dark:bg-yellow-800/50 px-1 rounded">password</code></li>
                    </ul>
                    <p>
                        This website is available for purchase. For inquiries, please contact <a href="mailto:singhankur68385@gmail.com" className="font-semibold hover:underline">singhankur68385@gmail.com</a>.
                    </p>
                </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-3 py-2 mt-1 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 mt-1 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
            />
          </div>
          {error && <p className="text-sm text-red-500 text-center">{error}</p>}
          <button
            type="submit"
            className="w-full py-2 px-4 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark"
          >
            Log In
          </button>
        </form>
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4 text-center">
            <Link to="/" className="inline-flex items-center text-sm font-medium text-primary-dark dark:text-primary hover:underline">
                <span className="material-icons mr-1 text-base">arrow_back</span>
                Back to Site
            </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;