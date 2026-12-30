# Personal Portfolio Website – Resume and Bio-data

**Student:** Divyashree Nagappa Duragappanavar  
**Course:** B.E. in Computer Science and Engineering  
**College:** Government Engineering College, Hassan

## Project files
- `index.html` – home page and introduction
- `resume.html` – professional resume and print button
- `biodata.html` – personal bio-data in a table
- `projects.html` – PrivacyGuard project information
- `contact.html` – contact details and form validation
- `css/style.css` – sky-blue theme, responsive layout, dark mode and print styles
- `js/script.js` – jQuery mobile menu, theme toggle, fade-in effect and form validation
- `images/` – reserved for optional images; no profile photo is used

## Run locally
1. Extract the ZIP file.
2. Open the `Web-Technology-Project` folder.
3. Double-click `index.html` to open it in a browser.
4. Internet access is needed to load the jQuery library from its CDN.

## Host using GitHub Pages
1. Sign in at https://github.com/ and click **New** to create a repository.
2. Give it a name such as `personal-portfolio`; choose **Public** and create it.
3. Open the repository and choose **Add file → Upload files**.
4. Upload the contents of this project folder (the five HTML files, `css` folder, `js` folder, and `README.md`). Keep the folder names unchanged.
5. Click **Commit changes**.
6. Open the repository **Settings** tab.
7. Select **Pages** from the left menu.
8. Under **Build and deployment**, choose **Deploy from a branch**.
9. Under **Branch**, select `main` and folder `/ (root)`, then click **Save**.
10. Wait for GitHub Pages to publish. The URL is normally `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`. GitHub displays the exact URL in Settings → Pages.
11. Open the URL and test every page and feature. If the site does not appear, confirm that `index.html` is in the repository root and check the Pages deployment status.

## Testing checklist
- Open all five pages from the navigation bar.
- Resize the browser or use mobile device emulation to test the menu.
- Toggle dark and light mode; refresh and confirm the selected theme remains.
- Check that the page content fades in.
- On Contact, submit empty and invalid values, then valid values.
- On Resume, click **Print Resume** and check the print preview.
- Check the layout at desktop and mobile widths.

## Important note
The contact form performs browser-side validation only. It does not send, save or email messages. LinkedIn and GitHub links are placeholders; replace them with the actual profile URLs when available.

## 10 Web Technology viva questions and answers

1. **What is HTML?**  
   HTML stands for HyperText Markup Language. It defines the structure and content of a web page.

2. **What are semantic HTML elements?**  
   Semantic elements describe the purpose of content. Examples used here are `header`, `nav`, `main`, `section`, `article` and `footer`.

3. **What is CSS?**  
   CSS stands for Cascading Style Sheets. It controls the design, colours, spacing and layout of web pages.

4. **What is JavaScript?**  
   JavaScript is a scripting language used to add behaviour and interactivity to web pages.

5. **What is jQuery?**  
   jQuery is a JavaScript library that makes common tasks such as selecting elements and handling events easier.

6. **What is responsive web design?**  
   It is a design approach that makes a website adjust to different screen sizes such as phones, tablets and computers.

7. **What is the use of the navigation bar?**  
   It provides links that help visitors move between the different pages of the website.

8. **How is the contact form validated?**  
   jQuery checks that the name, email, subject and message meet basic input rules before showing a validation result.

9. **How does dark mode work in this project?**  
   JavaScript adds or removes the `dark-mode` class on the body. CSS variables change the page colours, and local storage remembers the choice.

10. **What is GitHub Pages?**  
    GitHub Pages is a hosting service that publishes static website files stored in a GitHub repository.

## File purpose summary
HTML files contain page structure and information. `style.css` controls appearance and responsive/print layouts. `script.js` adds interactive features using jQuery and JavaScript. `README.md` explains setup, hosting and viva preparation.
