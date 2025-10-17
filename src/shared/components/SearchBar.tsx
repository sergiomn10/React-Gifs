import { useEffect, useState } from "react";

interface Props {
  placehoder?: string;

  onQuery: (query: string) => void;
}

export const SearchBar = ({ placehoder = "Buscar", onQuery }: Props) => {
  const [query, setQuery] = useState("");

  /*
   useEffect se ejecuta después del primer renderizado y,
    adicionalmente, cada vez que una de las variables
     incluidas en su arreglo de dependencias cambia de valor
      entre renderizados. 
      Si el arreglo de dependencias está vacío ([]),
       entonces sí se ejecuta solo una vez.
  */

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onQuery(query);
    }, 700);

    // el retun se ejecuta cuando se va voler a disparar el efecto o se desmonta el componente
    return () => {
      clearTimeout(timeoutId);
    };
  }, [query, onQuery]); // se agregan las dependencias que ejecutaran el efecto cada vez que tengan un cambio

  const handleSearch = () => {
    onQuery(query);
    // setQuery("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder={placehoder}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSearch}>Buscar</button>
    </div>
  );
};
