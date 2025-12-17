import "./App.css";
import { useState, useContext } from "react";
import { ProductContext } from "./ProductContext";

function App() {
  const { items, isLoading, errorMsg, addReview } = useContext(ProductContext);
  const [currentProductId, setCurrentProductId] = useState(null);
  const [nombre, setNombre] = useState("");
  const [puntos, setPuntos] = useState("");
  const [texto, setTexto] = useState("");
  const [errores, setErrores] = useState({});
  const [sending, setSending] = useState(false);

  const checkForm = () => {
    const errors = {};

    if (!nombre.trim()) {
      errors.nombre = "need name nombre";
    }

    if (!puntos) {
      errors.puntos = "need rating";
    } else if (puntos < 1 || puntos > 5) {
      errors.puntos = "must between 1 and 5";
    }

    if (!texto.trim()) {
      errors.texto = "need comment";
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = checkForm();
    setErrores(errors);

    if (Object.keys(errors).length === 0) {
      try {
        setSending(true);
        const reviewData = {
          reviewer: nombre,
          rating: parseInt(puntos),
          comment: texto,
        };

        const result = await addReview(currentProductId, reviewData);

        if (result.isSuccess) {
          setNombre("");
          setPuntos("");
          setTexto("");

          setCurrentProductId(null);

          setErrores({});
        } else {
          setErrores({ submit: result.message });
        }
      } catch (err) {
        setErrores({ submit: "error" });
      } finally {
        setSending(false);
      }
    }
  };

  if (isLoading) {
    return <div className="App">loading...</div>;
  }

  if (errorMsg) {
    return <div className="App">Error: {errorMsg}</div>;
  }

  return (
    <div className="App">
      <h1>products list</h1>

      {items.length === 0 ? (
        <p>no hay productos</p>
      ) : (
        <div>
          {items.map((prod) => (
            <div key={prod.id} className="product-box">
              <h2>{prod.name}</h2>
              <p>price: ${prod.price}</p>

              <h3>reviews:</h3>
              {prod.reviews && prod.reviews.length > 0 ? (
                <ul>
                  {prod.reviews.map((rev, idx) => (
                    <li key={idx}>
                      <strong>{rev.reviewer}</strong> - {rev.rating}/5
                      <br />
                      {rev.comment}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>sin reviews</p>
              )}

              <button onClick={() => setCurrentProductId(prod.id)}>
                add review
              </button>

              {currentProductId === prod.id && (
                <form onSubmit={handleSubmit}>
                  <div>
                    <label>
                      your name:
                      <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                      />
                    </label>
                    {errores.nombre && (
                      <span className="error-text"> {errores.nombre}</span>
                    )}
                  </div>

                  <div>
                    <label>
                      rating (1-5):
                      <input
                        type="number"
                        min="1"
                        max="5"
                        value={puntos}
                        onChange={(e) => setPuntos(e.target.value)}
                      />
                    </label>
                    {errores.puntos && (
                      <span className="error-text"> {errores.puntos}</span>
                    )}
                  </div>

                  <div>
                    <label>
                      comment:
                      <textarea
                        value={texto}
                        onChange={(e) => setTexto(e.target.value)}
                        rows="3"
                      />
                    </label>
                    {errores.texto && (
                      <span className="error-text"> {errores.texto}</span>
                    )}
                  </div>

                  {errores.submit && (
                    <div className="error-text">{errores.submit}</div>
                  )}

                  <button type="submit" disabled={sending}>
                    {sending ? "sending..." : "send"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentProductId(null)}
                  >
                    cancel
                  </button>
                </form>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
