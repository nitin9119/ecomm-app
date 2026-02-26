import React, { useCallback } from "react";
import Buttons from "./Buttons";

function Card(props) {
  const { id, imgUrl, title, subtitle, btnText, handleClick } = props;
  const memorizedHandleClick = useCallback(() => {
    handleClick(id);
  }, [handleClick, id]);
  return (
    <div
      style={{
        width: "260px",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        backgroundColor: "#ffffff",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        cursor: "pointer",
      }}
    >
      <img
        src={imgUrl}
        alt={title}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
        }}
      />

      <div
        style={{
          padding: "16px",
        }}
      >
        <h4
          style={{
            margin: "0 0 8px 0",
            fontSize: "18px",
            fontWeight: "600",
            color: "#222",
          }}
        >
          {title}
        </h4>

        <p
          style={{
            margin: "0 0 12px 0",
            fontSize: "14px",
            color: "#666",
          }}
        >
          {subtitle}
        </p>

        <div style={{ marginTop: "10px" }}>
          <Buttons
            handleClick={memorizedHandleClick}
            btnCta={btnText}
            btnType="primary"
          />
        </div>
      </div>
    </div>
  );
}

export default Card;
