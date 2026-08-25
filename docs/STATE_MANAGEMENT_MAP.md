# State Management Map

Peta pengelolaan state pada aplikasi frontend:

- **Theme State**: Dikelola via theme provider / custom hook untuk toggle mode gelap/terang.
- **Sanity Query State**: Dikelola via custom hook `useSanity` dengan status `loading`, `error`, dan `data`.
- **Navbar UI State**: State lokal `isScrolled` dan `isMenuOpen` via React `useState`.
