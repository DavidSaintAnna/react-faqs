import { useState } from "react";
import iconPlus from "../assets/images/icon-plus.svg";
import iconMinus from "../assets/images/icon-minus.svg";

function Faq({ title, description }) {
    const [value, setValue] = useState(false);

    function handleClick() {
        setValue(prev => !prev);
    }
  return (
    <>
      <div className="faq-question">
        <h2>{title}</h2>
        <button onClick={handleClick}>
          <img src={value ? iconMinus : iconPlus} alt="" />
        </button>
      </div>
      <p>{value ? description : null}</p>
    </>
  );
}

export default Faq;
