import { test, expect } from "@playwright/test";

const ALL_PAGES = [
  "/",
  "/about",
  "/services",
  "/services/breast-cancer",
  "/services/thyroid",
  "/services/parathyroid",
  "/services/endocrine",
  "/awareness",
  "/awareness/what-is-breast-cancer",
  "/awareness/early-detection",
  "/awareness/treatment-options",
  "/awareness/myths-and-facts",
  "/research",
  "/podcast",
  "/faq",
  "/contact",
];

test.describe("Full Site Automated Verification", () => {
  test("all pages load with 200, zero console/page errors, and all images loaded", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
    page.on("console", (msg) => {
      if (
        msg.type() === "error" &&
        !msg.text().includes("compute-pressure")
      ) {
        errors.push(`console.error: ${msg.text()}`);
      }
    });

    for (const route of ALL_PAGES) {
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `Route ${route} status`).toBe(200);
      await expect(page.locator("h1")).toBeVisible();

      // Verify all visible <img> elements actually loaded (waiting for lazy images after scroll)
      const imgs = page.locator("img");
      const count = await imgs.count();
      for (let i = 0; i < count; i++) {
        const img = imgs.nth(i);
        await img.scrollIntoViewIfNeeded();
        await expect(async () => {
          const loaded = await img.evaluate((el: HTMLImageElement) => {
            return el.complete && el.naturalWidth > 0;
          });
          expect(loaded).toBe(true);
        }).toPass({ timeout: 12000 });
      }
    }

    expect(errors, `Runtime console/page errors: ${errors.join("; ")}`).toEqual([]);
  });

  test("homepage hero, Meet Our Expert, clinic location & interactive widgets work", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    // 1. Hero portrait & Meet Our Expert award image
    const heroImg = page.locator('img[src*="dr-sanjay-hero"]');
    await expect(heroImg).toBeVisible();
    const expertImg = page.locator('img[src*="dr-sanjay-award"]');
    await expect(expertImg).toBeVisible();
    await expect(page.getByText("Meet Our Expert")).toBeVisible();

    // 2. Clinic exterior image & direct Google Maps Directions link (no shortlink timeout)
    const clinicImg = page.locator('img[src*="clinic-exterior"]');
    await expect(clinicImg).toBeVisible();
    await expect(
      page.locator('a[href*="google.com/maps?q="]').first()
    ).toBeVisible();

    // 3. Interactive Specialty Tabs
    await page.getByRole("tab", { name: "Thyroid Care" }).click();
    await expect(
      page.getByRole("heading", { name: "Thyroid Care & Scarless Surgery" })
    ).toBeVisible();
    await page.getByRole("tab", { name: "Endocrine Surgery" }).click();
    await expect(
      page.getByRole("heading", { name: "Adrenal & Complex Endocrine Surgery" })
    ).toBeVisible();

    // 4. Interactive 3-Step Breast Self-Awareness
    await page.getByRole("button", { name: "Step 2" }).click();
    await expect(page.getByText("Step 2: Lying Down Examination")).toBeVisible();
    await page.getByRole("button", { name: "Step 3" }).click();
    await expect(page.getByText("Step 3: In-Shower Check")).toBeVisible();

    // 5. Interactive Myth vs Fact card toggle
    const firstMythBtn = page
      .locator("button", { hasText: "Common Myth" })
      .first();
    await firstMythBtn.click();
    await expect(
      page.locator("button", { hasText: "Medical Fact" }).first()
    ).toBeVisible();

    // 6. Testimonial Carousel navigation & /api/reviews positive-only check
    const reviewsRes = await page.request.get("/api/reviews");
    expect(reviewsRes.status()).toBe(200);
    const reviewsJson = await reviewsRes.json();
    expect(reviewsJson.reviews.length).toBeGreaterThan(0);
    for (const r of reviewsJson.reviews) {
      expect(r.rating).toBeGreaterThanOrEqual(4);
    }
    await page.getByRole("button", { name: "Next testimonial" }).click();
    await page.getByRole("button", { name: "Previous testimonial" }).click();

    // 7. YouTube P.I.N.K. Podcast embed
    const ytIframe = page.locator('iframe[src*="youtube.com/embed/LyIqD9mzVDo"]');
    await expect(ytIframe).toBeVisible();
  });

  test("podcast page & /prodcast redirect work with YouTube embed", async ({
    page,
  }) => {
    await page.goto("/prodcast", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/podcast$/);
    await expect(
      page.locator('iframe[src*="youtube.com/embed/LyIqD9mzVDo"]')
    ).toBeVisible();
  });

  test("research search/filter and FAQ accordion work", async ({ page }) => {
    await page.goto("/research", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Telemedicine & LMIC" }).click();
    await expect(
      page.getByText("Post-surgical continuity of care from home")
    ).toBeVisible();

    await page
      .getByPlaceholder("Search publications by title, journal, or topic...")
      .fill("Finnish");
    await expect(
      page.getByText("Longitudinal trial of smart-phone based social media")
    ).toBeVisible();

    await page.goto("/faq", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Thyroid & Endocrine" }).click();
    const faqBtn = page.getByRole("button", {
      name: /What is Scarless Endoscopic Thyroid Surgery/i,
    });
    await faqBtn.click();
    await expect(
      page.getByText(/vestibular or remote-access approaches/i)
    ).toBeVisible();
  });

  test("contact form validates past dates, Sundays, and submits appointment request", async ({
    page,
  }) => {
    await page.goto("/contact", { waitUntil: "domcontentloaded" });

    // Submit empty to test validation
    await page.getByRole("button", { name: "Request Appointment" }).click();
    await expect(
      page.getByText(/Please enter your full name/i)
    ).toBeVisible();

    // Test fake/repeated phone rejection (0000000000)
    await page.getByLabel(/Phone \/ WhatsApp Number/i).fill("0000000000");
    await page.getByLabel(/Phone \/ WhatsApp Number/i).blur();
    await expect(
      page.getByText(/Enter a valid mobile number \(e\.g\. \+91 98XXXXXXXX\)\./i)
    ).toBeVisible();

    // Test phishing/URL rejection in message
    await page
      .getByLabel(/Brief Message or Symptoms/i)
      .fill("Check this link https://phishing.example.com now");
    await page.getByLabel(/Brief Message or Symptoms/i).blur();
    await expect(
      page.getByText(/Links or HTML scripts are not allowed/i)
    ).toBeVisible();

    // Test past date rejection
    await page.getByLabel(/Preferred Date/i).fill("2020-01-01");
    await page.getByLabel(/Preferred Date/i).blur();
    await expect(
      page.getByText(/Past dates cannot be selected/i)
    ).toBeVisible();

    // Test Sunday rejection (2026-11-29 is a Sunday)
    await page.getByLabel(/Preferred Date/i).fill("2026-11-29");
    await page.getByLabel(/Preferred Date/i).blur();
    await expect(
      page.getByText(/closed on Sundays/i)
    ).toBeVisible();

    // Fill valid data (2026-11-30 is Monday) and submit
    await page.getByLabel(/Full Name/i).fill("Automated Test Patient");
    await page.getByLabel(/Phone \/ WhatsApp Number/i).fill("9826543210");
    await page.getByLabel(/Email Address/i).fill("patient@example.com");
    await page.getByLabel(/Preferred Date/i).fill("2026-11-30");
    await page
      .getByLabel(/Brief Message or Symptoms/i)
      .fill("Requesting evening OPD consultation for evaluation.");

    await page.getByRole("button", { name: "Request Appointment" }).click();
    await expect(
      page.getByRole("heading", { name: "Appointment Request Received" })
    ).toBeVisible();
  });

  test("right-side Gmail, LinkedIn & WhatsApp quick connect dock works", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(
      page.getByRole("button", { name: /Email Dr. Sanjay K. Yadav via Gmail/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Connect with Dr. Sanjay K. Yadav on LinkedIn/i })
    ).toBeVisible();

    await page
      .getByRole("button", {
        name: /Connect on WhatsApp with Name, Contact and Purpose/i,
      })
      .click();
    const dialog = page.getByRole("dialog");
    await expect(
      dialog.getByRole("heading", { name: "Connect via WhatsApp" })
    ).toBeVisible();

    // Helper hints visible before input
    await expect(
      dialog.getByText(/Enter letters only, 2–80 characters/i)
    ).toBeVisible();

    // Typing numbers into Name strips digits & shows professional message
    const waName = dialog.getByLabel(/Your Name/i);
    const waPhone = dialog.getByLabel(/Contact Number/i);
    await waName.fill("1234");
    await expect(waName).toHaveValue("");
    await expect(
      dialog.getByText(/Numbers are not allowed\. Please enter a valid name/i)
    ).toBeVisible();

    // Typing valid letters clears the digit notice
    await waName.fill("Priya");
    await expect(
      dialog.getByText(/Numbers are not allowed\. Please enter a valid name/i)
    ).toBeHidden();
    await waName.fill("");

    // Typing letters into Phone strips letters & shows professional message
    await waPhone.fill("98ab");
    await expect(waPhone).toHaveValue("98");
    await expect(
      dialog.getByText(/Letters and invalid characters are not allowed/i)
    ).toBeVisible();
    await waPhone.fill("");
    await expect(
      dialog.getByText(/Letters and invalid characters are not allowed/i)
    ).toBeHidden();

    await waPhone.fill("0000000000");
    await expect(
      dialog.getByText(/Enter a valid mobile number \(e\.g\. \+91 98XXXXXXXX\)\./i)
    ).toBeVisible();
    await waPhone.fill("");
    await expect(
      dialog.getByText(/Enter a valid mobile number \(e\.g\. \+91 98XXXXXXXX\)\./i)
    ).toBeHidden();

    await dialog.getByRole("button", { name: "Close WhatsApp dialog" }).click();
  });

  test("contact page and form translate to Hindi when Hindi language is selected", async ({
    page,
  }) => {
    await page.goto("/contact", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "हिन्दी" }).click();

    await expect(
      page.getByRole("heading", { name: "संपर्क और अपॉइंटमेंट अनुरोध" })
    ).toBeVisible();
    await expect(page.getByLabel(/पूरा नाम/i)).toBeVisible();
    await expect(page.getByLabel(/फ़ोन \/ व्हाट्सएप नंबर/i)).toBeVisible();

    await page.getByLabel(/पूरा नाम/i).fill("123");
    await expect(page.getByLabel(/पूरा नाम/i)).toHaveValue("");
    await expect(
      page.getByText(/नाम में अंक अनुमत नहीं हैं/i)
    ).toBeVisible();

    await page.getByLabel(/फ़ोन \/ व्हाट्सएप नंबर/i).fill("abc");
    await expect(page.getByLabel(/फ़ोन \/ व्हाट्सएप नंबर/i)).toHaveValue("");
    await expect(
      page.getByText(/फ़ोन नंबर में अक्षर या अमान्य चिह्न अनुमत नहीं हैं/i)
    ).toBeVisible();

    await page.getByRole("button", { name: "EN", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: "Contact & Appointment Request" })
    ).toBeVisible();
  });

  test("exposed English / Hindi bilingual toggle translates UI live without shifting header", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const switcher = page.getByRole("group", { name: "Language Switcher" });
    const heroImg = page.locator('img[src*="dr-sanjay-hero"]');

    const beforeSwitcher = await switcher.boundingBox();
    const beforeHeroImg = await heroImg.boundingBox();

    await page.getByRole("button", { name: "हिन्दी" }).click();
    await expect(page.getByText("समय पर पहचान जीवन बचाती है।")).toBeVisible();
    await expect(page.getByText("हमारे विशेषज्ञ से मिलें")).toBeVisible();
    await expect(page.getByText("चिकित्सीय विशेषज्ञता")).toBeVisible();
    await expect(page.getByText("रोगियों एवं सहकर्मियों के अनुभव")).toBeVisible();

    const afterSwitcher = await switcher.boundingBox();
    const afterHeroImg = await heroImg.boundingBox();

    expect(Math.abs(afterSwitcher!.x - beforeSwitcher!.x)).toBeLessThanOrEqual(2);
    expect(Math.abs(afterSwitcher!.y - beforeSwitcher!.y)).toBeLessThanOrEqual(2);
    if ((page.viewportSize()?.width ?? 1440) >= 1024) {
      expect(Math.abs(afterHeroImg!.y - beforeHeroImg!.y)).toBeLessThanOrEqual(2);
    }

    await page.getByRole("button", { name: "EN", exact: true }).click();
    await expect(page.getByText("Early Detection Saves Lives.")).toBeVisible();
  });

  test("header elements have clean spacing and zero overlap", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const viewportWidth = page.viewportSize()?.width ?? 1440;

    if (viewportWidth >= 1024) {
      const contactBox = await page
        .getByRole("navigation", { name: "Primary Navigation" })
        .getByRole("link", { name: "Contact" })
        .boundingBox();
      const switcherBox = await page
        .getByRole("group", { name: "Language Switcher" })
        .boundingBox();
      const bookBtnBox = await page
        .getByRole("banner")
        .getByRole("link", { name: /Book (Appointment|Visit)/i })
        .boundingBox();

      expect(contactBox).not.toBeNull();
      expect(switcherBox).not.toBeNull();
      expect(bookBtnBox).not.toBeNull();

      // Verify >= 10px gap between Contact link and EN|हिन्दी toggle
      expect(switcherBox!.x - (contactBox!.x + contactBox!.width)).toBeGreaterThanOrEqual(10);
      // Verify >= 8px gap between EN|हिन्दी toggle and Book Appointment button
      expect(bookBtnBox!.x - (switcherBox!.x + switcherBox!.width)).toBeGreaterThanOrEqual(8);
      // Verify Book Appointment button is never clipped off the right edge of the viewport
      expect(bookBtnBox!.x + bookBtnBox!.width).toBeLessThanOrEqual(viewportWidth - 8);
      // Verify Book Appointment button is never clipped even at 1024px narrow desktop / IDE pane
      if (viewportWidth >= 1280) {
        await page.setViewportSize({ width: 1024, height: 768 });
        const narrowBtnBox = await page
          .getByRole("banner")
          .getByRole("link", { name: /Book (Appointment|Visit)/i })
          .boundingBox();
        expect(narrowBtnBox).not.toBeNull();
        expect(narrowBtnBox!.x + narrowBtnBox!.width).toBeLessThanOrEqual(1024 - 8);
      }
    } else {
      // On mobile/tablet: verify Logo, Language Switcher & Menu button do not overlap
      const switcherBox = await page
        .getByRole("group", { name: "Language Switcher" })
        .boundingBox();
      const menuBtnBox = await page
        .getByRole("button", { name: "Open menu" })
        .boundingBox();
      expect(switcherBox).not.toBeNull();
      expect(menuBtnBox).not.toBeNull();
      expect(menuBtnBox!.x - (switcherBox!.x + switcherBox!.width)).toBeGreaterThanOrEqual(6);
    }
  });

  test("responsive layout has zero horizontal overflow across all pages and viewports", async ({
    page,
  }) => {
    for (const route of ALL_PAGES) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(
        overflow,
        `Horizontal overflow detected on ${route} at width ${page.viewportSize()?.width}px`
      ).toBe(false);
    }

    // Verify mobile menu drawer opens, navigates, and closes cleanly at 375px
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Open menu" }).click();
    const mobileNav = page.getByRole("navigation", { name: "Mobile Navigation" });
    await expect(mobileNav).toBeVisible();
    await page.getByRole("button", { name: "Close menu" }).click();
    await expect(mobileNav).toBeHidden();
  });

  test("server-side /api/contact validation rejects invalid data", async ({
    page,
  }) => {
    const badRes = await page.request.post("/api/contact", {
      data: {
        name: "1234",
        phone: "0000000000",
        concern: "Breast Cancer / Breast Lump Evaluation",
        preferredDate: "2020-01-01",
        message: "Test",
      },
    });
    expect(badRes.status()).toBe(400);
  });
});
