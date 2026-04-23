export default function PageHead({ eyebrow, locale }) {
  return (
    <div className="page-head">
      <div className="eyebrow">{eyebrow}</div>
      <div className="locale">{locale}</div>
    </div>
  );
}
