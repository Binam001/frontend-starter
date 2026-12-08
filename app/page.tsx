import Button from "@/components/shared/Button";
import Heading from "@/components/shared/Heading";
import React from "react";

const page = () => {
  return (
    <main>
      <div className="h-dvh flex justify-center items-center">
        <div className="flex flex-col justify-center items-center gap-8 lg:gap-16">
          <Heading
            title="The Starting Template"
            italicTitle="A Ready-to-Use Base for Your Project."
            desc="This template is designed to help you get started with frontend development. Use it as your foundation, explore how everything is structured, follow the existing coding conventions, and build upon what's already here."
          />
          <div className="flex gap-4">
            <Button label="Click me" />
            <Button label="Click me" variant="outline" />
          </div>
        </div>
      </div>
    </main>
  );
};

export default page;
