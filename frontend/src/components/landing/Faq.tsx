import { SITE } from '@/config/site';
import Seam from './Seam';

const QUESTIONS: [string, string][] = [
  ['Can you guarantee a return?', 'No. Nobody can. Treat any promise of fixed or guaranteed forex profit as a warning sign.'],
  ['How often do retail traders lose?', 'In 2018 the European regulator ESMA reported that 74–89% of retail accounts trading CFDs typically lost money. Leveraged forex is often traded as a CFD.'],
  ['Is forex trading legal where I live?', 'It depends on your country. In India, residents may trade forex only with authorised persons and on authorised platforms or recognised exchanges, for permitted purposes. The RBI’s alert list is not complete, so a platform missing from it is not automatically approved.'],
  ['How much leverage should I use?', 'Let the position size calculator decide from your stop and risk. For scale, EU rules cap retail leverage on major currency pairs at 30 to 1. A cap is a limit, not a suggestion.'],
];

export default function Faq() {
  const questions = SITE.offerStatement
    ? [...QUESTIONS, ['Do you manage money or sell signals?', SITE.offerStatement] as [string, string]]
    : QUESTIONS;

  return (
    <>
      <section className="sec light" id="faq" data-bg="wavelines">
        <div className="bg" aria-hidden="true" />
        <div className="wrap faq">
          <div><h2>Straight answers</h2><p className="lede" style={{ marginTop: 16 }}>Ask these of anyone who trades in public, including us.</p></div>
          <div>
            {questions.map(([question, answer], index) => (
              <details key={question} open={index === 0}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>
      <Seam kind="tide" from="L" to="W" />
    </>
  );
}
