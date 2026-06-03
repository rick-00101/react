function Card(props) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "16px",
        margin: "10px",
        width: "250px",
        borderRadius: "10px",
      }}
    >
      <img
        src={props.image}
        alt={props.name}
        width="100%"
      />

      <h2>{props.name}</h2>
      <p>Role: {props.role}</p>
      <p>Age: {props.age}</p>
    </div>
  );
}

export default Card;