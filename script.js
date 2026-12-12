/* =========================================================
   VetCare Admin & Staff Management Portal - Application Logic
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    PETS: "vetcare_pets_v1",
    APPOINTMENTS: "vetcare_appointments_v1",
    AUTH: "vetcare_auth_user",
    STAFF_ACCOUNTS: "vetcare_staff_accounts_v1",
    HOTEL_SUITES: "vetcare_hotel_suites_v1",
    HOTEL_BOOKINGS: "vetcare_hotel_bookings_v1",
    SHOP_PRODUCTS: "vetcare_shop_products_v1",
    SHOP_CART: "vetcare_shop_cart_v1",
    SHOP_ORDERS: "vetcare_shop_orders_v1",
    VOUCHERS: "vetcare_vouchers_v1",
    USED_VOUCHERS: "vetcare_used_vouchers_v1",
    CLINIC_INFO: "vetcare_clinic_info_v1"
  };

  // Default & Seeded Staff Records (Stored in the SAME vetcare_staff_accounts_v1 key as Register Staff)
  const DEFAULT_STAFF_ACCOUNTS = [
    {
      staffId: "STF-001",
      fullName: "Admin Staff",
      username: "admin",
      password: "12345",
      email: "admin@vetcare-shahalam.example.my",
      phone: "+60 12-345 6789",
      gender: "Female",
      position: "Clinic Manager",
      role: "Clinic Manager",
      department: "Clinic Management",
      employmentType: "Full-Time",
      dateJoined: "2025-01-10",
      status: "Active",
      isAdmin: true,
      address: "No. 28, Jalan Plumbum P7/P, Seksyen 7, 40000 Shah Alam, Selangor",
      emergencyContact: "+60 3-5510 8899",
      avatarUrl: ""
    },
    {
      staffId: "STF-002",
      fullName: "Dr. Hannah Lim",
      username: "hannah",
      password: "12345",
      email: "hannah.lim@vetcare-shahalam.example.my",
      phone: "+60 17-223 4455",
      gender: "Female",
      position: "Veterinarian",
      role: "Veterinarian",
      department: "Veterinary Medical",
      employmentType: "Full-Time",
      dateJoined: "2025-02-15",
      status: "Active",
      isAdmin: false,
      address: "No. 12, Jalan Kristal 7/66, Seksyen 7, 40000 Shah Alam, Selangor",
      emergencyContact: "+60 17-998 1122",
      avatarUrl: ""
    },
    {
      staffId: "STF-003",
      fullName: "Dr. Adam Faris",
      username: "adam",
      password: "12345",
      email: "adam.faris@vetcare-shahalam.example.my",
      phone: "+60 13-667 8899",
      gender: "Male",
      position: "Veterinarian",
      role: "Veterinarian",
      department: "Veterinary Medical",
      employmentType: "Full-Time",
      dateJoined: "2025-04-01",
      status: "Active",
      isAdmin: false,
      address: "No. 45, Jalan Zirkon 7/F, Seksyen 7, 40000 Shah Alam, Selangor",
      emergencyContact: "+60 13-554 3322",
      avatarUrl: ""
    },
    {
      staffId: "STF-004",
      fullName: "Nurul Izzah",
      username: "nurul",
      password: "12345",
      email: "nurul.izzah@vetcare-shahalam.example.my",
      phone: "+60 19-443 2211",
      gender: "Female",
      position: "Veterinary Assistant",
      role: "Veterinary Assistant",
      department: "Pet Hotel & Boarding",
      employmentType: "Full-Time",
      dateJoined: "2025-06-20",
      status: "Active",
      isAdmin: false,
      address: "No. 9, Jalan Nilam 7/18, Seksyen 7, 40000 Shah Alam, Selangor",
      emergencyContact: "+60 19-776 5544",
      avatarUrl: ""
    }
  ];

  // Initial Sample Pet Records
  const DEFAULT_PETS = [
    {
      id: "P001",
      name: "Milo",
      owner: "Aina",
      type: "Cat",
      breed: "Persian",
      age: "2 years",
      gender: "Male",
      vaccination: "Fully Vaccinated",
      notes: "Friendly indoor cat. Routine annual wellness and coat check."
    },
    {
      id: "P002",
      name: "Coco",
      owner: "Amir",
      type: "Dog",
      breed: "Golden Retriever",
      age: "3 years",
      gender: "Female",
      vaccination: "Fully Vaccinated",
      notes: "Energetic, loves treats. Due for booster shot this month."
    },
    {
      id: "P003",
      name: "Snowy",
      owner: "Sarah",
      type: "Rabbit",
      breed: "Holland Lop",
      age: "1 year",
      gender: "Male",
      vaccination: "Pending",
      notes: "Sensitive tummy; prefers timothy hay diet."
    },
    {
      id: "P004",
      name: "Bella",
      owner: "Daniel",
      type: "Cat",
      breed: "British Shorthair",
      age: "4 years",
      gender: "Female",
      vaccination: "Fully Vaccinated",
      notes: "Mild dental tartar monitored during routine visits."
    },
    {
      id: "P005",
      name: "Rocky",
      owner: "Farah",
      type: "Dog",
      breed: "Pomeranian",
      age: "2 years",
      gender: "Male",
      vaccination: "Fully Vaccinated",
      notes: "Regular grooming and ear cleaning every 6 weeks."
    },
    {
      id: "P006",
      name: "Kiwi",
      owner: "Jason",
      type: "Bird",
      breed: "Cockatiel",
      age: "1.5 years",
      gender: "Female",
      vaccination: "Pending",
      notes: "Wing feather trim and vitamin supplement check."
    },
    {
      id: "P007",
      name: "Mochi",
      owner: "Nurul",
      type: "Cat",
      breed: "Scottish Fold",
      age: "3 years",
      gender: "Female",
      vaccination: "Fully Vaccinated",
      notes: "Joint mobility check recommended once a year."
    },
    {
      id: "P008",
      name: "Biscuit",
      owner: "Marcus",
      type: "Other",
      breed: "Syrian Hamster",
      age: "8 months",
      gender: "Male",
      vaccination: "Fully Vaccinated",
      notes: "Healthy weight and active nocturnal behavior."
    }
  ];

  // Shared Appointments Dataset
  const DEFAULT_APPOINTMENTS = [
    {
      id: "APT-001",
      ownerName: "Aina Sofea",
      contactNumber: "012-3456789",
      petName: "Milo",
      animalType: "Cat",
      breed: "Persian",
      date: "2026-12-10",
      time: "09:00 AM",
      treatment: "General Check-up",
      vetName: "Dr. Hannah Lim",
      status: "Confirmed",
      notes: "Annual wellness exam and weight check."
    },
    {
      id: "APT-002",
      ownerName: "Amir Hakim",
      contactNumber: "013-7788990",
      petName: "Coco",
      animalType: "Dog",
      breed: "Golden Retriever",
      date: "2026-12-10",
      time: "10:30 AM",
      treatment: "Vaccination",
      vetName: "Dr. Adam Faris",
      status: "Pending",
      notes: "Annual booster shot and heartworm prevention."
    },
    {
      id: "APT-003",
      ownerName: "Sarah Tan",
      contactNumber: "017-4455661",
      petName: "Snowy",
      animalType: "Rabbit",
      breed: "Holland Lop",
      date: "2026-12-09",
      time: "11:00 AM",
      treatment: "Dental Check-up",
      vetName: "Dr. Priya Nair",
      status: "Completed",
      notes: "Molar trim completed; appetite normal."
    },
    {
      id: "APT-004",
      ownerName: "Daniel Wong",
      contactNumber: "016-2233445",
      petName: "Bella",
      animalType: "Cat",
      breed: "British Shorthair",
      date: "2026-12-11",
      time: "02:00 PM",
      treatment: "Medical Treatment",
      vetName: "Dr. Hannah Lim",
      status: "Confirmed",
      notes: "Follow-up ear drop treatment."
    },
    {
      id: "APT-005",
      ownerName: "Farah Nabila",
      contactNumber: "019-6677882",
      petName: "Rocky",
      animalType: "Dog",
      breed: "Pomeranian",
      date: "2026-12-12",
      time: "03:30 PM",
      treatment: "Grooming & Spa",
      vetName: "Dr. Kevin Tan",
      status: "Pending",
      notes: "Medicated oatmeal bath and nail trim."
    },
    {
      id: "APT-006",
      ownerName: "Jason Lim",
      contactNumber: "011-9988776",
      petName: "Kiwi",
      animalType: "Bird",
      breed: "Cockatiel",
      date: "2026-12-08",
      time: "04:00 PM",
      treatment: "General Check-up",
      vetName: "Dr. Priya Nair",
      status: "Cancelled",
      notes: "Owner requested cancellation due to travel."
    }
  ];

  // Admin Pet Hotel Suites Catalog
  const DEFAULT_HOTEL_SUITES = [
    {
      id: "STE-01",
      category: "Standard Suite",
      name: "Standard Suite",
      description: "Cozy individual air-conditioned cabin with plush fleece bedding, litter station, and soothing music.",
      suitableFor: "Cats, Rabbits & Small Pets",
      facilities: "Air-Conditioned Cabin, 2x Daily Meals, Fresh Water Dispenser, Daily Health Check",
      price: 50,
      availability: "Available"
    },
    {
      id: "STE-02",
      category: "Deluxe Suite",
      name: "Deluxe Suite",
      description: "Spacious glass-front suite featuring a raised orthopedic bed, climbing shelf, and indoor play sessions.",
      suitableFor: "Cats & Medium Dogs",
      facilities: "Spacious Glass Suite, Orthopedic Bed, 2x Daily Playtime, Daily Photo Update",
      price: 80,
      availability: "Available"
    },
    {
      id: "STE-03",
      category: "Premium Suite",
      name: "Premium Suite",
      description: "Private luxury room with 24/7 live webcam access, aromatherapy, personal caregiver, and complimentary brush-out.",
      suitableFor: "All Breeds & VIP Care",
      facilities: "Private VIP Room, 24/7 Live Camera, Personal Caregiver, Complimentary Brush & Spa",
      price: 110,
      availability: "Limited"
    }
  ];

  // Admin All Customer Pet Hotel Bookings
  const DEFAULT_HOTEL_BOOKINGS = [
    {
      id: "HB-2026-101",
      customerName: "Aina Sofea",
      contactNumber: "012-3456789",
      petName: "Milo",
      petType: "Cat",
      suiteName: "Deluxe Suite",
      checkIn: "2026-12-12",
      checkOut: "2026-12-15",
      nights: 3,
      roomCost: 240,
      addons: ["Extra Feeding"],
      addonsTotal: 20,
      subtotal: 260,
      voucherCode: "HOTEL20",
      discountAmount: 52,
      totalPrice: 208,
      instructions: "Prefers salmon wet food in the evening.",
      status: "Confirmed"
    },
    {
      id: "HB-2026-102",
      customerName: "Sarah Tan",
      contactNumber: "017-4455661",
      petName: "Snowy",
      petType: "Rabbit",
      suiteName: "Standard Suite",
      checkIn: "2026-12-10",
      checkOut: "2026-12-12",
      nights: 2,
      roomCost: 100,
      addons: ["Daily Photo Updates"],
      addonsTotal: 15,
      subtotal: 115,
      voucherCode: "None",
      discountAmount: 0,
      totalPrice: 115,
      instructions: "Keep fresh timothy hay topped up.",
      status: "Checked In"
    },
    {
      id: "HB-2026-103",
      customerName: "Amir Hakim",
      contactNumber: "013-7788990",
      petName: "Coco",
      petType: "Dog",
      suiteName: "Premium Suite",
      checkIn: "2026-12-16",
      checkOut: "2026-12-19",
      nights: 3,
      roomCost: 330,
      addons: ["Grooming Bath"],
      addonsTotal: 35,
      subtotal: 365,
      voucherCode: "None",
      discountAmount: 0,
      totalPrice: 365,
      instructions: "Evening walk at 5:30 PM daily.",
      status: "Pending"
    }
  ];

  // Admin Pet Shop Inventory Products
  const DEFAULT_SHOP_PRODUCTS = [
    {
      id: "PRD-01",
      name: "Oatmeal Soothing Pet Shampoo (500ml)",
      category: "Bathing & Grooming",
      description: "Tear-free natural colloidal oatmeal formula that calms sensitive skin and leaves coats silky soft.",
      price: 28.00,
      stock: 18,
      icon: "fa-pump-soap",
      imageUrl: ""
    },
    {
      id: "PRD-02",
      name: "Silk & Aloe Pet Conditioner (400ml)",
      category: "Bathing & Grooming",
      description: "Detangles fur effortlessly while adding a gentle lavender-chamomile shine.",
      price: 26.50,
      stock: 14,
      icon: "fa-spray-can-sparkles",
      imageUrl: ""
    },
    {
      id: "PRD-03",
      name: "Self-Cleaning Slicker Grooming Brush",
      category: "Bathing & Grooming",
      description: "Gentle stainless-steel bristles remove loose undercoat fur with one-click hair release.",
      price: 22.00,
      stock: 25,
      icon: "fa-brush",
      imageUrl: ""
    },
    {
      id: "PRD-04",
      name: "Multi-Vitamin & Omega-3 Coat Chews (60 pcs)",
      category: "Medicines & Healthcare",
      description: "Daily immune, joint, and skin health supplement formulated by veterinarians.",
      price: 45.00,
      stock: 20,
      icon: "fa-capsules",
      imageUrl: ""
    },
    {
      id: "PRD-05",
      name: "Antiseptic Pet Wound Care Spray (120ml)",
      category: "Medicines & Healthcare",
      description: "Sting-free first-aid spray for minor cuts, hot spots, and paw pad abrasions.",
      price: 29.90,
      stock: 4,
      icon: "fa-kit-medical",
      imageUrl: ""
    },
    {
      id: "PRD-06",
      name: "Flea & Tick Spot-On Defense Drops (3 Pipettes)",
      category: "Medicines & Healthcare",
      description: "Fast-acting monthly protection against fleas, ticks, and ear mites.",
      price: 54.00,
      stock: 10,
      icon: "fa-shield-virus",
      imageUrl: ""
    },
    {
      id: "PRD-07",
      name: "Pastel Cotton Breathable Pet Shirt",
      category: "Pet Clothing",
      description: "Soft stretchable cotton tee with cute embroidered paw badge for cats and small dogs.",
      price: 24.00,
      stock: 22,
      icon: "fa-shirt",
      imageUrl: ""
    },
    {
      id: "PRD-08",
      name: "Cozy Knit Sweater & Hooded Pet Raincoat",
      category: "Pet Clothing",
      description: "Waterproof transparent-brim raincoat for rainy walks plus soft indoor knitwear.",
      price: 39.00,
      stock: 0,
      icon: "fa-cloud-rain",
      imageUrl: ""
    },
    {
      id: "PRD-09",
      name: "Pastel Bell Collar & Padded Leash Set",
      category: "Accessories",
      description: "Adjustable breakaway collar with matching cushioned nylon walking leash.",
      price: 27.50,
      stock: 30,
      icon: "fa-ring",
      imageUrl: ""
    },
    {
      id: "PRD-10",
      name: "Ventilated Travel Pet Carrier & Ceramic Bowl",
      category: "Accessories",
      description: "Airline-friendly breathable pet carrier bundled with an anti-slip whisker-friendly bowl.",
      price: 68.00,
      stock: 8,
      icon: "fa-suitcase-rolling",
      imageUrl: ""
    },
    {
      id: "PRD-11",
      name: "Salmon & Chicken Grain-Free Dry Kibble (2kg)",
      category: "Pet Food",
      description: "High-protein balanced dry kibble enriched with taurine, prebiotics, and real meat.",
      price: 48.00,
      stock: 24,
      icon: "fa-bowl-food",
      imageUrl: ""
    },
    {
      id: "PRD-12",
      name: "Gourmet Wet Pouches & Timothy Rabbit Pellets",
      category: "Pet Food",
      description: "Variety pack including gravy wet food, fiber-rich rabbit pellets, and freeze-dried treats.",
      price: 35.00,
      stock: 19,
      icon: "fa-bone",
      imageUrl: ""
    }
  ];

  // Admin Customer Orders Dataset
  const DEFAULT_SHOP_ORDERS = [
    {
      id: "ORD-2026-1001",
      customerName: "Aina Sofea",
      contactNumber: "012-3456789",
      address: "No. 14, Jalan Kristal 7/68, Seksyen 7, 40000 Shah Alam",
      date: "2026-12-10",
      itemsSummary: "Salmon & Chicken Dry Kibble x1, Oatmeal Pet Shampoo x1",
      subtotal: 76.00,
      discount: 7.60,
      finalTotal: 68.40,
      voucherUsed: "PETCARE10",
      paymentMethod: "Online Banking",
      status: "Pending"
    },
    {
      id: "ORD-2026-1002",
      customerName: "Daniel Wong",
      contactNumber: "016-2233445",
      address: "No. 8, Jalan Plumbum V7/V, Seksyen 7, 40000 Shah Alam",
      date: "2026-12-09",
      itemsSummary: "Multi-Vitamin Coat Chews x2, Antiseptic Wound Spray x1",
      subtotal: 119.90,
      discount: 0,
      finalTotal: 119.90,
      voucherUsed: "None",
      paymentMethod: "Credit/Debit Card",
      status: "Processing"
    },
    {
      id: "ORD-2026-1003",
      customerName: "Farah Nabila",
      contactNumber: "019-6677882",
      address: "No. 22, Jalan Ferum 7/31, Seksyen 7, 40000 Shah Alam",
      date: "2026-12-08",
      itemsSummary: "Pastel Bell Collar & Leash Set x1, Pastel Cotton Pet Shirt x1",
      subtotal: 51.50,
      discount: 7.73,
      finalTotal: 43.77,
      voucherUsed: "WELCOME15",
      paymentMethod: "E-Wallet",
      status: "Shipped"
    }
  ];

  // Admin Managed Vouchers Dataset
  const DEFAULT_VOUCHERS = [
    {
      id: "VCH-001",
      code: "HOTEL20",
      title: "20% Off Pet Hotel Boarding Suites",
      discountType: "percent",
      discountValue: 20,
      category: "Pet Hotel",
      minSpend: 80,
      expiryDate: "2026-12-31",
      status: "Active",
      description: "20% discount on Pet Hotel boarding suites with minimum spend of RM 80."
    },
    {
      id: "VCH-002",
      code: "PETCARE10",
      title: "10% Off Pet Shop Essentials",
      discountType: "percent",
      discountValue: 10,
      category: "Pet Shop",
      minSpend: 40,
      expiryDate: "2026-12-31",
      status: "Active",
      description: "10% discount on Pet Shop products for orders RM 40 and above."
    },
    {
      id: "VCH-003",
      code: "GROOM5",
      title: "RM 5 Off Grooming Services",
      discountType: "fixed",
      discountValue: 5,
      category: "Grooming Services",
      minSpend: 25,
      expiryDate: "2026-12-31",
      status: "Active",
      description: "RM 5 instant rebate on Grooming & Bathing services/items."
    },
    {
      id: "VCH-004",
      code: "WELCOME15",
      title: "15% Off General Clinic & Shop Promotion",
      discountType: "percent",
      discountValue: 15,
      category: "General Promotions",
      minSpend: 30,
      expiryDate: "2026-12-31",
      status: "Active",
      description: "15% promotional discount across general clinic and shop items."
    },
    {
      id: "VCH-005",
      code: "PAWSDAY25",
      title: "RM 25 Off Early Bird Boarding",
      discountType: "fixed",
      discountValue: 25,
      category: "Pet Hotel",
      minSpend: 100,
      expiryDate: "2026-10-31",
      status: "Inactive",
      description: "Seasonal boarding promotion (inactive/expired)."
    }
  ];

  // Default Clinic Info
  const DEFAULT_CLINIC_INFO = {
    name: "VetCare Veterinary Clinic",
    address: "No. 28, Jalan Plumbum P7/P, Seksyen 7, 40000 Shah Alam, Selangor, Malaysia",
    phone: "+60 3-5510 8899 / +60 12-345 6789",
    whatsapp: "60123456789",
    email: "hello@vetcare-shahalam.example.my"
  };

  /* ---------------------------------------------------------
     Unified Staff Database & Authentication Helpers
     --------------------------------------------------------- */
  function mapPositionToDepartment(position) {
    switch (position) {
      case "Clinic Manager":
        return "Clinic Management";
      case "Veterinarian":
      case "Veterinary Assistant":
        return "Veterinary Medical";
      case "Pet Groomer":
        return "Grooming & Pet Shop";
      case "Receptionist":
      case "Admin Staff":
      default:
        return "Front Desk & Administration";
    }
  }

  function generateNextStaffId(accounts) {
    let maxNum = 0;
    accounts.forEach((acc) => {
      const num = parseInt((acc.staffId || "").replace(/\D/g, ""), 10);
      if (!isNaN(num) && num > maxNum) maxNum = num;
    });
    return "STF-" + String(maxNum + 1).padStart(3, "0");
  }

  // Retrieves ALL staff records (both pre-seeded and newly registered) from STORAGE_KEYS.STAFF_ACCOUNTS
  function getStaffAccounts() {
    const stored = localStorage.getItem(STORAGE_KEYS.STAFF_ACCOUNTS);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.STAFF_ACCOUNTS, JSON.stringify(DEFAULT_STAFF_ACCOUNTS));
      return [...DEFAULT_STAFF_ACCOUNTS];
    }
    try {
      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed)) {
        localStorage.setItem(STORAGE_KEYS.STAFF_ACCOUNTS, JSON.stringify(DEFAULT_STAFF_ACCOUNTS));
        return [...DEFAULT_STAFF_ACCOUNTS];
      }

      // Ensure default admin exists without deleting any existing or newly registered staff
      let migrated = false;
      if (!parsed.some((a) => (a.username || "").toLowerCase() === "admin")) {
        parsed.unshift({ ...DEFAULT_STAFF_ACCOUNTS[0] });
        migrated = true;
      }

      const normalized = parsed.map((acc, index) => {
        const position = acc.position || acc.role || "Admin Staff";
        const isAdminAccount =
          typeof acc.isAdmin === "boolean"
            ? acc.isAdmin
            : (acc.username || "").toLowerCase() === "admin" || position === "Clinic Manager";

        const updated = {
          staffId: acc.staffId || "STF-" + String(index + 1).padStart(3, "0"),
          fullName: acc.fullName || acc.username || "VetCare Staff",
          username: acc.username || "staff" + (index + 1),
          password: acc.password || "12345",
          email: acc.email || `${(acc.username || "staff").toLowerCase()}@vetcare-shahalam.example.my`,
          phone: acc.phone || "+60 12-000 0000",
          gender: acc.gender || "Female",
          position,
          role: position,
          department: acc.department || mapPositionToDepartment(position),
          employmentType: acc.employmentType || "Full-Time",
          dateJoined: acc.dateJoined || "2026-12-12",
          status: acc.status || "Active",
          isAdmin: isAdminAccount,
          address: acc.address || "Shah Alam, Selangor, Malaysia",
          emergencyContact: acc.emergencyContact || "+60 3-5510 8899",
          avatarUrl: acc.avatarUrl || ""
        };

        if (!acc.staffId || !acc.email || !acc.department || !acc.status || !acc.dateJoined) {
          migrated = true;
        }
        return updated;
      });

      if (migrated) {
        saveStaffAccounts(normalized);
      }
      return normalized;
    } catch (e) {
      return [...DEFAULT_STAFF_ACCOUNTS];
    }
  }

  function saveStaffAccounts(accounts) {
    localStorage.setItem(STORAGE_KEYS.STAFF_ACCOUNTS, JSON.stringify(accounts));
  }

  // Identifies currently logged-in staff member from STORAGE_KEYS.AUTH
  function getCurrentLoggedInStaff() {
    const accounts = getStaffAccounts();
    const activeUsername =
      sessionStorage.getItem(STORAGE_KEYS.AUTH) ||
      localStorage.getItem(STORAGE_KEYS.AUTH) ||
      "admin";

    const found = accounts.find(
      (acc) => (acc.username || "").toLowerCase() === activeUsername.toLowerCase()
    );
    return found || accounts[0];
  }

  // Updates topbar & welcome greeting across pages to reflect the logged-in staff account
  function syncLoggedInStaffUI() {
    const staff = getCurrentLoggedInStaff();
    if (!staff) return;

    const topbarName = document.getElementById("topbarStaffName");
    const topbarRole = document.getElementById("topbarStaffRole");
    const dashWelcome = document.getElementById("dashWelcomeHeading");

    if (topbarName) topbarName.textContent = staff.fullName;
    if (topbarRole) topbarRole.textContent = staff.position;
    if (dashWelcome) {
      dashWelcome.innerHTML = `Welcome back, ${staff.fullName}! <span class="wave-emoji">🐾</span>`;
    }
  }

  /* ---------------------------------------------------------
     LocalStorage Helpers for Clinic Operations
     --------------------------------------------------------- */
  function getPets() {
    const stored = localStorage.getItem(STORAGE_KEYS.PETS);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.PETS, JSON.stringify(DEFAULT_PETS));
      return [...DEFAULT_PETS];
    }
    try {
      return JSON.parse(stored);
    } catch (e) {
      return [...DEFAULT_PETS];
    }
  }

  function savePets(pets) {
    localStorage.setItem(STORAGE_KEYS.PETS, JSON.stringify(pets));
  }

  function getAppointments() {
    const stored = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(DEFAULT_APPOINTMENTS));
      return [...DEFAULT_APPOINTMENTS];
    }
    try {
      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed)) return [...DEFAULT_APPOINTMENTS];
      const pets = getPets();
      let migrated = false;
      const normalized = parsed.map((appt, index) => {
        const matchedPet = pets.find(
          (p) => p.name.toLowerCase() === (appt.petName || "").toLowerCase()
        );
        const updated = {
          id: appt.id || "APT-" + String(index + 1).padStart(3, "0"),
          ownerName: appt.ownerName || (matchedPet ? matchedPet.owner : "Walk-in Customer"),
          contactNumber: appt.contactNumber || "012-3456789",
          petName: appt.petName || "Unknown Pet",
          animalType: appt.animalType || (matchedPet ? matchedPet.type : "Cat"),
          breed: appt.breed || (matchedPet ? matchedPet.breed : "Mixed"),
          date: appt.date || "2026-12-10",
          time: appt.time || "10:00 AM",
          treatment: appt.treatment || "General Check-up",
          vetName: appt.vetName || "Dr. Hannah Lim",
          status: appt.status || "Pending",
          notes: appt.notes || ""
        };
        if (!appt.contactNumber || !appt.breed || !appt.id || !appt.animalType) {
          migrated = true;
        }
        return updated;
      });
      if (migrated) {
        saveAppointments(normalized);
      }
      return normalized;
    } catch (e) {
      return [...DEFAULT_APPOINTMENTS];
    }
  }

  function saveAppointments(appts) {
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appts));
  }

  function getHotelSuites() {
    const stored = localStorage.getItem(STORAGE_KEYS.HOTEL_SUITES);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.HOTEL_SUITES, JSON.stringify(DEFAULT_HOTEL_SUITES));
      return [...DEFAULT_HOTEL_SUITES];
    }
    try {
      return JSON.parse(stored);
    } catch (e) {
      return [...DEFAULT_HOTEL_SUITES];
    }
  }

  function saveHotelSuites(suites) {
    localStorage.setItem(STORAGE_KEYS.HOTEL_SUITES, JSON.stringify(suites));
  }

  function getHotelBookings() {
    const stored = localStorage.getItem(STORAGE_KEYS.HOTEL_BOOKINGS);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.HOTEL_BOOKINGS, JSON.stringify(DEFAULT_HOTEL_BOOKINGS));
      return [...DEFAULT_HOTEL_BOOKINGS];
    }
    try {
      const parsed = JSON.parse(stored);
      return parsed.map((b) => ({
        customerName: b.customerName || "Registered Owner",
        contactNumber: b.contactNumber || b.emergencyContact || "012-3456789",
        ...b
      }));
    } catch (e) {
      return [...DEFAULT_HOTEL_BOOKINGS];
    }
  }

  function saveHotelBookings(bookings) {
    localStorage.setItem(STORAGE_KEYS.HOTEL_BOOKINGS, JSON.stringify(bookings));
  }

  function getShopProducts() {
    const stored = localStorage.getItem(STORAGE_KEYS.SHOP_PRODUCTS);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.SHOP_PRODUCTS, JSON.stringify(DEFAULT_SHOP_PRODUCTS));
      return [...DEFAULT_SHOP_PRODUCTS];
    }
    try {
      return JSON.parse(stored);
    } catch (e) {
      return [...DEFAULT_SHOP_PRODUCTS];
    }
  }

  function saveShopProducts(products) {
    localStorage.setItem(STORAGE_KEYS.SHOP_PRODUCTS, JSON.stringify(products));
  }

  function getOrders() {
    const stored = localStorage.getItem(STORAGE_KEYS.SHOP_ORDERS);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.SHOP_ORDERS, JSON.stringify(DEFAULT_SHOP_ORDERS));
      return [...DEFAULT_SHOP_ORDERS];
    }
    try {
      const parsed = JSON.parse(stored);
      if (parsed.length === 0) {
        localStorage.setItem(STORAGE_KEYS.SHOP_ORDERS, JSON.stringify(DEFAULT_SHOP_ORDERS));
        return [...DEFAULT_SHOP_ORDERS];
      }
      return parsed.map((o) => ({
        contactNumber: o.contactNumber || o.phone || "012-3456789",
        itemsSummary:
          o.itemsSummary ||
          (Array.isArray(o.items) ? o.items.map((i) => `${i.name} x${i.qty}`).join(", ") : "Pet Supplies"),
        status: o.status || "Pending",
        ...o
      }));
    } catch (e) {
      return [...DEFAULT_SHOP_ORDERS];
    }
  }

  function saveOrders(orders) {
    localStorage.setItem(STORAGE_KEYS.SHOP_ORDERS, JSON.stringify(orders));
  }

  function getVouchers() {
    const stored = localStorage.getItem(STORAGE_KEYS.VOUCHERS);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.VOUCHERS, JSON.stringify(DEFAULT_VOUCHERS));
      return [...DEFAULT_VOUCHERS];
    }
    try {
      return JSON.parse(stored);
    } catch (e) {
      return [...DEFAULT_VOUCHERS];
    }
  }

  function saveVouchers(vouchers) {
    localStorage.setItem(STORAGE_KEYS.VOUCHERS, JSON.stringify(vouchers));
  }

  function getClinicInfo() {
    const stored = localStorage.getItem(STORAGE_KEYS.CLINIC_INFO);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.CLINIC_INFO, JSON.stringify(DEFAULT_CLINIC_INFO));
      return { ...DEFAULT_CLINIC_INFO };
    }
    try {
      return JSON.parse(stored);
    } catch (e) {
      return { ...DEFAULT_CLINIC_INFO };
    }
  }

  function saveClinicInfo(info) {
    localStorage.setItem(STORAGE_KEYS.CLINIC_INFO, JSON.stringify(info));
  }

  /* ---------------------------------------------------------
     Shared UI & Voucher Validation Utilities
     --------------------------------------------------------- */
  function formatCurrency(amount) {
    return "RM " + Number(amount || 0).toFixed(2);
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return "";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return dateObj.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function setCurrentDateHeader() {
    const el = document.getElementById("currentDateDisplay");
    if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function getAnimalVisual(type) {
    switch ((type || "").toLowerCase()) {
      case "cat":
        return { icon: "fa-cat", bgClass: "bg-pastel-yellow", colorClass: "text-warning" };
      case "dog":
        return { icon: "fa-dog", bgClass: "bg-pastel-purple", colorClass: "text-purple" };
      case "rabbit":
        return { icon: "fa-carrot", bgClass: "bg-pastel-pink", colorClass: "text-pink" };
      case "bird":
        return { icon: "fa-dove", bgClass: "bg-pastel-yellow", colorClass: "text-success" };
      default:
        return { icon: "fa-paw", bgClass: "bg-pastel-purple", colorClass: "text-purple" };
    }
  }

  function getAppointmentStatusBadge(status) {
    switch (status) {
      case "Confirmed":
        return `<span class="badge-status badge-confirmed"><i class="fa-solid fa-circle-check"></i> Confirmed</span>`;
      case "Pending":
        return `<span class="badge-status badge-pending"><i class="fa-solid fa-clock"></i> Pending</span>`;
      case "Completed":
        return `<span class="badge-status badge-completed"><i class="fa-solid fa-heart"></i> Completed</span>`;
      case "Cancelled":
        return `<span class="badge-status badge-cancelled"><i class="fa-solid fa-ban"></i> Cancelled</span>`;
      default:
        return `<span class="badge-status badge-confirmed">${status}</span>`;
    }
  }

  function getHotelBookingStatusBadge(status) {
    switch (status) {
      case "Confirmed":
        return `<span class="badge-status badge-confirmed"><i class="fa-solid fa-circle-check"></i> Confirmed</span>`;
      case "Checked In":
        return `<span class="badge-status badge-vaccinated"><i class="fa-solid fa-key"></i> Checked In</span>`;
      case "Completed":
        return `<span class="badge-status badge-completed"><i class="fa-solid fa-flag-checkered"></i> Completed</span>`;
      case "Cancelled":
        return `<span class="badge-status badge-cancelled"><i class="fa-solid fa-ban"></i> Cancelled</span>`;
      default:
        return `<span class="badge-status badge-pending"><i class="fa-solid fa-clock"></i> Pending</span>`;
    }
  }

  function getOrderStatusBadge(status) {
    switch (status) {
      case "Confirmed":
        return `<span class="badge-status badge-confirmed"><i class="fa-solid fa-circle-check"></i> Confirmed</span>`;
      case "Processing":
        return `<span class="badge-status badge-pending"><i class="fa-solid fa-gear"></i> Processing</span>`;
      case "Shipped":
        return `<span class="badge-status badge-vaccinated"><i class="fa-solid fa-truck-fast"></i> Shipped</span>`;
      case "Completed":
        return `<span class="badge-status badge-completed"><i class="fa-solid fa-box-check"></i> Completed</span>`;
      case "Cancelled":
        return `<span class="badge-status badge-cancelled"><i class="fa-solid fa-ban"></i> Cancelled</span>`;
      default:
        return `<span class="badge-status badge-pending"><i class="fa-solid fa-clock"></i> Pending</span>`;
    }
  }

  function getVaccinationBadge(status) {
    if (status === "Fully Vaccinated") {
      return `<span class="badge-status badge-vaccinated"><i class="fa-solid fa-shield-heart"></i> Fully Vaccinated</span>`;
    }
    if (status === "Overdue") {
      return `<span class="badge-status badge-overdue"><i class="fa-solid fa-triangle-exclamation"></i> Overdue</span>`;
    }
    return `<span class="badge-status badge-pending"><i class="fa-solid fa-hourglass-half"></i> Pending</span>`;
  }

  function getStaffStatusBadge(status) {
    if (status === "Active") {
      return `<span class="badge-status badge-vaccinated"><i class="fa-solid fa-circle-check"></i> Active</span>`;
    }
    return `<span class="badge-status badge-cancelled"><i class="fa-solid fa-ban"></i> Inactive</span>`;
  }

  function showAlert(message, type = "success") {
    const container = document.getElementById("pageAlertContainer");
    if (!container) return;

    const icon = type === "danger" ? "fa-circle-exclamation" : "fa-circle-check";
    const alertDiv = document.createElement("div");
    alertDiv.className = `alert alert-${type} alert-dismissible fade show rounded-4 shadow-sm d-flex align-items-center mb-3`;
    alertDiv.setAttribute("role", "alert");
    alertDiv.innerHTML = `
      <i class="fa-solid ${icon} me-2 fs-5"></i>
      <div class="fw-semibold">${message}</div>
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    container.innerHTML = "";
    container.appendChild(alertDiv);

    setTimeout(() => {
      if (alertDiv.parentNode) {
        alertDiv.classList.remove("show");
        setTimeout(() => alertDiv.remove(), 200);
      }
    }, 3500);
  }

  function isVoucherExpired(expiryDateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const parts = (expiryDateStr || "").split("-");
    if (parts.length !== 3) return false;
    const exp = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return exp < today;
  }

  function validateVoucher(rawCode, categoryScope, subtotalAmount) {
    const code = (rawCode || "").trim().toUpperCase();
    if (!code) {
      return { valid: false, message: "Please enter a voucher code." };
    }
    const vouchers = getVouchers();
    const voucher = vouchers.find((v) => v.code.toUpperCase() === code);
    if (!voucher) {
      return { valid: false, message: `Voucher "${code}" does not exist.` };
    }
    if (voucher.status !== "Active") {
      return { valid: false, message: `Voucher "${code}" is currently deactivated.` };
    }
    if (isVoucherExpired(voucher.expiryDate)) {
      return { valid: false, message: `Voucher "${code}" expired on ${formatDisplayDate(voucher.expiryDate)}.` };
    }
    if (
      categoryScope &&
      voucher.category !== "General Promotions" &&
      voucher.category.toLowerCase() !== categoryScope.toLowerCase()
    ) {
      return {
        valid: false,
        message: `"${code}" is only valid for ${voucher.category}, not ${categoryScope}.`
      };
    }
    if (Number(subtotalAmount) < Number(voucher.minSpend)) {
      return {
        valid: false,
        message: `Minimum spending of ${formatCurrency(voucher.minSpend)} is required for "${code}".`
      };
    }

    let discount = 0;
    if (voucher.discountType === "percent") {
      discount = (Number(subtotalAmount) * Number(voucher.discountValue)) / 100;
    } else {
      discount = Math.min(Number(voucher.discountValue), Number(subtotalAmount));
    }
    const finalTotal = Math.max(0, Number(subtotalAmount) - discount);

    return {
      valid: true,
      voucher,
      discount,
      finalTotal,
      message: `Valid! ${voucher.code} applies -${formatCurrency(discount)} discount (Final Total: ${formatCurrency(finalTotal)}).`
    };
  }

  function initSidebarAndNav() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    const openBtn = document.getElementById("openSidebarBtn");
    const closeBtn = document.getElementById("closeSidebarBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    if (openBtn && sidebar && overlay) {
      openBtn.addEventListener("click", () => {
        sidebar.classList.add("show");
        overlay.classList.add("show");
      });
    }

    const closeSidebar = () => {
      if (sidebar) sidebar.classList.remove("show");
      if (overlay) overlay.classList.remove("show");
    };

    if (closeBtn) closeBtn.addEventListener("click", closeSidebar);
    if (overlay) overlay.addEventListener("click", closeSidebar);

    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEYS.AUTH);
        sessionStorage.removeItem(STORAGE_KEYS.AUTH);
      });
    }
  }

  /* ---------------------------------------------------------
     Page 1: Login & Register Staff Page (index.html)
     --------------------------------------------------------- */
  function initLoginPage() {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const tabStaffLogin = document.getElementById("tabStaffLogin");
    const tabRegisterStaff = document.getElementById("tabRegisterStaff");

    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const rememberMeCheckbox = document.getElementById("rememberMe");
    const regPasswordInput = document.getElementById("regPassword");

    const loginError = document.getElementById("loginError");
    const loginErrorText = document.getElementById("loginErrorText");
    const loginSuccess = document.getElementById("loginSuccess");
    const loginSuccessText = document.getElementById("loginSuccessText");

    const togglePasswordBtn = document.getElementById("togglePassword");
    const toggleRegPasswordBtn = document.getElementById("toggleRegPassword");

    function hideAlerts() {
      if (loginError) {
        loginError.classList.add("d-none");
        loginError.classList.remove("d-flex");
      }
      if (loginSuccess) {
        loginSuccess.classList.add("d-none");
        loginSuccess.classList.remove("d-flex");
      }
    }

    function showLoginError(msg) {
      hideAlerts();
      if (loginError && loginErrorText) {
        loginErrorText.textContent = msg;
        loginError.classList.remove("d-none");
        loginError.classList.add("d-flex");
      }
    }

    function showLoginSuccess(msg) {
      hideAlerts();
      if (loginSuccess && loginSuccessText) {
        loginSuccessText.textContent = msg;
        loginSuccess.classList.remove("d-none");
        loginSuccess.classList.add("d-flex");
      }
    }

    function switchAuthTab(mode) {
      hideAlerts();
      if (mode === "register") {
        if (tabStaffLogin) tabStaffLogin.classList.remove("active");
        if (tabRegisterStaff) tabRegisterStaff.classList.add("active");
        if (loginForm) loginForm.classList.add("d-none");
        if (registerForm) registerForm.classList.remove("d-none");
      } else {
        if (tabRegisterStaff) tabRegisterStaff.classList.remove("active");
        if (tabStaffLogin) tabStaffLogin.classList.add("active");
        if (registerForm) registerForm.classList.add("d-none");
        if (loginForm) loginForm.classList.remove("d-none");
      }
    }

    if (tabStaffLogin) tabStaffLogin.addEventListener("click", () => switchAuthTab("login"));
    if (tabRegisterStaff) tabRegisterStaff.addEventListener("click", () => switchAuthTab("register"));

    function bindPasswordToggle(btn, input) {
      if (!btn || !input) return;
      btn.addEventListener("click", () => {
        const isPassword = input.type === "password";
        input.type = isPassword ? "text" : "password";
        btn.innerHTML = isPassword
          ? '<i class="fa-solid fa-eye-slash"></i>'
          : '<i class="fa-solid fa-eye"></i>';
      });
    }

    bindPasswordToggle(togglePasswordBtn, passwordInput);
    bindPasswordToggle(toggleRegPasswordBtn, regPasswordInput);

    // Staff Login (Identifies exact account in shared STORAGE_KEYS.STAFF_ACCOUNTS)
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = (usernameInput.value || "").trim();
        const password = (passwordInput.value || "").trim();

        if (!username || !password) {
          showLoginError("Please enter both username and password.");
          return;
        }

        const staffAccounts = getStaffAccounts();
        const matchedStaff = staffAccounts.find(
          (acc) => (acc.username || "").toLowerCase() === username.toLowerCase() && acc.password === password
        );

        if (matchedStaff) {
          if (matchedStaff.status === "Inactive") {
            showLoginError("Your staff account is currently Inactive. Please contact the Clinic Manager.");
            return;
          }
          hideAlerts();
          if (rememberMeCheckbox && rememberMeCheckbox.checked) {
            localStorage.setItem(STORAGE_KEYS.AUTH, matchedStaff.username);
            sessionStorage.setItem(STORAGE_KEYS.AUTH, matchedStaff.username);
          } else {
            sessionStorage.setItem(STORAGE_KEYS.AUTH, matchedStaff.username);
            localStorage.removeItem(STORAGE_KEYS.AUTH);
          }
          window.location.href = "dashboard.html";
        } else {
          showLoginError("Incorrect username or password! Use admin / 12345 or your registered staff login.");
        }
      });
    }

    // Register Staff (Saves directly into shared STORAGE_KEYS.STAFF_ACCOUNTS so profile & directory sync immediately)
    if (registerForm) {
      registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fullName = (document.getElementById("regFullName").value || "").trim();
        const newUsername = (document.getElementById("regUsername").value || "").trim();
        const newPassword = (regPasswordInput.value || "").trim();
        const role = document.getElementById("regRole").value;
        const emailField = document.getElementById("regEmail");
        const phoneField = document.getElementById("regPhone");

        if (!fullName || !newUsername || !newPassword) {
          showLoginError("Please complete all staff registration fields.");
          return;
        }
        if (newPassword.length < 4) {
          showLoginError("Password must be at least 4 characters long.");
          return;
        }

        const existing = getStaffAccounts();
        if (existing.some((acc) => (acc.username || "").toLowerCase() === newUsername.toLowerCase())) {
          showLoginError(`Username "${newUsername}" is already taken. Please choose another.`);
          return;
        }

        const todayIso = new Date().toISOString().split("T")[0];
        const newStaffId = generateNextStaffId(existing);
        const newStaffRecord = {
          staffId: newStaffId,
          fullName,
          username: newUsername,
          password: newPassword,
          email: emailField && emailField.value.trim()
            ? emailField.value.trim()
            : `${newUsername.toLowerCase()}@vetcare-shahalam.example.my`,
          phone: phoneField && phoneField.value.trim() ? phoneField.value.trim() : "+60 12-000 0000",
          gender: "Female",
          position: role,
          role,
          department: mapPositionToDepartment(role),
          employmentType: "Full-Time",
          dateJoined: todayIso,
          status: "Active",
          isAdmin: role === "Clinic Manager",
          address: "Shah Alam, Selangor, Malaysia",
          emergencyContact: "+60 3-5510 8899",
          avatarUrl: ""
        };

        existing.push(newStaffRecord);
        saveStaffAccounts(existing);

        registerForm.reset();
        switchAuthTab("login");
        if (usernameInput) usernameInput.value = newUsername;
        if (passwordInput) passwordInput.value = "";
        showLoginSuccess(`Staff account "${newUsername}" (${newStaffId}) registered! Log in now to view your Staff Profile.`);
      });
    }
  }

  /* ---------------------------------------------------------
     Page 2: Admin Dashboard Page (dashboard.html)
     --------------------------------------------------------- */
  function initDashboardPage() {
    const pets = getPets();
    const appointments = getAppointments();
    const hotelBookings = getHotelBookings();
    const orders = getOrders();
    const vouchers = getVouchers();
    const staffAccounts = getStaffAccounts();

    // Dynamic Appointment Counts from shared STORAGE_KEYS.APPOINTMENTS
    const totalAppts = appointments.length;
    const pendingCount = appointments.filter((a) => a.status === "Pending").length;
    const confirmedCount = appointments.filter((a) => a.status === "Confirmed").length;
    const completedCount = appointments.filter((a) => a.status === "Completed").length;
    const cancelledCount = appointments.filter((a) => a.status === "Cancelled").length;

    const totalApptsEl = document.getElementById("statTodayAppointments");
    const apptBreakdownEl = document.getElementById("statAppointmentsBreakdown");
    if (totalApptsEl) totalApptsEl.textContent = totalAppts;
    if (apptBreakdownEl) {
      apptBreakdownEl.innerHTML = `Pending: <strong>${pendingCount}</strong> • Confirmed: <strong>${confirmedCount}</strong> • Completed: <strong>${completedCount}</strong> • Cancelled: <strong>${cancelledCount}</strong>`;
    }

    const underTreatmentEl = document.getElementById("statUnderTreatment");
    if (underTreatmentEl) {
      underTreatmentEl.textContent = pendingCount + confirmedCount;
    }

    const totalPetsEl = document.getElementById("statTotalPets");
    if (totalPetsEl) {
      totalPetsEl.textContent = pets.length;
    }

    const activeHotelEl = document.getElementById("dashActiveHotelCount");
    if (activeHotelEl) {
      const activeBookings = hotelBookings.filter(
        (b) => b.status === "Confirmed" || b.status === "Checked In" || b.status === "Pending"
      );
      activeHotelEl.textContent = `${activeBookings.length} ${activeBookings.length === 1 ? "Booking" : "Bookings"}`;
    }

    const ordersCountEl = document.getElementById("dashCartItemCount");
    if (ordersCountEl) {
      const activeOrders = orders.filter((o) => o.status !== "Cancelled");
      ordersCountEl.textContent = `${activeOrders.length} ${activeOrders.length === 1 ? "Order" : "Orders"}`;
    }

    const vouchersCountEl = document.getElementById("dashAvailableVouchers");
    if (vouchersCountEl) {
      const activeVouchers = vouchers.filter(
        (v) => v.status === "Active" && !isVoucherExpired(v.expiryDate)
      );
      vouchersCountEl.textContent = `${activeVouchers.length} Active`;
    }

    // Dashboard Staff Information Overview (Synced with shared vetcare_staff_accounts_v1)
    const totalStaffEl = document.getElementById("dashTotalStaff");
    const activeStaffEl = document.getElementById("dashActiveStaff");
    const inactiveStaffEl = document.getElementById("dashInactiveStaff");
    const recentStaffEl = document.getElementById("dashRecentStaff");

    if (totalStaffEl) totalStaffEl.textContent = staffAccounts.length;
    if (activeStaffEl) {
      activeStaffEl.textContent = staffAccounts.filter((s) => s.status === "Active").length;
    }
    if (inactiveStaffEl) {
      inactiveStaffEl.textContent = staffAccounts.filter((s) => s.status !== "Active").length;
    }
    if (recentStaffEl && staffAccounts.length > 0) {
      const latestStaff = staffAccounts[staffAccounts.length - 1];
      recentStaffEl.textContent = `${latestStaff.fullName} (${latestStaff.position})`;
    }

    // Recent Appointments Table from shared STORAGE_KEYS.APPOINTMENTS
    const recentBody = document.getElementById("recentAppointmentsBody");
    if (recentBody) {
      const latestFive = appointments.slice(0, 5);
      if (latestFive.length === 0) {
        recentBody.innerHTML = `
          <tr>
            <td colspan="5" class="text-center text-muted py-4">No appointments recorded yet.</td>
          </tr>
        `;
      } else {
        recentBody.innerHTML = latestFive
          .map((appt) => {
            const visual = getAnimalVisual(appt.animalType);
            return `
              <tr>
                <td>
                  <div class="d-flex align-items-center gap-2">
                    <span class="pet-mini-avatar ${visual.bgClass} ${visual.colorClass}">
                      <i class="fa-solid ${visual.icon}"></i>
                    </span>
                    <div>
                      <span class="fw-bold d-block">${appt.petName}</span>
                      <small class="text-muted x-small">${appt.id} • ${appt.animalType}</small>
                    </div>
                  </div>
                </td>
                <td>
                  <div class="fw-semibold">${appt.ownerName}</div>
                  <small class="text-muted x-small">${appt.contactNumber}</small>
                </td>
                <td>${appt.treatment}</td>
                <td>
                  <div class="fw-semibold">${formatDisplayDate(appt.date)}</div>
                  <small class="text-muted">${appt.time}</small>
                </td>
                <td>${getAppointmentStatusBadge(appt.status)}</td>
              </tr>
            `;
          })
          .join("");
      }
    }

    const chartCanvas = document.getElementById("treatedAnimalsChart");
    if (chartCanvas && typeof Chart !== "undefined") {
      new Chart(chartCanvas, {
        type: "doughnut",
        data: {
          labels: ["Cats (45%)", "Dogs (30%)", "Rabbits (10%)", "Birds (8%)", "Others (7%)"],
          datasets: [
            {
              label: "Treated Animals",
              data: [45, 30, 10, 8, 7],
              backgroundColor: ["#FFD966", "#A78BFA", "#F8A8C4", "#86EFAC", "#93C5FD"],
              borderColor: "#FFFFFF",
              borderWidth: 3,
              hoverOffset: 8
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "62%",
          plugins: {
            legend: {
              position: "bottom",
              labels: {
                padding: 16,
                usePointStyle: true,
                pointStyle: "circle",
                font: { family: "'Nunito', sans-serif", size: 13, weight: "700" },
                color: "#454052"
              }
            },
            tooltip: {
              backgroundColor: "#454052",
              padding: 12,
              cornerRadius: 12,
              callbacks: {
                label: function (context) {
                  return ` ${context.label}: ${context.parsed} patients`;
                }
              }
            }
          }
        }
      });
    }
  }

  /* ---------------------------------------------------------
     Page 3: Pet Records Page (pets.html)
     --------------------------------------------------------- */
  function initPetsPage() {
    const tableBody = document.getElementById("petsTableBody");
    const emptyState = document.getElementById("petsEmptyState");
    const petsTable = document.getElementById("petsTable");
    const petCountBadge = document.getElementById("petCountBadge");
    const searchInput = document.getElementById("petSearchInput");
    const typeFilter = document.getElementById("animalTypeFilter");
    const resetFiltersBtn = document.getElementById("resetPetFiltersBtn");

    const openAddModalBtn = document.getElementById("openAddPetModalBtn");
    const petModalEl = document.getElementById("petFormModal");
    const petModal = petModalEl ? new bootstrap.Modal(petModalEl) : null;
    const petForm = document.getElementById("petForm");
    const modalTitle = document.getElementById("petFormModalLabel");

    const viewModalEl = document.getElementById("viewPetModal");
    const viewModal = viewModalEl ? new bootstrap.Modal(viewModalEl) : null;
    const viewModalBody = document.getElementById("viewPetModalBody");

    function generateNextPetId(pets) {
      let maxNum = 0;
      pets.forEach((p) => {
        const num = parseInt(p.id.replace(/\D/g, ""), 10);
        if (!isNaN(num) && num > maxNum) maxNum = num;
      });
      return "P" + String(maxNum + 1).padStart(3, "0");
    }

    function renderPets() {
      const allPets = getPets();
      const query = (searchInput.value || "").trim().toLowerCase();
      const selectedType = typeFilter.value;

      const filtered = allPets.filter((pet) => {
        const matchesQuery =
          pet.name.toLowerCase().includes(query) ||
          pet.owner.toLowerCase().includes(query) ||
          pet.id.toLowerCase().includes(query);
        const matchesType = selectedType === "All" || pet.type === selectedType;
        return matchesQuery && matchesType;
      });

      petCountBadge.textContent = `${filtered.length} ${filtered.length === 1 ? "Pet" : "Pets"}`;

      if (filtered.length === 0) {
        petsTable.classList.add("d-none");
        emptyState.classList.remove("d-none");
        tableBody.innerHTML = "";
        return;
      }

      petsTable.classList.remove("d-none");
      emptyState.classList.add("d-none");

      tableBody.innerHTML = filtered
        .map((pet) => {
          const visual = getAnimalVisual(pet.type);
          return `
            <tr>
              <td class="fw-bold text-purple">${pet.id}</td>
              <td>
                <div class="d-flex align-items-center gap-2">
                  <span class="pet-mini-avatar ${visual.bgClass} ${visual.colorClass}">
                    <i class="fa-solid ${visual.icon}"></i>
                  </span>
                  <span class="fw-bold">${pet.name}</span>
                </div>
              </td>
              <td>${pet.owner}</td>
              <td>${pet.type}</td>
              <td>${pet.breed}</td>
              <td>${pet.age}</td>
              <td>${pet.gender}</td>
              <td>${getVaccinationBadge(pet.vaccination)}</td>
              <td class="text-center">
                <div class="d-inline-flex gap-1">
                  <button type="button" class="btn-action btn-action-view" data-action="view" data-id="${pet.id}" title="View Profile">
                    <i class="fa-solid fa-eye"></i>
                  </button>
                  <button type="button" class="btn-action btn-action-edit" data-action="edit" data-id="${pet.id}" title="Edit Pet">
                    <i class="fa-solid fa-pen"></i>
                  </button>
                  <button type="button" class="btn-action btn-action-delete" data-action="delete" data-id="${pet.id}" title="Delete Pet">
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    if (openAddModalBtn && petModal) {
      openAddModalBtn.addEventListener("click", () => {
        petForm.reset();
        document.getElementById("editPetId").value = "";
        modalTitle.innerHTML = '<i class="fa-solid fa-paw text-purple me-2"></i>Add New Pet Patient';
        petModal.show();
      });
    }

    if (petForm && petModal) {
      petForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const pets = getPets();
        const editId = document.getElementById("editPetId").value;

        const petData = {
          id: editId || generateNextPetId(pets),
          name: document.getElementById("petNameInput").value.trim(),
          owner: document.getElementById("ownerNameInput").value.trim(),
          type: document.getElementById("animalTypeInput").value,
          breed: document.getElementById("breedInput").value.trim(),
          age: document.getElementById("ageInput").value.trim(),
          gender: document.getElementById("genderInput").value,
          vaccination: document.getElementById("vaccinationStatusInput").value,
          notes: document.getElementById("petNotesInput").value.trim() || "No additional notes recorded."
        };

        if (editId) {
          const idx = pets.findIndex((p) => p.id === editId);
          if (idx !== -1) pets[idx] = petData;
          savePets(pets);
          showAlert(`Updated pet record for <strong>${petData.name}</strong> (${petData.id})!`);
        } else {
          pets.unshift(petData);
          savePets(pets);
          showAlert(`Added new pet patient <strong>${petData.name}</strong> (${petData.id})!`);
        }

        petModal.hide();
        renderPets();
      });
    }

    tableBody.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-action]");
      if (!btn) return;

      const action = btn.dataset.action;
      const petId = btn.dataset.id;
      const pets = getPets();
      const pet = pets.find((p) => p.id === petId);
      if (!pet) return;

      if (action === "view" && viewModal) {
        const visual = getAnimalVisual(pet.type);
        viewModalBody.innerHTML = `
          <div class="text-center mb-3">
            <div class="appt-pet-icon ${visual.bgClass} ${visual.colorClass} mx-auto mb-2" style="width:64px;height:64px;font-size:1.8rem;">
              <i class="fa-solid ${visual.icon}"></i>
            </div>
            <h4 class="fw-bold mb-0">${pet.name} <span class="badge bg-pastel-purple text-purple-dark fs-6">${pet.id}</span></h4>
            <p class="text-muted mb-2">${pet.breed} • ${pet.type}</p>
            ${getVaccinationBadge(pet.vaccination)}
          </div>
          <div class="appt-meta-box">
            <div class="appt-meta-row"><i class="fa-solid fa-user"></i><span><strong>Owner:</strong> ${pet.owner}</span></div>
            <div class="appt-meta-row"><i class="fa-solid fa-cake-candles"></i><span><strong>Age:</strong> ${pet.age}</span></div>
            <div class="appt-meta-row"><i class="fa-solid fa-venus-mars"></i><span><strong>Gender:</strong> ${pet.gender}</span></div>
            <div class="appt-meta-row"><i class="fa-solid fa-notes-medical"></i><span><strong>Care Notes:</strong> ${pet.notes || "None"}</span></div>
          </div>
        `;
        viewModal.show();
      } else if (action === "edit" && petModal) {
        document.getElementById("editPetId").value = pet.id;
        document.getElementById("petNameInput").value = pet.name;
        document.getElementById("ownerNameInput").value = pet.owner;
        document.getElementById("animalTypeInput").value = pet.type;
        document.getElementById("breedInput").value = pet.breed;
        document.getElementById("ageInput").value = pet.age;
        document.getElementById("genderInput").value = pet.gender;
        document.getElementById("vaccinationStatusInput").value = pet.vaccination;
        document.getElementById("petNotesInput").value = pet.notes || "";
        modalTitle.innerHTML = `<i class="fa-solid fa-pen-to-square text-purple me-2"></i>Edit Pet Record (${pet.id})`;
        petModal.show();
      } else if (action === "delete") {
        if (confirm(`Are you sure you want to delete ${pet.name}'s record (${pet.id})?`)) {
          const updated = pets.filter((p) => p.id !== petId);
          savePets(updated);
          renderPets();
          showAlert(`Deleted pet record for <strong>${pet.name}</strong>.`, "danger");
        }
      }
    });

    searchInput.addEventListener("input", renderPets);
    typeFilter.addEventListener("change", renderPets);
    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", () => {
        searchInput.value = "";
        typeFilter.value = "All";
        renderPets();
      });
    }

    renderPets();
  }

  /* ---------------------------------------------------------
     Page 4: Admin Appointments Management (appointments.html)
     --------------------------------------------------------- */
  function initAppointmentsPage() {
    const tableBody = document.getElementById("appointmentsTableBody");
    const tableWrapper = document.getElementById("appointmentsTableWrapper");
    const emptyState = document.getElementById("apptsEmptyState");
    const countBadge = document.getElementById("apptCountBadge");

    const searchInput = document.getElementById("apptSearchInput");
    const dateFilter = document.getElementById("apptDateFilter");
    const treatmentFilter = document.getElementById("apptTreatmentFilter");
    const statusFilter = document.getElementById("apptStatusFilter");
    const clearFiltersBtn = document.getElementById("clearApptFiltersBtn");
    const resetEmptyBtn = document.getElementById("resetApptEmptyBtn");

    const openAddModalBtn = document.getElementById("openAddApptModalBtn");
    const apptModalEl = document.getElementById("apptFormModal");
    const apptModal = apptModalEl ? new bootstrap.Modal(apptModalEl) : null;
    const apptForm = document.getElementById("apptForm");
    const apptModalTitle = document.getElementById("apptFormModalLabel");

    const viewApptModalEl = document.getElementById("viewApptModal");
    const viewApptModal = viewApptModalEl ? new bootstrap.Modal(viewApptModalEl) : null;
    const viewApptModalBody = document.getElementById("viewApptModalBody");

    function generateNextApptId(appts) {
      let maxNum = 0;
      appts.forEach((a) => {
        const num = parseInt((a.id || "").replace(/\D/g, ""), 10);
        if (!isNaN(num) && num > maxNum) maxNum = num;
      });
      return "APT-" + String(maxNum + 1).padStart(3, "0");
    }

    function updateSummaryStrip(allAppts) {
      const elTotal = document.getElementById("apptStatTotal");
      const elPending = document.getElementById("apptStatPending");
      const elConfirmed = document.getElementById("apptStatConfirmed");
      const elCompleted = document.getElementById("apptStatCompleted");
      const elCancelled = document.getElementById("apptStatCancelled");

      if (elTotal) elTotal.textContent = allAppts.length;
      if (elPending) elPending.textContent = allAppts.filter((a) => a.status === "Pending").length;
      if (elConfirmed) elConfirmed.textContent = allAppts.filter((a) => a.status === "Confirmed").length;
      if (elCompleted) elCompleted.textContent = allAppts.filter((a) => a.status === "Completed").length;
      if (elCancelled) elCancelled.textContent = allAppts.filter((a) => a.status === "Cancelled").length;
    }

    function renderAppointments() {
      const allAppts = getAppointments();
      updateSummaryStrip(allAppts);

      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const selectedDate = dateFilter ? dateFilter.value : "";
      const selectedTreatment = treatmentFilter ? treatmentFilter.value : "All";
      const selectedStatus = statusFilter ? statusFilter.value : "All";

      const filtered = allAppts.filter((appt) => {
        const matchesQuery =
          (appt.id || "").toLowerCase().includes(query) ||
          (appt.ownerName || "").toLowerCase().includes(query) ||
          (appt.petName || "").toLowerCase().includes(query) ||
          (appt.contactNumber || "").toLowerCase().includes(query) ||
          (appt.vetName || "").toLowerCase().includes(query);
        const matchesDate = !selectedDate || appt.date === selectedDate;
        const matchesTreatment = selectedTreatment === "All" || appt.treatment === selectedTreatment;
        const matchesStatus = selectedStatus === "All" || appt.status === selectedStatus;
        return matchesQuery && matchesDate && matchesTreatment && matchesStatus;
      });

      if (countBadge) {
        countBadge.textContent = `${filtered.length} ${filtered.length === 1 ? "Appointment" : "Appointments"}`;
      }

      if (!tableBody) return;

      if (filtered.length === 0) {
        if (tableWrapper) tableWrapper.classList.add("d-none");
        if (emptyState) emptyState.classList.remove("d-none");
        tableBody.innerHTML = "";
        return;
      }

      if (tableWrapper) tableWrapper.classList.remove("d-none");
      if (emptyState) emptyState.classList.add("d-none");

      tableBody.innerHTML = filtered
        .map((appt) => {
          const visual = getAnimalVisual(appt.animalType);
          return `
            <tr>
              <td class="fw-bold text-purple">${appt.id}</td>
              <td class="fw-semibold">${appt.ownerName}</td>
              <td>${appt.contactNumber}</td>
              <td>
                <div class="d-flex align-items-center gap-2">
                  <span class="pet-mini-avatar ${visual.bgClass} ${visual.colorClass}">
                    <i class="fa-solid ${visual.icon}"></i>
                  </span>
                  <span class="fw-bold">${appt.petName}</span>
                </div>
              </td>
              <td>${appt.animalType}</td>
              <td>${appt.breed}</td>
              <td>${formatDisplayDate(appt.date)}</td>
              <td>${appt.time}</td>
              <td>${appt.treatment}</td>
              <td>${appt.vetName}</td>
              <td>${getAppointmentStatusBadge(appt.status)}</td>
              <td class="text-center">
                <div class="d-inline-flex flex-wrap gap-1 justify-content-center">
                  <button type="button" class="btn-action btn-action-view" data-action="view" data-id="${appt.id}" title="View Details">
                    <i class="fa-solid fa-eye"></i>
                  </button>
                  ${
                    appt.status === "Pending"
                      ? `<button type="button" class="btn-action btn-action-edit" data-action="confirm" data-id="${appt.id}" title="Confirm Appointment">
                          <i class="fa-solid fa-check"></i>
                        </button>`
                      : ""
                  }
                  ${
                    appt.status !== "Completed" && appt.status !== "Cancelled"
                      ? `<button type="button" class="btn-action btn-action-view" data-action="complete" data-id="${appt.id}" title="Mark as Completed">
                          <i class="fa-solid fa-circle-check"></i>
                        </button>`
                      : ""
                  }
                  <button type="button" class="btn-action btn-action-edit" data-action="reschedule" data-id="${appt.id}" title="Reschedule / Edit">
                    <i class="fa-solid fa-calendar-day"></i>
                  </button>
                  ${
                    appt.status !== "Cancelled"
                      ? `<button type="button" class="btn-action btn-action-delete" data-action="cancel" data-id="${appt.id}" title="Cancel Appointment">
                          <i class="fa-solid fa-ban"></i>
                        </button>`
                      : ""
                  }
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    if (openAddModalBtn && apptModal) {
      openAddModalBtn.addEventListener("click", () => {
        apptForm.reset();
        document.getElementById("editApptId").value = "";
        document.getElementById("apptDateInput").value = "2026-12-12";
        document.getElementById("apptStatusInput").value = "Confirmed";
        apptModalTitle.innerHTML = '<i class="fa-solid fa-calendar-plus text-purple me-2"></i>Schedule New Appointment';
        apptModal.show();
      });
    }

    if (apptForm && apptModal) {
      apptForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const appts = getAppointments();
        const editId = document.getElementById("editApptId").value;

        const apptData = {
          id: editId || generateNextApptId(appts),
          ownerName: document.getElementById("apptOwnerNameInput").value.trim(),
          contactNumber: document.getElementById("apptContactInput").value.trim(),
          petName: document.getElementById("apptPetNameInput").value.trim(),
          animalType: document.getElementById("apptAnimalTypeInput").value,
          breed: document.getElementById("apptBreedInput").value.trim(),
          date: document.getElementById("apptDateInput").value,
          time: document.getElementById("apptTimeInput").value.trim(),
          treatment: document.getElementById("apptTreatmentInput").value,
          vetName: document.getElementById("apptVetNameInput").value,
          status: document.getElementById("apptStatusInput").value,
          notes: document.getElementById("apptNotesInput").value.trim()
        };

        if (editId) {
          const idx = appts.findIndex((a) => a.id === editId);
          if (idx !== -1) appts[idx] = apptData;
          saveAppointments(appts);
          showAlert(`Appointment <strong>${apptData.id}</strong> for <strong>${apptData.petName}</strong> has been updated & synced!`);
        } else {
          appts.unshift(apptData);
          saveAppointments(appts);
          showAlert(`New appointment <strong>${apptData.id}</strong> created for <strong>${apptData.petName}</strong>!`);
        }

        apptModal.hide();
        renderAppointments();
      });
    }

    if (tableBody) {
      tableBody.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;

        const action = btn.dataset.action;
        const apptId = btn.dataset.id;
        const appts = getAppointments();
        const idx = appts.findIndex((a) => a.id === apptId);
        if (idx === -1) return;
        const appt = appts[idx];

        if (action === "view" && viewApptModal && viewApptModalBody) {
          const visual = getAnimalVisual(appt.animalType);
          viewApptModalBody.innerHTML = `
            <div class="text-center mb-3">
              <div class="appt-pet-icon ${visual.bgClass} ${visual.colorClass} mx-auto mb-2" style="width:64px;height:64px;font-size:1.8rem;">
                <i class="fa-solid ${visual.icon}"></i>
              </div>
              <span class="badge bg-pastel-purple text-purple-dark mb-1">${appt.id}</span>
              <h5 class="fw-bold mb-1">${appt.petName} (${appt.breed})</h5>
              ${getAppointmentStatusBadge(appt.status)}
            </div>
            <div class="appt-meta-box small">
              <div class="appt-meta-row"><i class="fa-solid fa-user"></i><span><strong>Customer Name:</strong> ${appt.ownerName}</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-phone"></i><span><strong>Contact Number:</strong> ${appt.contactNumber}</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-paw"></i><span><strong>Pet Type &amp; Breed:</strong> ${appt.animalType} — ${appt.breed}</span></div>
              <div class="appt-meta-row"><i class="fa-regular fa-calendar"></i><span><strong>Date &amp; Time:</strong> ${formatDisplayDate(appt.date)} at ${appt.time}</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-hand-holding-medical"></i><span><strong>Treatment Type:</strong> ${appt.treatment}</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-user-doctor"></i><span><strong>Veterinarian:</strong> ${appt.vetName}</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-notes-medical"></i><span><strong>Clinical Notes:</strong> ${appt.notes || "None"}</span></div>
            </div>
          `;
          viewApptModal.show();
        } else if (action === "confirm") {
          appts[idx].status = "Confirmed";
          saveAppointments(appts);
          renderAppointments();
          showAlert(`Appointment <strong>${appt.id}</strong> (${appt.petName}) has been <strong>Confirmed</strong>.`);
        } else if (action === "complete") {
          appts[idx].status = "Completed";
          saveAppointments(appts);
          renderAppointments();
          showAlert(`Appointment <strong>${appt.id}</strong> (${appt.petName}) marked as <strong>Completed</strong>.`);
        } else if (action === "cancel") {
          if (confirm(`Cancel appointment ${appt.id} for ${appt.petName}?`)) {
            appts[idx].status = "Cancelled";
            saveAppointments(appts);
            renderAppointments();
            showAlert(`Appointment <strong>${appt.id}</strong> (${appt.petName}) has been <strong>Cancelled</strong>.`, "danger");
          }
        } else if (action === "reschedule" && apptModal) {
          document.getElementById("editApptId").value = appt.id;
          document.getElementById("apptOwnerNameInput").value = appt.ownerName;
          document.getElementById("apptContactInput").value = appt.contactNumber;
          document.getElementById("apptPetNameInput").value = appt.petName;
          document.getElementById("apptAnimalTypeInput").value = appt.animalType;
          document.getElementById("apptBreedInput").value = appt.breed;
          document.getElementById("apptDateInput").value = appt.date;
          document.getElementById("apptTimeInput").value = appt.time;
          document.getElementById("apptTreatmentInput").value = appt.treatment;
          document.getElementById("apptVetNameInput").value = appt.vetName;
          document.getElementById("apptStatusInput").value = appt.status;
          document.getElementById("apptNotesInput").value = appt.notes || "";
          apptModalTitle.innerHTML = `<i class="fa-solid fa-calendar-day text-purple me-2"></i>Reschedule / Edit Appointment (${appt.id})`;
          apptModal.show();
        }
      });
    }

    const resetAllFilters = () => {
      if (searchInput) searchInput.value = "";
      if (dateFilter) dateFilter.value = "";
      if (treatmentFilter) treatmentFilter.value = "All";
      if (statusFilter) statusFilter.value = "All";
      renderAppointments();
    };

    if (searchInput) searchInput.addEventListener("input", renderAppointments);
    if (dateFilter) dateFilter.addEventListener("change", renderAppointments);
    if (treatmentFilter) treatmentFilter.addEventListener("change", renderAppointments);
    if (statusFilter) statusFilter.addEventListener("change", renderAppointments);
    if (clearFiltersBtn) clearFiltersBtn.addEventListener("click", resetAllFilters);
    if (resetEmptyBtn) resetEmptyBtn.addEventListener("click", resetAllFilters);

    renderAppointments();
  }

  /* ---------------------------------------------------------
     Page 5: Admin Pet Hotel Management (petHotel.html)
     --------------------------------------------------------- */
  function initHotelPage() {
    const suitesTableBody = document.getElementById("hotelSuitesTableBody");
    const suiteSearchInput = document.getElementById("suiteSearchInput");
    const openAddSuiteBtn = document.getElementById("openAddSuiteModalBtn");
    const suiteModalEl = document.getElementById("suiteFormModal");
    const suiteModal = suiteModalEl ? new bootstrap.Modal(suiteModalEl) : null;
    const suiteForm = document.getElementById("suiteForm");
    const suiteModalTitle = document.getElementById("suiteFormModalLabel");

    const bookingsTableBody = document.getElementById("hotelBookingsTableBody");
    const bookingSearchInput = document.getElementById("hotelBookingSearchInput");
    const bookingStatusFilter = document.getElementById("hotelBookingStatusFilter");
    const bookingsCountBadge = document.getElementById("hotelBookingsCountBadge");

    const bookingDetailModalEl = document.getElementById("hotelBookingDetailModal");
    const bookingDetailModal = bookingDetailModalEl ? new bootstrap.Modal(bookingDetailModalEl) : null;
    const bookingDetailBody = document.getElementById("hotelBookingDetailBody");

    function generateNextSuiteId(suites) {
      let maxNum = 0;
      suites.forEach((s) => {
        const num = parseInt((s.id || "").replace(/\D/g, ""), 10);
        if (!isNaN(num) && num > maxNum) maxNum = num;
      });
      return "STE-" + String(maxNum + 1).padStart(2, "0");
    }

    function renderSuites() {
      const suites = getHotelSuites();
      const query = (suiteSearchInput ? suiteSearchInput.value : "").trim().toLowerCase();
      const filtered = suites.filter(
        (s) =>
          s.id.toLowerCase().includes(query) ||
          s.name.toLowerCase().includes(query) ||
          s.suitableFor.toLowerCase().includes(query) ||
          s.facilities.toLowerCase().includes(query)
      );

      if (!suitesTableBody) return;
      if (filtered.length === 0) {
        suitesTableBody.innerHTML = `<tr><td colspan="8" class="text-center text-muted py-4">No matching suites found.</td></tr>`;
        return;
      }

      suitesTableBody.innerHTML = filtered
        .map((s) => {
          const availBadge =
            s.availability === "Available"
              ? `<span class="badge-status badge-vaccinated"><i class="fa-solid fa-circle-check"></i> Available</span>`
              : s.availability === "Limited"
              ? `<span class="badge-status badge-pending"><i class="fa-solid fa-clock"></i> Limited</span>`
              : `<span class="badge-status badge-cancelled"><i class="fa-solid fa-ban"></i> Full / Maintenance</span>`;

          return `
            <tr>
              <td class="fw-bold text-purple">${s.id}</td>
              <td class="fw-bold">${s.name}</td>
              <td class="small text-muted" style="max-width:220px;">${s.description}</td>
              <td>${s.suitableFor}</td>
              <td class="small">${s.facilities}</td>
              <td class="fw-extrabold text-purple-dark">${formatCurrency(s.price)}</td>
              <td>${availBadge}</td>
              <td class="text-center">
                <div class="d-inline-flex gap-1">
                  <button type="button" class="btn-action btn-action-edit" data-action="edit-suite" data-id="${s.id}" title="Edit Suite / Price / Availability">
                    <i class="fa-solid fa-pen"></i>
                  </button>
                  <button type="button" class="btn-action btn-action-delete" data-action="delete-suite" data-id="${s.id}" title="Delete Suite">
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    if (openAddSuiteBtn && suiteModal) {
      openAddSuiteBtn.addEventListener("click", () => {
        suiteForm.reset();
        document.getElementById("editSuiteId").value = "";
        suiteModalTitle.innerHTML = '<i class="fa-solid fa-hotel text-purple me-2"></i>Add New Hotel Suite';
        suiteModal.show();
      });
    }

    if (suiteForm && suiteModal) {
      suiteForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const suites = getHotelSuites();
        const editId = document.getElementById("editSuiteId").value;

        const suiteData = {
          id: editId || generateNextSuiteId(suites),
          category: document.getElementById("suiteCategoryInput").value,
          name: document.getElementById("suiteNameInput").value.trim(),
          suitableFor: document.getElementById("suitePetTypeInput").value.trim(),
          price: Number(document.getElementById("suitePriceInput").value),
          availability: document.getElementById("suiteAvailabilityInput").value,
          facilities: document.getElementById("suiteFacilitiesInput").value.trim(),
          description: document.getElementById("suiteDescInput").value.trim()
        };

        if (editId) {
          const idx = suites.findIndex((s) => s.id === editId);
          if (idx !== -1) suites[idx] = suiteData;
          saveHotelSuites(suites);
          showAlert(`Updated <strong>${suiteData.name}</strong> (${suiteData.id})!`);
        } else {
          suites.push(suiteData);
          saveHotelSuites(suites);
          showAlert(`Added new suite <strong>${suiteData.name}</strong> (${suiteData.id})!`);
        }

        suiteModal.hide();
        renderSuites();
      });
    }

    if (suitesTableBody) {
      suitesTableBody.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;
        const id = btn.dataset.id;
        const suites = getHotelSuites();
        const suite = suites.find((s) => s.id === id);
        if (!suite) return;

        if (btn.dataset.action === "edit-suite" && suiteModal) {
          document.getElementById("editSuiteId").value = suite.id;
          document.getElementById("suiteCategoryInput").value = suite.category || "Standard Suite";
          document.getElementById("suiteNameInput").value = suite.name;
          document.getElementById("suitePetTypeInput").value = suite.suitableFor;
          document.getElementById("suitePriceInput").value = suite.price;
          document.getElementById("suiteAvailabilityInput").value = suite.availability;
          document.getElementById("suiteFacilitiesInput").value = suite.facilities;
          document.getElementById("suiteDescInput").value = suite.description;
          suiteModalTitle.innerHTML = `<i class="fa-solid fa-pen-to-square text-purple me-2"></i>Edit Suite (${suite.id})`;
          suiteModal.show();
        } else if (btn.dataset.action === "delete-suite") {
          if (confirm(`Delete suite ${suite.name} (${suite.id})?`)) {
            saveHotelSuites(suites.filter((s) => s.id !== id));
            renderSuites();
            showAlert(`Deleted suite <strong>${suite.name}</strong>.`, "danger");
          }
        }
      });
    }

    if (suiteSearchInput) suiteSearchInput.addEventListener("input", renderSuites);

    function renderBookings() {
      const bookings = getHotelBookings();
      const query = (bookingSearchInput ? bookingSearchInput.value : "").trim().toLowerCase();
      const statusVal = bookingStatusFilter ? bookingStatusFilter.value : "All";

      const filtered = bookings.filter((b) => {
        const matchesQuery =
          (b.id || "").toLowerCase().includes(query) ||
          (b.customerName || "").toLowerCase().includes(query) ||
          (b.petName || "").toLowerCase().includes(query) ||
          (b.suiteName || "").toLowerCase().includes(query);
        const matchesStatus = statusVal === "All" || b.status === statusVal;
        return matchesQuery && matchesStatus;
      });

      if (bookingsCountBadge) {
        bookingsCountBadge.textContent = `${filtered.length} ${filtered.length === 1 ? "Booking" : "Bookings"}`;
      }

      if (!bookingsTableBody) return;
      if (filtered.length === 0) {
        bookingsTableBody.innerHTML = `<tr><td colspan="12" class="text-center text-muted py-4">No customer pet hotel bookings found.</td></tr>`;
        return;
      }

      bookingsTableBody.innerHTML = filtered
        .map((bk) => {
          return `
            <tr>
              <td class="fw-bold text-purple">${bk.id}</td>
              <td class="fw-semibold">${bk.customerName}</td>
              <td>${bk.contactNumber}</td>
              <td class="fw-bold">${bk.petName}</td>
              <td>${bk.petType}</td>
              <td>${bk.suiteName}</td>
              <td>${formatDisplayDate(bk.checkIn)}</td>
              <td>${formatDisplayDate(bk.checkOut)}</td>
              <td class="text-center fw-bold">${bk.nights}</td>
              <td class="fw-extrabold text-purple-dark">${formatCurrency(bk.totalPrice)}</td>
              <td>${getHotelBookingStatusBadge(bk.status)}</td>
              <td class="text-center">
                <div class="d-inline-flex flex-wrap gap-1 justify-content-center">
                  <button type="button" class="btn-action btn-action-view" data-action="view-booking" data-id="${bk.id}" title="View Booking Details">
                    <i class="fa-solid fa-eye"></i>
                  </button>
                  ${
                    bk.status === "Pending"
                      ? `<button type="button" class="btn-action btn-action-edit" data-action="confirm-booking" data-id="${bk.id}" title="Confirm Booking">
                          <i class="fa-solid fa-check"></i>
                        </button>
                        <button type="button" class="btn-action btn-action-delete" data-action="reject-booking" data-id="${bk.id}" title="Reject Booking">
                          <i class="fa-solid fa-xmark"></i>
                        </button>`
                      : ""
                  }
                  ${
                    bk.status === "Confirmed"
                      ? `<button type="button" class="btn-action btn-action-view" data-action="checkin-booking" data-id="${bk.id}" title="Record Check-In">
                          <i class="fa-solid fa-right-to-bracket"></i>
                        </button>`
                      : ""
                  }
                  ${
                    bk.status === "Checked In"
                      ? `<button type="button" class="btn-action btn-action-edit" data-action="checkout-booking" data-id="${bk.id}" title="Record Check-Out (Complete)">
                          <i class="fa-solid fa-right-from-bracket"></i>
                        </button>`
                      : ""
                  }
                  ${
                    bk.status !== "Cancelled" && bk.status !== "Completed"
                      ? `<button type="button" class="btn-action btn-action-delete" data-action="cancel-booking" data-id="${bk.id}" title="Cancel Booking">
                          <i class="fa-solid fa-ban"></i>
                        </button>`
                      : ""
                  }
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    if (bookingsTableBody) {
      bookingsTableBody.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        const bookings = getHotelBookings();
        const idx = bookings.findIndex((b) => b.id === id);
        if (idx === -1) return;
        const bk = bookings[idx];

        if (action === "view-booking" && bookingDetailModal && bookingDetailBody) {
          const addonsText = bk.addons && bk.addons.length > 0 ? bk.addons.join(", ") : "None";
          bookingDetailBody.innerHTML = `
            <div class="text-center mb-3">
              <span class="badge bg-pastel-purple text-purple-dark fs-6 px-3 py-1 mb-1">${bk.id}</span>
              <h5 class="fw-bold mb-1">${bk.petName} (${bk.petType}) — ${bk.suiteName}</h5>
              ${getHotelBookingStatusBadge(bk.status)}
            </div>
            <div class="appt-meta-box small mb-3">
              <div class="appt-meta-row"><i class="fa-solid fa-user"></i><span><strong>Customer Name:</strong> ${bk.customerName}</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-phone"></i><span><strong>Contact Number:</strong> ${bk.contactNumber}</span></div>
              <div class="appt-meta-row"><i class="fa-regular fa-calendar"></i><span><strong>Stay Dates:</strong> ${formatDisplayDate(bk.checkIn)} to ${formatDisplayDate(bk.checkOut)} (${bk.nights} nights)</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-sparkles"></i><span><strong>Add-on Services:</strong> ${addonsText}</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-ticket"></i><span><strong>Voucher Applied:</strong> ${bk.voucherCode || "None"} (-${formatCurrency(bk.discountAmount || 0)})</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-notes-medical"></i><span><strong>Care Instructions:</strong> ${bk.instructions || "Standard care."}</span></div>
            </div>
            <div class="price-summary-box p-3 rounded-4 d-flex justify-content-between align-items-center">
              <span class="fw-bold">Total Payment:</span>
              <span class="fs-5 fw-extrabold text-purple-dark">${formatCurrency(bk.totalPrice)}</span>
            </div>
          `;
          bookingDetailModal.show();
        } else if (action === "confirm-booking") {
          bookings[idx].status = "Confirmed";
          saveHotelBookings(bookings);
          renderBookings();
          showAlert(`Pet Hotel booking <strong>${bk.id}</strong> confirmed!`);
        } else if (action === "reject-booking") {
          bookings[idx].status = "Cancelled";
          saveHotelBookings(bookings);
          renderBookings();
          showAlert(`Pet Hotel booking <strong>${bk.id}</strong> rejected.`, "danger");
        } else if (action === "checkin-booking") {
          bookings[idx].status = "Checked In";
          saveHotelBookings(bookings);
          renderBookings();
          showAlert(`Recorded <strong>Check-In</strong> for ${bk.petName} (${bk.id}).`);
        } else if (action === "checkout-booking") {
          bookings[idx].status = "Completed";
          saveHotelBookings(bookings);
          renderBookings();
          showAlert(`Recorded <strong>Check-Out</strong> for ${bk.petName} (${bk.id}). Booking marked Completed.`);
        } else if (action === "cancel-booking") {
          if (confirm(`Cancel Pet Hotel booking ${bk.id}?`)) {
            bookings[idx].status = "Cancelled";
            saveHotelBookings(bookings);
            renderBookings();
            showAlert(`Pet Hotel booking <strong>${bk.id}</strong> cancelled.`, "danger");
          }
        }
      });
    }

    if (bookingSearchInput) bookingSearchInput.addEventListener("input", renderBookings);
    if (bookingStatusFilter) bookingStatusFilter.addEventListener("change", renderBookings);

    renderSuites();
    renderBookings();
  }

  /* ---------------------------------------------------------
     Page 6: Admin Pet Shop & Order Management (petShop.html)
     --------------------------------------------------------- */
  function initShopPage() {
    const productsTableBody = document.getElementById("shopProductsTableBody");
    const productCountBadge = document.getElementById("shopProductCountBadge");
    const searchInput = document.getElementById("shopSearchInput");
    const categoryFilter = document.getElementById("shopCategoryFilter");
    const availabilityFilter = document.getElementById("shopAvailabilityFilter");

    const openAddProductBtn = document.getElementById("openAddProductModalBtn");
    const productModalEl = document.getElementById("productFormModal");
    const productModal = productModalEl ? new bootstrap.Modal(productModalEl) : null;
    const productForm = document.getElementById("productForm");
    const productModalTitle = document.getElementById("productFormModalLabel");
    const productImageFileInput = document.getElementById("productImageFileInput");
    const productImageUrlInput = document.getElementById("productImageUrlInput");

    const ordersTableBody = document.getElementById("shopOrdersTableBody");
    const orderSearchInput = document.getElementById("orderSearchInput");
    const orderStatusFilter = document.getElementById("orderStatusFilter");
    const ordersCountBadge = document.getElementById("shopOrdersCountBadge");

    const orderDetailModalEl = document.getElementById("orderDetailModal");
    const orderDetailModal = orderDetailModalEl ? new bootstrap.Modal(orderDetailModalEl) : null;
    const orderDetailBody = document.getElementById("orderDetailBody");

    function generateNextProductId(products) {
      let maxNum = 0;
      products.forEach((p) => {
        const num = parseInt((p.id || "").replace(/\D/g, ""), 10);
        if (!isNaN(num) && num > maxNum) maxNum = num;
      });
      return "PRD-" + String(maxNum + 1).padStart(2, "0");
    }

    function getCategoryIcon(cat) {
      switch (cat) {
        case "Bathing & Grooming":
          return "fa-pump-soap";
        case "Medicines & Healthcare":
          return "fa-capsules";
        case "Pet Clothing":
          return "fa-shirt";
        case "Accessories":
          return "fa-ring";
        default:
          return "fa-bowl-food";
      }
    }

    if (productImageFileInput) {
      productImageFileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (ev) {
          if (productImageUrlInput) productImageUrlInput.value = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    function renderProducts() {
      const products = getShopProducts();
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const catVal = categoryFilter ? categoryFilter.value : "All";
      const availVal = availabilityFilter ? availabilityFilter.value : "All";

      const filtered = products.filter((p) => {
        const matchesQuery =
          p.id.toLowerCase().includes(query) ||
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query);
        const matchesCat = catVal === "All" || p.category === catVal;
        const isInStock = Number(p.stock) > 0;
        const matchesAvail =
          availVal === "All" ||
          (availVal === "In Stock" && isInStock) ||
          (availVal === "Out of Stock" && !isInStock);
        return matchesQuery && matchesCat && matchesAvail;
      });

      if (productCountBadge) {
        productCountBadge.textContent = `${filtered.length} ${filtered.length === 1 ? "Product" : "Products"}`;
      }

      if (!productsTableBody) return;
      if (filtered.length === 0) {
        productsTableBody.innerHTML = `<tr><td colspan="9" class="text-center text-muted py-4">No matching products in inventory.</td></tr>`;
        return;
      }

      productsTableBody.innerHTML = filtered
        .map((p) => {
          const stockNum = Number(p.stock);
          const availBadge =
            stockNum > 5
              ? `<span class="badge-status badge-vaccinated"><i class="fa-solid fa-circle-check"></i> In Stock</span>`
              : stockNum > 0
              ? `<span class="badge-status badge-pending"><i class="fa-solid fa-triangle-exclamation"></i> Low Stock</span>`
              : `<span class="badge-status badge-cancelled"><i class="fa-solid fa-ban"></i> Out of Stock</span>`;

          const imgVisual = p.imageUrl
            ? `<img src="${p.imageUrl}" alt="${p.name}" class="rounded-3 object-fit-cover" style="width:44px;height:44px;" />`
            : `<span class="pet-mini-avatar bg-pastel-purple text-purple"><i class="fa-solid ${p.icon || getCategoryIcon(p.category)}"></i></span>`;

          return `
            <tr>
              <td class="fw-bold text-purple">${p.id}</td>
              <td>${imgVisual}</td>
              <td class="fw-bold">${p.name}</td>
              <td><span class="badge bg-pastel-yellow text-dark">${p.category}</span></td>
              <td class="small text-muted" style="max-width:220px;">${p.description}</td>
              <td class="fw-extrabold text-purple-dark">${formatCurrency(p.price)}</td>
              <td class="text-center fw-bold">${stockNum}</td>
              <td>${availBadge}</td>
              <td class="text-center">
                <div class="d-inline-flex gap-1">
                  <button type="button" class="btn-action btn-action-edit" data-action="edit-product" data-id="${p.id}" title="Edit Product / Price / Stock">
                    <i class="fa-solid fa-pen"></i>
                  </button>
                  <button type="button" class="btn-action btn-action-delete" data-action="delete-product" data-id="${p.id}" title="Delete Product">
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    if (openAddProductBtn && productModal) {
      openAddProductBtn.addEventListener("click", () => {
        productForm.reset();
        document.getElementById("editProductId").value = "";
        productModalTitle.innerHTML = '<i class="fa-solid fa-box-open text-purple me-2"></i>Add New Shop Product';
        productModal.show();
      });
    }

    if (productForm && productModal) {
      productForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const products = getShopProducts();
        const editId = document.getElementById("editProductId").value;
        const category = document.getElementById("productCategoryInput").value;

        const productData = {
          id: editId || generateNextProductId(products),
          name: document.getElementById("productNameInput").value.trim(),
          category,
          price: Number(document.getElementById("productPriceInput").value),
          stock: Number(document.getElementById("productStockInput").value),
          imageUrl: (productImageUrlInput ? productImageUrlInput.value : "").trim(),
          icon: getCategoryIcon(category),
          description: document.getElementById("productDescInput").value.trim()
        };

        if (editId) {
          const idx = products.findIndex((p) => p.id === editId);
          if (idx !== -1) products[idx] = productData;
          saveShopProducts(products);
          showAlert(`Updated product <strong>${productData.name}</strong> (${productData.id})!`);
        } else {
          products.unshift(productData);
          saveShopProducts(products);
          showAlert(`Added new product <strong>${productData.name}</strong> (${productData.id})!`);
        }

        productModal.hide();
        renderProducts();
      });
    }

    if (productsTableBody) {
      productsTableBody.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;
        const id = btn.dataset.id;
        const products = getShopProducts();
        const prod = products.find((p) => p.id === id);
        if (!prod) return;

        if (btn.dataset.action === "edit-product" && productModal) {
          document.getElementById("editProductId").value = prod.id;
          document.getElementById("productNameInput").value = prod.name;
          document.getElementById("productCategoryInput").value = prod.category;
          document.getElementById("productPriceInput").value = prod.price;
          document.getElementById("productStockInput").value = prod.stock;
          if (productImageUrlInput) productImageUrlInput.value = prod.imageUrl || "";
          document.getElementById("productDescInput").value = prod.description;
          productModalTitle.innerHTML = `<i class="fa-solid fa-pen-to-square text-purple me-2"></i>Edit Product (${prod.id})`;
          productModal.show();
        } else if (btn.dataset.action === "delete-product") {
          if (confirm(`Delete product "${prod.name}" (${prod.id}) from inventory?`)) {
            saveShopProducts(products.filter((p) => p.id !== id));
            renderProducts();
            showAlert(`Deleted product <strong>${prod.name}</strong>.`, "danger");
          }
        }
      });
    }

    if (searchInput) searchInput.addEventListener("input", renderProducts);
    if (categoryFilter) categoryFilter.addEventListener("change", renderProducts);
    if (availabilityFilter) availabilityFilter.addEventListener("change", renderProducts);

    function renderOrders() {
      const orders = getOrders();
      const query = (orderSearchInput ? orderSearchInput.value : "").trim().toLowerCase();
      const statusVal = orderStatusFilter ? orderStatusFilter.value : "All";

      const filtered = orders.filter((o) => {
        const matchesQuery =
          (o.id || "").toLowerCase().includes(query) ||
          (o.customerName || "").toLowerCase().includes(query) ||
          (o.itemsSummary || "").toLowerCase().includes(query);
        const matchesStatus = statusVal === "All" || o.status === statusVal;
        return matchesQuery && matchesStatus;
      });

      if (ordersCountBadge) {
        ordersCountBadge.textContent = `${filtered.length} ${filtered.length === 1 ? "Order" : "Orders"}`;
      }

      if (!ordersTableBody) return;
      if (filtered.length === 0) {
        ordersTableBody.innerHTML = `<tr><td colspan="9" class="text-center text-muted py-4">No customer orders found.</td></tr>`;
        return;
      }

      ordersTableBody.innerHTML = filtered
        .map((ord) => {
          return `
            <tr>
              <td class="fw-bold text-purple">${ord.id}</td>
              <td class="fw-semibold">${ord.customerName}</td>
              <td>${ord.contactNumber}</td>
              <td>${formatDisplayDate(ord.date)}</td>
              <td class="small" style="max-width:220px;">${ord.itemsSummary}</td>
              <td class="fw-extrabold text-purple-dark">${formatCurrency(ord.finalTotal)}</td>
              <td>${ord.paymentMethod}</td>
              <td>${getOrderStatusBadge(ord.status)}</td>
              <td class="text-center">
                <div class="d-inline-flex flex-wrap gap-1 justify-content-center">
                  <button type="button" class="btn-action btn-action-view" data-action="view-order" data-id="${ord.id}" title="View Order Details">
                    <i class="fa-solid fa-eye"></i>
                  </button>
                  ${
                    ord.status === "Pending"
                      ? `<button type="button" class="btn-action btn-action-edit" data-action="confirm-order" data-id="${ord.id}" title="Confirm Order">
                          <i class="fa-solid fa-check"></i>
                        </button>`
                      : ""
                  }
                  ${
                    ord.status === "Confirmed"
                      ? `<button type="button" class="btn-action btn-action-view" data-action="process-order" data-id="${ord.id}" title="Process Order">
                          <i class="fa-solid fa-gear"></i>
                        </button>`
                      : ""
                  }
                  ${
                    ord.status === "Processing"
                      ? `<button type="button" class="btn-action btn-action-edit" data-action="ship-order" data-id="${ord.id}" title="Mark as Shipped">
                          <i class="fa-solid fa-truck-fast"></i>
                        </button>`
                      : ""
                  }
                  ${
                    ord.status === "Shipped"
                      ? `<button type="button" class="btn-action btn-action-edit" data-action="complete-order" data-id="${ord.id}" title="Mark as Completed">
                          <i class="fa-solid fa-circle-check"></i>
                        </button>`
                      : ""
                  }
                  ${
                    ord.status !== "Cancelled" && ord.status !== "Completed"
                      ? `<button type="button" class="btn-action btn-action-delete" data-action="cancel-order" data-id="${ord.id}" title="Cancel Order">
                          <i class="fa-solid fa-ban"></i>
                        </button>`
                      : ""
                  }
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    if (ordersTableBody) {
      ordersTableBody.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        const orders = getOrders();
        const idx = orders.findIndex((o) => o.id === id);
        if (idx === -1) return;
        const ord = orders[idx];

        if (action === "view-order" && orderDetailModal && orderDetailBody) {
          orderDetailBody.innerHTML = `
            <div class="text-center mb-3">
              <span class="badge bg-pastel-purple text-purple-dark fs-6 px-3 py-1 mb-1">${ord.id}</span>
              <h5 class="fw-bold mb-1">${ord.customerName}</h5>
              ${getOrderStatusBadge(ord.status)}
            </div>
            <div class="appt-meta-box small mb-3">
              <div class="appt-meta-row"><i class="fa-solid fa-phone"></i><span><strong>Contact Number:</strong> ${ord.contactNumber}</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-location-dot"></i><span><strong>Delivery Address:</strong> ${ord.address || "Clinic Pickup / Shah Alam"}</span></div>
              <div class="appt-meta-row"><i class="fa-regular fa-calendar"></i><span><strong>Order Date:</strong> ${formatDisplayDate(ord.date)}</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-box"></i><span><strong>Products Purchased:</strong> ${ord.itemsSummary}</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-credit-card"></i><span><strong>Payment Method:</strong> ${ord.paymentMethod}</span></div>
              <div class="appt-meta-row"><i class="fa-solid fa-ticket"></i><span><strong>Voucher Applied:</strong> ${ord.voucherUsed || "None"} (-${formatCurrency(ord.discount || 0)})</span></div>
            </div>
            <div class="price-summary-box p-3 rounded-4 d-flex justify-content-between align-items-center">
              <span class="fw-bold">Total Amount:</span>
              <span class="fs-5 fw-extrabold text-purple-dark">${formatCurrency(ord.finalTotal)}</span>
            </div>
          `;
          orderDetailModal.show();
        } else if (action === "confirm-order") {
          orders[idx].status = "Confirmed";
          saveOrders(orders);
          renderOrders();
          showAlert(`Order <strong>${ord.id}</strong> marked as <strong>Confirmed</strong>.`);
        } else if (action === "process-order") {
          orders[idx].status = "Processing";
          saveOrders(orders);
          renderOrders();
          showAlert(`Order <strong>${ord.id}</strong> is now <strong>Processing</strong>.`);
        } else if (action === "ship-order") {
          orders[idx].status = "Shipped";
          saveOrders(orders);
          renderOrders();
          showAlert(`Order <strong>${ord.id}</strong> marked as <strong>Shipped</strong>.`);
        } else if (action === "complete-order") {
          orders[idx].status = "Completed";
          saveOrders(orders);
          renderOrders();
          showAlert(`Order <strong>${ord.id}</strong> marked as <strong>Completed</strong>.`);
        } else if (action === "cancel-order") {
          if (confirm(`Cancel order ${ord.id}?`)) {
            orders[idx].status = "Cancelled";
            saveOrders(orders);
            renderOrders();
            showAlert(`Order <strong>${ord.id}</strong> has been <strong>Cancelled</strong>.`, "danger");
          }
        }
      });
    }

    if (orderSearchInput) orderSearchInput.addEventListener("input", renderOrders);
    if (orderStatusFilter) orderStatusFilter.addEventListener("change", renderOrders);

    renderProducts();
    renderOrders();
  }

  /* ---------------------------------------------------------
     Page 7: Admin Voucher Management (vouchers.html)
     --------------------------------------------------------- */
  function initVouchersPage() {
    const tableBody = document.getElementById("vouchersTableBody");
    const countBadge = document.getElementById("voucherCountBadge");
    const searchInput = document.getElementById("voucherSearchInput");
    const categoryFilter = document.getElementById("voucherCategoryFilter");
    const statusFilter = document.getElementById("voucherStatusFilter");

    const openAddVoucherBtn = document.getElementById("openAddVoucherModalBtn");
    const voucherModalEl = document.getElementById("voucherFormModal");
    const voucherModal = voucherModalEl ? new bootstrap.Modal(voucherModalEl) : null;
    const voucherForm = document.getElementById("voucherForm");
    const voucherModalTitle = document.getElementById("voucherFormModalLabel");

    const testCodeInput = document.getElementById("voucherQuickCheckInput");
    const testCategorySelect = document.getElementById("voucherQuickCategorySelect");
    const testSubtotalInput = document.getElementById("voucherQuickSubtotalInput");
    const testBtn = document.getElementById("voucherQuickCheckBtn");
    const testResult = document.getElementById("voucherQuickCheckResult");

    function generateNextVoucherId(vouchers) {
      let maxNum = 0;
      vouchers.forEach((v) => {
        const num = parseInt((v.id || "").replace(/\D/g, ""), 10);
        if (!isNaN(num) && num > maxNum) maxNum = num;
      });
      return "VCH-" + String(maxNum + 1).padStart(3, "0");
    }

    function renderVouchers() {
      const vouchers = getVouchers();
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const catVal = categoryFilter ? categoryFilter.value : "All";
      const statusVal = statusFilter ? statusFilter.value : "All";

      const filtered = vouchers.filter((v) => {
        const expired = isVoucherExpired(v.expiryDate);
        const effectiveStatus = expired ? "Expired" : v.status;

        const matchesQuery =
          v.id.toLowerCase().includes(query) ||
          v.code.toLowerCase().includes(query) ||
          v.category.toLowerCase().includes(query) ||
          (v.title || "").toLowerCase().includes(query);
        const matchesCat = catVal === "All" || v.category === catVal;
        const matchesStatus = statusVal === "All" || effectiveStatus === statusVal;
        return matchesQuery && matchesCat && matchesStatus;
      });

      if (countBadge) {
        countBadge.textContent = `${filtered.length} ${filtered.length === 1 ? "Voucher" : "Vouchers"}`;
      }

      if (!tableBody) return;
      if (filtered.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="8" class="text-center text-muted py-4">No vouchers found matching your criteria.</td></tr>`;
        return;
      }

      tableBody.innerHTML = filtered
        .map((v) => {
          const expired = isVoucherExpired(v.expiryDate);
          const discountDisplay =
            v.discountType === "percent" ? `${v.discountValue}%` : formatCurrency(v.discountValue);

          const statusBadge = expired
            ? `<span class="badge-status badge-cancelled"><i class="fa-solid fa-clock"></i> Expired</span>`
            : v.status === "Active"
            ? `<span class="badge-status badge-vaccinated"><i class="fa-solid fa-circle-check"></i> Active</span>`
            : `<span class="badge-status badge-pending"><i class="fa-solid fa-pause"></i> Inactive</span>`;

          return `
            <tr>
              <td class="fw-bold text-purple">${v.id}</td>
              <td><span class="badge bg-pastel-yellow text-dark fs-6 px-3 py-1">${v.code}</span></td>
              <td class="fw-extrabold text-purple-dark">${discountDisplay}</td>
              <td>${v.category}</td>
              <td>${formatCurrency(v.minSpend)}</td>
              <td>${formatDisplayDate(v.expiryDate)}</td>
              <td>${statusBadge}</td>
              <td class="text-center">
                <div class="d-inline-flex gap-1">
                  <button type="button" class="btn-action btn-action-view" data-action="toggle-voucher" data-id="${v.id}" title="${v.status === "Active" ? "Deactivate Voucher" : "Activate Voucher"}">
                    <i class="fa-solid ${v.status === "Active" ? "fa-toggle-on" : "fa-toggle-off"}"></i>
                  </button>
                  <button type="button" class="btn-action btn-action-edit" data-action="edit-voucher" data-id="${v.id}" title="Edit Voucher">
                    <i class="fa-solid fa-pen"></i>
                  </button>
                  <button type="button" class="btn-action btn-action-delete" data-action="delete-voucher" data-id="${v.id}" title="Delete Voucher">
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    if (openAddVoucherBtn && voucherModal) {
      openAddVoucherBtn.addEventListener("click", () => {
        voucherForm.reset();
        document.getElementById("editVoucherId").value = "";
        document.getElementById("voucherStatusInput").value = "Active";
        voucherModalTitle.innerHTML = '<i class="fa-solid fa-ticket text-purple me-2"></i>Create New Voucher';
        voucherModal.show();
      });
    }

    if (voucherForm && voucherModal) {
      voucherForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const vouchers = getVouchers();
        const editId = document.getElementById("editVoucherId").value;

        const voucherData = {
          id: editId || generateNextVoucherId(vouchers),
          code: document.getElementById("voucherCodeInput").value.trim().toUpperCase(),
          discountType: document.getElementById("voucherDiscountTypeInput").value,
          discountValue: Number(document.getElementById("voucherDiscountValueInput").value),
          category: document.getElementById("voucherCategoryInput").value,
          minSpend: Number(document.getElementById("voucherMinSpendInput").value),
          expiryDate: document.getElementById("voucherExpiryInput").value,
          status: document.getElementById("voucherStatusInput").value,
          title: document.getElementById("voucherDescInput").value.trim() || "Promotional Voucher",
          description: document.getElementById("voucherDescInput").value.trim() || "Promotional Voucher"
        };

        if (editId) {
          const idx = vouchers.findIndex((v) => v.id === editId);
          if (idx !== -1) vouchers[idx] = voucherData;
          saveVouchers(vouchers);
          showAlert(`Updated voucher <strong>${voucherData.code}</strong> (${voucherData.id})!`);
        } else {
          if (vouchers.some((v) => v.code.toUpperCase() === voucherData.code)) {
            showAlert(`Voucher code <strong>${voucherData.code}</strong> already exists!`, "danger");
            return;
          }
          vouchers.unshift(voucherData);
          saveVouchers(vouchers);
          showAlert(`Created new voucher <strong>${voucherData.code}</strong> (${voucherData.id})!`);
        }

        voucherModal.hide();
        renderVouchers();
      });
    }

    if (tableBody) {
      tableBody.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        const vouchers = getVouchers();
        const idx = vouchers.findIndex((v) => v.id === id);
        if (idx === -1) return;
        const v = vouchers[idx];

        if (action === "toggle-voucher") {
          vouchers[idx].status = v.status === "Active" ? "Inactive" : "Active";
          saveVouchers(vouchers);
          renderVouchers();
          showAlert(`Voucher <strong>${v.code}</strong> is now <strong>${vouchers[idx].status}</strong>.`);
        } else if (action === "edit-voucher" && voucherModal) {
          document.getElementById("editVoucherId").value = v.id;
          document.getElementById("voucherCodeInput").value = v.code;
          document.getElementById("voucherDiscountTypeInput").value = v.discountType;
          document.getElementById("voucherDiscountValueInput").value = v.discountValue;
          document.getElementById("voucherCategoryInput").value = v.category;
          document.getElementById("voucherMinSpendInput").value = v.minSpend;
          document.getElementById("voucherExpiryInput").value = v.expiryDate;
          document.getElementById("voucherStatusInput").value = v.status;
          document.getElementById("voucherDescInput").value = v.description || "";
          voucherModalTitle.innerHTML = `<i class="fa-solid fa-pen-to-square text-purple me-2"></i>Edit Voucher (${v.id})`;
          voucherModal.show();
        } else if (action === "delete-voucher") {
          if (confirm(`Delete voucher ${v.code} (${v.id})?`)) {
            saveVouchers(vouchers.filter((item) => item.id !== id));
            renderVouchers();
            showAlert(`Deleted voucher <strong>${v.code}</strong>.`, "danger");
          }
        }
      });
    }

    if (testBtn) {
      testBtn.addEventListener("click", () => {
        const code = testCodeInput ? testCodeInput.value : "";
        const category = testCategorySelect ? testCategorySelect.value : "Pet Hotel";
        const subtotal = testSubtotalInput ? Number(testSubtotalInput.value || 0) : 260;
        const res = validateVoucher(code, category, subtotal);
        if (testResult) {
          testResult.className = res.valid
            ? "d-block mt-1 text-success fw-semibold"
            : "d-block mt-1 text-danger fw-semibold";
          testResult.textContent = res.message;
        }
      });
    }

    if (searchInput) searchInput.addEventListener("input", renderVouchers);
    if (categoryFilter) categoryFilter.addEventListener("change", renderVouchers);
    if (statusFilter) statusFilter.addEventListener("change", renderVouchers);

    renderVouchers();
  }

  /* ---------------------------------------------------------
     Page 8: Contact Us & Our Clinic (contact.html)
     --------------------------------------------------------- */
  function initContactPage() {
    const editForm = document.getElementById("editClinicForm");
    const editModalEl = document.getElementById("editClinicModal");
    const editModal = editModalEl ? new bootstrap.Modal(editModalEl) : null;

    function renderClinicDetails() {
      const info = getClinicInfo();
      document.getElementById("clinicNameHeading").textContent = info.name;
      document.getElementById("displayClinicName").textContent = info.name;
      document.getElementById("displayClinicAddress").textContent = info.address;
      document.getElementById("displayClinicPhone").textContent = info.phone;
      document.getElementById("displayClinicEmail").textContent = info.email;

      const cleanTel = info.phone.split("/")[0].replace(/[^+\d]/g, "");
      document.getElementById("btnCallClinic").href = `tel:${cleanTel || "+60355108899"}`;

      const waDigits = (info.whatsapp || "60123456789").replace(/\D/g, "");
      const waText = encodeURIComponent(`Hello ${info.name}! I would like to inquire about my pet.`);
      document.getElementById("btnWhatsappClinic").href = `https://wa.me/${waDigits}?text=${waText}`;

      const mapQuery = encodeURIComponent(info.address);
      const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
      document.getElementById("btnDirectionsClinic").href = mapUrl;
      document.getElementById("mapExternalLink").href = mapUrl;

      document.getElementById("inputClinicName").value = info.name;
      document.getElementById("inputClinicAddress").value = info.address;
      document.getElementById("inputClinicPhone").value = info.phone;
      document.getElementById("inputClinicWhatsapp").value = info.whatsapp;
      document.getElementById("inputClinicEmail").value = info.email;
    }

    if (editForm) {
      editForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const updated = {
          name: document.getElementById("inputClinicName").value.trim(),
          address: document.getElementById("inputClinicAddress").value.trim(),
          phone: document.getElementById("inputClinicPhone").value.trim(),
          whatsapp: document.getElementById("inputClinicWhatsapp").value.trim(),
          email: document.getElementById("inputClinicEmail").value.trim()
        };
        saveClinicInfo(updated);
        renderClinicDetails();
        if (editModal) editModal.hide();
        showAlert("Sample clinic contact information updated!");
      });
    }

    renderClinicDetails();
  }

  /* ---------------------------------------------------------
     Page 9: Staff Profile Management & Admin Staff Directory (profile.html)
     Connected directly to STORAGE_KEYS.STAFF_ACCOUNTS & STORAGE_KEYS.AUTH
     --------------------------------------------------------- */
  function initProfilePage() {
    let currentStaff = getCurrentLoggedInStaff();
    const isAdminUser =
      currentStaff.isAdmin ||
      (currentStaff.username || "").toLowerCase() === "admin" ||
      currentStaff.position === "Clinic Manager";

    // Topbar & Left Profile Summary Elements
    const avatarPreview = document.getElementById("staffAvatarPreview");
    const avatarFileInput = document.getElementById("staffAvatarFileInput");
    const cardStaffId = document.getElementById("profileCardStaffId");
    const cardName = document.getElementById("profileCardName");
    const cardEmail = document.getElementById("profileCardEmail");
    const cardPosBadge = document.getElementById("profileCardPositionBadge");
    const cardStatusBadge = document.getElementById("profileCardStatusBadge");
    const cardDepartment = document.getElementById("profileCardDepartment");
    const cardEmployment = document.getElementById("profileCardEmployment");
    const cardPhone = document.getElementById("profileCardPhone");
    const cardGender = document.getElementById("profileCardGender");
    const cardDateJoined = document.getElementById("profileCardDateJoined");

    // Personal & Employment Details Form Elements
    const staffProfileForm = document.getElementById("staffProfileForm");
    const editBtn = document.getElementById("editStaffProfileBtn");
    const cancelEditBtn = document.getElementById("cancelStaffEditBtn");
    const actionButtonsRow = document.getElementById("staffProfileActionButtons");
    const editableFields = document.querySelectorAll(".staff-editable-field");

    // Admin Staff Directory Elements
    const directorySection = document.getElementById("adminStaffDirectorySection");
    const scrollToDirBtn = document.getElementById("scrollToStaffDirectoryBtn");
    const directoryTableBody = document.getElementById("staffDirectoryTableBody");
    const directoryCountBadge = document.getElementById("staffDirectoryCountBadge");
    const staffSearchInput = document.getElementById("staffSearchInput");
    const staffPositionFilter = document.getElementById("staffPositionFilter");
    const staffDepartmentFilter = document.getElementById("staffDepartmentFilter");

    const viewStaffModalEl = document.getElementById("viewStaffModal");
    const viewStaffModal = viewStaffModalEl ? new bootstrap.Modal(viewStaffModalEl) : null;
    const viewStaffModalBody = document.getElementById("viewStaffModalBody");

    const adminEditModalEl = document.getElementById("adminEditStaffModal");
    const adminEditModal = adminEditModalEl ? new bootstrap.Modal(adminEditModalEl) : null;
    const adminEditForm = document.getElementById("adminEditStaffForm");

    function setEditMode(enabled) {
      editableFields.forEach((field) => {
        field.disabled = !enabled;
      });
      if (actionButtonsRow) {
        actionButtonsRow.classList.toggle("d-none", !enabled);
      }
      if (editBtn) {
        editBtn.classList.toggle("d-none", enabled);
      }
    }

    function renderLoggedInStaffProfile() {
      currentStaff = getCurrentLoggedInStaff();
      syncLoggedInStaffUI();

      if (avatarPreview) {
        if (currentStaff.avatarUrl) {
          avatarPreview.innerHTML = `<img src="${currentStaff.avatarUrl}" alt="${currentStaff.fullName}" class="w-100 h-100 object-fit-cover" />`;
        } else {
          avatarPreview.innerHTML = `<i class="fa-solid fa-user-doctor"></i>`;
        }
      }

      if (cardStaffId) cardStaffId.textContent = currentStaff.staffId;
      if (cardName) cardName.textContent = currentStaff.fullName;
      if (cardEmail) cardEmail.textContent = currentStaff.email;
      if (cardPosBadge) {
        cardPosBadge.innerHTML = `<i class="fa-solid fa-stethoscope text-purple me-1"></i> ${currentStaff.position}`;
      }
      if (cardStatusBadge) cardStatusBadge.innerHTML = getStaffStatusBadge(currentStaff.status);
      if (cardDepartment) cardDepartment.textContent = currentStaff.department;
      if (cardEmployment) cardEmployment.textContent = currentStaff.employmentType;
      if (cardPhone) cardPhone.textContent = currentStaff.phone;
      if (cardGender) cardGender.textContent = currentStaff.gender;
      if (cardDateJoined) cardDateJoined.textContent = formatDisplayDate(currentStaff.dateJoined);

      // Populate Form Fields (Staff ID, Date Joined & Account Status remain locked)
      document.getElementById("profStaffId").value = currentStaff.staffId;
      document.getElementById("profDateJoined").value = formatDisplayDate(currentStaff.dateJoined);
      document.getElementById("profAccountStatus").value = `${currentStaff.status} (${isAdminUser ? "Admin Access" : "Standard Staff"})`;

      document.getElementById("profFullName").value = currentStaff.fullName;
      document.getElementById("profEmail").value = currentStaff.email;
      document.getElementById("profPhone").value = currentStaff.phone;
      document.getElementById("profGender").value = currentStaff.gender || "Female";
      document.getElementById("profEmergency").value = currentStaff.emergencyContact || "";
      document.getElementById("profPosition").value = currentStaff.position || "Admin Staff";
      document.getElementById("profDepartment").value = currentStaff.department || "Front Desk & Administration";
      document.getElementById("profEmploymentType").value = currentStaff.employmentType || "Full-Time";
      document.getElementById("profAddress").value = currentStaff.address || "";
    }

    // Profile Picture Upload -> Saved to same staff record in STORAGE_KEYS.STAFF_ACCOUNTS
    if (avatarFileInput) {
      avatarFileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (ev) {
          const accounts = getStaffAccounts();
          const idx = accounts.findIndex((a) => a.staffId === currentStaff.staffId);
          if (idx !== -1) {
            accounts[idx].avatarUrl = ev.target.result;
            saveStaffAccounts(accounts);
            renderLoggedInStaffProfile();
            if (isAdminUser) renderStaffDirectory();
            showAlert("Profile picture updated and saved!");
          }
        };
        reader.readAsDataURL(file);
      });
    }

    if (editBtn) {
      editBtn.addEventListener("click", () => setEditMode(true));
    }

    if (cancelEditBtn) {
      cancelEditBtn.addEventListener("click", () => {
        renderLoggedInStaffProfile();
        setEditMode(false);
      });
    }

    // Save Personal & Employment Details to shared STORAGE_KEYS.STAFF_ACCOUNTS
    if (staffProfileForm) {
      staffProfileForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const accounts = getStaffAccounts();
        const idx = accounts.findIndex((a) => a.staffId === currentStaff.staffId);
        if (idx === -1) return;

        const updatedPosition = document.getElementById("profPosition").value;
        accounts[idx] = {
          ...accounts[idx],
          fullName: document.getElementById("profFullName").value.trim(),
          email: document.getElementById("profEmail").value.trim(),
          phone: document.getElementById("profPhone").value.trim(),
          gender: document.getElementById("profGender").value,
          emergencyContact: document.getElementById("profEmergency").value.trim(),
          position: updatedPosition,
          role: updatedPosition,
          department: document.getElementById("profDepartment").value,
          employmentType: document.getElementById("profEmploymentType").value,
          address: document.getElementById("profAddress").value.trim()
        };

        saveStaffAccounts(accounts);
        setEditMode(false);
        renderLoggedInStaffProfile();
        if (isAdminUser) renderStaffDirectory();
        showAlert("Your staff profile changes have been saved!");
      });
    }

    // Admin Staff Directory (Only enabled for authorized Admin accounts)
    function renderStaffDirectory() {
      if (!isAdminUser || !directoryTableBody) return;

      const allStaff = getStaffAccounts();
      const query = (staffSearchInput ? staffSearchInput.value : "").trim().toLowerCase();
      const posVal = staffPositionFilter ? staffPositionFilter.value : "All";
      const deptVal = staffDepartmentFilter ? staffDepartmentFilter.value : "All";

      const filtered = allStaff.filter((stf) => {
        const matchesQuery =
          (stf.staffId || "").toLowerCase().includes(query) ||
          (stf.fullName || "").toLowerCase().includes(query) ||
          (stf.email || "").toLowerCase().includes(query);
        const matchesPos = posVal === "All" || stf.position === posVal;
        const matchesDept = deptVal === "All" || stf.department === deptVal;
        return matchesQuery && matchesPos && matchesDept;
      });

      if (directoryCountBadge) {
        directoryCountBadge.textContent = `${filtered.length} ${filtered.length === 1 ? "Staff Member" : "Staff Members"}`;
      }

      if (filtered.length === 0) {
        directoryTableBody.innerHTML = `<tr><td colspan="9" class="text-center text-muted py-4">No staff members found matching your search or filter.</td></tr>`;
        return;
      }

      directoryTableBody.innerHTML = filtered
        .map((stf) => {
          const avatarHtml = stf.avatarUrl
            ? `<img src="${stf.avatarUrl}" alt="${stf.fullName}" class="rounded-circle object-fit-cover" style="width:34px;height:34px;" />`
            : `<span class="pet-mini-avatar bg-pastel-purple text-purple"><i class="fa-solid fa-user-doctor"></i></span>`;

          return `
            <tr>
              <td class="fw-bold text-purple">${stf.staffId}</td>
              <td>
                <div class="d-flex align-items-center gap-2">
                  ${avatarHtml}
                  <div>
                    <span class="fw-bold d-block">${stf.fullName}</span>
                    <small class="text-muted x-small">@${stf.username}</small>
                  </div>
                </div>
              </td>
              <td>${stf.email}</td>
              <td>${stf.phone}</td>
              <td><span class="badge bg-pastel-yellow text-dark">${stf.position}</span></td>
              <td>${stf.department}</td>
              <td>${formatDisplayDate(stf.dateJoined)}</td>
              <td>${getStaffStatusBadge(stf.status)}</td>
              <td class="text-center">
                <div class="d-inline-flex gap-1">
                  <button type="button" class="btn-action btn-action-view" data-action="view-staff" data-id="${stf.staffId}" title="View Staff Details">
                    <i class="fa-solid fa-eye"></i>
                  </button>
                  <button type="button" class="btn-action btn-action-edit" data-action="edit-staff" data-id="${stf.staffId}" title="Edit Staff Info">
                    <i class="fa-solid fa-pen"></i>
                  </button>
                  ${
                    stf.username !== "admin"
                      ? `<button type="button" class="btn-action ${stf.status === "Active" ? "btn-action-delete" : "btn-action-view"}" data-action="toggle-staff-status" data-id="${stf.staffId}" title="${stf.status === "Active" ? "Deactivate Account" : "Activate Account"}">
                          <i class="fa-solid ${stf.status === "Active" ? "fa-user-slash" : "fa-user-check"}"></i>
                        </button>`
                      : ""
                  }
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    if (isAdminUser) {
      if (directorySection) directorySection.classList.remove("d-none");
      if (scrollToDirBtn) {
        scrollToDirBtn.classList.remove("d-none");
        scrollToDirBtn.addEventListener("click", () => {
          directorySection.scrollIntoView({ behavior: "smooth" });
        });
      }

      if (directoryTableBody) {
        directoryTableBody.addEventListener("click", (e) => {
          const btn = e.target.closest("button[data-action]");
          if (!btn) return;
          const action = btn.dataset.action;
          const staffId = btn.dataset.id;
          const accounts = getStaffAccounts();
          const idx = accounts.findIndex((s) => s.staffId === staffId);
          if (idx === -1) return;
          const stf = accounts[idx];

          if (action === "view-staff" && viewStaffModal && viewStaffModalBody) {
            viewStaffModalBody.innerHTML = `
              <div class="text-center mb-3">
                <div class="appt-pet-icon bg-pastel-purple text-purple mx-auto mb-2" style="width:68px;height:68px;font-size:1.8rem;">
                  <i class="fa-solid fa-user-doctor"></i>
                </div>
                <span class="badge bg-pastel-purple text-purple-dark mb-1">${stf.staffId}</span>
                <h5 class="fw-bold mb-1">${stf.fullName}</h5>
                <p class="text-muted small mb-2">${stf.position} • ${stf.department}</p>
                ${getStaffStatusBadge(stf.status)}
              </div>
              <div class="appt-meta-box small">
                <div class="appt-meta-row"><i class="fa-solid fa-envelope"></i><span><strong>Email:</strong> ${stf.email}</span></div>
                <div class="appt-meta-row"><i class="fa-solid fa-phone"></i><span><strong>Contact:</strong> ${stf.phone}</span></div>
                <div class="appt-meta-row"><i class="fa-solid fa-venus-mars"></i><span><strong>Gender:</strong> ${stf.gender}</span></div>
                <div class="appt-meta-row"><i class="fa-solid fa-briefcase"></i><span><strong>Employment Type:</strong> ${stf.employmentType}</span></div>
                <div class="appt-meta-row"><i class="fa-regular fa-calendar"></i><span><strong>Date Joined:</strong> ${formatDisplayDate(stf.dateJoined)}</span></div>
                <div class="appt-meta-row"><i class="fa-solid fa-phone-volume"></i><span><strong>Emergency Contact:</strong> ${stf.emergencyContact || "N/A"}</span></div>
                <div class="appt-meta-row"><i class="fa-solid fa-location-dot"></i><span><strong>Home Address:</strong> ${stf.address || "N/A"}</span></div>
              </div>
            `;
            viewStaffModal.show();
          } else if (action === "edit-staff" && adminEditModal) {
            document.getElementById("adminEditStaffId").value = stf.staffId;
            document.getElementById("adminEditStaffName").value = stf.fullName;
            document.getElementById("adminEditStaffEmail").value = stf.email;
            document.getElementById("adminEditStaffPhone").value = stf.phone;
            document.getElementById("adminEditStaffGender").value = stf.gender || "Female";
            document.getElementById("adminEditStaffStatus").value = stf.status || "Active";
            document.getElementById("adminEditStaffPosition").value = stf.position || "Admin Staff";
            document.getElementById("adminEditStaffDept").value = stf.department || "Front Desk & Administration";
            document.getElementById("adminEditStaffEmpType").value = stf.employmentType || "Full-Time";
            document.getElementById("adminEditStaffAddress").value = stf.address || "";
            adminEditModal.show();
          } else if (action === "toggle-staff-status") {
            accounts[idx].status = stf.status === "Active" ? "Inactive" : "Active";
            saveStaffAccounts(accounts);
            renderStaffDirectory();
            renderLoggedInStaffProfile();
            showAlert(`Staff account <strong>${stf.fullName}</strong> (${stf.staffId}) is now <strong>${accounts[idx].status}</strong>.`);
          }
        });
      }

      if (adminEditForm && adminEditModal) {
        adminEditForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const targetId = document.getElementById("adminEditStaffId").value;
          const accounts = getStaffAccounts();
          const idx = accounts.findIndex((s) => s.staffId === targetId);
          if (idx === -1) return;

          const newPos = document.getElementById("adminEditStaffPosition").value;
          accounts[idx] = {
            ...accounts[idx],
            fullName: document.getElementById("adminEditStaffName").value.trim(),
            email: document.getElementById("adminEditStaffEmail").value.trim(),
            phone: document.getElementById("adminEditStaffPhone").value.trim(),
            gender: document.getElementById("adminEditStaffGender").value,
            status: document.getElementById("adminEditStaffStatus").value,
            position: newPos,
            role: newPos,
            department: document.getElementById("adminEditStaffDept").value,
            employmentType: document.getElementById("adminEditStaffEmpType").value,
            address: document.getElementById("adminEditStaffAddress").value.trim()
          };

          saveStaffAccounts(accounts);
          adminEditModal.hide();
          renderStaffDirectory();
          renderLoggedInStaffProfile();
          showAlert(`Updated staff record for <strong>${accounts[idx].fullName}</strong> (${targetId})!`);
        });
      }

      if (staffSearchInput) staffSearchInput.addEventListener("input", renderStaffDirectory);
      if (staffPositionFilter) staffPositionFilter.addEventListener("change", renderStaffDirectory);
      if (staffDepartmentFilter) staffDepartmentFilter.addEventListener("change", renderStaffDirectory);

      renderStaffDirectory();
    }

    renderLoggedInStaffProfile();
    setEditMode(false);
  }

  /* ---------------------------------------------------------
     Initialize Application
     --------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page;
    setCurrentDateHeader();
    initSidebarAndNav();
    if (page !== "login") {
      syncLoggedInStaffUI();
    }

    if (page === "login") {
      initLoginPage();
    } else if (page === "dashboard") {
      initDashboardPage();
    } else if (page === "pets") {
      initPetsPage();
    } else if (page === "appointments") {
      initAppointmentsPage();
    } else if (page === "hotel") {
      initHotelPage();
    } else if (page === "shop") {
      initShopPage();
    } else if (page === "vouchers") {
      initVouchersPage();
    } else if (page === "contact") {
      initContactPage();
    } else if (page === "profile") {
      initProfilePage();
    }
  });
})();