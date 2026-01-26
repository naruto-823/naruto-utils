import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Home from './Home';

// Mock the navigate function
const mockNavigate = jest.fn() as jest.MockedFunction<any>;
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

// Helper function to render component with router
const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('Home Component', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  test('renders home page title and description', () => {
    renderWithRouter(<Home />);

    expect(screen.getByText('提效工具箱')).toBeInTheDocument();
    expect(screen.getByText('集合多种实用工具，提升你的工作效率')).toBeInTheDocument();
  });

  test('renders all tool cards', () => {
    renderWithRouter(<Home />);

    // Test that all 8 tools are rendered
    expect(screen.getByText('Base64 编解码')).toBeInTheDocument();
    expect(screen.getByText('二维码生成')).toBeInTheDocument();
    expect(screen.getByText('待办清单')).toBeInTheDocument();
    expect(screen.getByText('URL 编解码')).toBeInTheDocument();
    expect(screen.getByText('颜色选择器')).toBeInTheDocument();
    expect(screen.getByText('文本统计')).toBeInTheDocument();
    expect(screen.getByText('JSON 格式化')).toBeInTheDocument();
    expect(screen.getByText('密码生成器')).toBeInTheDocument();
  });

  test('navigates to tool when clicked', () => {
    renderWithRouter(<Home />);

    const base64Tool = screen.getByText('Base64 编解码');
    fireEvent.click(base64Tool);

    expect(mockNavigate).toHaveBeenCalledWith('/base64');
  });

  test('renders update notice section', () => {
    renderWithRouter(<Home />);

    expect(screen.getByText('更多功能持续更新')).toBeInTheDocument();
    expect(screen.getByText('我们会持续添加更多实用工具，让你的工作更加高效便捷')).toBeInTheDocument();
  });

  test('tool cards have correct descriptions', () => {
    renderWithRouter(<Home />);

    expect(screen.getByText('文本与Base64互相转换')).toBeInTheDocument();
    expect(screen.getByText('生成各种内容的二维码')).toBeInTheDocument();
    expect(screen.getByText('管理你的日常任务')).toBeInTheDocument();
  });
});