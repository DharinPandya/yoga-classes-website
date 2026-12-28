# Yoga classes website

A plain HTML, CSS and JavaScript site. There is nothing to install: open `index.html` or host the folder.

## Add photos
1. On GitHub, open `photos/` and then the category folder.
2. Choose **Add file > Upload files**, drop in up to 50 JPG, PNG or WebP photos, and commit to `main`.

Any file name works. Photos appear in name order. GitHub then updates `js/photos.js` by itself in about a minute. Working on your own computer? Run `node tools/list-photos.js`.

iPhone HEIC photos do not show in most browsers, so save them as JPG first. Resize large photos to about 1200 px wide to keep the site fast.

## Add your details
Edit `js/config.js`: name, phone, email, address, WhatsApp, Instagram, YouTube and Facebook. To hide empty photo spaces, set `showEmptyPhotoSpaces` to `false`.

## Change class text
Edit `js/classes.js`.

## Enquiry form
- With Supabase details in `js/config.js`, enquiries are saved to the `enquiries` table. Run `supabase/enquiries.sql` in the project first.
- With only a WhatsApp number, the form opens WhatsApp with the enquiry written out.
- With neither, the form tells the visitor that nothing was sent.
