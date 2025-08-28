import { useState } from "react";

type Quote = {
  quote: string;
};

export default function B5_RandomQuote() {
  const [state, setState] = useState("");
  const quote: Quote[] = [
    { quote: "Học, học nữa, học mãi"},
    { quote: "Thất bại là mẹ thành công"},
    { quote: "Không gì là không thể"},
    { quote: "Kiến tha lâu đầy tổ"},
    { quote: "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau"},
  ];
  
  const handleClick = () => {
    setState(quote[Math.floor(Math.random() * quote.length)].quote);
  };
  return (
    <div>
      <h1>Những câu nói cảm hứng hôm nay:</h1>
      <p>{state}</p>
      <button onClick={handleClick}>Lấy câu mới</button>
    </div>
  );
}