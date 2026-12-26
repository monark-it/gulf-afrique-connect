export const site = {
  // Vercel sets this variable to the production domain at build time.
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
  title: "The Bridge of Scientific Excellence between Africa and the Gulf",
  description: "Find vetted R&D experts from Africa for projects in Qatar and the Gulf, aligned with Qatar's National Vision 2030.",
  /** Shown on the privacy page. Keep in step with the form. */
  formData: "your name, email, organization, address and message",
};
