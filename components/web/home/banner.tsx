import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import Link from "next/link";
import React from "react";

const Banner = () => {
  return (
    <>
      <div className="flex flex-col items-center gap-6">
        <div>
          <Badge variant={"secondary"} className="rounded-full shadow-2xl">
            Based in India
          </Badge>
        </div>
        <div className="flex flex-col items-center gap-6">
          <h1 className="font-instrument text-7xl italic text-center">
            Ansel Adams
          </h1>
          <div className="flex flex-col items-center gap-2">
            <p className="text-center text-muted-foreground leading-none">
              Award-winning travel photographer.
            </p>
            <p className="text-center text-muted-foreground leading-none">
              Capturing memories that last a lifetime.
            </p>
          </div>
          <ButtonGroup>
            <ButtonGroup>
              <Button
                asChild
                variant={"link"}
                className=" rounded-full hover:no-underline h-auto p-0"
              >
                <Link
                  href={"/gallery"}
                  className=" py-1.5 px-3 border-sidebar-accent border"
                >
                  View Gallery
                </Link>
              </Button>
            </ButtonGroup>
            <ButtonGroup>
              <Button
                asChild
                variant={"link"}
                className=" rounded-full hover:no-underline h-auto p-0 text-background"
              >
                <Link
                  href={"/contact-us"}
                  className=" py-1.5 px-3 bg-foreground"
                >
                  Get in Touch
                </Link>
              </Button>
            </ButtonGroup>
          </ButtonGroup>
        </div>
      </div>
    </>
  );
};

export default Banner;
