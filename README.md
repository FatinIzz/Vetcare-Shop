# VetCare Portal – Veterinary Clinic & Pet Care Admin & Staff Management System

**VetCare Portal** is a cheerful, responsive front-end web application built as an **Admin & Staff Management System** for veterinary clinic personnel to manage staff profiles, pet patient records, customer appointments, pet hotel suites and reservations, pet shop inventory and customer orders, promotional vouchers, and clinic contact details.

## Features Included

1. **Staff Authentication & Registration (`index.html`)**:
   - **Staff Login** (`admin` / `12345` or any newly registered staff account) with active/inactive account validation, error feedback, and show/hide password toggle.
   - **Register Staff** tab that automatically assigns a Staff ID (`STF-00X`), department, and `Active` status into the shared `localStorage` staff database (`vetcare_staff_accounts_v1`) so new staff can immediately log in and view their profile.
   - **Dynamic Top-Right Staff Badge**: Automatically displays the currently logged-in staff member's profile picture (or default icon), full name, and job position across every portal page.

2. **Admin & Staff Dashboard (`dashboard.html`)**:
   - 4 pastel KPI summary cards synchronized with live records (**Total Appointments** with status breakdown, **Active Visits**, **Total Registered Pets**, and **Monthly Revenue**).
   - Interactive **Chart.js Doughnut Chart** displaying the distribution of treated animals by species.
   - Live **Recent Appointments** table, quick admin shortcuts, and real-time overview cards for **Pet Hotel Reservations**, **Customer Shop Orders**, **Active Promo Vouchers**, and **Staff Records** (Total, Active, Inactive, and Latest Registered Staff).

3. **Staff Profile Management & Admin Staff Directory (`profile.html`)**:
   - **My Staff Profile**: Displays the currently logged-in staff member's Staff ID, profile picture (with upload support), full name, email, phone number, gender, position/job title, department, employment type, date joined, and account status.
   - **Editable Personal & Employment Details**: Allows staff to update their personal and employment information (`Edit Profile`, `Save Changes`, `Cancel`) while keeping system-assigned fields (`Staff ID`, `Date Joined`, `Account Status`) locked.
   - **Staff Directory (Admin Management)**: Accessible to authorized admin accounts (`admin` / `Clinic Manager`) to view, search, filter by position/department, edit staff records, and activate or deactivate staff accounts.

4. **Pet Patient Records (`pets.html`)**:
   - Search by pet name, owner name, or Pet ID, and filter by animal type (`Cat`, `Dog`, `Rabbit`, `Bird`, `Other`).
   - Full CRUD modals to **Add**, **View**, **Edit**, and **Delete** pet patient records with vaccination status badges.

5. **Appointment Bookings Management (`appointments.html`)**:
   - Live summary strip (`Total`, `Pending`, `Confirmed`, `Completed`, `Cancelled`) synced with the Dashboard.
   - 12-column admin management table with search and filters by date, treatment type, and status.
   - Full admin actions to **Schedule**, **View Details**, **Confirm**, **Mark as Completed**, **Reschedule/Edit**, and **Cancel** appointments.

6. **Pet Hotel & Boarding Management (`petHotel.html`)**:
   - **Suite Management**: Add, edit, and delete boarding suites (**Standard Suite**, **Deluxe Suite**, **Premium Suite**), nightly rates, facilities, and availability statuses.
   - **Customer Reservation Management**: View all customer hotel bookings, search/filter by status, and manage **Confirm**, **Reject**, **Check-In**, **Check-Out (Complete)**, or **Cancel** actions.

7. **Pet Shop Inventory & Order Management (`petShop.html`)**:
   - **Product Inventory Management**: Manage retail products across 5 categories (**Bathing & Grooming**, **Medicines & Healthcare**, **Pet Clothing**, **Accessories**, **Pet Food**) with image upload/URL support, stock quantity tracking (`In Stock`, `Low Stock`, `Out of Stock`), and full CRUD modals.
   - **Customer Order Management**: Track and process customer orders through `Pending`, `Confirmed`, `Processing`, `Shipped`, `Completed`, or `Cancelled` statuses.

8. **Admin Voucher Management (`vouchers.html`)**:
   - Create, edit, delete, and toggle `Active` / `Inactive` status for promotional vouchers (`HOTEL20`, `PETCARE10`, `GROOM5`, `WELCOME15`, etc.) with minimum spending and expiry rules.
   - Built-in **Voucher Validation & Discount Calculator** to test promo codes by category and spend amount.

9. **Clinic Information & Contact Details (`contact.html`)**:
   - Shah Alam, Selangor clinic address, operating hours, facilities overview, interactive map link, editable clinic contact details, and working **Call Us**, **WhatsApp Us**, and **Get Directions** buttons.

## How to Test Login & Staff Workflow

1. Open `index.html` using VS Code **Live Server** (or Google Chrome).
2. **Admin Login**: Enter **Username**: `admin` and **Password**: `12345` to access all modules including the **Admin Staff Directory** in `profile.html`.
3. **New Staff Registration**: Switch to the **Register Staff** tab on `index.html`, create a new staff account (e.g., *Veterinarian*, *Pet Groomer*, *Receptionist*), and log in — the top-right header badge and **My Profile** page will automatically display that staff member's details.

## Frameworks & Libraries Used

- **HTML5 & CSS3** (Custom Pastel Yellow, Purple & Pink Design System)
- **Vanilla JavaScript (ES6+)** with unified `localStorage` & `sessionStorage` state persistence
- **Bootstrap 5.3** (CDN)
- **Font Awesome 6.5** (CDN)
- **Chart.js 4.4** (CDN)