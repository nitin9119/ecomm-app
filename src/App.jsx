import "./App.css";
import Card from "./component/Card";

function App() {
  const productArr = [
    {
      id: 1,
      imgUrl:
        "https://images.unsplash.com/photo-1608666634759-4376010f863d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D",
      title: "Classic Sneakers",
      subtitle: "Comfortable everyday wear shoes",
      btnText: "View Product",
    },
    {
      id: 2,
      imgUrl:
        "https://images.unsplash.com/photo-1557418776-16baa07f1368?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Modern Running Shoes",
      subtitle: "Lightweight performance footwear",
      btnText: "Buy Now",
    },
    {
      id: 3,
      imgUrl:
        "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Sporty Trainers",
      subtitle: "Durable shoes for active lifestyle",
      btnText: "Add to Cart",
    },
  ];

  function handleClick(id) {
    console.log(id, "clicked");
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      {productArr.map((ele) => (
        <Card
          key={ele.id}
          id={ele.id}
          imgUrl={ele.imgUrl}
          title={ele.title}
          subtitle={ele.subtitle}
          handleClick={handleClick}
          btnText={ele.btnText}
        />
      ))}
    </div>
  );
}

export default App;
