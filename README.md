# Password HQ

Password HQ is a lightweight, browser-based password toolkit for checking password strength, generating secure random passwords, and building memorable passphrases.

All tools run entirely in the browser. Passwords entered or generated on the page are not stored or transmitted.

## Features

- **Password strength checker** — estimates strength using length, character variety, and repeated-character patterns
- **Random password generator** — creates passwords with configurable length and character options
- **Ambiguous-character filtering** — excludes easily confused characters such as `I`, `l`, `O`, and `0`
- **Passphrase builder** — generates a passphrase from a built-in word list
- **One-click copying** — copies generated passwords or passphrases to the clipboard
- **Dark and light themes** — switch between themes with a single button
- **Responsive interface** — works across desktop and mobile screen sizes
- **Accessible controls** — includes a labeled strength meter and live status feedback

## Try it locally

Password HQ is a static site and does not require a build step or package installation.

1. Clone the repository:

   ```bash
   git clone https://github.com/G-man124/Password-HQ.git
   cd Password-HQ
   ```

2. Serve the directory with any local HTTP server. For example:

   ```bash
   python3 -m http.server 8000
   ```

3. Open `http://localhost:8000` in a browser.

You can also open `index.html` directly, though using a local server is recommended for full browser API support.

## Project structure

```text
Password-HQ/
├── index.html      # Page structure and interface
├── src/
│   ├── app.js      # Password tools and UI behavior
│   └── styles.css  # Layout, themes, and responsive styles
└── LICENSE         # MIT license
```

## Privacy and security

Password HQ uses browser-side JavaScript for all of its functionality:

- Random passwords use `crypto.getRandomValues()`.
- The password-strength checker does not send entered text anywhere.
- The page does not use accounts, analytics, cookies, or local storage.
- Clipboard operations rely on the browser's Clipboard API.

The strength checker is a simple heuristic, not a complete password-security audit. It does not query breach databases or estimate resistance against every type of guessing attack.

## Browser support

Password HQ works in modern browsers that support:

- `crypto.getRandomValues()`
- CSS custom properties
- The Clipboard API (copying may require HTTPS or localhost)

## Contributing

Bug reports and contributions are welcome. Open an issue or submit a pull request with a clear description of the change.

## License

This project is licensed under the [MIT License](LICENSE).
