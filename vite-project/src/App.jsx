function App()
{
  const username = "monkey";
  const currentVibe = "Sua vibe no momento";
  const postTime = new Date().toLocaleTimeString()

  return(
    <main className="feed-conteiner">
      <header>
      <h1> family monkey</h1>
      </header>
      <articler className="post-card">
        <h3>@{username} </h3>
        <p>vibe do momento: <strong>{currentVibe}</strong></p>
        <time>Postando as:{postTime}</time>

      </articler>

    </main>
  );
}

export default App;