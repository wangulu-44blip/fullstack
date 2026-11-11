import { useProducts } from "./hooks/useProducts";

function App() {
  const { data } = useProducts();
  console.log(data);

  return <div className="w-full h-screen bg-gray-300">App</div>;
}

export default App;