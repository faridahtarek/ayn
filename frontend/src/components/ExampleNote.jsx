// Ayn: the line above example cards (examples.js), so no one mistakes them for real farms
function ExampleNote({ text }) {
  return (
    <div className="example-note">
      <span className="co-badge co-example">Example</span>
      {/* text: what the examples show, and where real farms will appear */}
      <span>{text} These are examples, not real farms.</span>
    </div>
  );
}

export default ExampleNote;
