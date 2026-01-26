import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Layout from './Layout';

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

describe('Layout Component', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  test('renders layout with title and icon', () => {
    renderWithRouter(
      <Layout title="测试工具" icon="fas fa-test">
        <div>Test Content</div>
      </Layout>
    );

    expect(screen.getByText('测试工具')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  test('renders footer with current year', () => {
    renderWithRouter(
      <Layout title="测试工具" icon="fas fa-test">
        <div>Test Content</div>
      </Layout>
    );

    const currentYear = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${currentYear}`))).toBeInTheDocument();
    expect(screen.getByText('Powered by React & Tailwind CSS')).toBeInTheDocument();
  });

  test('back button navigates to home', () => {
    renderWithRouter(
      <Layout title="测试工具" icon="fas fa-test">
        <div>Test Content</div>
      </Layout>
    );

    const backButton = screen.getAllByRole('button')[0];
    fireEvent.click(backButton);

    expect(mockNavigate).toHaveBeenCalledWith('/');
  });

  test('home button navigates to home', () => {
    renderWithRouter(
      <Layout title="测试工具" icon="fas fa-test">
        <div>Test Content</div>
      </Layout>
    );

    const homeButton = screen.getAllByRole('button')[1];
    fireEvent.click(homeButton);

    expect(mockNavigate).toHaveBeenCalledWith('/');
  });

  test('renders children content in main section', () => {
    renderWithRouter(
      <Layout title="测试工具" icon="fas fa-test">
        <div data-testid="child-content">Child Component</div>
      </Layout>
    );

    expect(screen.getByTestId('child-content')).toBeInTheDocument();
    expect(screen.getByText('Child Component')).toBeInTheDocument();
  });
});