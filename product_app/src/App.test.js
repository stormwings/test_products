import { render, screen, waitFor } from '@testing-library/react';
import App from './App';
import { ProductProvider } from './ProductContext';

global.fetch = jest.fn();

test('shows loading at start', () => {
  fetch.mockImplementation(() =>
    new Promise(() => {})
  );

  render(
    <ProductProvider>
      <App />
    </ProductProvider>
  );
  const txt = screen.getByText(/loading/i);
  expect(txt).toBeInTheDocument();
});

test('shows products when loaded successfully', async () => {
  fetch.mockImplementation(() =>
    Promise.resolve({
      json: () => Promise.resolve({
        isSuccess: true,
        data: {
          products: [
            {
              id: 1,
              name: "mouse",
              price: 50,
              reviews: []
            }
          ]
        }
      })
    })
  );

  render(
    <ProductProvider>
      <App />
    </ProductProvider>
  );

  await waitFor(() => {
    expect(screen.getByText(/mouse/i)).toBeInTheDocument();
  });

  expect(screen.getByText(/price: \$50/i)).toBeInTheDocument();
});

test('shows error if fails', async () => {
  fetch.mockImplementation(() =>
    Promise.resolve({
      json: () => Promise.resolve({
        isSuccess: false
      })
    })
  );

  render(
    <ProductProvider>
      <App />
    </ProductProvider>
  );

  await waitFor(() => {
    expect(screen.getByText(/no se pudo cargar/i)).toBeInTheDocument();
  });
});
