import Seam from './Seam';
import SharedContent from './SharedContent';

const METRICS = [
  ['Net return', 'After spreads, swaps and commission, with the period stated.'],
  ['Largest drawdown', 'The deepest fall from a peak, including open losses.'],
  ['Profit factor', 'All gains divided by all losses. Above 1 means a net profit.'],
  ['Expectancy', 'The average result of one trade.'],
  ['Number of trades', 'A small sample can look good by luck.'],
  ['Track record length', 'Months of unbroken live history.'],
];

export default function Results() {
  return (
    <>
      <section className="sec dark" id="record" data-bg="volume">
        <div className="bg" aria-hidden="true" />
        <div className="wrap">
          <div className="head"><h2>Results, verified or not shown</h2><p className="lede">The verified record stays empty until a third-party service is connected to the live account. Screenshots do not count.</p></div>
          <div className="empty">
            <svg viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 65H1000M0 130H1000M0 195H1000M250 0V260M500 0V260M750 0V260" stroke="#2a377f" fill="none" /></svg>
            <div>
              <h3>No verified account connected</h3>
              <p className="fine" style={{ margin: '8px 0 16px' }}>An equity curve and its public verification link will appear here once an account is connected.</p>
              <a className="btn btn-sm" href="https://www.myfxbook.com/help/verification">How verification works</a>
            </div>
          </div>
          <div className="metrics">
            {METRICS.map(([name, text]) => (
              <div key={name}><b aria-label="No data">—</b><strong>{name}</strong><span>{text}</span></div>
            ))}
          </div>
          <p className="fine" style={{ marginTop: 18 }}>Look for both of Myfxbook’s checks: track record verified and trading privileges verified. Verification shows the data is genuine. It does not show that a strategy is safe or will stay profitable.</p>
          <SharedContent />
        </div>
      </section>
      <Seam kind="horizon" from="D" to="L" />
    </>
  );
}
