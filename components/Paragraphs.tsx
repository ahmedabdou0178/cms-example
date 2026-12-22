// Renders plain text safely: blank lines split paragraphs, single newlines become <br>.
// React escapes all text, so no HTML from the editor is ever injected.
export default function Paragraphs({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).filter((b) => b.trim().length > 0);
  return (
    <>
      {blocks.map((block, i) => (
        <p key={i}>
          {block.split('\n').map((line, j, arr) => (
            <span key={j}>
              {line}
              {j < arr.length - 1 && <br />}
            </span>
          ))}
        </p>
      ))}
    </>
  );
}
