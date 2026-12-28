# Visitor experience, 28 December 2026

Covers items U-1 to U-5 in [IMPROVEMENTS.md](../IMPROVEMENTS.md). Not yet committed or published.

## What was done

- **U-1:** added two buttons to the homepage banner. "See our 2025 events" opens the 2025 partner events page, and "Partner with us" opens the contact form.
- **U-2:** the four "Join Us" links in the footer now open the contact form with the topic already selected. "APARA Membership" was added as a topic.
- **U-3:** replaced "I Accept The Terms and Conditions" with consent wording that links to the Data Protection Notice.
- Contact form emails now have the subject "AIBotics website enquiry".
- **U-4:** each contact form field now has a visible label. Field names are unchanged, so enquiry emails keep the same layout.
- **U-5:** all 116 photos in the 11 galleries have their own description. People are named only where a slide or file name identifies them.

## Checks

- Clicked all 116 thumbnails in Chrome. Each opened the right photo with the right description.
- Opened both homepage buttons and all four "Join Us" links. Each led to the right page, with the right topic selected.
- Confirmed that every contact form field has a label. No enquiry was sent.

## How topic links work

Add `?interest=` and a topic to the contact page address, such as `contact-us.html?interest=Speaking`. The topic must match an option in the form exactly, with `%20` for a space. Anything else is ignored.

## Found along the way

- The domain's email (`mx.aibotics.tech`) still runs on the old web host. The instructions for D-1 now say to keep the mail records.
- No terms and conditions page exists in the current site or its Git history. The only related page is the Data Protection Notice.
- The end of the Data Protection Notice still has the copyright and disclaimer text from the PDPC template it was based on.
- New items were added: U-6, U-7, C-9, C-10 and C-11.
