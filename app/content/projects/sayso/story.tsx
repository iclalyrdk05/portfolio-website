/*
 * SaySo: case study story.
 * Sources: the user's case study draft (pasted in chat, 2026-11-24) and the updated prototype
 * recording (~/Desktop/portfolio website/SaySo updated project .mov, 2026-12-04). Clips are
 * cut from the recording and cropped to the phone. The user tested the working prototype with users over several rounds
 * (told in chat, 2026-11-24); no counts or quotes were given, so none are shown.
 */
import { Evidence, Overview, Pillars, Screens, Section, Walkthrough } from "~/components/story";
import type { StoryProps } from "~/content/types";

// The updated recording's phone: width / height and corner radius.
const PHONE = { ratio: "786 / 1636", radius: "16.8% / 8.1%" };

export default function SaySoStory({ media, video }: StoryProps) {
  return (
    <>
      <Screens
        device
        deviceShape={PHONE}
        label="SaySo at a glance"
        title="Describe what you need once, and get a plan with the right local helpers."
        intro="One sentence becomes tasks, details and ready-to-book packages of local helpers."
        stagger
        items={[
          { src: media("still-request"), alt: "Home screen with a typed request: guests on Saturday, clean the apartment, organize the kitchen and cook dinner for 6 at 7pm", caption: "Say it" },
          { src: media("still-packages"), alt: "Choose a package screen showing a Two helpers package with its tasks and hours", caption: "See your options" },
          { src: media("still-pay"), alt: "You’re all set: the booking confirmed for Saturday with its tasks, time, address, helpers and total", caption: "Book it" },
        ]}
      />

      <Overview
        items={[
          {
            label: "Problem",
            title: "A busy week is one problem, but apps make you book it as five.",
            body: (
              <p>
                Real needs come bundled: “clean the house by tomorrow night, and I need dinner for
                six on Saturday.” Service apps are built around one service or one provider.
              </p>
            ),
          },
          {
            label: "Research",
            title: "Every app I studied starts with a category or a person, never the need.",
            evidence: <Evidence kind="finding" source="Competitive review: Taskrabbit, Thumbtack, Booksy" />,
            body: (
              <p>
                Taskrabbit is good at choosing, Thumbtack at clarifying a need, Booksy at identity and
                real-time availability. All three ask you to pick a service or a provider first.
              </p>
            ),
          },
          {
            label: "Research",
            title: "Trust is decided on the profile, and people want to find that person again.",
            evidence: <Evidence kind="finding" source="Earlier Taskrabbit study" />,
            body: (
              <p>
                It’s hard to return to a helper you liked, letting someone into your home needs clear
                access options, and where the service happens depends on the service.
              </p>
            ),
          },
        ]}
      />

      <Section
        title="So the design starts from the sentence, not the category."
        evidence={<Evidence kind="decision" />}
      >
        <p>
          Thumbtack’s “clarify the need”, Booksy’s clear identity and Taskrabbit’s comparison, all
          behind one plain-language request.
        </p>
      </Section>
      <Pillars
        items={[
          { title: "Say it once", body: "Everything the app can read from the request, it fills in." },
          { title: "Ask only what changes the plan", body: "At most three required questions per task." },
          { title: "Show the shape of the help", body: "One helper, two, or a small team, not a list of people." },
          { title: "Explain every “no”", body: "An unavailable option always says why." },
        ]}
      />

      <Screens
        device
        deviceShape={PHONE}
        label="From request to confirmed details"
        tone="deep"
        title="One box understands the whole request, and you only confirm what it filled in."
        intro="Day, time, address and tasks come pre-filled from the sentence. The task list can be renamed or trimmed in place, and a count shows how many questions are left before you see plans."
        items={[
          { video: video("request"), alt: "Typing a multi-task request into the single text box on the home screen", caption: "Type your request" },
          { video: video("confirm"), alt: "Confirm details pre-filled from the request: editing the task list, then answering each task’s questions", caption: "Confirm the details" },
        ]}
      />

      <Screens
        device
        deviceShape={PHONE}
        label="Choosing a package"
        title="Packages show the shape of the help, and explain themselves."
        evidence={<Evidence kind="decision" />}
        intro="Up to three packages built from task hours and helper skills: one Recommended, one Faster, and an option that can’t work says why. Any helper can be swapped, with matches sorted and filtered by price, rating or saved helpers."
        items={[
          { video: video("packages"), alt: "Package carousel: Two helpers recommended, One helper not available with the reason, Multiple helpers marked Faster", caption: "Packages" },
          { video: video("profile"), alt: "A helper profile with About, Availability, Work and Reviews tabs", caption: "Helper profile" },
          { video: video("swap"), alt: "Change helpers sheet: filtering matches by best match, price, rating and saved helpers, then swapping a helper", caption: "Swap and filter" },
        ]}
      />

      <Screens
        device
        deviceShape={PHONE}
        label="Paying and managing a booking"
        tone="dark"
        title="Paying takes one glance, and after booking everything stays in one place."
        intro="Review and pay only asks for a decision. Tasks keeps upcoming and past bookings, with Book again and reviews, messages with helpers sit in one inbox, and any booking can be managed later."
        items={[
          { video: video("pay"), alt: "Review and pay summary, then the You’re all set confirmation", caption: "Review and pay" },
          { video: video("tasks"), alt: "Tasks tab with upcoming and past bookings, a completed booking with Book again and a review", caption: "Tasks" },
          { video: video("messages"), alt: "Messages: conversations with helpers in one list", caption: "Messages" },
          { video: video("manage"), alt: "Booking details with Add to calendar and Manage booking", caption: "Manage booking" },
        ]}
      />

      <Screens
        device
        deviceShape={PHONE}
        label="Finding helpers again"
        title="Finding someone again is built in."
        intro="Home recommends helpers for the kind of work you book, and search starts from services. Save helpers, compare two side by side, or pick up a plan where you left off in Continue booking."
        items={[
          { video: video("explore"), alt: "Home: Recommended for you, then search with Cleaning, Cooking, Organizing and Laundry, and saving a helper", caption: "Recommended and search" },
          { video: video("compare"), alt: "Saved helpers: adding two to compare, then the Compare sheet with Choose buttons", caption: "Save and compare" },
          { video: video("continue"), alt: "Saved: Continue booking reopens an unfinished plan at Confirm details", caption: "Continue booking" },
        ]}
      />

      <Section
        title="A working prototype showed me what static screens hid."
        layout="left"
        evidence={<Evidence kind="finding" source="Several rounds of user testing" />}
      >
        <p>
          Designed in Figma, then built as a working React and TypeScript app with Claude Code, so
          any sentence makes real tasks and packages. Tested with users over several rounds.
        </p>
      </Section>
      <Pillars
        items={[
          { title: "No dead ends", body: "At least two packages stay available when the work can be split." },
          { title: "Reads real sentences", body: "Dates like “by 21st November” and typos like “cookign” now work." },
          { title: "Less repetition", body: "Notes that repeated what the rows showed are gone." },
          { title: "One button system", body: "Plum pill for actions, circles for icons, links for details." },
        ]}
      />

      <Walkthrough
        device
        deviceShape={PHONE}
        side
        label="Full prototype walkthrough"
        video={video("full")}
        title="The full flow, from one sentence to a managed booking."
        intro="The working prototype, start to finish."
      />
    </>
  );
}
