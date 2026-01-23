import "./App.css";
import Weather from "./components/Weather";

function App() {
  return (
    <div className="flex flex-col h-dvh">
      <main className="flex-1">
        <Weather />
      </main>
    </div>
  );
}

export default App;
