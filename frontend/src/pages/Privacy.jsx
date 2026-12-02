// The privacy policy page. It can be read without signing in, and is linked from every page's footer.
//
// It has two parts. The first is the West Florida Chapter's own privacy policy, as the chapter wrote it; do not
// reword it here, change it only when the chapter changes it. The second is a supplement about this board website,
// which must stay true: when what the site collects or shows changes, change it in the same pull request.
export const POLICY_UPDATED = 'November 2026';
export const SUPPLEMENT_UPDATED = '1 December 2026';

const PRESIDENT = 'President@westfloridaisaca.org';
const MEMBERSHIP = 'Membership@westfloridaisaca.org';
const CONTACT_PAGE = 'https://www.westfloridaisaca.org/contact-us/';
const Mail = ({ to }) => <a href={`mailto:${to}`}>{to}</a>;
const Out = ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;

export default function Privacy({ standalone }) {
  // The address is used for the site's pages, so this jumps down the page without changing it.
  const toSupplement = (event) => {
    event.preventDefault();
    document.getElementById('privacy-board-site')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <article className="wf-prose" id="privacy">
      {standalone && <p className="wf-prose-back"><a href="#home">Back to sign-in</a></p>}
      <h2 className="wf-h2">West Florida ISACA Privacy Policy: Your Privacy Rights</h2>
      <p className="wf-sub">Last updated: {POLICY_UPDATED}. <a href="#privacy" onClick={toSupplement}>How this board website handles member information</a> is at the end.</p>

      <p>This Privacy Policy describes how the West Florida Chapter of ISACA (“ISACA Chapter”, “we” or “us”) collects,
        uses, shares, and retains personal information when you use this ISACA Chapter site
        at <Out href="https://www.westfloridaisaca.org/">www.westfloridaisaca.org</Out> (the “Site”), or when you interact
        with us in person. Personal information is data that can be used to identify you directly or indirectly or to
        contact you including, but not limited to, your name, mailing address, email address, and telephone number.</p>
      <p>Please note that this Privacy Policy does not apply to information collected or used by the global ISACA web
        sites, or mobile applications, which is governed by the Privacy Notice located
        at <Out href="https://www.isaca.org/privacy-policy">https://www.isaca.org/privacy-policy</Out>. Also, this Privacy
        Policy does not cover the practices of any of our Chapter’s business partners (such as vendors, sponsors, or
        advertisers), and does not apply to personal information that we collect from or about our employees,
        consultants, contractors, vendors, sponsors, or advertisers.</p>

      <h3 className="wf-h3">Modifications to this Policy</h3>
      <p>From time to time, we may need to update or modify this Privacy Policy, including to address changes in the law,
        new issues or to reflect changes on our Site. When we update this Privacy Policy, we will change the “Last
        Updated” date at the top of the Policy so you know it has been updated. To the extent required by law, we will
        notify you of material changes to this Privacy Policy.</p>

      <h3 className="wf-h3">International Visitors</h3>
      <p>Our Site is for individuals located in the United States. If you are not a resident of the United States, your
        country’s data protection laws may differ from those in the United States, and may provide a greater protection.
        ISACA has over two hundred local chapters throughout the world. To find your local chapter, you can conduct a
        search on ISACA’s Local Chapters page.</p>

      <h3 className="wf-h3">Collection of Personally Identifiable Information</h3>
      <p>We collect personal information from you when you interact with our Site and when you use our services. We may
        collect information directly from you through, for example, online and offline registration forms for events,
        exams or meetings.</p>
      <p><b>Events.</b> We may host events that include in-person and virtual conferences, training, knowledge sharing
        and webinars. If you register for an event, we may collect information from you such as: first name, last name,
        ISACA ID, email address, phone number, credit card and other payment information, business address, the type of
        business you work for or with, and your role in that business, as well as demographic information including where
        you live and work, gender, and information such as courses or areas of study or volunteer activities in which you
        may be interested. We use the information you give us to provide you with event services. To the extent the
        information requested is not required for your participation in a given ISACA Chapter program, you will be told
        which information is optional. Should you fail to provide optional information, certain ISACA Chapter programs or
        features may not be available to you.</p>
      <p><b>Presenter.</b> If you are a presenter at one of our events, we will collect information about you such as
        your name, gender, employer, contact information and your photograph, and we may also collect information
        provided by event attendees who evaluated your performance as a presenter.</p>
      <p><b>Committee Member.</b> We may also collect your personal information if you are a committee member, or when
        you assist with initiatives or projects, or when you serve as a Chapter Officer, or on the Chapter Board.</p>
      <p><b>Chapter Meetings.</b> We may also collect your personal information when you attend a Chapter Meeting.</p>
      <p><b>Communications.</b> If you communicate or correspond with us by email, through postal mail, via telephone or
        through other forms of communication, we may collect the information you provide as part of those
        communications. For example, if you correspond with us through email, we may collect and store the email address
        you use to send the applicable correspondence and use it to respond to your inquiry; to notify you of other ISACA
        Chapter events; or to keep a record of your complaint, accommodation request, and similar purposes.</p>
      <p>We may also maintain information about you that you do not directly provide, whether it is information received
        from third parties, such as business partners who provide exam administration services, or information we collect
        about your activities. For example, we may keep track of which events you have attended, which exams you have
        taken, which boards and committees you have served on, and which offices you have held.</p>

      <h3 className="wf-h3">Passive Online Data Collection: Information We Automatically Collect</h3>
      <p>As you navigate through and interact with our Site, we may use automatic data collection technologies to collect
        certain information about your device (computer, tablet, smart phone) and your activities, including:</p>
      <p>If you access our Site through a computer, we may automatically collect information such as your browser type
        and version, computer and connection information, IP address, mobile device advertising identifier, Media Access
        Control (MAC) address, pages you have visited, type of device, operating system name and version, device
        manufacturer, browser information (type, version), screen resolution, Internet service provider or mobile
        carrier’s name, connection speed and connection type, date stamp, URL of the last webpage visited before visiting
        our Site, and URL of the first page visited after leaving our Site, pages viewed, time spent on a page, click
        through, queries made, search results selected, comments made, search history, type of service requested,
        purchases made, and information collected through cookies, pixel tags, and other technologies.</p>
      <p>If you access our Site through a mobile device, we may also be able to identify the location of your mobile
        device. We use your location information (if shared) to identify the geographic locations from which our content
        is accessed so that we can better understand what content topics may be most relevant in that region, and to
        develop resources around those content topics. You may choose not to share your location details with us by
        adjusting your mobile device’s location services settings.</p>
      <p>Cookies are small files, typically of letters and numbers, downloaded onto your computer or mobile device when
        you visit certain websites. When you return to these websites, or visit other websites that use the same cookies,
        the websites recognize these cookies and your browsing device. A cookie cannot read data off your hard drive or
        read cookie files created by other websites. You can set yours to refuse cookies, or to alert you when cookies
        are being sent; however, if you disable cookies, the full functionality of our Site may not be available to you.
        More information on cookies and their use can be found
        at <Out href="https://www.aboutcookies.org">www.aboutcookies.org</Out> or <Out href="https://www.allaboutcookies.org">www.allaboutcookies.org</Out>.</p>
      <p>Cookies set by the website operator are called “first party cookies”. Cookies set by parties other than the
        website operator are called “third party cookies”. The parties that set third party cookies can recognize your
        web browser both when it visits our Site and when it visits certain other websites where the third party’s
        cookies are also present.</p>
      <p>On our Site, there may be certain third-party advertisers whose advertisements contain cookies that collect data
        from you. Some of those cookies may contain tracking mechanisms that observe your behavior across multiple Sites.
        We do not control the use of cookies by advertisers or third parties displaying data on the Site or on the sites
        you visit using links from the Site.</p>

      <h3 className="wf-h3">Why We Collect Your Information</h3>
      <p>We will only use your information as described in this Policy or as disclosed to you prior to such processing
        taking place. We may use your personal information:</p>
      <ul>
        <li>To provide our services to you, such as registering you for event or training programs;</li>
        <li>To respond to your requests;</li>
        <li>To advise you with information about other events or services which we believe may be of interest to you;</li>
        <li>To improve the services, training, and events that we provide;</li>
        <li>To improve our services and to detect, prevent and address technical issues; and</li>
        <li>To enforce compliance with our agreements, codes of conduct and this policy.</li>
      </ul>

      <h3 className="wf-h3">Sharing of Your Information</h3>
      <p>We may share your personal information with third parties for legitimate business purposes, including for the
        following reasons or in the following circumstances:</p>
      <ul>
        <li>To vendors or third parties who deliver or provide goods and services or otherwise act on our behalf or at
          our direction, which third parties include, for example, exam testing agencies and training providers and
          partners, product-fulfillment companies, third-party event hosts, other third parties who may provide services
          on web sites that are accessible from links on our Site, and credit card companies processing payment;</li>
        <li>To our volunteers and board members to provide our services;</li>
        <li>To ISACA and other ISACA chapters, the IT Governance Institute, and if you participate in our “Enterprise
          Participation Program,” or our “Academic Relations Program” your information will be shared with your
          organization’s program coordinator;</li>
        <li>If you are an event attendee, speaker, or sponsor, certain of your information will be included in the event
          roster, which roster will be publicly disclosed, and may also be shared with third-party event sponsors and
          exhibitors;</li>
        <li>To investigate potentially fraudulent or questionable activities;</li>
        <li>In anticipation of and in the course of an actual or potential sale, reorganization, consolidation, merger,
          or amalgamation of all or part of our business or operations; and</li>
        <li>When we believe it is necessary to cooperate with law enforcement or in response to a government request,
          including if specifically requested or required, as otherwise permitted by law, and for other valid ISACA
          Chapter business purposes.</li>
      </ul>
      <p>We also may use your profile information on an aggregate basis, without personal identifiers, to provide third
        parties with information, such as to help us develop new features and content for the Site, and to provide
        Sponsors and others with aggregate information about our users and the usage patterns of the Site.</p>

      <h3 className="wf-h3">Data Retention</h3>
      <p>We will retain your personal information for as long as is needed to fulfil the purposes outlined in this
        Privacy Policy, unless a longer retention period is required or permitted by law (such as tax, legal, accounting
        or other purposes). When we have no justifiable business need to process your personal information, we will
        either delete or anonymize it.</p>

      <h3 className="wf-h3">Security</h3>
      <p>We use reasonable measures to safeguard your personal information and follow applicable laws regarding
        safeguarding such information under our control. We cannot guarantee, however, that your information will remain
        100% secure. The Internet by its nature is a public forum, and we encourage you to use caution when disclosing
        information online. Often, you are in the best situation to protect yourself online. You are responsible for
        protecting your username and password from third party access, and for selecting passwords that are secure.</p>

      <h3 className="wf-h3">Your Choices</h3>
      <p>If you receive commercial electronic communications from us, you can unsubscribe from the receipt of future
        commercial electronic communications from us by clicking on the “unsubscribe link” provided in such
        communications.</p>
      <p>To help us keep your personal information up to date, you can request access to and seek to correct the personal
        information we maintain about you, by contacting us at <Mail to={MEMBERSHIP} />. In your request, please make
        clear what information you would like to have changed. For your protection, we may need to verify your identity
        before implementing your request. We will try to implement your request as soon as reasonably practicable. We
        reserve the right to refuse to act on a request that is manifestly unfounded or excessive (for example because it
        is repetitive) and/or to charge a fee that takes into account the administrative costs for providing the
        information or taking the action requested.</p>

      <h3 className="wf-h3">California Residents</h3>
      <p>This section applies only to California residents.</p>
      <p>California’s “Shine the Light” law (Civil Code Section § 1798.83) permits users of our services that are
        California residents to request certain information regarding our disclosure of personal information to third
        parties for their direct marketing purposes, to the extent applicable. To exercise your rights, you may make one
        request annually by writing us at the address listed in the Contact Information section at the end of this
        Policy. Indicate in your letter that you are making a “Shine the Light” inquiry.</p>
      <p>If you are a California resident under the age of 18, and you are a registered visitor of a Site, you may
        request that we remove content or information that you posted on the Site or stored on our servers, by submitting
        a request in writing as indicated in the Contact Information section below, and clearly identifying the content
        or information that you wish to have removed, and providing sufficient information to allow us to locate the
        content or information to be removed.</p>
      <p>Your browser may allow you to adjust your browser settings so that “do not track” requests are sent to the
        websites that you visit. However, we do not respond to “Do Not Track” (DNT) signals. To determine whether a
        third-party service honors “Do Not Track” requests, please read the third-party service’s privacy policy.</p>

      <h3 className="wf-h3">Links to Third-Party Sites</h3>
      <p>From time to time, we will provide links to third-party web sites, or advertisements will contain links to
        third-party sites. For example, we may link to a third party who is assisting in or is providing online training
        services. These links are provided as a service to you. These third-party sites are operated by independent
        entities that have their own privacy policies. This Privacy Policy does not apply to those third-party sites or
        to how those third parties may collect or use your personal information. We have no control over the content
        displayed on such third-party sites, nor over the measures, if any, that are taken by such sites to protect the
        privacy of your information.</p>

      <h3 className="wf-h3">Children</h3>
      <p>We do not knowingly collect personal information from persons under the age of 16. If you are a parent of a
        child under 16, and you believe that your child has provided us with information about him or herself, please
        contact us via the information in the Contact Information section below.</p>

      <h3 className="wf-h3">Contact Information</h3>
      <p>If you have questions or concerns about this Privacy Policy or how we process your personal information, please
        email us at <Mail to={PRESIDENT} /> or use our <Out href={CONTACT_PAGE}>Contact Us page</Out>.</p>

      <hr className="wf-prose-rule" />

      <h2 className="wf-h2" id="privacy-board-site">Supplement: this board website</h2>
      <p className="wf-sub">Last updated {SUPPLEMENT_UPDATED}. This part describes the board's reporting site specifically. It adds
        detail to the policy above and does not replace it.</p>

      <p>This site helps the chapter's board plan events, outreach and membership work. It is open to signed-in board
        members only, and it shows counts, never a list of people.</p>

      <h3 className="wf-h3">What it holds about members</h3>
      <p>Each month the chapter's Director of Membership downloads the member reports that ISACA provides to chapter
        leaders. Before anything is stored, the site removes names, email addresses, phone numbers and street addresses.
        ISACA member numbers are replaced by a code that cannot be turned back into the number without a key the chapter
        keeps apart from the site. Any employer, city or ZIP code that fewer than five members share is left out.</p>
      <p>What is kept for each member is: home ZIP code, city and county; employer; seniority, job function and
        professional area, as the member described them to ISACA; membership type and level, and gender as recorded by
        ISACA; the ISACA credentials held; and the month and year of joining and of membership expiry. The site also
        keeps how these details change from month to month, including that a membership ended.</p>
      <p>Every load is checked by software for personal details before it is stored, and a load that fails the check
        stores nothing. ISACA's report files are deleted once they have been loaded.</p>

      <h3 className="wf-h3">This is not anonymous data</h3>
      <p>A member's record cannot be looked up by name, but the details that remain can be unusual in combination, and
        someone who already knows a member well might recognise them in a small count. So the site shows nothing when the
        filters select fewer than five members, and lists a city only where five or more of the members shown live.
        Charts can still show small numbers. In particular, with filters on, the Employers tab can show fewer than five
        members at a listed employer. Board members are expected to use the figures for chapter planning only, and not to
        try to work out who a figure refers to.</p>

      <h3 className="wf-h3">What it holds about people who sign in</h3>
      <p>The email address and role of each account; a scrambled form of the password, which cannot be read back; and a
        record of sign-ins, failed sign-ins, sign-outs and account changes, with the time of each.</p>

      <h3 className="wf-h3">Cookies on this site</h3>
      <p>This site sets one cookie when you sign in. It keeps you signed in, is removed when you sign out, and ends on
        its own after 8 hours, or after 2 hours without use. Your choice of light or dark and of colour theme is saved in
        your browser. This site carries no advertising, no analytics and no tracking by other companies, and loads
        nothing from other websites.</p>

      <h3 className="wf-h3">Use, storage and your choices</h3>
      <p>The board uses the figures to choose where and when to hold events, which topics and credentials to support, how
        renewal is going, and which employers to approach about sponsorship or hosting. This site holds no contact
        details, so it cannot be used to contact individual members. The information is kept on a computer the chapter
        controls, and none of it is in the site's public source code.</p>
      <p>To correct your details, update your profile at isaca.org; the correction reaches this site with the next
        monthly report. To ask what this site holds about you, or to ask for it to be removed, write
        to <Mail to={MEMBERSHIP} />.</p>

      <h3 className="wf-h3">Pages still to come</h3>
      <p>Event Management, Speaker Management and Contact Us are not built yet. This supplement will be updated before
        any of them starts collecting anything.</p>
    </article>
  );
}
