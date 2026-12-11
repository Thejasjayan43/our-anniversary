
Anniversary story
=================

This is a static, four-part anniversary website for 12 December 2024.

Add your photos
---------------

1. Copy your five favorite couple photos and your favorite photo of her into
   assets/photos/.
2. In js/anniversary.js, set the six `src` values to their paths, for example:
   `assets/photos/us-01.jpg` and `assets/photos/favorite-her.jpg`.
3. Keep the filenames simple (letters, numbers, hyphens) and check that each
   path matches its filename exactly.

Add the song
------------

Place an audio file you are allowed to use at
assets/music/die-for-you.mp3, then set `MUSIC_PATH` near the top of
js/anniversary.js to `"assets/music/die-for-you.mp3"`. The site starts playback
after the first click, since browsers block autoplay. The music control can
pause and resume it. The song file is not included in this repository.

Preview locally
---------------

Open index.html in a browser, or run `python3 -m http.server 8000` from this
directory and visit http://localhost:8000.

Publish a shareable link with GitHub Pages
------------------------------------------

1. Add your photos and audio, then commit and push the changes to the repository.
2. In GitHub, open Settings > Pages.
3. Under Build and deployment, choose Deploy from a branch, select `main` and
   the `/ (root)` folder, then save.
4. Wait for the Pages deployment to finish. GitHub will show the website URL
   in Settings > Pages.
5. Open that URL on your phone to check it, then send it to her.

Privacy
-------

The page asks search engines not to index it, but a GitHub Pages URL is not
password-protected. Anyone who gets the URL can visit it, and files in this
public repository can be viewed or downloaded. Do not put anything here that
needs actual access control.