import { describe, expect, it } from "vitest";
import { restoreImage } from "@/lib/media";

describe("responsive photo recovery", () => {
  it("clears failed responsive sources so the independent original can load", () => {
    const image = document.createElement("img");
    image.src = "/failed.webp";
    image.srcset = "/failed-small.webp 1x, /failed.webp 2x";
    image.sizes = "100vw";
    restoreImage(image, "/bts/original.jpg");
    expect(image.getAttribute("src")).toBe("/bts/original.jpg");
    expect(image.hasAttribute("srcset")).toBe(false);
    expect(image.hasAttribute("sizes")).toBe(false);
  });
});
