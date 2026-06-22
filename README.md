# Download CyberPower Terra

This is a static redirect page for CyberPower Terra app downloads. It uses only HTML, CSS, and JavaScript. There is no backend and no framework.

## Files

- `index.html`: The download redirect page.
- `styles.css`: Page styling.
- `redirect.js`: Device detection and automatic redirect logic.
- `qr-generator.py`: Generates a QR code PNG for the final published URL.

## Redirect Targets

The links are defined in `redirect.js`:

```js
var LINKS = {
  ios: "https://apps.apple.com/tw/app/cyberpower-terra/id1351652216",
  ipad: "https://apps.apple.com/tw/app/cyberpower-terra/id1351652216?platform=ipad",
  android: "https://play.google.com/store/apps/details?id=com.cyberpower.terra",
  pc: "https://terra.cyberpower.com/"
};
```

To modify a link, replace the URL value for the matching key.

The fallback buttons in `index.html` use the same URLs. If you change a URL in `redirect.js`, update the matching `<a href="...">` in `index.html` too.

## Device Detection

The page automatically redirects:

- iPhone and iPod to the iPhone / iOS App Store link.
- iPad to the iPad App Store link.
- Android to Google Play.
- Windows, Mac, and other devices to the PC website.

iPadOS can report itself as `MacIntel`, so `redirect.js` also checks `navigator.maxTouchPoints > 1` to detect modern iPads.

## Deploy to Netlify Drop

1. Go to `https://app.netlify.com/drop`.
2. Drag this project folder into the browser.
3. Netlify will publish the static site and give you a URL.
4. Test the URL on iPhone, iPad, Android, and desktop if possible.

## Deploy to GitHub Pages

1. Create a GitHub repository.
2. Upload these files to the repository root.
3. In GitHub, open `Settings` > `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select the branch, usually `main`, and the root folder.
6. Save. GitHub Pages will provide the published URL after deployment.

## Generate a QR Code

Install the required Python package:

```bash
python -m pip install "qrcode[pil]"
```

Generate a PNG:

```bash
python qr-generator.py "https://your-published-url.example" cyberpower-terra-qr.png
```

If you omit the output filename, the script creates `cyberpower-terra-qr.png`.
