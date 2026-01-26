import React from 'react';
import { useNavigate } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  icon: string;
}

function Layout({ children, title, icon }: LayoutProps): React.JSX.Element {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white bg-opacity-10 backdrop-blur-lg border-b border-white border-opacity-20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => navigate('/')}
                className="text-white hover:text-blue-200 transition-colors"
              >
                <i className="fas fa-arrow-left text-xl"></i>
              </button>
              <div className="flex items-center space-x-2">
                <i className={`${icon} text-white text-xl`}></i>
                <h1 className="text-xl font-bold text-white">{title}</h1>
              </div>
            </div>
            <button
              onClick={() => navigate('/')}
              className="text-white hover:text-blue-200 transition-colors"
            >
              <i className="fas fa-home text-xl"></i>
            </button>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 flex-grow">
        {children}
      </main>
      <footer className="bg-white bg-opacity-10 backdrop-blur-lg border-t border-white border-opacity-20 py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-white text-opacity-80">
          <p>© {new Date().getFullYear()} 提效工具箱 - 集合多种实用工具，提升你的工作效率</p>
          <p className="text-sm mt-2">Powered by React & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
