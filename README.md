# ijazzia7.github.io

My personal website. Plain HTML, CSS and JavaScript, with no build step. Edit a file, save it, and the site updates.

## Where things are

| To change | Edit |
| --- | --- |
| The timeline, the project list, research topics, other websites | `projects.js` |
| The home page text, jobs, contact | `index.html` |
| One project's page | its own file, such as `aaf.html` or `comiker.html` |
| Hobbies and books | `hobbies.html` |
| The CV page | `cv.html` (and replace `Ijaz-Ul-Haq-CV.pdf`) |
| Fonts, colours and the shared look of the project pages | `page.css` |
| Pictures and films | the `img` folder |

## Add a new project

1. Put its picture in `img`.
2. Open `projects.js`, copy one block and change the words. The notes at the top explain each line.
3. For a full page, copy a page you like, rename it, change the words, and put its name in the block as `page: 'my-project.html'`.

## See it on your computer

Open a terminal in this folder and run `python3 -m http.server`, then visit http://localhost:8000. Opening the file by double-clicking won't show the moving pictures at the top.
