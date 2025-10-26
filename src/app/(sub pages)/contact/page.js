import Image from "next/image";
import bg from "../../../../public/background/contact.jpeg";
import Form from "@/components/contact/Form";

export const metadata = {
  title: "Contact",
};

export default function Contact() {
  return (
    <>
      <Image
        src={bg}
        alt="Next.js Portfolio website's contact page background image"
        priority
        sizes="100vw"
        className="-z-50 fixed top-0 left-0 w-full h-full object-cover object-center opacity-50"
      />

      <article className="relative w-full flex flex-col items-center justify-center py-8 sm:py-0 space-y-8">
        <div className="flex flex-col items-center justify-center space-y-6 w-full sm:w-3/4">
          <h1 className="text-accent font-semibold text-center text-4xl capitalize">
            Contact Me
          </h1>
          <p className="text-center font-light text-sm xs:text-base">
            I’d love to hear from you! Whether you have a project in mind, a
            question about my work, or just want to say hello, feel free to
            reach out. I’m always open to new opportunities and collaborations.
            You can contact me using the form below or reach me directly through
            email or social media. I’ll do my best to get back to you as soon as
            possible.
          </p>
        </div>
        <Form />
      </article>
    </>
  );
}
