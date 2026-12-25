import React from 'react';
import MeetingLayout from './MeetingLayout';

const December20th2026Meeting: React.FC = () => (
  <MeetingLayout
    dateTitle="December 20th, 2026"
    weekday="Sunday"
    accent="#8a3b5e"
    accentBg="#f7e3ec"
    participants={['Marzook', 'Riyaz', 'Hyder', 'Priven (briefly!)', 'Rahim']}
    points={[
      {
        title: 'The Two-Minute Guest — Priven',
        body: 'Priven hopped into the Sunday meeting for a few minutes and ran away, as usual, to save his job. Sunday is not a mandatory working day — this is not Dubai — but he still has to show up at the office so he does not get fired. Attendance: marked. Presence: questionable. Escape speed: impressive.',
      },
      {
        title: 'Marzook, the New Father',
        body: 'Marzook spoke a little about his recent visit to India, and then proudly showed us his son, who was absolutely lovely. The whole meeting paused for the newest member of the family — easily the best-looking participant we have ever had, and the only one who did not interrupt anybody.',
      },
      {
        title: 'Uncle Riyaz, Least Bothered',
        body: 'His nephew, Mister Riyaz, was the least bothered person in the meeting about seeing the newborn kid in the family. He was far too busy with his new friends (including gals) in Udupi, where they are apparently constructing a dam, a village and an industry, as he claims. He is living there, working there, chilling there — a full free-bird life, which Maharoof is deeply jealous of right now.',
      },
      {
        title: 'The Missing Maharoof',
        body: 'Speaking of Maharoof — he did not join this meeting. The committee suspects this may be because he did not want to face Riyaz and hear one more episode of the Udupi free-bird lifestyle. The rest of the absentees provided their usual excuses for not meeting, which nobody believed, as usual.',
      },
      {
        title: 'Hyder Shows Off — Villa and Black Beast',
        body: 'Hyder was there, as usual, and showed off his new villa in Mirdif City Centre, along with his new Sierra — the black beast. Between the villa tour and the truck tour, Hyder single-handedly raised the property value of this meeting.',
      },
      {
        title: 'A Short Meeting',
        body: 'The meeting did not run long, since the others did not join. Five names on the list, one escape artist, one newborn star, one free bird, one villa owner — and still, somehow, a full Ashramam Sunday.',
      },
    ]}
    footer="That's all for the minutes. If anything is missing, feel free to approach the admin, who can update the content accordingly."
  />
);

export default December20th2026Meeting;
