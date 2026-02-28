import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { Login } from './components/Login';
import { ProtectedRoute } from './components/ProtectedRoute';
import { HomePage } from './components/Home';
import { Profile } from './components/Profile';



const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
       <Route
        path="/" element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }
       />
       <Route
        path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
       />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
