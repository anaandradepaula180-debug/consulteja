import { useState } from "react";
import BarcodeReader from "react-barcode-reader";
import '../src/app.css'

const produtos = [
  { nome: "Coca-Cola Lata 350ml", codigo: "7894900011517", preco: 4.50 },
  { nome: "Arroz Tio João 5kg", codigo: "7896036095076", preco: 29.90 },
  { nome: "Feijão Carioca Kicaldo 1kg", codigo: "7896004001005", preco: 7.99 },
  { nome: "Leite Itambé Integral 1L", codigo: "7891024130104", preco: 5.49 },
  { nome: "Macarrão Renata Espaguete 500g", codigo: "7896004710013", preco: 4.29 },
  { nome: "Óleo de Soja Soya 900ml", codigo: "7891035982033", preco: 7.59 },
  { nome: "Açúcar União 1kg", codigo: "7891910000197", preco: 4.39 },
  { nome: "Nescau 400g", codigo: "7891000240107", preco: 8.90 },
  { nome: "Pão de Forma Pullman 500g", codigo: "7896003700107", preco: 9.50 },
  { nome: "Detergente Ypê Neutro 500ml", codigo: "7896016606078", preco: 2.99 },
  { nome: "Cream Cracker", codigo: "7896005030356", preco: 5.99 },
  { nome: "Febella MAKEUP", codigo:  "6799204051614",preco: 20.00 },
  { nome: "Coca-Cola 2L ", codigo: "7894900027013", preco: 12.90 },
];

function App() {
  const [codigoLido, setCodigoLido] = useState("");
  const [produto, setProduto] = useState(null);
  const [codigoDigitado, setCodigoDigitado] = useState("");

  const buscarProduto = (codigo) => {
    const encontrado = produtos.find((p) => p.codigo === codigo);
    setProduto(encontrado || null);
  };

  
  // Leitura automática do leitor
  const handleScan = (codigo) => {
    setCodigoLido(codigo);
    buscarProduto(codigo);
  };

  const handleError = (err) => {
    console.error("Erro ao ler código:", err);
  };

  // Digitação manual
  const handleBuscarDigitado = () => {
    setCodigoLido(codigoDigitado);
    buscarProduto(codigoDigitado);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Leitor e Buscador de Código de Barras</h1>

      {/* Leitor automático */}
      <BarcodeReader onError={handleError} onScan={handleScan} />

      {/* Input manual */}
      <div style={{ marginTop: 20 }}>
        <h3>Digite o código de barras:</h3>
        <input
          type="text"
          value={codigoDigitado}
          onChange={(e) => setCodigoDigitado(e.target.value)}
          placeholder="Ex: 7894900011517"
          style={{ padding: 8, width: "250px" }}
        />
        <button
          onClick={handleBuscarDigitado}
          style={{ marginLeft: 10, padding: "8px 15px" }}
        >
          Buscar
        </button>
      </div>

      {/* Resultado */}
      <p style={{ marginTop: 20 }}>
        <strong>Último código usado:</strong> {codigoLido}
      </p>

      {produto ? (
        <div style={{ marginTop: 20, padding: 15, border: "1px solid #ccc" }}>
          <h2>Produto Encontrado</h2>
          <p><strong>Nome:</strong> {produto.nome}</p>
          <p><strong>Código:</strong> {produto.codigo}</p>
          <p><strong>Preço:</strong> R$ {produto.preco.toFixed(2)}</p>
        </div>
      ) : (
        codigoLido && <p style={{ color: "red" }}>Produto não encontrado.</p>
      )}
    </div>
  );
}

export default App;
