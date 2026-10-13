# State Management Map

Peta pengelolaan state pada aplikasi frontend:

- **Theme State**: Dikelola via theme provider / custom hook untuk toggle mode gelap/terang.
- **Content Data Layer**: Bersifat sinkron dan statis melalui modul `src/data/*.ts` tanpa asynchronous fetching.
- **Navbar UI State**: State lokal `isScrolled` dan `isMenuOpen` via React `useState`.

