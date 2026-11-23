function PersonalInfo() {
  const name = "Daus";
  const favLanguage = "JavaScript / React";
  const hobbies = ["Gaming", "Coding", "Hiking"];
  const currentTime = new Date().toLocaleTimeString();

  return (
    <div>
      <h1>{name}</h1>
      <p>Favorite Language: {favLanguage}</p>
      <h3>Hobbies:</h3>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
      <p>Current Time: {currentTime}</p>
      <img src="https://picsum.photos/200" alt="Random placeholder" />
    </div>
  );
}

export default PersonalInfo;