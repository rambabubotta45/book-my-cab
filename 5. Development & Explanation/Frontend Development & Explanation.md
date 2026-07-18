# Development & Explanation — Frontend

## User-Side Components & Logic
- **Home** — Public landing page with basic intro/navigation.
- **Login / Register** — Handles user authentication via form; sends credentials to
  the backend using axios; navigates to `Uhome` on success.
- **Uhome** — Logged-in user's dashboard; welcome info and quick links.
- **Cabs** — Fetches the list of available cabs from the backend; displays as cards
  with search/sort; includes a Book button per cab.
- **BookCab** — Takes `cabId` from the URL (`/bookcab/:id`); lets the user choose
  pickup/drop state, city, and date/time; submits the booking request.
- **Mybookings** — Fetches and shows all bookings made by the logged-in user.
- **Unav** — Navigation bar for the user dashboard (logout, home, etc.).

## Admin-Side Components & Logic
- **Alogin / Aregister** — Admin login/signup, separate from users; redirects to
  `Ahome` on success.
- **Ahome** — Admin dashboard with live counts (Users, Cabs, Bookings) and a bar chart.
- **Anav** — Admin navigation bar (Users, Cabs, AddCab, Logout).
- **Users** — Fetches all registered users; allows edit or delete.
- **UserEdit** — Loads user details via `:id` from the URL; saves edits via the API.
- **Bookings** — Displays all bookings across all users for admin monitoring.
- **Acabs** — Shows all cabs in the system; allows edit or delete per cab.
- **Acabedit** — Loads specific cab data via `:id`; allows updating cab details/image.
- **Addcar** — Form to add a new cab (driver, model, type, number, price, image);
  submits to the backend for storage.
