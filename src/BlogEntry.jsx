function BlogEntry(props) {
  const ButtonLabel = "SMASH ME!!!";
  return (
    <div>
      <h2>{props.title}</h2>
      <p style={{ maxWidth: "600px", margin: "0 auto" }}>{props.summary}</p>
      <br />
      <button style={{ maxWidth: "200px" }}>{ButtonLabel}</button>
    </div>
  );
}

export default BlogEntry;
