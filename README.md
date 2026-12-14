# Mahim Mehta Portfolio

A single-page portfolio inspired by Jayesh Choudhary’s section order, with a separate midnight blue and teal palette, Space Grotesk and DM Sans typography, and a soft radial background. It uses plain HTML, CSS, and JavaScript, so it can be opened locally or deployed as a static site.

## Update your details

Edit the `portfolio` object near the top of [script.js](./script.js). It contains the hero copy, About text, highlights, contact email and location, social links, project cards, education, photo, and resume path.

The portrait is used as a subtle background image in the hero. Replace `profile-photo.jpg` with another image, or change `photoUrl` in `script.js` to point to a different file.

The contact form opens the visitor’s default email app with the message addressed to `portfolio.email`. It does not send messages through a server.

## Add a resume later

1. Copy your PDF to `assets/resume.pdf`.
2. In `script.js`, set `resumeUrl` to `"assets/resume.pdf"`.

The Download Resume button appears when `resumeUrl` is set.

## Coding activity

The GitHub contribution grid loads public contribution data from the GitHub Contributions API and falls back to a profile link if that service is unavailable. LeetCode links to the public profile and leaves unavailable statistics blank.
