MELVUO — Website with email enquiries

LOCAL PREVIEW: Extract the ZIP, open melvuo-site in VS Code and open index.html with Live Server. Standalone HTML can preview the site, but the form needs an HTTP(S) web server.

CONTACT FORM SETUP
1. Confirm melvuohr@gmail.com is your actual inbox (the original request contained gamil.com).
2. Deploy the site or open using Live Server. Submit a test enquiry using your own details. FormSubmit.co sends an activation email to the configured inbox.
3. Open the activation email (check spam) and activate. Submit another test and confirm it arrives before accepting customer enquiries. Do not assume delivery until tested.
4. The form uses the FormSubmit AJAX endpoint and displays a same-page success or failure dialog. Success means the provider accepted the request, not proof of inbox delivery. The form retains inputs on errors. The subject is New MELVUO website enquiry. Each message includes name, email, business, service and project details.
5. The form uses a third-party service, FormSubmit.co. Review its terms/privacy policy and add an appropriate privacy notice before production. No credentials are needed in the public JavaScript. If you need to change the recipient, change the form action and both mailto links and displayed email in index.html and regenerate the standalone copy if needed.

DEPLOY: Upload the contents of melvuo-site to static hosting (e.g. Cloudflare Pages). No build step. Social links, animations, transparent logo and labelled portfolio concepts remain unchanged. Footer back-to-top arrow removed. Domain, hosting, email activation and live email delivery have not been verified.
