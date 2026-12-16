// Renders "*word*" in a content string as the oxblood accent.
export default function Accent({ text, as: Tag = 'span', ...rest }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <Tag {...rest}>
      {parts.map((part, i) =>
        part.startsWith('*') ? (
          <em key={i} className="accent">{part.slice(1, -1)}</em>
        ) : (
          part
        ),
      )}
    </Tag>
  );
}
