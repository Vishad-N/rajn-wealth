// The site-wide disclaimer. Use <Disclaimer /> wherever content, charts, results or paid programmes appear.
export const DISCLAIMER_TEXT =
  'Content on Rajn Wealth is general education. It is not financial advice or a recommendation. Trading involves a significant risk of loss.';

// `tone="dark"` is for charcoal sections. Extra classes / inline style pass straight through.
export default function Disclaimer({ tone, className = '', style }) {
  return (
    <p className={`disclaimer${tone === 'dark' ? ' on-dark' : ''}${className ? ` ${className}` : ''}`} style={style}>
      <strong>Disclaimer:</strong> {DISCLAIMER_TEXT}
    </p>
  );
}
