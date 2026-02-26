import React from "react";

const Buttons = React.memo(function Buttons(props) {
  const { handleClick, btnCta, btnType } = props;

  return (
    <button
      style={{
        color: btnType === "primary" ? "green" : "grey",
      }}
      onClick={handleClick}
    >
      {btnCta}
    </button>
  );
});

export default Buttons;
