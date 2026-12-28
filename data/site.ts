export const site = {
  name: "Divyanshi Pal",
  email: "divyanshipal2808@gmail.com",
  phone: "+91 7417048884",
  linkedin: "https://linkedin.com/in/divyanshi-pal",
  github: "https://github.com/Divyanshi2408",
  url: process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  resume: "/resume/Divyanshi_Pal_FullStack_Developer.pdf",
  web3formsKey: "b20d2452-189d-41e2-ac61-70a3e5f5c9e1", // free access key from web3forms.com, sent to your email
  availability: "", // e.g. "Open to new roles". Empty hides the indicator.
};
