import useGameStore from "./store/gameStore";
import ChessBoard from "./components/ChessBoard";


const App = () => {
  const board = useGameStore((state)=>state.board)

  return (
    <div>
      <p>Hello, Please Play with the AI and help me improve the model</p>

      <div className="w-1/3">
        <ChessBoard board={board} />
      </div>
    </div>
  );
};

export default App;
