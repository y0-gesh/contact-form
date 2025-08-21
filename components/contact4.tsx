"use client";

import Fade from "embla-carousel-fade";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import MapIntegration from "./map-integration";

const Contact4 = () => {
  return (
    <section className="py-32">
      <div className="container">
        <div className="max-w-xl">
          <h1 className="mb-3 text-xl font-medium text-muted-foreground">
            Contact us
          </h1>
          <p className="text-4xl font-medium text-balance md:text-5xl">
            Get in touch with us today to learn more
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-8">
          <div className="flex flex-col justify-between gap-6 rounded-lg border p-6">
            <div>
              <h2 className="mb-4 text-xl font-medium md:text-2xl">Sales</h2>
              <p className="text-muted-foreground">
                Interested in learning more about our platform? Contact our
                sales team for more information.
              </p>
            </div>
            <a href="#" className="hover:underline">
              Request a demo
            </a>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-lg border p-6">
            <div>
              <h2 className="mb-4 text-xl font-medium md:text-2xl">Support</h2>
              <p className="text-muted-foreground">
                We’re here to help with any platform questions. Check out our
                FAQs and learn more.
              </p>
            </div>
            <a href="#" className="hover:underline">
              Get support
            </a>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-lg border p-6">
            <div>
              <h2 className="mb-4 text-xl font-medium md:text-2xl">
                General Inquiries
              </h2>
              <p className="text-muted-foreground">
                For general inquiries, please reach out to us using the form
                below.
              </p>
            </div>
            <a href="#" className="hover:underline">
              Contact us
            </a>
          </div>
        </div>
        <div className="mt-7">
            <div className="md:w-full grow h-auto md:h-[50vh] aspect-square md:aspect-auto overflow-hidden rounded-3xl">
              <MapIntegration />
            </div>
        </div>
      </div>
    </section>
  );
};

export { Contact4 };
