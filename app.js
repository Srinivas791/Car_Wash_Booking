/* ==========================================================================
   LustreBay — Car Wash Booking System Application Logic
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'lustrebay_bookings_v1';
  const TAX_RATE = 0.08;
  const MOBILE_DISPATCH_FEE = 15;

  // --------------------------------------------------------------------------
  // Domain Data
  // --------------------------------------------------------------------------

  const VEHICLES = [
    {
      id: 'sedan',
      name: 'Sedan / Coupe',
      desc: 'Compact & mid-size 2/4-door cars',
      multiplier: 1.0,
      extraMinutes: 0,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 14l2-5.5A2 2 0 016.9 7h8.7a2 2 0 011.8 1.1L19.5 12l2 .8a1.5 1.5 0 011 1.4V16a1 1 0 01-1 1h-1.5m-13 0H4a1 1 0 01-1-1v-2z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>`
    },
    {
      id: 'suv',
      name: 'SUV / Crossover',
      desc: 'Mid-size & 3-row family SUVs',
      multiplier: 1.2,
      extraMinutes: 10,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2.5 14l1.6-5.5A2 2 0 016 7h10.5a2 2 0 011.7 1l2.3 3.8 1.2.6a1.5 1.5 0 01.8 1.3V16a1 1 0 01-1 1h-1.5m-13 0H3.5a1 1 0 01-1-1v-2z"/><circle cx="7" cy="17" r="2.1"/><circle cx="17.5" cy="17" r="2.1"/></svg>`
    },
    {
      id: 'truck',
      name: 'Pickup / Van',
      desc: 'Full-size trucks, sprinters & minivans',
      multiplier: 1.35,
      extraMinutes: 15,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 13h11V7H5.5A2 2 0 003.6 8.4L2 13zm11 0h7.5l1.5 2v2h-2m-15 0H3a1 1 0 01-1-1v-3z"/><circle cx="6.5" cy="17" r="2"/><circle cx="17.5" cy="17" r="2"/></svg>`
    },
    {
      id: 'luxury',
      name: 'Luxury / Sports',
      desc: 'Exotic, matte-wrap & ceramic-coated vehicles',
      multiplier: 1.4,
      extraMinutes: 15,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 14.5l3-4.5c1-1.4 2.6-2 4.3-2h5.2c1.4 0 2.8.6 3.7 1.7l2.3 2.8 1.5.7a1 1 0 01.5.9V16a1 1 0 01-1 1H19m-12 0H3a1 1 0 01-1-1v-1.5z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>`
    }
  ];

  const PACKAGES = [
    {
      id: 'express',
      name: 'Express Foam Wash',
      tagline: 'Fast exterior refresh with spot-free dry',
      basePrice: 29,
      duration: 20,
      popular: false,
      features: [
        'Touchless high-pressure pre-rinse',
        'pH-neutral snow foam bath',
        'Wheel face & tire degrease',
        'DI spot-free rinse & air blow dry'
      ]
    },
    {
      id: 'signature',
      name: 'Signature Studio Wash',
      tagline: 'Inside-out studio clean with tire satin dressing',
      basePrice: 49,
      duration: 35,
      popular: true,
      features: [
        'Everything in Express Foam Wash',
        'Full interior vacuum & mat shampoo',
        'Dashboard, console & glass wipe-down',
        '24-Hour Rain Guarantee included'
      ]
    },
    {
      id: 'ceramic',
      name: 'Ceramic Gloss Detail',
      tagline: 'SiO2 hydrophobic sealant + deep cabin care',
      basePrice: 89,
      duration: 60,
      popular: false,
      features: [
        'Everything in Signature Studio',
        '3-month SiO2 spray ceramic paint sealant',
        'Leather conditioning & UV trim shield',
        'Door jambs & deep wheel barrel clean'
      ]
    },
    {
      id: 'showroom',
      name: 'Showroom Restoration',
      tagline: 'Clay decontamination + dual-stage cabin reset',
      basePrice: 149,
      duration: 95,
      popular: false,
      features: [
        'Iron fallout & clay bar paint decontamination',
        'Carnauba + SiO2 gloss enhancement',
        'Hot-water seat & carpet extraction',
        'Engine bay steam & trim restoration'
      ]
    }
  ];

  const ADDONS = [
    { id: 'pet-hair', name: 'Pet Hair Removal', detail: 'Deep rubber-brush extraction', price: 22, minutes: 15 },
    { id: 'rain-x', name: 'Hydrophobic Glass Coat', detail: 'Windshield & side glass bead shield', price: 18, minutes: 10 },
    { id: 'engine-bay', name: 'Engine Bay Steam Detail', detail: 'Safe low-moisture degrease & dress', price: 28, minutes: 15 },
    { id: 'ozone', name: 'Cabin Ozone Deodorize', detail: 'Neutralizes smoke & musty odors', price: 25, minutes: 15 },
    { id: 'headlight', name: 'Headlight Clarity Polish', detail: 'Oxidation removal + UV seal', price: 35, minutes: 20 },
    { id: 'clay-bar', name: 'Clay Bar Decontamination', detail: 'Glass-smooth paint prep', price: 30, minutes: 20 }
  ];

  const BRANCHES = [
    { id: 'downtown', name: 'Downtown Flagship Studio', address: '410 Mercer St', bays: 2 },
    { id: 'westside', name: 'Westside Express Hub', address: '1890 Harbor Blvd', bays: 2 },
    { id: 'northgate', name: 'Northgate Ceramic Studio', address: '85 Summit Ave', bays: 2 }
  ];

  const TIME_SLOTS = [
    '08:00', '09:00', '10:00', '11:00',
    '12:00', '13:00', '14:00', '15:00',
    '16:00', '17:00', '18:00', '19:00'
  ];

  const PROMO_CODES = {
    SHINE15: { type: 'percent', value: 15, label: 'SHINE15 (15% Off)' },
    FIRST10: { type: 'flat', value: 10, label: 'FIRST10 ($10 Off)' },
    CLUB20: { type: 'percent', value: 20, label: 'CLUB20 (20% Off)' }
  };

  const MEMBERSHIP_PLANS = [
    {
      id: 'commuter',
      name: 'Commuter Express',
      desc: 'Ideal for daily drivers wanting spotless paint every week.',
      monthlyPrice: 39,
      highlight: false,
      features: [
        'Unlimited Express Foam Washes',
        'Priority member check-in lane',
        'Free microfiber towel pack',
        '10% off any detailing add-on'
      ]
    },
    {
      id: 'studio-club',
      name: 'Studio Unlimited',
      desc: 'Our most popular inside-out maintenance membership.',
      monthlyPrice: 69,
      highlight: true,
      features: [
        'Unlimited Signature Studio Washes',
        'Bi-weekly interior vacuum & glass care',
        '24-Hour Rain Guarantee at all branches',
        '20% off Ceramic & Restoration upgrades'
      ]
    },
    {
      id: 'concierge',
      name: 'Concierge Ceramic',
      desc: 'Total protection for luxury, EV, and weekend cars.',
      monthlyPrice: 119,
      highlight: false,
      features: [
        'Unlimited Signature + 1 Ceramic Detail / mo',
        '2 Mobile Doorstep dispatches included / mo',
        'Complimentary ozone & Rain-X glass coat',
        'Dedicated weekend morning bay holds'
      ]
    }
  ];

  const STATUS_PROGRESSION = {
    'Confirmed': 'In Bay',
    'In Bay': 'Quality Check',
    'Quality Check': 'Completed'
  };

  // --------------------------------------------------------------------------
  // Utilities
  // --------------------------------------------------------------------------

  function toISODate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDays(baseDate, offset) {
    const copy = new Date(baseDate);
    copy.setDate(copy.getDate() + offset);
    return copy;
  }

  function formatCurrency(amount) {
    return `$${Number(amount).toFixed(2)}`;
  }

  function formatTime12h(hhmm) {
    const [hStr, mStr] = hhmm.split(':');
    let h = parseInt(hStr, 10);
    const suffix = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${h}:${mStr} ${suffix}`;
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return '—';
    const [y, m, d] = isoDate.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  function statusClass(status) {
    return `status-${status.toLowerCase().replace(/\s+/g, '-')}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3400);
  }

  // Deterministic clean QR-like SVG matrix for Digital Bay Pass
  function renderQrSvg(seedText) {
    const size = 9;
    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    let cells = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const isCorner =
          (r < 3 && c < 3) ||
          (r < 3 && c >= size - 3) ||
          (r >= size - 3 && c < 3);
        const bit = ((hash >>> ((r * size + c) % 24)) & 1) === 1;
        if (isCorner || bit) {
          cells += `<rect x="${c * 10}" y="${r * 10}" width="9" height="9" rx="1.5" fill="#0F172A"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 90 90" width="100%" height="100%" aria-hidden="true">${cells}</svg>`;
  }

  // --------------------------------------------------------------------------
  // Persistence & Seed Data
  // --------------------------------------------------------------------------

  function buildSeedBookings() {
    const today = toISODate(new Date());
    const tomorrow = toISODate(addDays(new Date(), 1));

    return [
      {
        id: 'LB-4821',
        createdAt: new Date().toISOString(),
        vehicleId: 'sedan',
        vehicleName: 'Sedan / Coupe',
        packageId: 'ceramic',
        packageName: 'Ceramic Gloss Detail',
        addonIds: ['rain-x'],
        addonNames: ['Hydrophobic Glass Coat'],
        serviceMode: 'studio',
        branchId: 'downtown',
        locationLabel: 'Downtown Flagship Studio',
        date: today,
        time: '10:00',
        duration: 70,
        customerName: 'Maya Lin',
        customerPhone: '(555) 390-1124',
        customerEmail: 'maya.lin@example.com',
        vehicleModel: 'BMW M340i — Mineral Grey',
        licensePlate: '8KLP209',
        notes: 'Please keep dash cam plugged in.',
        paymentMethod: 'Online Card',
        promoCode: null,
        subtotal: 107.0,
        discount: 0,
        tax: 8.56,
        total: 115.56,
        status: 'In Bay',
        bayNumber: 'Bay 1'
      },
      {
        id: 'LB-4822',
        createdAt: new Date().toISOString(),
        vehicleId: 'suv',
        vehicleName: 'SUV / Crossover',
        packageId: 'signature',
        packageName: 'Signature Studio Wash',
        addonIds: ['pet-hair'],
        addonNames: ['Pet Hair Removal'],
        serviceMode: 'studio',
        branchId: 'downtown',
        locationLabel: 'Downtown Flagship Studio',
        date: today,
        time: '11:00',
        duration: 60,
        customerName: 'Jordan Vance',
        customerPhone: '(555) 741-9022',
        customerEmail: 'jordan.v@example.com',
        vehicleModel: 'Rivian R1S — Forest Green',
        licensePlate: 'EV-9410',
        notes: 'Golden retriever hair in cargo trunk.',
        paymentMethod: 'Pay at Bay',
        promoCode: 'SHINE15',
        subtotal: 80.8,
        discount: 12.12,
        tax: 5.49,
        total: 74.17,
        status: 'Quality Check',
        bayNumber: 'Bay 2'
      },
      {
        id: 'LB-4823',
        createdAt: new Date().toISOString(),
        vehicleId: 'luxury',
        vehicleName: 'Luxury / Sports',
        packageId: 'showroom',
        packageName: 'Showroom Restoration',
        addonIds: [],
        addonNames: [],
        serviceMode: 'mobile',
        branchId: 'mobile',
        locationLabel: 'Mobile Doorstep (120 Oakridge Way)',
        date: tomorrow,
        time: '14:00',
        duration: 110,
        customerName: 'Elena Rostova',
        customerPhone: '(555) 602-8841',
        customerEmail: 'elena.r@example.com',
        vehicleModel: 'Porsche Taycan — Chalk',
        licensePlate: 'TAY-772',
        notes: 'Driveway gate code #4412.',
        paymentMethod: 'Online Card',
        promoCode: null,
        subtotal: 223.6,
        discount: 0,
        tax: 17.89,
        total: 241.49,
        status: 'Confirmed',
        bayNumber: 'Mobile Van 1'
      },
      {
        id: 'LB-4819',
        createdAt: new Date().toISOString(),
        vehicleId: 'truck',
        vehicleName: 'Pickup / Van',
        packageId: 'express',
        packageName: 'Express Foam Wash',
        addonIds: [],
        addonNames: [],
        serviceMode: 'studio',
        branchId: 'westside',
        locationLabel: 'Westside Express Hub',
        date: today,
        time: '09:00',
        duration: 35,
        customerName: 'Carlos Mendez',
        customerPhone: '(555) 881-3340',
        customerEmail: 'cmendez@example.com',
        vehicleModel: 'Ford F-150 Lightning',
        licensePlate: 'TRK-502',
        notes: '',
        paymentMethod: 'Wash Club Pass',
        promoCode: null,
        subtotal: 39.15,
        discount: 0,
        tax: 3.13,
        total: 42.28,
        status: 'Completed',
        bayNumber: 'Bay 3'
      }
    ];
  }

  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seeded = buildSeedBookings();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
        return seeded;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : buildSeedBookings();
    } catch {
      return buildSeedBookings();
    }
  }

  function saveBookings() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bookings));
  }

  // --------------------------------------------------------------------------
  // Application State
  // --------------------------------------------------------------------------

  const todayISO = toISODate(new Date());

  const state = {
    view: 'customer', // 'customer' | 'staff'
    currentStep: 1,
    billingCycle: 'monthly',
    bookings: loadBookings(),
    activeModalBookingId: null,
    rescheduleTargetId: null,
    rescheduleDate: todayISO,
    rescheduleTime: null,
    draft: {
      vehicleId: 'sedan',
      packageId: 'signature',
      addonIds: [],
      serviceMode: 'studio',
      branchId: 'downtown',
      mobileAddress: '',
      date: todayISO,
      time: null,
      promoCode: null
    }
  };

  // --------------------------------------------------------------------------
  // Pricing & Slot Availability Calculations
  // --------------------------------------------------------------------------

  function getSelectedVehicle() {
    return VEHICLES.find((v) => v.id === state.draft.vehicleId) || VEHICLES[0];
  }

  function getSelectedPackage() {
    return PACKAGES.find((p) => p.id === state.draft.packageId) || PACKAGES[1];
  }

  function getSelectedAddons() {
    return ADDONS.filter((a) => state.draft.addonIds.includes(a.id));
  }

  function calculatePricing() {
    const vehicle = getSelectedVehicle();
    const pkg = getSelectedPackage();
    const addons = getSelectedAddons();

    const baseAdjusted = +(pkg.basePrice * vehicle.multiplier).toFixed(2);
    const addonsTotal = addons.reduce((acc, a) => acc + a.price, 0);
    const mobileFee = state.draft.serviceMode === 'mobile' ? MOBILE_DISPATCH_FEE : 0;
    const subtotal = +(baseAdjusted + addonsTotal + mobileFee).toFixed(2);

    let discount = 0;
    if (state.draft.promoCode && PROMO_CODES[state.draft.promoCode]) {
      const promo = PROMO_CODES[state.draft.promoCode];
      discount =
        promo.type === 'percent'
          ? +(subtotal * (promo.value / 100)).toFixed(2)
          : Math.min(subtotal, promo.value);
    }

    const taxable = Math.max(0, subtotal - discount);
    const tax = +(taxable * TAX_RATE).toFixed(2);
    const total = +(taxable + tax).toFixed(2);
    const duration =
      pkg.duration +
      vehicle.extraMinutes +
      addons.reduce((acc, a) => acc + a.minutes, 0);

    return { baseAdjusted, addonsTotal, mobileFee, subtotal, discount, tax, total, duration };
  }

  function getSlotCapacity(serviceMode, branchId) {
    if (serviceMode === 'mobile') return 1;
    const branch = BRANCHES.find((b) => b.id === branchId);
    return branch ? branch.bays : 2;
  }

  function getBookedCountForSlot(date, time, serviceMode, branchId, excludeBookingId = null) {
    return state.bookings.filter((b) => {
      if (b.id === excludeBookingId) return false;
      if (b.status === 'Cancelled') return false;
      if (b.date !== date || b.time !== time) return false;
      if (serviceMode === 'mobile') return b.serviceMode === 'mobile';
      return b.serviceMode === 'studio' && b.branchId === branchId;
    }).length;
  }

  function isSlotPastToday(dateISO, hhmm) {
    if (dateISO !== todayISO) return false;
    const now = new Date();
    const [h, m] = hhmm.split(':').map(Number);
    const slotDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m);
    return slotDate.getTime() <= now.getTime() + 15 * 60 * 1000;
  }

  function findFirstOpenSlot(dateISO, serviceMode, branchId) {
    const cap = getSlotCapacity(serviceMode, branchId);
    for (const slot of TIME_SLOTS) {
      if (isSlotPastToday(dateISO, slot)) continue;
      const used = getBookedCountForSlot(dateISO, slot, serviceMode, branchId);
      if (used < cap) return slot;
    }
    return null;
  }

  // Ensure draft.time defaults to the earliest valid slot if none chosen yet
  function ensureValidDraftSlot() {
    const cap = getSlotCapacity(state.draft.serviceMode, state.draft.branchId);
    if (state.draft.time) {
      const used = getBookedCountForSlot(
        state.draft.date,
        state.draft.time,
        state.draft.serviceMode,
        state.draft.branchId
      );
      if (!isSlotPastToday(state.draft.date, state.draft.time) && used < cap) {
        return;
      }
    }
    const openToday = findFirstOpenSlot(
      state.draft.date,
      state.draft.serviceMode,
      state.draft.branchId
    );
    if (openToday) {
      state.draft.time = openToday;
    } else if (state.draft.date === todayISO) {
      // Advance to tomorrow if all today slots have passed/filled
      state.draft.date = toISODate(addDays(new Date(), 1));
      state.draft.time = findFirstOpenSlot(
        state.draft.date,
        state.draft.serviceMode,
        state.draft.branchId
      );
    } else {
      state.draft.time = null;
    }
  }

  // --------------------------------------------------------------------------
  // Rendering: Customer Storefront & Booking Wizard
  // --------------------------------------------------------------------------

  function renderVehicles() {
    const grid = document.getElementById('vehicleGrid');
    grid.innerHTML = VEHICLES.map((v) => {
      const selected = v.id === state.draft.vehicleId;
      const multLabel = v.multiplier === 1 ? 'Base Rate' : `+${Math.round((v.multiplier - 1) * 100)}%`;
      return `
        <button type="button" class="select-card ${selected ? 'selected' : ''}" data-vehicle="${v.id}">
          <div class="vehicle-card-top">
            <span class="vehicle-icon-box" aria-hidden="true">${v.icon}</span>
            <span class="multiplier-tag">${multLabel}</span>
          </div>
          <h4>${escapeHtml(v.name)}</h4>
          <p>${escapeHtml(v.desc)}</p>
        </button>
      `;
    }).join('');
  }

  function renderPackagesWizard() {
    const vehicle = getSelectedVehicle();
    const grid = document.getElementById('packageSelectGrid');
    grid.innerHTML = PACKAGES.map((p) => {
      const selected = p.id === state.draft.packageId;
      const price = (p.basePrice * vehicle.multiplier).toFixed(0);
      return `
        <button type="button" class="pkg-option-card ${selected ? 'selected' : ''}" data-package="${p.id}">
          <div>
            ${p.popular ? '<span class="pkg-popular-tag">Most Popular</span>' : ''}
            <div class="pkg-head">
              <div>
                <h4>${escapeHtml(p.name)}</h4>
                <p class="muted">${escapeHtml(p.tagline)}</p>
              </div>
              <span class="pkg-price">$${price}</span>
            </div>
          </div>
          <ul class="pkg-features-mini">
            ${p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
          </ul>
        </button>
      `;
    }).join('');
  }

  function renderAddons() {
    const grid = document.getElementById('addonsGrid');
    grid.innerHTML = ADDONS.map((a) => {
      const selected = state.draft.addonIds.includes(a.id);
      return `
        <button type="button" class="addon-chip ${selected ? 'selected' : ''}" data-addon="${a.id}">
          <div>
            <strong>${escapeHtml(a.name)}</strong>
            <small>${escapeHtml(a.detail)} (+${a.minutes}m)</small>
          </div>
          <span class="addon-price">+$${a.price}</span>
        </button>
      `;
    }).join('');
  }

  function renderBranches() {
    const select = document.getElementById('branchSelect');
    const staffFilter = document.getElementById('staffBranchFilter');
    select.innerHTML = BRANCHES.map(
      (b) => `<option value="${b.id}">${escapeHtml(b.name)} — ${escapeHtml(b.address)} (${b.bays} Bays)</option>`
    ).join('');
    select.value = state.draft.branchId;

    staffFilter.innerHTML =
      '<option value="all">All Locations</option>' +
      BRANCHES.map((b) => `<option value="${b.id}">${escapeHtml(b.name)}</option>`).join('') +
      '<option value="mobile">Mobile Doorstep Vans</option>';
  }

  function renderDateStrip() {
    const strip = document.getElementById('dateStrip');
    const fallback = document.getElementById('dateInputFallback');
    const base = new Date();
    fallback.min = todayISO;
    fallback.value = state.draft.date;

    const days = Array.from({ length: 7 }, (_, i) => {
      const d = addDays(base, i);
      const iso = toISODate(d);
      const label = i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' });
      const dayNum = d.getDate();
      const month = d.toLocaleDateString('en-US', { month: 'short' });
      return `
        <button type="button" class="date-chip ${iso === state.draft.date ? 'selected' : ''}" data-date="${iso}">
          <small>${label}</small>
          <strong>${dayNum}</strong>
          <small>${month}</small>
        </button>
      `;
    });
    strip.innerHTML = days.join('');
  }

  function renderTimeSlots() {
    const grid = document.getElementById('timeSlotGrid');
    const cap = getSlotCapacity(state.draft.serviceMode, state.draft.branchId);

    grid.innerHTML = TIME_SLOTS.map((slot) => {
      const used = getBookedCountForSlot(
        state.draft.date,
        slot,
        state.draft.serviceMode,
        state.draft.branchId
      );
      const remaining = Math.max(0, cap - used);
      const past = isSlotPastToday(state.draft.date, slot);
      const disabled = past || remaining === 0;
      const selected = !disabled && state.draft.time === slot;

      let subLabel = `${remaining} ${remaining === 1 ? 'bay' : 'bays'} open`;
      if (state.draft.serviceMode === 'mobile' && remaining > 0) subLabel = 'Van open';
      if (remaining === 0) subLabel = 'Booked';
      if (past) subLabel = 'Passed';

      return `
        <button
          type="button"
          class="slot-btn ${selected ? 'selected' : ''}"
          data-slot="${slot}"
          ${disabled ? 'disabled' : ''}
        >
          <strong>${formatTime12h(slot)}</strong>
          <small>${subLabel}</small>
        </button>
      `;
    }).join('');
  }

  function renderSummary() {
    const vehicle = getSelectedVehicle();
    const pkg = getSelectedPackage();
    const addons = getSelectedAddons();
    const pricing = calculatePricing();

    document.getElementById('summaryDurationBadge').textContent = `${pricing.duration} min est.`;
    document.getElementById('sumVehicle').textContent = vehicle.name;
    document.getElementById('sumPackage').textContent = pkg.name;
    document.getElementById('sumAddons').textContent =
      addons.length > 0 ? addons.map((a) => a.name).join(', ') : 'None selected';

    if (state.draft.serviceMode === 'mobile') {
      const addr = state.draft.mobileAddress.trim();
      document.getElementById('sumLocation').textContent = addr
        ? `Mobile Van (${addr})`
        : 'Mobile Doorstep Van';
    } else {
      const branch = BRANCHES.find((b) => b.id === state.draft.branchId);
      document.getElementById('sumLocation').textContent = branch ? branch.name : 'Studio Bay';
    }

    document.getElementById('sumDateTime').textContent = state.draft.time
      ? `${formatDisplayDate(state.draft.date)} • ${formatTime12h(state.draft.time)}`
      : `${formatDisplayDate(state.draft.date)} • Pick slot`;

    document.getElementById('sumBasePrice').textContent = formatCurrency(pricing.baseAdjusted);

    const addonsRow = document.getElementById('sumAddonsPriceRow');
    addonsRow.hidden = pricing.addonsTotal === 0;
    document.getElementById('sumAddonsPrice').textContent = formatCurrency(pricing.addonsTotal);

    document.getElementById('sumMobileFeeRow').hidden = pricing.mobileFee === 0;

    const discountRow = document.getElementById('sumDiscountRow');
    discountRow.hidden = pricing.discount === 0;
    if (pricing.discount > 0 && state.draft.promoCode) {
      document.getElementById('sumDiscountLabel').textContent = PROMO_CODES[state.draft.promoCode].label;
      document.getElementById('sumDiscountValue').textContent = `-${formatCurrency(pricing.discount)}`;
    }

    document.getElementById('sumTax').textContent = formatCurrency(pricing.tax);
    document.getElementById('sumTotal').textContent = formatCurrency(pricing.total);
  }

  function renderShowcasePackages() {
    const grid = document.getElementById('showcasePackagesGrid');
    grid.innerHTML = PACKAGES.map((p) => `
      <article class="showcase-pkg-card ${p.popular ? 'featured' : ''}">
        <div>
          <span class="badge ${p.popular ? 'badge-sky' : ''}">${p.popular ? 'Most Popular' : `${p.duration} min`}</span>
          <h3 style="margin-top:0.65rem">${escapeHtml(p.name)}</h3>
          <p class="muted" style="margin-top:0.3rem">${escapeHtml(p.tagline)}</p>
          <div class="showcase-price">$${p.basePrice} <small>/ sedan</small></div>
          <ul class="showcase-features">
            ${p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="btn ${p.popular ? 'btn-primary' : 'btn-outline'} btn-full" data-quick-pkg="${p.id}">
          Select &amp; Book
        </button>
      </article>
    `).join('');
  }

  function renderMembershipPlans() {
    const grid = document.getElementById('membershipGrid');
    const isAnnual = state.billingCycle === 'annual';
    grid.innerHTML = MEMBERSHIP_PLANS.map((plan) => {
      const price = isAnnual ? Math.round(plan.monthlyPrice * 0.8) : plan.monthlyPrice;
      return `
        <article class="card club-card ${plan.highlight ? 'highlight' : ''}">
          <div>
            ${plan.highlight ? '<span class="badge badge-sky">Best Value</span>' : ''}
            <h3 style="margin-top:0.5rem">${escapeHtml(plan.name)}</h3>
            <p class="muted" style="margin-top:0.35rem">${escapeHtml(plan.desc)}</p>
            <div class="showcase-price">$${price} <small>/ month${isAnnual ? ' (billed yearly)' : ''}</small></div>
            <ul class="showcase-features">
              ${plan.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
          </div>
          <button type="button" class="btn ${plan.highlight ? 'btn-primary' : 'btn-outline'} btn-full" data-join-club="${escapeHtml(plan.name)}">
            Book First Member Wash
          </button>
        </article>
      `;
    }).join('');
  }

  function renderHeroLiveInfo() {
    const nextToday = findFirstOpenSlot(todayISO, 'studio', 'downtown');
    const heroNext = document.getElementById('heroNextSlot');
    if (nextToday) {
      heroNext.textContent = `Today • ${formatTime12h(nextToday)} (Downtown)`;
    } else {
      const nextTomorrow = findFirstOpenSlot(toISODate(addDays(new Date(), 1)), 'studio', 'downtown');
      heroNext.textContent = nextTomorrow
        ? `Tomorrow • ${formatTime12h(nextTomorrow)} (Downtown)`
        : 'Check Live Calendar';
    }

    const activeToday = state.bookings.filter(
      (b) => b.date === todayISO && b.status !== 'Cancelled' && b.status !== 'Completed'
    ).length;
    const totalBays = BRANCHES.reduce((acc, b) => acc + b.bays, 0);
    document.getElementById('heroBayStatusText').textContent =
      `${totalBays} Studio Bays Active • ${activeToday} Reservations Today`;
  }

  function renderMyBookings() {
    const query = document.getElementById('bookingLookupInput').value.trim().toLowerCase();
    const listEl = document.getElementById('myBookingsList');

    const activeCount = state.bookings.filter(
      (b) => b.status !== 'Cancelled' && b.status !== 'Completed'
    ).length;
    document.getElementById('myBookingsBadge').textContent = String(activeCount);

    const filtered = state.bookings.filter((b) => {
      if (!query) return true;
      return [b.id, b.customerName, b.customerPhone, b.customerEmail, b.licensePlate, b.vehicleModel]
        .join(' ')
        .toLowerCase()
        .includes(query);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <h3>No matching bookings found</h3>
          <p class="muted" style="margin:0.4rem 0 1rem">Try clearing your search or reserve a new car wash slot above.</p>
          <a href="#booking" class="btn btn-primary btn-sm">Book a Car Wash</a>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered
      .map((b) => {
        const canModify = b.status === 'Confirmed';
        return `
          <article class="card booking-record-card">
            <div class="record-top">
              <div>
                <div class="record-id">${escapeHtml(b.id)} &bull; ${escapeHtml(b.packageName)}</div>
                <small class="muted">${escapeHtml(b.vehicleModel)} (${escapeHtml(b.licensePlate)})</small>
              </div>
              <span class="status-tag ${statusClass(b.status)}">${escapeHtml(b.status)}</span>
            </div>

            <div class="record-meta-grid">
              <div>
                <small>Date &amp; Time</small>
                <strong>${formatDisplayDate(b.date)} &bull; ${formatTime12h(b.time)}</strong>
              </div>
              <div>
                <small>Location</small>
                <strong>${escapeHtml(b.locationLabel)}</strong>
              </div>
              <div>
                <small>Driver</small>
                <strong>${escapeHtml(b.customerName)}</strong>
              </div>
              <div>
                <small>Total (${escapeHtml(b.paymentMethod)})</small>
                <strong>${formatCurrency(b.total)}</strong>
              </div>
            </div>

            <div class="record-actions">
              <span class="muted">${escapeHtml(b.bayNumber || 'Assigned on Arrival')} &bull; ~${b.duration} min</span>
              <div class="record-btn-group">
                <button type="button" class="btn btn-outline btn-xs" data-view-pass="${b.id}">Digital Pass</button>
                ${
                  canModify
                    ? `<button type="button" class="btn btn-outline btn-xs" data-reschedule="${b.id}">Reschedule</button>
                       <button type="button" class="btn btn-danger-outline btn-xs" data-cancel-booking="${b.id}">Cancel</button>`
                    : ''
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // --------------------------------------------------------------------------
  // Rendering: Staff / Bay Operations Dashboard
  // --------------------------------------------------------------------------

  function renderStaffDashboard() {
    const activeCount = state.bookings.filter((b) => b.status === 'Confirmed').length;
    const inBayCount = state.bookings.filter(
      (b) => b.status === 'In Bay' || b.status === 'Quality Check'
    ).length;
    const completedCount = state.bookings.filter((b) => b.status === 'Completed').length;
    const revenue = state.bookings
      .filter((b) => b.status !== 'Cancelled')
      .reduce((acc, b) => acc + Number(b.total), 0);

    document.getElementById('kpiActiveCount').textContent = String(activeCount);
    document.getElementById('kpiInBayCount').textContent = String(inBayCount);
    document.getElementById('kpiCompletedCount').textContent = String(completedCount);
    document.getElementById('kpiRevenue').textContent = formatCurrency(revenue);

    // Bay monitor lanes
    const lanes = ['Bay 1', 'Bay 2', 'Bay 3', 'Mobile Van 1'];
    const bayGrid = document.getElementById('bayMonitorGrid');
    bayGrid.innerHTML = lanes
      .map((lane) => {
        const activeJob = state.bookings.find(
          (b) => (b.status === 'In Bay' || b.status === 'Quality Check') && b.bayNumber === lane
        );
        if (activeJob) {
          return `
            <div class="bay-lane-card busy">
              <div class="bay-lane-head">
                <span>${lane}</span>
                <span class="status-tag ${statusClass(activeJob.status)}">${activeJob.status}</span>
              </div>
              <strong>${escapeHtml(activeJob.vehicleModel)}</strong>
              <div class="muted" style="font-size:0.8rem">${escapeHtml(activeJob.packageName)} &bull; ${escapeHtml(activeJob.id)}</div>
            </div>
          `;
        }
        return `
          <div class="bay-lane-card">
            <div class="bay-lane-head">
              <span>${lane}</span>
              <span class="status-tag status-completed">Open</span>
            </div>
            <strong>Ready for Check-In</strong>
            <div class="muted" style="font-size:0.8rem">No active vehicle inside lane</div>
          </div>
        `;
      })
      .join('');

    // Filtered table
    const search = document.getElementById('staffSearchInput').value.trim().toLowerCase();
    const branch = document.getElementById('staffBranchFilter').value;
    const status = document.getElementById('staffStatusFilter').value;
    const dateFilter = document.getElementById('staffDateFilter').value;

    const rows = state.bookings.filter((b) => {
      if (branch !== 'all' && b.branchId !== branch) return false;
      if (status !== 'all' && b.status !== status) return false;
      if (dateFilter && b.date !== dateFilter) return false;
      if (search) {
        const hay = [b.id, b.customerName, b.vehicleModel, b.licensePlate, b.packageName]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    const tbody = document.getElementById('staffBookingsTableBody');
    if (rows.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center; padding:2rem; color:var(--text-muted)">
            No reservations match the current filters.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = rows
      .map((b) => {
        const nextStatus = STATUS_PROGRESSION[b.status];
        return `
          <tr>
            <td><strong>${escapeHtml(b.id)}</strong></td>
            <td>
              <div>${formatDisplayDate(b.date)}</div>
              <small class="muted">${formatTime12h(b.time)}</small>
            </td>
            <td>
              <div><strong>${escapeHtml(b.customerName)}</strong></div>
              <small class="muted">${escapeHtml(b.vehicleModel)} &bull; ${escapeHtml(b.licensePlate)}</small>
            </td>
            <td>
              <div>${escapeHtml(b.packageName)}</div>
              <small class="muted">${escapeHtml(b.locationLabel)}</small>
            </td>
            <td><strong>${formatCurrency(b.total)}</strong></td>
            <td><span class="status-tag ${statusClass(b.status)}">${escapeHtml(b.status)}</span></td>
            <td>
              <div class="ops-actions">
                ${
                  nextStatus
                    ? `<button type="button" class="btn btn-primary btn-xs" data-advance-status="${b.id}">&rarr; ${nextStatus}</button>`
                    : ''
                }
                <button type="button" class="btn btn-outline btn-xs" data-view-pass="${b.id}">Pass</button>
                ${
                  b.status !== 'Cancelled' && b.status !== 'Completed'
                    ? `<button type="button" class="btn btn-danger-outline btn-xs" data-cancel-booking="${b.id}">Cancel</button>`
                    : ''
                }
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  // --------------------------------------------------------------------------
  // Wizard Navigation & Validation
  // --------------------------------------------------------------------------

  function goToStep(stepNumber) {
    state.currentStep = Math.max(1, Math.min(4, stepNumber));

    for (let i = 1; i <= 4; i++) {
      const panel = document.getElementById(`wizardStep${i}`);
      const pill = document.getElementById(`stepPill${i}`);
      panel.hidden = i !== state.currentStep;
      panel.classList.toggle('active', i === state.currentStep);

      pill.classList.toggle('active', i === state.currentStep);
      pill.classList.toggle('completed', i < state.currentStep);
    }

    document.getElementById('prevStepBtn').disabled = state.currentStep === 1;
    document.getElementById('nextStepBtn').hidden = state.currentStep === 4;
    document.getElementById('confirmBookingBtn').hidden = state.currentStep !== 4;
    document.getElementById('stepIndicatorText').textContent = `Step ${state.currentStep} of 4`;

    if (state.currentStep === 3) {
      ensureValidDraftSlot();
      renderDateStrip();
      renderTimeSlots();
      renderSummary();
    }
  }

  function validateStep(stepNumber) {
    if (stepNumber === 3) {
      if (state.draft.serviceMode === 'mobile') {
        const addr = document.getElementById('mobileAddressInput').value.trim();
        if (addr.length < 6) {
          showToast('Please enter a valid street address for mobile service.', 'error');
          document.getElementById('mobileAddressInput').focus();
          return false;
        }
        state.draft.mobileAddress = addr;
      }
      if (!state.draft.date || !state.draft.time) {
        showToast('Please select an available date and time slot.', 'error');
        return false;
      }
    }

    if (stepNumber === 4) {
      const name = document.getElementById('customerName').value.trim();
      const phone = document.getElementById('customerPhone').value.trim();
      const email = document.getElementById('customerEmail').value.trim();
      const model = document.getElementById('vehicleModel').value.trim();
      const plate = document.getElementById('licensePlate').value.trim();

      if (!name || !phone || !email || !model || !plate) {
        showToast('Please complete all required driver & vehicle fields.', 'error');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        document.getElementById('customerEmail').focus();
        return false;
      }
    }
    return true;
  }

  function submitBooking() {
    if (!validateStep(3) || !validateStep(4)) return;

    // Re-verify slot availability right before committing
    const cap = getSlotCapacity(state.draft.serviceMode, state.draft.branchId);
    const used = getBookedCountForSlot(
      state.draft.date,
      state.draft.time,
      state.draft.serviceMode,
      state.draft.branchId
    );
    if (used >= cap) {
      showToast('That slot just filled up! Please pick another open time.', 'error');
      goToStep(3);
      return;
    }

    const vehicle = getSelectedVehicle();
    const pkg = getSelectedPackage();
    const addons = getSelectedAddons();
    const pricing = calculatePricing();

    const paymentInput = document.querySelector('input[name="paymentMethod"]:checked');
    const branch = BRANCHES.find((b) => b.id === state.draft.branchId);
    const locationLabel =
      state.draft.serviceMode === 'mobile'
        ? `Mobile Doorstep (${state.draft.mobileAddress.trim()})`
        : branch
          ? branch.name
          : 'Studio Bay';

    const bookingId = `LB-${Math.floor(1000 + Math.random() * 9000)}`;
    const assignedBay =
      state.draft.serviceMode === 'mobile'
        ? 'Mobile Van 1'
        : `Bay ${(used % (branch ? branch.bays : 2)) + 1}`;

    const newBooking = {
      id: bookingId,
      createdAt: new Date().toISOString(),
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      packageId: pkg.id,
      packageName: pkg.name,
      addonIds: addons.map((a) => a.id),
      addonNames: addons.map((a) => a.name),
      serviceMode: state.draft.serviceMode,
      branchId: state.draft.serviceMode === 'mobile' ? 'mobile' : state.draft.branchId,
      locationLabel,
      date: state.draft.date,
      time: state.draft.time,
      duration: pricing.duration,
      customerName: document.getElementById('customerName').value.trim(),
      customerPhone: document.getElementById('customerPhone').value.trim(),
      customerEmail: document.getElementById('customerEmail').value.trim(),
      vehicleModel: document.getElementById('vehicleModel').value.trim(),
      licensePlate: document.getElementById('licensePlate').value.trim().toUpperCase(),
      notes: document.getElementById('bookingNotes').value.trim(),
      paymentMethod: paymentInput ? paymentInput.value : 'Pay at Bay',
      promoCode: state.draft.promoCode,
      subtotal: pricing.subtotal,
      discount: pricing.discount,
      tax: pricing.tax,
      total: pricing.total,
      status: 'Confirmed',
      bayNumber: assignedBay
    };

    state.bookings.unshift(newBooking);
    saveBookings();

    // Refresh all views
    state.draft.time = null;
    ensureValidDraftSlot();
    renderTimeSlots();
    renderSummary();
    renderMyBookings();
    renderHeroLiveInfo();
    renderStaffDashboard();

    openPassModal(newBooking.id);
    showToast(`Slot locked! Digital pass ${newBooking.id} is ready.`, 'success');
  }

  // --------------------------------------------------------------------------
  // Modals: Digital Pass & Reschedule
  // --------------------------------------------------------------------------

  function openPassModal(bookingId) {
    const b = state.bookings.find((item) => item.id === bookingId);
    if (!b) return;
    state.activeModalBookingId = b.id;

    document.getElementById('modalPassTitle').textContent = b.id;
    const statusEl = document.getElementById('modalPassStatus');
    statusEl.textContent = b.status;
    statusEl.className = `status-tag ${statusClass(b.status)}`;
    document.getElementById('modalPassQr').innerHTML = renderQrSvg(`${b.id}|${b.licensePlate}`);

    const addonsText = b.addonNames.length > 0 ? b.addonNames.join(', ') : 'None';
    document.getElementById('modalPassDetails').innerHTML = `
      <div><small>Customer</small><strong>${escapeHtml(b.customerName)}</strong></div>
      <div><small>Vehicle</small><strong>${escapeHtml(b.vehicleModel)} (${escapeHtml(b.licensePlate)})</strong></div>
      <div><small>Wash Package</small><strong>${escapeHtml(b.packageName)}</strong></div>
      <div><small>Add-Ons</small><strong>${escapeHtml(addonsText)}</strong></div>
      <div><small>Date &amp; Time</small><strong>${formatDisplayDate(b.date)} &bull; ${formatTime12h(b.time)}</strong></div>
      <div><small>Location &amp; Bay</small><strong>${escapeHtml(b.locationLabel)} (${escapeHtml(b.bayNumber)})</strong></div>
      <div><small>Payment</small><strong>${escapeHtml(b.paymentMethod)}</strong></div>
      <div><small>Total Paid / Due</small><strong>${formatCurrency(b.total)}</strong></div>
    `;

    document.getElementById('confirmationModal').hidden = false;
  }

  function closePassModal() {
    document.getElementById('confirmationModal').hidden = true;
    state.activeModalBookingId = null;
  }

  function downloadIcsForActiveBooking() {
    const b = state.bookings.find((item) => item.id === state.activeModalBookingId);
    if (!b) return;
    const [y, m, d] = b.date.split('-').map(Number);
    const [hh, mm] = b.time.split(':').map(Number);
    const start = new Date(y, m - 1, d, hh, mm);
    const end = new Date(start.getTime() + b.duration * 60000);

    const fmt = (dt) =>
      dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//LustreBay//Car Wash Booking//EN',
      'BEGIN:VEVENT',
      `UID:${b.id}@lustrebay.local`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:LustreBay ${b.packageName} (${b.id})`,
      `LOCATION:${b.locationLabel}`,
      `DESCRIPTION:Vehicle: ${b.vehicleModel} (${b.licensePlate}) | Bay: ${b.bayNumber}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${b.id}-car-wash.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Calendar invite (.ics) downloaded.', 'success');
  }

  function openRescheduleModal(bookingId) {
    const b = state.bookings.find((item) => item.id === bookingId);
    if (!b) return;
    state.rescheduleTargetId = b.id;
    state.rescheduleDate = b.date >= todayISO ? b.date : todayISO;
    state.rescheduleTime = b.time;

    document.getElementById('rescheduleBookingMeta').textContent =
      `${b.id} • ${b.packageName} at ${b.locationLabel}`;

    const dateInput = document.getElementById('rescheduleDateInput');
    dateInput.min = todayISO;
    dateInput.value = state.rescheduleDate;

    renderRescheduleSlots();
    document.getElementById('rescheduleModal').hidden = false;
  }

  function renderRescheduleSlots() {
    const b = state.bookings.find((item) => item.id === state.rescheduleTargetId);
    if (!b) return;
    const cap = getSlotCapacity(b.serviceMode, b.branchId);
    const grid = document.getElementById('rescheduleTimeGrid');

    grid.innerHTML = TIME_SLOTS.map((slot) => {
      const used = getBookedCountForSlot(
        state.rescheduleDate,
        slot,
        b.serviceMode,
        b.branchId,
        b.id
      );
      const past = isSlotPastToday(state.rescheduleDate, slot);
      const disabled = past || used >= cap;
      const selected = !disabled && state.rescheduleTime === slot;

      return `
        <button
          type="button"
          class="slot-btn ${selected ? 'selected' : ''}"
          data-reschedule-slot="${slot}"
          ${disabled ? 'disabled' : ''}
        >
          <strong>${formatTime12h(slot)}</strong>
          <small>${disabled ? 'Unavailable' : 'Open'}</small>
        </button>
      `;
    }).join('');
  }

  function saveReschedule() {
    const b = state.bookings.find((item) => item.id === state.rescheduleTargetId);
    if (!b) return;
    if (!state.rescheduleDate || !state.rescheduleTime) {
      showToast('Select an open time slot first.', 'error');
      return;
    }

    b.date = state.rescheduleDate;
    b.time = state.rescheduleTime;
    saveBookings();

    document.getElementById('rescheduleModal').hidden = true;
    state.rescheduleTargetId = null;

    renderTimeSlots();
    renderMyBookings();
    renderStaffDashboard();
    renderHeroLiveInfo();
    showToast(`Booking ${b.id} moved to ${formatDisplayDate(b.date)} at ${formatTime12h(b.time)}.`, 'success');
  }

  // --------------------------------------------------------------------------
  // Actions: View Switching, Cancellation, Staff Progression
  // --------------------------------------------------------------------------

  function switchView(viewName) {
    state.view = viewName;
    const isStaff = viewName === 'staff';
    document.getElementById('customerView').hidden = isStaff;
    document.getElementById('staffView').hidden = !isStaff;

    const btn = document.getElementById('toggleStaffViewBtn');
    btn.querySelector('span').textContent = isStaff ? 'Customer Storefront' : 'Bay Dashboard';
    if (isStaff) {
      renderStaffDashboard();
    } else {
      renderTimeSlots();
      renderMyBookings();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelBooking(bookingId) {
    const b = state.bookings.find((item) => item.id === bookingId);
    if (!b || b.status === 'Cancelled') return;
    b.status = 'Cancelled';
    saveBookings();
    renderTimeSlots();
    renderMyBookings();
    renderStaffDashboard();
    renderHeroLiveInfo();
    showToast(`Booking ${b.id} cancelled and slot reopened.`, 'info');
  }

  function advanceBookingStatus(bookingId) {
    const b = state.bookings.find((item) => item.id === bookingId);
    if (!b) return;
    const next = STATUS_PROGRESSION[b.status];
    if (!next) return;
    b.status = next;
    saveBookings();
    renderStaffDashboard();
    renderMyBookings();
    renderHeroLiveInfo();
    showToast(`${b.id} updated to "${next}".`, 'success');
  }

  function applyPromoCode(rawCode) {
    const code = rawCode.trim().toUpperCase();
    const feedback = document.getElementById('promoFeedback');
    if (!code) {
      state.draft.promoCode = null;
      feedback.textContent = '';
      feedback.className = 'promo-feedback';
      renderSummary();
      return;
    }

    if (PROMO_CODES[code]) {
      state.draft.promoCode = code;
      feedback.textContent = `Applied ${PROMO_CODES[code].label}!`;
      feedback.className = 'promo-feedback success';
      showToast(`Promo ${code} applied.`, 'success');
    } else {
      state.draft.promoCode = null;
      feedback.textContent = 'Invalid code. Try SHINE15 or FIRST10.';
      feedback.className = 'promo-feedback error';
    }
    renderSummary();
  }

  // --------------------------------------------------------------------------
  // Event Wiring
  // --------------------------------------------------------------------------

  function bindEvents() {
    // Mobile menu toggle
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    mobileBtn.addEventListener('click', () => {
      const open = mobileDrawer.hidden;
      mobileDrawer.hidden = !open;
      mobileBtn.setAttribute('aria-expanded', String(open));
    });

    mobileDrawer.addEventListener('click', (e) => {
      if (e.target.matches('a')) {
        mobileDrawer.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
        if (state.view === 'staff') switchView('customer');
      }
    });

    // Header & nav view links
    document.querySelectorAll('.nav-link[data-view="customer"], #headerBookBtn, #brandHomeLink').forEach((el) => {
      el.addEventListener('click', () => {
        if (state.view === 'staff') switchView('customer');
      });
    });

    document.getElementById('toggleStaffViewBtn').addEventListener('click', () => {
      switchView(state.view === 'customer' ? 'staff' : 'customer');
    });
    document.getElementById('mobileStaffToggleBtn').addEventListener('click', () => {
      mobileDrawer.hidden = true;
      switchView('staff');
    });
    document.getElementById('returnToStorefrontBtn').addEventListener('click', () => switchView('customer'));
    document.getElementById('footerStaffBtn').addEventListener('click', () => switchView('staff'));

    // Hero promo quick-apply
    document.getElementById('heroApplyPromoBtn').addEventListener('click', () => {
      document.getElementById('promoInput').value = 'SHINE15';
      applyPromoCode('SHINE15');
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });

    // Stepper pills
    document.querySelectorAll('.step-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const target = Number(pill.dataset.step);
        if (target > state.currentStep && !validateStep(state.currentStep)) return;
        goToStep(target);
      });
    });

    // Wizard Prev / Next / Confirm
    document.getElementById('prevStepBtn').addEventListener('click', () => goToStep(state.currentStep - 1));
    document.getElementById('nextStepBtn').addEventListener('click', () => {
      if (validateStep(state.currentStep)) goToStep(state.currentStep + 1);
    });
    document.getElementById('confirmBookingBtn').addEventListener('click', submitBooking);

    // Step 1: Vehicle selection
    document.getElementById('vehicleGrid').addEventListener('click', (e) => {
      const card = e.target.closest('[data-vehicle]');
      if (!card) return;
      state.draft.vehicleId = card.dataset.vehicle;
      renderVehicles();
      renderPackagesWizard();
      renderSummary();
    });

    // Step 2: Package & Add-on selection
    document.getElementById('packageSelectGrid').addEventListener('click', (e) => {
      const card = e.target.closest('[data-package]');
      if (!card) return;
      state.draft.packageId = card.dataset.package;
      renderPackagesWizard();
      renderSummary();
    });

    document.getElementById('addonsGrid').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-addon]');
      if (!chip) return;
      const id = chip.dataset.addon;
      const idx = state.draft.addonIds.indexOf(id);
      if (idx === -1) state.draft.addonIds.push(id);
      else state.draft.addonIds.splice(idx, 1);
      renderAddons();
      renderSummary();
    });

    // Step 3: Service mode, branch, date, time
    document.getElementById('modeStudioBtn').addEventListener('click', () => {
      state.draft.serviceMode = 'studio';
      document.getElementById('modeStudioBtn').classList.add('active');
      document.getElementById('modeMobileBtn').classList.remove('active');
      document.getElementById('studioLocationPanel').hidden = false;
      document.getElementById('mobileAddressPanel').hidden = true;
      ensureValidDraftSlot();
      renderTimeSlots();
      renderSummary();
    });

    document.getElementById('modeMobileBtn').addEventListener('click', () => {
      state.draft.serviceMode = 'mobile';
      document.getElementById('modeMobileBtn').classList.add('active');
      document.getElementById('modeStudioBtn').classList.remove('active');
      document.getElementById('studioLocationPanel').hidden = true;
      document.getElementById('mobileAddressPanel').hidden = false;
      ensureValidDraftSlot();
      renderTimeSlots();
      renderSummary();
    });

    document.getElementById('branchSelect').addEventListener('change', (e) => {
      state.draft.branchId = e.target.value;
      ensureValidDraftSlot();
      renderTimeSlots();
      renderSummary();
    });

    document.getElementById('mobileAddressInput').addEventListener('input', (e) => {
      state.draft.mobileAddress = e.target.value;
      renderSummary();
    });

    document.getElementById('dateStrip').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-date]');
      if (!chip) return;
      state.draft.date = chip.dataset.date;
      state.draft.time = null;
      ensureValidDraftSlot();
      renderDateStrip();
      renderTimeSlots();
      renderSummary();
    });

    document.getElementById('dateInputFallback').addEventListener('change', (e) => {
      if (!e.target.value) return;
      state.draft.date = e.target.value < todayISO ? todayISO : e.target.value;
      state.draft.time = null;
      ensureValidDraftSlot();
      renderDateStrip();
      renderTimeSlots();
      renderSummary();
    });

    document.getElementById('timeSlotGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-slot]');
      if (!btn || btn.disabled) return;
      state.draft.time = btn.dataset.slot;
      renderTimeSlots();
      renderSummary();
    });

    // Step 4: Promo
    document.getElementById('applyPromoBtn').addEventListener('click', () => {
      applyPromoCode(document.getElementById('promoInput').value);
    });

    // Showcase packages quick select
    document.getElementById('showcasePackagesGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-pkg]');
      if (!btn) return;
      state.draft.packageId = btn.dataset.quickPkg;
      renderPackagesWizard();
      renderSummary();
      goToStep(2);
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
      showToast(`Selected ${getSelectedPackage().name}.`, 'info');
    });

    // Membership billing toggle & CTA
    document.getElementById('billMonthlyBtn').addEventListener('click', () => {
      state.billingCycle = 'monthly';
      document.getElementById('billMonthlyBtn').classList.add('active');
      document.getElementById('billAnnualBtn').classList.remove('active');
      renderMembershipPlans();
    });
    document.getElementById('billAnnualBtn').addEventListener('click', () => {
      state.billingCycle = 'annual';
      document.getElementById('billAnnualBtn').classList.add('active');
      document.getElementById('billMonthlyBtn').classList.remove('active');
      renderMembershipPlans();
    });
    document.getElementById('membershipGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-join-club]');
      if (!btn) return;
      const radio = document.querySelector('input[name="paymentMethod"][value="Wash Club Pass"]');
      if (radio) radio.checked = true;
      goToStep(3);
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
      showToast(`Selected ${btn.dataset.joinClub} — pick your first wash slot!`, 'info');
    });

    // My Bookings lookup & actions
    document.getElementById('bookingLookupInput').addEventListener('input', renderMyBookings);
    document.getElementById('lookupClearBtn').addEventListener('click', () => {
      document.getElementById('bookingLookupInput').value = '';
      renderMyBookings();
    });

    // Delegated actions for both My Bookings and Staff Table
    document.body.addEventListener('click', (e) => {
      const passBtn = e.target.closest('[data-view-pass]');
      if (passBtn) {
        openPassModal(passBtn.dataset.viewPass);
        return;
      }

      const reschedBtn = e.target.closest('[data-reschedule]');
      if (reschedBtn) {
        openRescheduleModal(reschedBtn.dataset.reschedule);
        return;
      }

      const cancelBtn = e.target.closest('[data-cancel-booking]');
      if (cancelBtn) {
        cancelBooking(cancelBtn.dataset.cancelBooking);
        return;
      }

      const advBtn = e.target.closest('[data-advance-status]');
      if (advBtn) {
        advanceBookingStatus(advBtn.dataset.advanceStatus);
      }
    });

    // Staff Dashboard controls
    document.getElementById('staffSearchInput').addEventListener('input', renderStaffDashboard);
    document.getElementById('staffBranchFilter').addEventListener('change', renderStaffDashboard);
    document.getElementById('staffStatusFilter').addEventListener('change', renderStaffDashboard);
    document.getElementById('staffDateFilter').addEventListener('change', renderStaffDashboard);

    document.getElementById('staffQuickAddBtn').addEventListener('click', () => {
      switchView('customer');
      goToStep(1);
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
      showToast('Ready to log a new walk-in or phone booking.', 'info');
    });

    document.getElementById('resetDemoDataBtn').addEventListener('click', () => {
      state.bookings = buildSeedBookings();
      saveBookings();
      renderStaffDashboard();
      renderMyBookings();
      renderTimeSlots();
      renderHeroLiveInfo();
      showToast('Demo bookings restored.', 'info');
    });

    // Confirmation Modal controls
    document.getElementById('closeConfirmModalBtn').addEventListener('click', closePassModal);
    document.getElementById('doneModalBtn').addEventListener('click', () => {
      closePassModal();
      if (state.view === 'staff') switchView('customer');
      document.getElementById('my-bookings').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('downloadIcsBtn').addEventListener('click', downloadIcsForActiveBooking);
    document.getElementById('printPassBtn').addEventListener('click', () => window.print());
    document.getElementById('confirmationModal').addEventListener('click', (e) => {
      if (e.target.id === 'confirmationModal') closePassModal();
    });

    // Reschedule Modal controls
    document.getElementById('rescheduleDateInput').addEventListener('change', (e) => {
      state.rescheduleDate = e.target.value < todayISO ? todayISO : e.target.value;
      state.rescheduleTime = null;
      renderRescheduleSlots();
    });
    document.getElementById('rescheduleTimeGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-reschedule-slot]');
      if (!btn || btn.disabled) return;
      state.rescheduleTime = btn.dataset.rescheduleSlot;
      renderRescheduleSlots();
    });
    document.getElementById('saveRescheduleBtn').addEventListener('click', saveReschedule);
    document.getElementById('closeRescheduleBtn').addEventListener('click', () => {
      document.getElementById('rescheduleModal').hidden = true;
    });
    document.getElementById('cancelRescheduleBtn').addEventListener('click', () => {
      document.getElementById('rescheduleModal').hidden = true;
    });
  }

  // --------------------------------------------------------------------------
  // Bootstrap
  // --------------------------------------------------------------------------

  function init() {
    ensureValidDraftSlot();
    renderVehicles();
    renderPackagesWizard();
    renderAddons();
    renderBranches();
    renderDateStrip();
    renderTimeSlots();
    renderSummary();
    renderShowcasePackages();
    renderMembershipPlans();
    renderMyBookings();
    renderHeroLiveInfo();
    bindEvents();
  }

  init();
})();
