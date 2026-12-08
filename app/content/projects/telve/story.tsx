/*
 * Telve: case study story.
 * Sources (~/Desktop/portfolio website/Telve Project copy/): the brand manual PDF (statement,
 * manifesto, logo, 15 symbols, type, palette), the business card PDF (origins and readings),
 * packaging mockups, and the logo animation, booklet, brand video and website recordings.
 * The card images are mockups built here from the business card PDF; the logo and symbol
 * images are crops of manual pages 6 and 7.
 *
 * Order follows the brand manual: concept, identity (logo, symbols, color), then the pieces
 * (packaging, cards, website), motion, and the booklet last. The written statement is the
 * project description, so it isn't repeated here; the manifesto opens the overview.
 */
import { Evidence, ImagePair, MotionPair, Overview, Swatches, Walkthrough } from "~/components/story";
import type { StoryProps } from "~/content/types";

export default function TelveStory({ media, video }: StoryProps) {
  return (
    <>
      <ImagePair
        title="Every coffee origin hides a reading: Brazilian is Fortune, Ethiopian is Love, Colombian is Path."
        intro="Unwrap a chocolate to find a hidden reading."
        images={[
          { src: media("box-brazilian"), alt: "Closed peach Telve box for Brazilian Arabica, with the script logo and nutrition panel", caption: "Fortune · Brazilian Arabica" },
          { src: media("box-ethiopian"), alt: "Closed pink Telve box for Ethiopian Arabica, with the script logo and nutrition panel", caption: "Love · Ethiopian Arabica" },
          { src: media("box-colombian"), alt: "Closed yellow Telve box for Colombian Arabica, with the script logo and nutrition panel", caption: "Path · Colombian Arabica" },
        ]}
      />

      <Overview
        items={[
          {
            label: "Manifesto",
            title: "“Turning fortune reading into a shared ritual of curiosity, conversation, and connection.”",
          },
          {
            label: "Name",
            title: "Telve: the coffee grounds a fortune is read from.",
            evidence: <Evidence kind="decision" />,
            body: <p>A flowing script logotype, paired with a spiral logo-mark.</p>,
          },
          {
            label: "Symbols",
            title: "Fifteen symbols carry the readings.",
            evidence: <Evidence kind="decision" />,
            body: <p>They appear under the wrappers, in the booklet and on the website.</p>,
          },
        ]}
      />

      <ImagePair
        title="A script logotype that ends in a spiral, and fifteen symbols to read."
        ratio="2520 / 1090"
        images={[
          { src: media("logo-usage"), alt: "The Telve script logotype in burgundy on light, and in cream on burgundy", caption: "Logo, positive and negative" },
          { src: media("symbols"), alt: "A grid of fifteen burgundy symbols, including a scorpion, bird, fish, eye, key and moon, beside the Love, Path and Fortune marks", caption: "Fifteen symbols and the three readings" },
        ]}
      />

      <Swatches
        title="Burgundy for Fortune, set against soft, warm secondaries."
        intro="Type pairs P22 Cezanne Pro, a handwritten script, with Helvetica."
        groups={[
          { label: "Primary", colors: ["#500E2A", "#F4E8B8"] },
          { label: "Secondary", colors: ["#A59C33", "#E2A7B9", "#F3CCB3", "#F1EFE5"] },
        ]}
      />

      <ImagePair
        title="Open the box: the chocolates on one side, how to read your fortune on the lid."
        images={[
          { src: media("box-open-top"), alt: "Open box seen from above: six burgundy chocolates, reading cards on the side flaps and the lid", caption: "Open" },
          { src: media("box-chocolates"), alt: "Close-up of the burgundy chocolates, each stamped with the spiral mark, under the How to read your fortune lid", caption: "The chocolates" },
          { src: media("box-illustration"), alt: "Close-up of the inner lid with a large line illustration of an ammonite spiral", caption: "Inside the lid" },
        ]}
      />

      <ImagePair
        title="One card front, three backs: each reading gets its own color and symbol."
        images={[
          { src: media("card-fortune"), alt: "Two business cards floating: the cream front with the Telve logo, and a burgundy back for Brazilian Arabica, Fortune", caption: "Fortune · Brazilian Arabica", fit: "contain" },
          { src: media("card-love"), alt: "Two business cards floating: the cream front with the Telve logo, and an olive back for Ethiopian Arabica, Love", caption: "Love · Ethiopian Arabica", fit: "contain" },
          { src: media("card-path"), alt: "Two business cards floating: the cream front with the Telve logo, and a pink back for Colombian Arabica, Path", caption: "Path · Colombian Arabica", fit: "contain" },
        ]}
      />

      <Walkthrough
        wide
        autoplay
        tone="paper"
        label="The Telve website"
        title="Online, the reading continues: letter, number, symbol."
        intro="The fifteen signs, the three readings and a daily fortune, in the same palette and type."
        video={video("website")}
      />

      <MotionPair
        title="In motion: the logo draws itself, and the brand video unwraps a reading."
        items={[
          { video: video("logo-animation"), label: "Telve logo animation: the spiral, then the word", caption: "Logo animation", ratio: 16 / 9, width: 1 },
          { video: video("brand-video"), label: "Telve brand video: a box opens, a chocolate is unwrapped and a symbol appears with its meaning", caption: "Brand video", ratio: 1080 / 1350, width: 0.85 },
        ]}
      />

      <Walkthrough
        wide
        autoplay
        tone="deep"
        label="Flipping through the Telve booklet"
        title="A booklet walks you through the ritual and the symbols."
        video={video("booklet")}
      />
    </>
  );
}
