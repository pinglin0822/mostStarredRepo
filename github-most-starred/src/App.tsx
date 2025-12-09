import RepoList from "./components/RepoList";

function App() {
  return (
    <div className="main-body" style={{ maxWidth: 900, margin: "auto" }}>
      <h1 style={{ textAlign: "center" }}>
        Most Starred GitHub Repos (Last 10 Days)
      </h1>
      <RepoList />
    </div>
  );
}

export default App;
