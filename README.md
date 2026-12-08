# GAMING PC - public website (GitHub Pages)

Upload everything in this folder to the ROOT of your GitHub repository (branch main). No admin code lives here.
- `firebase.js` holds the Firebase web config and App Check key (public by design).
- All writes from visitors are limited by `firestore.rules` (in backend.zip): enquiries/quotes/bookings/reviews can only be CREATED, in a fixed shape.
