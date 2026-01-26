import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Base64Tool from './pages/Base64Tool';
import QRCodeTool from './pages/QRCodeTool';
import TodoList from './pages/TodoList';
import URLTool from './pages/URLTool';
import ColorPicker from './pages/ColorPicker';
import TextCounter from './pages/TextCounter';
import JSONFormatter from './pages/JSONFormatter';
import PasswordGenerator from './pages/PasswordGenerator';

function App(): React.JSX.Element {
  return (
    <div className="min-h-screen gradient-bg">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/base64" element={<Base64Tool />} />
        <Route path="/qrcode" element={<QRCodeTool />} />
        <Route path="/todo" element={<TodoList />} />
        <Route path="/url" element={<URLTool />} />
        <Route path="/color" element={<ColorPicker />} />
        <Route path="/text" element={<TextCounter />} />
        <Route path="/json" element={<JSONFormatter />} />
        <Route path="/password" element={<PasswordGenerator />} />
      </Routes>
    </div>
  );
}

export default App;
