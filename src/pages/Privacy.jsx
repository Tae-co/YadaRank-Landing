import Header from '../components/Header'
import Footer from '../components/Footer'

const styles = {
  main: { maxWidth: '680px', margin: '0 auto', padding: '60px 24px 80px' },
  h1: { fontSize: '32px', fontWeight: '800', letterSpacing: '-0.5px', marginBottom: '8px' },
  updated: { fontSize: '13px', color: '#999', marginBottom: '48px' },
  h2: { fontSize: '17px', fontWeight: '700', marginTop: '40px', marginBottom: '12px', color: '#1a1a1a' },
  p: { fontSize: '15px', color: '#444', marginBottom: '12px' },
  ul: { paddingLeft: '20px', marginBottom: '12px' },
  li: { fontSize: '15px', color: '#444', marginBottom: '6px' },
}

export default function Privacy() {
  return (
    <>
      <Header />
      <main style={styles.main}>
        <h1 style={styles.h1}>Privacy Policy</h1>
        <p style={styles.updated}>Last updated: December 2026</p>

        <p style={styles.p}>YadaRank ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our mobile application.</p>

        <h2 style={styles.h2}>1. Information We Collect</h2>
        <p style={styles.p}>We collect the following information when you sign in:</p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Name and profile picture</strong> — provided via Google or Kakao OAuth</li>
          <li style={styles.li}><strong>Email address</strong> — provided via Google or Kakao OAuth (used for account identification only)</li>
          <li style={styles.li}><strong>Nickname</strong> — displayed in rankings and match history</li>
        </ul>
        <p style={styles.p}>We also collect the following data generated through app usage:</p>
        <ul style={styles.ul}>
          <li style={styles.li}>Game match results and placement records</li>
          <li style={styles.li}>Elo rating scores and ranking history</li>
          <li style={styles.li}>Room membership information</li>
        </ul>
        <p style={styles.p}>We also record how the app is used, including before you sign in (for example, when you open an invite link). Each record contains:</p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>The action and time</strong> — such as opening the app, starting to sign in, creating or joining a group, opening a score sheet, submitting a match, or sharing an invite, with related details such as which group or game it concerned</li>
          <li style={styles.li}><strong>Identifiers</strong> — your internal member number if you are signed in, a random ID created by the app and stored on your device, and a random session ID</li>
          <li style={styles.li}><strong>App information</strong> — platform (iOS, Android, or web) and app version</li>
        </ul>

        <h2 style={styles.h2}>2. How We Use Your Information</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>To create and manage your account</li>
          <li style={styles.li}>To calculate and display player rankings</li>
          <li style={styles.li}>To show match history within your group</li>
          <li style={styles.li}>To understand how the app is used and improve it, using the usage records described above. We store these records on our own service and do not use them for advertising</li>
        </ul>
        <p style={styles.p}>We do not sell or rent your name, email address, nickname, or profile picture, and we do not share them with advertisers. Data used to show ads is described in Section 4.</p>

        <h2 style={styles.h2}>3. Third-Party Services</h2>
        <p style={styles.p}>We use the following third-party authentication services:</p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Google Sign-In</strong> — subject to <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google's Privacy Policy</a></li>
          <li style={styles.li}><strong>Kakao Login</strong> — subject to <a href="https://www.kakao.com/policy/privacy" target="_blank" rel="noreferrer">Kakao's Privacy Policy</a></li>
        </ul>

        <h2 style={styles.h2}>4. Advertising</h2>
        <p style={styles.p}>The Android and iOS apps may show ads provided by <strong>Google AdMob</strong>. When ads are enabled, the Google Mobile Ads SDK may automatically collect the following data and share it with Google and its advertising partners for advertising, analytics, and fraud prevention:</p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Device and account identifiers</strong> — such as the Android advertising ID or Apple's advertising identifier (IDFA)</li>
          <li style={styles.li}><strong>IP address</strong> — may be used to estimate your general location</li>
          <li style={styles.li}><strong>Interactions</strong> — such as app launches, taps, video views, and ads you have seen</li>
          <li style={styles.li}><strong>Diagnostics</strong> — such as crash logs, app launch time, and energy usage</li>
        </ul>
        <p style={styles.p}>Learn more about <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">how Google uses information from apps that use its services</a>.</p>
        <p style={styles.p}>You can control personalized advertising:</p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Android</strong> — reset or delete your advertising ID in your device's ad privacy settings</li>
          <li style={styles.li}><strong>iOS</strong> — allow or deny tracking in Settings &gt; Privacy &amp; Security &gt; Tracking. We do not access the IDFA unless you allow it</li>
          <li style={styles.li}><strong>Google</strong> — manage ad personalization in <a href="https://myadcenter.google.com/" target="_blank" rel="noreferrer">My Ad Center</a></li>
        </ul>
        <p style={styles.p}>Where required by law, we will ask for your consent before showing personalized ads. If you opt out, you may still see ads that are not personalized.</p>

        <h2 style={styles.h2}>5. Data Retention</h2>
        <p style={styles.p}>Your data is retained for as long as your account is active. You may request account deletion at any time by contacting us. Upon deletion, all personal information (name, email, nickname, profile picture), your scores and your ranking history will be permanently removed. To keep other players' scores unchanged, the results of games you played with others remain in their match history as an anonymous “Former member” that contains no personal information and can't be linked back to you. The same applies when you leave a group or community.</p>
        <p style={styles.p}>App usage records linked to your account are deleted as well, including records made on your device before you signed in. If the device was also used with another account, records made while signed out are kept because we cannot tell whose they are. We keep only a count of deleted accounts, with nothing that identifies you.</p>

        <h2 style={styles.h2}>6. Data Security</h2>
        <p style={styles.p}>We take reasonable measures to protect your information. However, no method of transmission over the internet is 100% secure.</p>

        <h2 style={styles.h2}>7. Children's Privacy</h2>
        <p style={styles.p}>YadaRank is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13.</p>

        <h2 style={styles.h2}>8. Changes to This Policy</h2>
        <p style={styles.p}>We may update this Privacy Policy from time to time. We will notify users of any significant changes by updating the date at the top of this page.</p>

        <h2 style={styles.h2}>9. Contact Us</h2>
        <p style={styles.p}>
          If you have any questions about this Privacy Policy, please contact us at:<br />
          <a href="mailto:taecodev66@gmail.com">taecodev66@gmail.com</a>
        </p>
      </main>
      <Footer />
    </>
  )
}
