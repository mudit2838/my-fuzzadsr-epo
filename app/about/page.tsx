import type { Metadata } from "next";
import About from "../components/About";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about FuzzAds — our story, mission, team, and the values that drive us to deliver exceptional digital marketing and web development results.",
  openGraph: {
    title: "About FuzzAds | Our Story & Mission",
    description:
      "Meet the FuzzAds team — passionate digital experts dedicated to transforming your brand online.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="text-white min-h-screen pt-24 relative">
      <Navbar />
      <About />
      <Footer />
    </div>
  );
}