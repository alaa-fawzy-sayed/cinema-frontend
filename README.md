# Cinema Booking System - Frontend

React + Vite frontend for the cinema booking project (13 pages). Uses sample data only (no backend yet).

## Run
    npm install
    npm run dev      # http://localhost:5173
    npm run build

## Structure

    src/
      main.jsx                  app entry (router + provider + fonts)
      App.jsx                   route table, guards, navbar, footer
      constants.js              promo codes, prices, limits (10 min lock, 3 payment tries)
      index.css                 entry file, imports the styles/ files in order

      context/
        BookingContext.jsx      the store: user, show, seats, lock timer, attempts, bookings, catalog
        useBooking.js           useBooking() hook used by every page

      hooks/
        useForm.js              one hook for every form: values, change, error, submit

      utils/
        validators.js           email / password / card checks used by the forms

      components/
        Navbar, Footer, MovieCard, Poster, Steps, Countdown
        Guards.jsx              RequireAuth, RequireAdmin, RequireBooking (need: show|seats|payment|ticket)
        AuthArt.jsx             the shared right-hand panel on Login / Register
        QrCode.jsx, SeatMap.jsx
        ui/                     small building blocks: Field, FormError, PageHead, DataTable, StatusTag
        admin/                  AdminTabs, MovieForm, HallForm, ShowForm

      pages/                    one file per screen:
                                Home, Register, Login, Movies, Showtimes, Seats, Summary,
                                Payment, PaymentResult, Ticket, History,
                                AdminMovies, AdminShows, AdminReports

      styles/                   one CSS file per area:
                                base, navbar, buttons, forms, auth, home, cards, showtimes,
                                booking-steps, seats, payment, ticket, tables, admin,
                                responsive, print

      data/mock.js              sample movies, shows, seats, reports (replace with API calls later)

## Where to start reading
1. `App.jsx` - every route in one table, so you can see the whole app in 70 lines.
2. `context/BookingContext.jsx` - all the state and the business rules (seat lock, attempts, booking).
3. `pages/Summary.jsx` - the clearest example of the form + error pattern used everywhere.
4. `styles/base.css` - colours, fonts and spacing variables. Every other CSS file uses them.

## Adding things
- New page: add the file in `pages/`, then one line in the route table in `App.jsx`.
- New form: `useForm({...}, validate)`, then `<Field>` for inputs and `<FormError>` for the message.
- New colours or sizes: change the variables in `styles/base.css`, not the other files.

## Demo notes
- Login with any email and password. An email starting with "admin" gets the admin pages.
- Promo codes: CINEMA10 (10%), STUDENT20 (20%). Entered on the Payment page.
- A card number ending in 0000 simulates a declined payment (3 attempts max).

## Demo accounts (sample data, in the browser only)

- Customer: demo@cinemax.com / demo12345
- Admin: admin@cinemax.com / admin12345

New accounts from the Register page and profile edits (Manage Account) live in memory and reset on refresh.
