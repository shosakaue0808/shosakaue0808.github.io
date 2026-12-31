# shosakaue.github.io
My portfolio website, in English and Japanese: https://shosakaue0808.github.io

## Files

| File | What it holds |
|---|---|
| `index.html` | All text, links, and videos. **This is the one to edit.** |
| `style.css` | Colors and layout |
| `script.js` | Language switch and video player |
| `videos/` | Demo videos (create this folder when you add the first one) |

## Add a demo video

1. Put the video in the `videos` folder, for example `videos/3dview.mp4`. Or upload it to YouTube and copy its link.
2. In `index.html`, find the project and fill in `data-video`:

   ```html
   <div class="video" data-video="videos/3dview.mp4"></div>
   <div class="video" data-video="https://youtu.be/VIDEO_ID"></div>
   ```

3. Commit and push to `main`. An empty `data-video=""` shows nothing.

Use MP4 (H.264). iPhone `.mov` files may not play in every browser.
GitHub accepts files up to 25 MB in the browser and 100 MB with git, so use YouTube for longer videos.

## Change text

Every text is written twice, side by side. If you change one, change the other:

```html
<span class="en">English</span><span class="ja" lang="ja">日本語</span>
```

## Add a project, job, or award

Copy the block marked `TEMPLATE` in that section of `index.html` and fill it in. Projects are numbered automatically.

## Link to one language

- Japanese: https://shosakaue0808.github.io/?lang=ja
- English: https://shosakaue0808.github.io/?lang=en

## Check before publishing

Run `python3 -m http.server` in this folder and open http://localhost:8000
