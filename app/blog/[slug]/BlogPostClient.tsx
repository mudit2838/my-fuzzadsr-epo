"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaArrowLeft,
  FaRegClock,
  FaUser,
  FaCalendarAlt,
  FaArrowRight,
} from "react-icons/fa";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import BackgroundGlow from "../../components/BackgroundGlow";
import { SectionHeading } from "../../components/SectionHeading";
import { Reveal } from "../../components/Reveal";
import { blogPosts } from "../../lib/blog-data";

export default function BlogPostClient({ post }: { post: any }) {

  const related = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 2);

  const otherRelated = blogPosts
    .filter(
      (p) =>
        p.slug !== post.slug &&
        p.category !== post.category &&
        !related.find((r) => r.slug === p.slug)
    )
    .slice(0, 2 - related.length);

  const relatedPosts = [...related, ...otherRelated];

  // Parse markdown-like content
  const contentBlocks = post.content
    .trim()
    .split(/\n\n+/)
    .map((block: string, i: number): React.ReactNode => {

      if (block.startsWith("## ")) {
        return (
          <h2
            key={i}
            className="text-2xl md:text-3xl font-bold text-gray-900 mt-10 mb-4"
          >
            {block.replace("## ", "")}
          </h2>
        );
      }

      if (block.startsWith("### ")) {
        return (
          <h3
            key={i}
            className="text-xl font-bold text-gray-800 mt-7 mb-3"
          >
            {block.replace("### ", "")}
          </h3>
        );
      }

      if (block.startsWith("---")) {
        return <hr key={i} className="border-gray-200 my-10" />;
      }

      // Table detection
      if (block.includes("|")) {
        const rows = block.split("\n").filter((r) => !r.match(/^[\s|:-]+$/));
        const [header, ...body] = rows;

        const headers = header.split("|").filter(Boolean).map((h) => h.trim());

        const bodyRows = body.map((r) =>
          r.split("|").filter(Boolean).map((c) => c.trim())
        );

        return (
          <div key={i} className="overflow-x-auto my-6 rounded-xl">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#1db6ff]/10 border border-[#1db6ff]/20">
                  {headers.map((h, hi) => (
                    <th
                      key={hi}
                      className="text-left px-4 py-3 font-bold text-gray-900 border border-gray-200"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row, ri) => (
                  <tr key={ri} className="border border-gray-100 hover:bg-gray-50">
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className="px-4 py-3 text-gray-600 border border-gray-100"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }

      // Inline link markdown
      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      const parts: (string | React.ReactNode)[] = [];
      let lastIndex = 0;
      let match: RegExpExecArray | null;

      linkRegex.lastIndex = 0;

      while ((match = linkRegex.exec(block)) !== null) {

        if (match.index > lastIndex) {
          parts.push(block.slice(lastIndex, match.index));
        }

        parts.push(
          <Link
            key={`link-${i}-${match.index}`}
            href={match[2]}
            className="text-[#1db6ff] font-semibold hover:underline"
          >
            {match[1]}
          </Link>
        );

        lastIndex = match.index + match[0].length;
      }

      if (lastIndex < block.length) {
        parts.push(block.slice(lastIndex));
      }

      return (
        <p
          key={i}
          className="text-gray-600 text-base md:text-lg leading-relaxed mb-4"
        >
          {parts.length > 0 ? parts : block}
        </p>
      );
    });

  return (
    <>
      <Navbar />

      <div className="min-h-screen text-white overflow-hidden pb-20 relative">

        <BackgroundGlow />

        {/* HERO */}

        <section className="relative pt-[160px] pb-12 px-5 flex flex-col items-center justify-center text-center max-w-4xl mx-auto">

          <Reveal>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#1db6ff] text-sm font-semibold mb-8 hover:gap-3 transition-all duration-300"
            >
              <FaArrowLeft /> Back to Blog
            </Link>

          </Reveal>

          <Reveal delay={0.05}>

            <div className="flex items-center justify-center gap-3 mb-6 flex-wrap">

              <span
                className="text-xs font-bold px-3 py-1 rounded-full"
                style={{
                  color: post.accentColor,
                  backgroundColor: post.accentColor + "18",
                }}
              >
                {post.category}
              </span>

              <span className="flex items-center gap-1 text-gray-400 text-xs">
                <FaRegClock /> {post.readTime}
              </span>

              <span className="flex items-center gap-1 text-gray-400 text-xs">
                <FaCalendarAlt /> {post.publishedAt}
              </span>

            </div>

          </Reveal>

            <SectionHeading title={post.title} noUnderline={true} />

          <Reveal delay={0.2}>

            <p className="text-lg text-gray-100 max-w-2xl leading-relaxed">
              {post.excerpt}
            </p>

          </Reveal>

          <Reveal delay={0.3}>

            <div className="flex items-center gap-2 mt-6 text-gray-400 text-sm">
              <FaUser className="text-[#1db6ff]" />
              <span className="font-medium text-gray-300">{post.author}</span>
            </div>

          </Reveal>

        </section>


        {/* ARTICLE BODY */}

        <section className="px-5 max-w-3xl mx-auto">

          <Reveal>

            <motion.article
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-[2.5rem] p-8 md:p-14 shadow-xl border border-gray-100"
            >

              <div className="prose prose-gray max-w-none">

                {contentBlocks}

              </div>

            </motion.article>

          </Reveal>

        </section>


        {/* RELATED POSTS */}

        {relatedPosts.length > 0 && (

          <section className="px-5 max-w-5xl mx-auto mt-20">

                <SectionHeading title="More Articles" highlight="Articles" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {relatedPosts.map((related: any, idx: number) => (

                <Reveal key={related.slug} delay={0.1 * idx} fullHeight>

                  <Link href={`/blog/${related.slug}`} className="block h-full">

                    <motion.div
                      whileHover={{ y: -6 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="group bg-white border border-gray-200 rounded-3xl p-7 h-full flex flex-col shadow-md hover:border-[#1db6ff] hover:shadow-[0_20px_50px_rgba(29,182,255,0.12)] transition-all duration-500"
                    >

                      <div
                        className={`h-1.5 w-full bg-gradient-to-r ${related.gradient} opacity-80 rounded-t-sm mb-5 group-hover:opacity-100 transition-opacity`}
                      />

                      <span
                        className="text-xs font-bold px-3 py-1 rounded-full self-start mb-3"
                        style={{
                          color: related.accentColor,
                          backgroundColor: related.accentColor + "18",
                        }}
                      >
                        {related.category}
                      </span>

                      <h3 className="text-gray-900 font-bold text-lg mb-3 group-hover:text-[#1db6ff] transition-colors duration-300 leading-snug flex-grow">
                        {related.title}
                      </h3>

                      <span
                        className="inline-flex items-center gap-2 text-sm font-bold group-hover:translate-x-2 transition-transform duration-300 mt-4"
                        style={{ color: related.accentColor }}
                      >
                        Read More <FaArrowRight className="text-xs" />
                      </span>

                    </motion.div>

                  </Link>

                </Reveal>

              ))}

            </div>

          </section>

        )}


        {/* CTA */}

        <section className="py-24 px-5 mt-10 relative flex justify-center">

          <Reveal>

            <div className="text-center max-w-4xl w-full bg-white border border-gray-200 p-12 md:p-20 rounded-[3.5rem] shadow-2xl backdrop-blur-md">
              <SectionHeading 
                title="Ready to Grow Your Business?" 
                highlight="Business?" 
                noUnderline={true} 
                textColor="text-gray-900" 
                className="mb-8"
              />
              <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                Let FuzzAds put these insights to work for your brand.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link
                  href="/contact"
                  className="primary-btn text-lg bg-[#00a5e0] text-white px-10 py-4 rounded-full font-bold shadow-[0_10px_25px_rgba(0,165,224,0.35)] hover:shadow-[0_12px_35px_rgba(0,165,224,0.5)] hover:scale-105 transition-all duration-300"
                >
                  Get a Free Consultation
                </Link>
                <Link
                  href="/services"
                  className="primary-btn text-lg bg-[#00a5e0] text-white px-10 py-4 rounded-full font-bold shadow-[0_10px_25px_rgba(0,165,224,0.35)] hover:shadow-[0_12px_35px_rgba(0,165,224,0.5)] hover:scale-105 transition-all duration-300"
                >
                  View Our Services
                </Link>
              </div>
            </div>

          </Reveal>

        </section>

      </div>

      <Footer />

    </>
  );
}