export default function Exercise4() {
  const message = "Hello World";

  return (
    <div>
      <h1>Welcome</h1>
      <p>Message: {message}</p>
      <img src="logo.png" alt="Logo" />
      <div className="container">
        <span>Item 1</span>
        <span>Item 2</span>
      </div>
    </div>
  );
}