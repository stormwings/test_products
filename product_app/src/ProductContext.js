import { getProducts, sendReview } from "./getProducts";
import { createContext, useState, useEffect } from "react";

export const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);

        const response = await getProducts();


        if (response.isSuccess) {
          setItems(response.data.products);
        } else {
          setErrorMsg("no se pudo cargar");

        }
      } catch (err) {
        setErrorMsg("error");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const addReview = async (productId, reviewData) => {
    const result = await sendReview(productId, reviewData);
    if (result.isSuccess) {

      const updated = items.map((p) =>
        p.id === productId ? result.data.product : p
      );
      setItems(updated);

    }

    return result;
  };

  return (
    <ProductContext.Provider value={{ items, isLoading, errorMsg, addReview }}>
      {children}
    </ProductContext.Provider>
  );
}
