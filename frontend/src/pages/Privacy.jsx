// The site's privacy policy. It can be read without signing in, and is linked from every page's footer.
// Keep it true: when what the site collects or shows changes, change this page in the same pull request.
export const PRIVACY_UPDATED = '1 December 2026';

export default function Privacy({ standalone }) {
  return (
    <article className="wf-prose" id="privacy">
      {standalone && <p className="wf-prose-back"><a href="#home">Back to sign-in</a></p>}
      <h2 className="wf-h2">Privacy policy</h2>
      <p className="wf-sub">ISACA West Florida Chapter board website. Last updated {PRIVACY_UPDATED}.</p>

      <p>This site helps the chapter's board plan events, outreach and membership work. It is for board members only, and
        it shows counts, never a list of people. This page explains what the site holds, where that comes from, and what
        it is used for.</p>
      <p>The chapter runs this site. It is separate from isaca.org, and ISACA's own privacy notice covers what ISACA
        International collects when you join, renew or use its services.</p>

      <h3 className="wf-h3">What the site holds about members</h3>
      <p>Each month the chapter's Director of Membership downloads the member reports that ISACA provides to chapter
        leaders. Before anything is stored, the site removes:</p>
      <ul>
        <li>names, email addresses, phone numbers and street addresses;</li>
        <li>ISACA member numbers, which are replaced by a code that cannot be turned back into the number without a key
          the chapter keeps apart from the site;</li>
        <li>any employer, city or ZIP code that fewer than five members share.</li>
      </ul>
      <p>What is kept for each member is:</p>
      <ul>
        <li>home ZIP code, city and county, where five or more members share them;</li>
        <li>employer, where five or more members named it;</li>
        <li>seniority, job function and professional area, as the member described them to ISACA;</li>
        <li>membership type and level, and gender as recorded by ISACA;</li>
        <li>the ISACA credentials held;</li>
        <li>the month and year of joining and of membership expiry.</li>
      </ul>
      <p>The site also keeps how these details change from one month's report to the next, including that a membership
        ended, so that the board can see how the chapter is changing over time.</p>
      <p>Every load is checked by software for personal details before it is stored, and a load that fails the check
        stores nothing. ISACA's report files are deleted once they have been loaded.</p>

      <h3 className="wf-h3">This is not anonymous data</h3>
      <p>With names and contact details removed, a member's record cannot be looked up by name. But the details that
        remain can be unusual in combination, and someone who already knows a member well might recognise them in a small
        count. For that reason:</p>
      <ul>
        <li>the site is open only to signed-in board members;</li>
        <li>it shows nothing when the filters select fewer than five members;</li>
        <li>cities are listed only where five or more of the members shown live.</li>
      </ul>
      <p>Charts can still show small numbers. In particular, with filters on, the Employers tab can show fewer than five
        members at a listed employer. Board members are expected to use the figures for chapter planning only, and not to
        try to work out who a figure refers to.</p>

      <h3 className="wf-h3">What the site holds about people who sign in</h3>
      <ul>
        <li>The email address of each account, and its role.</li>
        <li>A scrambled form of the password. The password itself is never stored and cannot be read back.</li>
        <li>A record of sign-ins, failed sign-ins, sign-outs and account changes, with the time of each.</li>
      </ul>

      <h3 className="wf-h3">Cookies and what is saved in your browser</h3>
      <p>The site sets one cookie when you sign in. It keeps you signed in, is removed when you sign out, and ends on its
        own after 8 hours, or after 2 hours without use. Your choice of light or dark and of colour theme is saved in your
        browser and is not sent to the site.</p>
      <p>There is no advertising, no analytics and no tracking by other companies. The site loads nothing from other
        websites.</p>

      <h3 className="wf-h3">What the information is used for</h3>
      <p>The board uses the figures to choose where and when to hold events, which topics and credentials to support, how
        renewal is going, and which employers to approach about sponsorship or hosting. The site is not used to contact
        individual members, and it could not be: it holds no contact details.</p>
      <p>The chapter does not sell this information or share it outside the board.</p>

      <h3 className="wf-h3">Where it is kept, and for how long</h3>
      <p>The information is kept on a computer the chapter controls. It is not published, and none of it is in the site's
        public source code.</p>
      <p>Member information, including the month-to-month history, is kept while the chapter uses the site for planning.
        An account is kept until an administrator removes it, and the sign-in record is kept for security review.</p>

      <h3 className="wf-h3">Your choices</h3>
      <ul>
        <li>To correct your details, update your profile at isaca.org. The correction reaches this site with the next
          monthly report.</li>
        <li>To ask what this site holds about you, or to ask for it to be removed, contact the chapter's Director of
          Membership. The chapter can find a record from an ISACA member number, using the key it keeps apart from the
          site.</li>
      </ul>

      <h3 className="wf-h3">Pages still to come</h3>
      <p>Event Management, Speaker Management and Contact Us are not built yet. They will hold information about speakers
        and about people who write to the chapter. This policy will be updated before any of them starts collecting
        anything.</p>

      <h3 className="wf-h3">Changes to this policy</h3>
      <p>When what the site collects or shows changes, this page changes with it, and the date at the top is updated.</p>
    </article>
  );
}
