import React from "react";
import ItemLayout from "./ItemLayout";
import Link from "next/link";

const AboutDetails = () => {
  return (
    <section className="py-20 w-full">
      <div className="grid grid-cols-12 gap-4 xs:gap-6  md:gap-8 w-full">
        <ItemLayout
          className={
            " col-span-full lg:col-span-8 row-span-2 flex-col items-start"
          }
        >
          <h2 className="text-accent text-xl md:text-2xl text-left w-full capitalize">
            About Me
          </h2>
          <p className="font-light  text-xs sm:text-sm md:text-base   ">
            As a dedicated Computer Engineer with a solid background in
            full-stack web development and a strong interest in Artificial
            Intelligence, I’m passionate about turning complex ideas into
            efficient, impactful software solutions. I enjoy learning new
            technologies, improving my skills, and contributing to projects that
            combine innovation, scalability, and real-world value — whether in
            backend development, AI systems, or data-driven applications. If
            you’re looking for a motivated and adaptable engineer who thrives in
            collaborative environments and is eager to grow while making a
            meaningful impact — I’d love to connect!
          </p>
        </ItemLayout>

        <ItemLayout
          className={" col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            3.26 <sub className="font-semibold text-base">CGPA</sub>
          </p>
        </ItemLayout>

        <ItemLayout
          className={"col-span-full xs:col-span-6 lg:col-span-4 text-accent"}
        >
          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">
            1+{" "}
            <sub className="font-semibold text-base">years of experience</sub>
          </p>
        </ItemLayout>

        <ItemLayout
          className={"col-span-full sm:col-span-6 md:col-span-4 !p-0"}
        >
          <img
            className="w-full h-auto"
            src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api/top-langs?username=izzmasri&theme=transparent&hide_border=true&title_color=9ecad6&text_color=FFFFFF&icon_color=FEFE5B&text_bold=false`}
            alt="izzmasri"
            loading="lazy"
          />
        </ItemLayout>

        <ItemLayout className={"col-span-full md:col-span-8 !p-0"}>
          <img
            className="w-full h-auto"
            src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api?username=izzmasri&theme=transparent&hide_border=true&title_color=9ecad6&text_color=FFFFFF&icon_color=FEFE5B&text_bold=false`}
            alt="izzmasri"
            loading="lazy"
          />
        </ItemLayout>

        <ItemLayout className={"col-span-full"}>
          <img
            className="w-full h-auto"
            src={`https://skillicons.dev/icons?i=html,css,bootstrap,js,ts,react,redux,figma,tailwind,nodejs,express,nestjs,github,git,firebase,vercel,postman,mysql,mongodb,postgres,netlify,nextjs,angular,prisma,cs,python,cpp,npm,jest,notion,wordpress,npm,vite,vscode`}
            alt="izzmasri"
            loading="lazy"
          />
        </ItemLayout>

        <ItemLayout className={"col-span-full md:col-span-6 !p-0"}>
          <img
            className="w-full h-auto"
            src={`${process.env.NEXT_PUBLIC_GITHUB_STREAK_STATS_URL}?user=izzmasri&theme=dark&hide_border=true&type=svg&background=EB545400&ring=9ecad6&currStreakLabel=9ecad6`}
            alt="izzmasri"
            loading="lazy"
          />
        </ItemLayout>

        <ItemLayout className={"col-span-full md:col-span-6 !p-0"}>
          <Link
            href="https://github.com/Izzmasri/MERN-Stack-Book-Store-client-side"
            target="_blank"
            className="w-full"
          >
            <img
              className="w-full h-auto"
              src={`${process.env.NEXT_PUBLIC_GITHUB_STATS_URL}/api/pin/?username=izzmasri&repo=MERN-Stack-Book-Store-client-side&theme=transparent&hide_border=true&title_color=9ecad6&text_color=FFFFFF&icon_color=9ecad6&text_bold=false&description_lines_count=2`}
              alt="izzmasri"
              loading="lazy"
            />
          </Link>
        </ItemLayout>
      </div>
    </section>
  );
};

export default AboutDetails;
