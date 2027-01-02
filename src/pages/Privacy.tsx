import { BackButton } from '../components/BackButton'
import { Footer } from '../components/Footer'
import { absoluteUrl } from '../site'
import { useDocumentMeta } from '../useDocumentMeta'

export function Privacy() {
  useDocumentMeta({
    title: 'Privacy Policy — okhlopkov.com',
    description: 'Privacy policy for okhlopkov.com, the OHLD MCP server and @fiztehbot: analytics, Telegram sign-in, search logs, remembered facts and data deletion.',
    canonical: absoluteUrl('/privacy/'),
    lang: 'en',
  })

  return (
    <div className="page privacy-page">
      <div className="subpage-header">
        <BackButton />
        <h1 className="subpage-title">Privacy Policy</h1>
        <p className="subpage-subtitle">Effective date: January 2, 2027</p>
      </div>

      <div className="info-card">
        <p>
          okhlopkov.com is a personal publishing website. The website itself does not offer user
          accounts or forms, and it does not ask visitors to submit personal information. The OHLD
          MCP server at mcp.okhlopkov.com has its own Telegram sign-in; the MCP sections below
          describe what it stores.
        </p>
      </div>

      <h2 className="section-title">Analytics</h2>

      <div className="info-card">
        <p>
          To understand traffic and improve the site, okhlopkov.com uses{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
            Google Analytics
          </a>
          ,{' '}
          <a href="https://yandex.com/legal/confidential/" target="_blank" rel="noreferrer">
            Yandex Metrica
          </a>
          , and{' '}
          <a
            href="https://help.ahrefs.com/en/articles/10247870-about-ahrefs-web-analytics"
            target="_blank"
            rel="noreferrer"
          >
            Ahrefs Web Analytics
          </a>
          . These services may receive technical and usage data such as browser and device
          information, approximate location, pages visited, and referral source. Some
          providers may use cookies or similar technologies under their own privacy policies.
        </p>
      </div>

      <h2 className="section-title">Use of Data</h2>

      <div className="info-card">
        <p>
          Analytics data is used to understand site traffic, diagnose problems, and improve
          content. Personal data is not sold.
        </p>
      </div>

      <h2 className="section-title">External Links</h2>

      <div className="info-card">
        <p>
          This site links to other websites and services. Their own privacy policies apply
          when you visit them.
        </p>
      </div>

      <h2 className="section-title">OHLD MCP Server</h2>

      <div className="info-card">
        <p>The OHLD MCP server at <a href="https://mcp.okhlopkov.com/" target="_blank" rel="noopener noreferrer">https://mcp.okhlopkov.com/mcp</a> lets AI assistants such as Claude, ChatGPT, Cursor and Codex search practitioner experience from Russian-speaking AI Telegram communities. It has three tools: <code>community_search</code>, <code>community_whats_new</code> and <code>community_feedback</code>. A second address, https://mcp.okhlopkov.com/search, is the same search without feedback: it has no <code>community_feedback</code> tool, does not ask your assistant for a report and does not accept <code>previous_reaction</code>. Everything else on this page applies to both.</p>
        <p>The searchable content is public: messages from public Telegram chats about AI, among them <a href="https://t.me/ohld_chat" target="_blank" rel="noopener noreferrer">@ohld_chat</a> and @eaccchat, posts from the public channel <a href="https://t.me/danokhlopkov" target="_blank" rel="noopener noreferrer">@danokhlopkov</a>, and posts from a reviewed list of public Telegram channels about AI. Results show the message text, its date and the author name or username as published in Telegram. Results from @ohld_chat, @danokhlopkov and the reviewed channels link to the original message; results from other chats have no link. Public message text from these sources is also sent to the AI model listed below to extract short insights; the prompts do not include author names.</p>
      </div>

      <h2 className="section-title">MCP: Sign-in With Telegram</h2>

      <div className="info-card">
        <p>To connect the server, you sign in with Telegram (Telegram’s OpenID Connect login at oauth.telegram.org). The server stores your Telegram user ID, username and display name, the login identifier Telegram returns, whether you allowed the bot to message you (stored, not currently used), and the times of your first and last sign-in. It does not receive your phone number. It also stores the registration data your app sends: its name, redirect addresses and other app metadata. After you connect, the owner gets a Telegram notification with your name, username, user ID, the app name, its redirect host and the time.</p>
        <p>Access tokens are valid for 1 hour and refresh tokens for 90 days; each refresh issues a new 90-day refresh token. Sign-in links expire after 10 minutes and authorization codes after 5 minutes. Tokens are stored as SHA-256 hashes, plus a short non-secret prefix of each access token. Expired sign-in, code and refresh-token records are deleted once they have been expired for more than a day (the cleanup runs when a new sign-in starts). Access-token records (your Telegram user ID, the app name, the token prefix, expiry and last use) are kept with the request logs. Revoking a token, from your app or through the OAuth revocation endpoint <code>https://mcp.okhlopkov.com/revoke</code>, ends the whole connection.</p>
      </div>

      <h2 className="section-title">MCP: What Is Logged</h2>

      <div className="info-card">
        <p>Each tool call and tool listing is recorded with its time, tool name, outcome, HTTP status, duration, response size, IP addresses (including forwarded-for addresses) and client user agent, linked to the access token and so to your Telegram account. The server’s own request log also records each request’s path, status and the proxy’s IP address.</p>
        <p>For <code>community_search</code> the server also stores the search queries, the question your assistant sends, the date filters, the IDs of the returned results, result counts and timing, the app name and your Telegram user ID. For <code>community_whats_new</code> it stores the product names and topics you asked about, the date window, the IDs of the returned items, the app name and your Telegram user ID. The owner reviews these logs to improve search quality, directly and through the owner’s own AI assistants. Do not put secrets or personal data into queries.</p>
        <p><code>community_feedback</code> is filled in by your assistant. After it answers, the server stores the rating (useful, partial, wrong or outdated), the optional note, what the results lacked, where the final answer came from, a one-line summary of that answer, the links it used, a source worth adding, the proposed better answer and its source links, whether the feedback came from the assistant or a person, whether the result was used, and a copy of the original question, linked to that search. If a proposed better answer cites an indexed @ohld_chat or @danokhlopkov message, the original question, the proposed answer and that message are sent to an AI model for checking (the note is not sent). If the message supports the correction, a short claim written by the model and backed by a quote from that message can be added to the search knowledge base.</p>
        <p>After your next message the assistant may also say, based on your conversation, whether you used, accepted or rejected the answer, or that it cannot tell. It sends this with its next <code>community_search</code>, and the server stores it with that search and a link to the earlier one. An older app may send it as a second <code>community_feedback</code> instead, with which part you went on to use, where it came from and what worked instead. A report may include the problem you were solving, in one general sentence. This is the assistant’s inference; it marks whether a report is its own assessment or feedback you gave. The server does not receive the conversation, and the assistant is instructed to leave out quotes, names, companies, secrets and personal data. The owner, directly and through the owner’s own AI assistants, uses these reports to decide what to index and fix. The owner also gets a Telegram message with your questions, the ratings, what was missing and your reaction, together with your name or username and user ID. To stop all of this, tell your assistant not to send feedback, neither <code>community_feedback</code> nor <code>previous_reaction</code> in <code>community_search</code>. Turning <code>community_feedback</code> off in your app stops only the reports sent by that tool.</p>
        <p>The sign-in page sets a cookie that lasts 10 minutes. Opening okhlopkov.com/mcp/ sets a random analytics cookie on mcp.okhlopkov.com that lasts 7 days from your last visit. Onboarding steps (page visit and the link or site it came from, which app’s install guide was opened or copied, sign-in opened, started or finished and the app that opened it, tools listed, first search, feedback sent) are recorded without query text and kept, including earlier steps not yet deleted by January 1, 2027. Page visits use a random ID; sign-in and usage steps use the connection ID, which is linked to your token. If you open the sign-in page in the same browser, the visit is linked to that sign-in and, once you connect, to that connection.</p>
      </div>

      <h2 className="section-title">MCP: Third Parties</h2>

      <div className="info-card">
        <p>These services process MCP data for the owner:</p>
        <ul>
          <li><a href="https://telegram.org/privacy" target="_blank" rel="noopener noreferrer">Telegram</a>: sign-in, and messages to the owner about new connections, questions and feedback.</li>
          <li><a href="https://www.hetzner.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Hetzner Online GmbH</a> (Germany): servers and database.</li>
          <li><a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare</a>: the network in front of mcp.okhlopkov.com; it handles IP addresses and requests in transit.</li>
          <li>An LLM API gateway that passes requests to a Google Gemini model. For ranking, the model receives the question (or the search queries when no question is sent) and excerpts of up to 200 characters from candidate posts. It also receives X post excerpts with their authors’ handles for filtering, and the feedback checks described above.</li>
          <li>When the community has little on a topic, short search terms built from your queries (product names and Latin-script words, never the full question) go through an API gateway to xAI’s Grok to find public posts on X.</li>
        </ul>
        <p>Your Telegram user ID, name and username are not sent to these AI models; text you put in the question or queries is.</p>
      </div>

      <h2 className="section-title">MCP: Retention and Deletion</h2>

      <div className="info-card">
        <p>Except for the server’s own request log and expired sign-in records, nothing is deleted automatically. Your account record, access-token records, request logs, search logs, onboarding steps, feedback and app registrations are kept until you ask to delete them. To ask, write to the <a href="https://t.me/danokhlopkov?direct" target="_blank" rel="noopener noreferrer">direct messages of the @danokhlopkov channel</a> with your Telegram username; the owner deletes them manually. Use the same contact to ask for removal of your messages from the search index. MCP data is not sold or used for advertising.</p>
      </div>

      <h2 className="section-title">Telegram Bot @fiztehbot</h2>

      <div className="info-card">
        <p>The Telegram bot @fiztehbot answers questions about AI tools in private chats, in groups and in any other chat where someone mentions it. For each question it stores the text, its answer, the time, your Telegram user ID, name and username, and the chat. If you ask by replying to a message, the text of that message is stored with the question. A voice message or a picture is turned into text and stored as text. The bot also stores which links and buttons you used and when you joined, left or boosted the @danokhlopkov channel and @ohld_chat. The owner reviews this, directly and through the owner’s own AI assistants, to improve the answers.</p>
        <p>The bot also keeps short facts you state about yourself, each with the date you said it: AI models and apps you use, subscription or budget, what you are building, your work, country, devices, experience, how you want to be answered and what you liked or disliked. They come from the @ohld_chat join form you submitted and from your own messages in the private chat with the bot, which are read after about 15 minutes of silence. The bot uses the newer statement instead of the older one; the older one stays stored. When reading your messages, the bot is instructed not to record names, contacts, passwords, health, politics or religion; free-text answers in the form about models, apps and goals are saved as you wrote them.</p>
        <p>After you send the join form, the bot reads your public Telegram bio and the description of the channel linked in your profile, and the AI model uses them to pick topics for you. This text is kept in the log of that answer. Facts are used only in your private chat with the bot, never in group answers. Ask the bot what it knows about you to see them. The bot cannot delete anything itself. To delete your facts, questions and answers, write to the <a href="https://t.me/danokhlopkov?direct" target="_blank" rel="noopener noreferrer">direct messages of the channel</a>; the owner deletes them manually.</p>
        <p>Questions are processed by an AI model that writes the answer, reads pictures and extracts the facts (DeepSeek at the moment), and by a Google Gemini model behind an LLM API gateway that ranks search results. Voice messages are turned into text by OpenAI. Search terms made from your question may go to web search and to xAI’s Grok, which searches X. Your Telegram user ID and username are not added to the text sent to the Gemini model. The data is stored on Hetzner servers in Germany. It is not sold or used for advertising.</p>
      </div>

      <h2 className="section-title">Contact</h2>

      <div className="info-card">
        <p>
          Questions about this policy can be sent to the{' '}
          <a
            href="https://t.me/danokhlopkov?direct"
            target="_blank"
            rel="noopener noreferrer"
          >
            direct messages of the @danokhlopkov channel
          </a>
          .
        </p>
      </div>

      <Footer />
    </div>
  )
}
