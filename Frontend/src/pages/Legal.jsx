import React, { useEffect } from "react";
import { Link } from "react-router-dom";

// Text from the app-publishing pages document; unconfirmed details are left out until Mash Magic supplies them.

const EMAIL = "hellomashmagic@gmail.com";
const PHONE = "+91 70121 28756";

function LegalPage({ title, pageTitle, children }) {
  useEffect(() => {
    const previous = document.title;
    document.title = pageTitle;
    return () => { document.title = previous; };
  }, [pageTitle]);

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      <article className="section-container max-w-3xl py-16 text-slate-700 leading-relaxed
        [&_h2]:text-xl [&_h2]:font-bold [&_h2]:font-heading [&_h2]:text-[#0F172A] [&_h2]:mt-10 [&_h2]:mb-3
        [&_p]:mb-4 [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 [&_ul]:mb-4 [&_ol]:mb-4 [&_li]:mb-2
        [&_table]:w-full [&_table]:mb-6 [&_table]:text-sm [&_th]:text-left [&_th]:p-3 [&_th]:border-b-2 [&_th]:border-slate-300
        [&_td]:p-3 [&_td]:align-top [&_td]:border-b [&_td]:border-slate-200 [&_a]:text-[#008080] [&_a]:underline">
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-[#0F172A] mb-8">{title}</h1>
        {children}
      </article>
    </div>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" pageTitle="Privacy Policy | Mash Magic">
      <p>This policy explains how Mash Magic (“we”) handles personal data in the Mash Magic app, the student portal at app.mashmagicedu.com and the website mashmagicedu.com.</p>

      <h2>1. Who uses Mash Magic</h2>
      <p>Mash Magic is used by students, their parents or guardians, teachers and mentors. Many of our students are under 18.</p>

      <h2>2. What we collect</h2>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th className="w-1/3">Data</th><th>Details</th></tr></thead>
          <tbody>
            <tr><td>Account</td><td>Name, email address, phone number, password, class or course, and the link between a parent and a student. If you sign in with Google, the basic account details Google gives us.</td></tr>
            <tr><td>Learning</td><td>Class schedule and attendance, tests, answers and marks, uploaded files, mentoring plans, feedback, and notes and reports written by teachers and mentors.</td></tr>
            <tr><td>Live classes</td><td>Your camera, microphone and shared screen while you use them, class chat, shared files and whiteboard work. Some classes are recorded.</td></tr>
            <tr><td>AI Tutor</td><td>The questions you type, the answers you receive and the number of questions you ask.</td></tr>
            <tr><td>Device and connection</td><td>Phone model, network type, call quality and technical problem reports, used to keep classes working.</td></tr>
            <tr><td>Website and fees</td><td>Details you send us through the website and records of fees.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>3. Camera, microphone and files</h2>
      <p>The app asks for the camera and microphone for live classes. You can turn them off in a class or refuse them in your phone settings, but parts of a live class will then not work. Screen sharing starts only when you choose it. The app opens a file only when you select it.</p>

      <h2>4. How we use data</h2>
      <ul>
        <li>To run accounts, classes, tests, mentoring and the AI Tutor.</li>
        <li>To show progress to the student, linked parents, teachers and mentors.</li>
        <li>To give help, fix problems and keep accounts secure.</li>
        <li>To keep the records the law requires.</li>
      </ul>

      <h2>5. The AI Tutor</h2>
      <p>The AI Tutor is a computer program, not a person, and it can make mistakes. Check important answers with your teacher.</p>
      <ul>
        <li>To answer, the question, the recent chat, related study material and, where available, short learning notes are sent to <strong>Anthropic</strong> (Claude). Learning notes may include topics covered, strengths, areas to improve, teacher report notes and how the student learns best.</li>
        <li>To find related study material, the question, and for short messages some earlier questions, may be sent to <strong>Google</strong> (Gemini).</li>
        <li>Your name, email address and phone number are not added to these requests by the AI Tutor, but anything you type, or that appears in the notes, may be included. Please do not type private details.</li>
        <li>Staff of Mash Magic with permission may read AI Tutor chats to support and protect students.</li>
      </ul>

      <h2>6. Who receives data</h2>
      <ul>
        <li>The student’s linked parents or guardians, teachers, mentors and authorised Mash Magic staff.</li>
        <li>Companies that provide our learning platform, hosting, storage, live video and messages, only to run the service.</li>
        <li>The AI providers named in section 5.</li>
        <li>Authorities, when the law requires it.</li>
      </ul>
      <p>Some providers may process data outside India.</p>

      <h2>7. How long we keep data</h2>
      <p>We keep personal data only as long as we need it to provide the service, and as long as the law requires. AI Tutor chats are kept until the student deletes them.</p>

      <h2>8. Your choices and rights</h2>
      <p>You, or a parent or guardian for a student under 18, can ask us to show, correct or delete personal data, withdraw consent, or raise a complaint. Individual AI Tutor chats can be deleted in the app under Past chats. To delete the account, see <Link to="/delete-account">mashmagicedu.com/delete-account</Link>. If you are not satisfied with our reply, you may complain to the Data Protection Board of India as the law allows.</p>

      <h2>9. Security</h2>
      <p>We use reasonable measures to protect personal data, including encrypted connections and access limited by role. No system is completely secure. If a breach affects you, we will inform you and the authorities as the law requires.</p>

      <h2>10. Changes</h2>
      <p>We may update this policy, and we will tell users about important changes.</p>

      <h2>11. Contact</h2>
      <p>
        Privacy and grievance contact<br />
        Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
        Phone: {PHONE}<br />
        Head office: First Floor, Old Bus Stand Bldg, Thamarassery, Calicut, Kerala 673573
      </p>
    </LegalPage>
  );
}

export function DeleteAccount() {
  return (
    <LegalPage title="Delete Account" pageTitle="Delete your Mash Magic account">
      <p>You can ask us to delete your Mash Magic account and the personal data linked to it at any time. You do not need to have the app installed.</p>

      <h2>How to ask</h2>
      <ol>
        <li>Email <a href={`mailto:${EMAIL}?subject=Delete%20my%20account`}><strong>{EMAIL}</strong></a> with the subject “Delete my account”, from the email address on your account if you can.</li>
        <li>Write the student’s full name and the email address or phone number used to sign in. Do not send your password.</li>
        <li>If the student is under 18, a parent or guardian should send the request.</li>
      </ol>
      <p>You can also call or WhatsApp <strong>{PHONE}</strong>, 9:00 AM to 8:00 PM.</p>

      <h2>What happens next</h2>
      <ul>
        <li>We confirm that the request comes from the account holder, parent or guardian.</li>
        <li>You can cancel the request by contacting us before the deletion is completed.</li>
        <li>After deletion you cannot sign in, and the account cannot be restored.</li>
      </ul>

      <h2>What is deleted and what is kept</h2>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th>Data</th><th>After deletion</th></tr></thead>
          <tbody>
            <tr><td>Name, email address, phone number and photo</td><td>Removed from the account</td></tr>
            <tr><td>Fee receipts and payment records</td><td>Kept as long as the law requires</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Delete only some data</h2>
      <p>You can ask us to delete particular data without closing the account. To delete one AI Tutor chat yourself, open AI Tutor, tap Past chats, then tap the delete icon beside the chat.</p>
    </LegalPage>
  );
}

export function Terms() {
  return (
    <LegalPage title="Terms of Service" pageTitle="Terms of Service | Mash Magic">
      <p>These terms apply when you use the Mash Magic app, student portal, website and classes. They are an agreement between you and Mash Magic.</p>

      <h2>1. Accounts</h2>
      <p>Give correct details and keep your password private. Tell us if someone else uses your account. A parent or guardian must agree to these terms for a student under 18.</p>

      <h2>2. Classes and mentoring</h2>
      <p>We provide the classes, mentoring and tests included in the programme you joined. Timings or teachers may change when needed, and we will try to tell you in advance. We do not promise a particular mark, rank or admission.</p>

      <h2>3. Fees</h2>
      <p>Fees and due dates are those told to you when you join.</p>

      <h2>4. Live classes and recording</h2>
      <p>Some classes may be recorded for learning, quality and safety. Do not record, copy or share a class, or another person’s image or voice, without our permission.</p>

      <h2>5. Good conduct</h2>
      <ul>
        <li>Treat students, teachers, mentors and staff with respect.</li>
        <li>Do not bully, threaten, harass or share harmful or illegal content.</li>
        <li>Do not cheat in tests, use another person’s account or try to break the service.</li>
      </ul>
      <p>Report a concern to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or {PHONE}. We may limit or close an account that breaks these rules.</p>

      <h2>6. AI Tutor</h2>
      <p>The AI Tutor gives study help by computer. Its answers may be wrong and do not replace a teacher. Do not rely on it for medical, legal or emergency help. It is designed not to complete set homework or tests for you. Report a harmful or wrong answer to us.</p>

      <h2>7. Study material</h2>
      <p>Videos, notes, questions and other material belong to Mash Magic or their owners. Use them only for your own study. Work you upload remains yours; you allow us to use it to teach and assess you.</p>

      <h2>8. Service and responsibility</h2>
      <p>We work to keep the service available, but it may stop at times for maintenance, network problems or causes outside our control. Nothing in these terms removes a right you have under the law.</p>

      <h2>9. Ending your use</h2>
      <p>You may stop using Mash Magic and ask for account deletion at <Link to="/delete-account">mashmagicedu.com/delete-account</Link>. Ending your use does not cancel fees already due.</p>

      <h2>10. Privacy, changes and law</h2>
      <p>Our <Link to="/privacy-policy">Privacy Policy</Link> explains how we use personal data. We may update these terms and will tell users about important changes. Indian law applies.</p>

      <h2>11. Contact</h2>
      <p>Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, phone {PHONE}, or visit <Link to="/contact">mashmagicedu.com/contact</Link>.</p>
    </LegalPage>
  );
}
