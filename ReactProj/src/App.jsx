import Counter from "./counter";
import ChangeTheme from "./ChangeTheme";
import GoogleTabs from "./GoogleTabs";
import TodosCrud from "./TodosCrud";
import Button from "./Button"

export default function App() {
  const handleButtonClick = () => {
  };

  return (
    <>
     {/* <header>header</header>
      <Counter />
      <ChangeTheme />
      <GoogleTabs /> */}
      <TodosCrud />
      
      <Button 
        onClick={handleButtonClick} 
        size="lg" 
        rounded="rounded" 
      />
    </>
  );
}