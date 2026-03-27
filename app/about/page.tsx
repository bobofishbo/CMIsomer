import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

type Contributor = {
  login?: string;
};

async function fetchContributors(): Promise<string[]> {
  try {
    const response = await fetch("https://api.github.com/repos/porkboi/CMIsomer/contributors", {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "CMIsomer-about-page",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as Contributor[];

    return payload
      .map((contributor) => contributor.login?.trim())
      .filter((login): login is string => Boolean(login));
  } catch {
    return [];
  }
}

export default async function AboutPage() {
  const contributors = await fetchContributors();

  return (
    <div className="relative z-10 mx-auto min-h-[calc(100vh-11rem)] w-full max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8">
      <section className="site-panel relative overflow-hidden rounded-[2rem] px-6 py-10 text-center sm:px-10">
        <div className="pointer-events-none absolute -left-16 -top-12 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(244,162,97,0.2)_0%,transparent_70%)]" />
        <div className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(118,214,198,0.2)_0%,transparent_70%)]" />
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs uppercase tracking-[0.22em] text-[rgba(245,196,110,0.9)]">
          About The Platform
        </p>
        <h1 className="font-[family:var(--font-brand)] text-4xl tracking-[0.12em] text-white sm:text-6xl">
          About CMIsomer
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-base text-white/70 sm:text-lg">
          The premier party management system for Carnegie Mellon University
        </p>
      </section>

      <section className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
        <Card className="site-panel overflow-hidden rounded-[1.6rem] border-white/10">
          <CardContent className="p-0">
            <div className="relative h-96 w-full">
              <Image
                src="https://techportal.in/wp-content/uploads/2023/12/CMULarge-e1467683012612.webp"
                alt="CMU Campus"
                fill
                className="object-cover"
                priority
              />
            </div>
          </CardContent>
        </Card>

        <Card className="site-panel rounded-[1.6rem] border-white/10">
          <CardContent className="p-6 sm:p-8">
            <h2 className="text-3xl font-semibold text-white">Our Mission</h2>
            <p className="mt-5 text-white/72">
              CMIsomer was created by the Tartan Cultural League to simplify and enhance the party management
              experience at Carnegie Mellon University. We believe that organizing events should be
              hassle-free, allowing organizers to focus on creating memorable experiences rather than
              dealing with logistical challenges.
            </p>
            <p className="mt-4 text-white/72">
              Our platform provides an end-to-end solution for event management, from registration and
              ticketing to guest tracking and analytics, all designed with the unique needs of CMU
              organizations in mind.
            </p>
            <Link href="/create" className="mt-6 inline-flex">
              <Button className="rounded-full border border-[rgba(245,196,110,0.35)] bg-[linear-gradient(135deg,rgba(244,162,97,0.96),rgba(46,124,116,0.94))] px-6 text-white hover:opacity-95">
                Create Your First Event
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      <section className="mt-10">
        <h2 className="mb-6 text-center text-3xl font-semibold text-white">Why Use CMIsomer?</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Card className="site-panel border-white/10">
            <CardContent className="pt-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(244,162,97,0.22)] text-[rgba(245,196,110,0.94)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">Organization Quotas</h3>
              <p className="mt-2 text-white/65">
                Fairly distribute tickets across multiple organizations with customizable quotas to ensure
                balanced representation at your events.
              </p>
            </CardContent>
          </Card>

          <Card className="site-panel border-white/10">
            <CardContent className="pt-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(118,214,198,0.22)] text-[rgba(118,214,198,0.95)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">Multi-slot Scheduling</h3>
              <p className="mt-2 text-white/65">Automatically manage schedules across different timeslots.</p>
            </CardContent>
          </Card>

          <Card className="site-panel border-white/10">
            <CardContent className="pt-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(255,255,255,0.1)] text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">QR Check-in</h3>
              <p className="mt-2 text-white/65">
                Streamline entry with QR code-based check-in, allowing for quick verification and reduced
                queues at your events.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-6 text-center text-3xl font-semibold text-white">Contributors</h2>
        {contributors.length ? (
          <div className="flex flex-wrap justify-center gap-3">
            {contributors.map((handle) => (
              <a
                key={handle}
                href={`https://github.com/${handle}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-white/85 transition-colors hover:bg-white/[0.12]"
              >
                @{handle}
              </a>
            ))}
          </div>
        ) : (
          <p className="text-center text-white/65">Contributors coming soon.</p>
        )}
      </section>

      <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="site-panel border-white/10">
          <CardContent className="p-6 sm:p-8">
            <h2 className="text-3xl font-semibold text-white">Contact Us</h2>
            <p className="mt-4 text-white/70">
              Have questions about CMIsomer or need help setting up your event? Get in touch with us.
            </p>
            <ul className="mt-6 space-y-3">
              <li className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(244,162,97,0.2)] text-[rgba(245,196,110,0.94)]">
                  @
                </div>
                <span className="text-white/82">@cmu_tcl on Instagram</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(118,214,198,0.2)] text-[rgba(118,214,198,0.95)]">
                  !
                </div>
                <span className="text-white/82">Request support: @kentuckyfriedchristian_ on Instagram, @p0rkboi on Discord</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="site-panel border-white/10">
          <CardContent className="p-6 sm:p-8">
            <h2 className="text-3xl font-semibold text-white">Frequently Asked Questions</h2>
            <div className="mt-5 space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-white">Is CMIsomer free to use?</h3>
                <p className="mt-1 text-white/65">
                  Yes, CMIsomer is completely free for all CMU organizations and student groups.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">Can I customize my event page?</h3>
                <p className="mt-1 text-white/65">
                  Currently, we offer basic customization options. More advanced customization features are
                  coming soon.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">Who can see my event data?</h3>
                <p className="mt-1 text-white/65">
                  Only designated event administrators have access to your event data and analytics.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mt-10 text-center">
        <h2 className="text-3xl font-semibold text-white">Ready to get started?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-white/72">
          Join the growing community of CMU organizations using CMIsomer to create unforgettable events.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/create">
            <Button className="rounded-full border border-[rgba(245,196,110,0.35)] bg-[linear-gradient(135deg,rgba(244,162,97,0.96),rgba(46,124,116,0.94))] px-6 text-white hover:opacity-95">
              Create Your Event
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="rounded-full border-white/18 bg-white/[0.04] text-white hover:bg-white/[0.1]">
              Explore Features
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
