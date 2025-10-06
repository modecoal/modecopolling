import React, { useState } from "react";

export default function Site() {
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(null);

  const pledge = `I don't talk to pollsters. I vote.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pledge);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-neutral-800/60 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#home" className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-emerald-400/15 ring-1 ring-emerald-400/40 grid place-content-center">
                <span className="text-emerald-300 text-lg">🗳️</span>
              </div>
              <div className="font-bold tracking-tight">
                I Don't Talk To Pollsters
              </div>
            </a>
            <nav className="hidden md:flex items-center gap-6 text-sm text-neutral-300">
              <a href="#about" className="hover:text-white">About</a>
              <a href="#pledge" className="hover:text-white">The Pledge</a>
              <a href="#join" className="hover:text-white">Join</a>
              <a href="#press" className="hover:text-white">Press Kit</a>
              <a href="#contact" className="hover:text-white">Contact</a>
              <a
                href="#join"
                className="rounded-xl bg-emerald-400/20 px-4 py-2 font-medium text-emerald-200 ring-1 ring-emerald-400/40 hover:bg-emerald-400/30"
              >
                Join the Movement
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-clip">
        <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden>
          <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight tracking-tight">
                We don't talk to pollsters.
                <br />
                <span className="text-emerald-300">We show up and vote.</span>
              </h1>
              <p className="mt-5 max-w-xl text-neutral-300">
                <strong>I Don't Talk To Pollsters</strong> is a simple idea with oversized impact:
                stop feeding noisy polls, focus on turnout, build a silent majority that acts.
              </p>
              <p className="mt-3 text-emerald-400 font-semibold">
                An SMS-Only Polling Company. We'll Never Call You!
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#pledge"
                  className="rounded-xl bg-white px-5 py-3 font-semibold text-neutral-900 hover:bg-neutral-200"
                >
                  Take the Pledge
                </a>
                <a
                  href="#join"
                  className="rounded-xl border border-neutral-700 px-5 py-3 font-semibold text-white hover:border-neutral-500"
                >
                  Join the Newsletter
                </a>
              </div>
              <div className="mt-6 text-xs uppercase tracking-widest text-neutral-400">
                idonttalktopollsters.com
              </div>
            </div>
            <div className="lg:justify-self-end">
              <div className="relative">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-emerald-500/20 to-sky-500/20 blur-2xl" />
                <div className="relative rounded-3xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl">
                  <div className="flex items-center gap-2 text-xs text-neutral-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span>Movement Dashboard (mock)</span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    {[
                      { label: "Pledge Signers", value: "48,372" },
                      { label: "Turnout Pledge", value: "96%" },
                      { label: "States", value: "50" },
                    ].map((k) => (
                      <div key={k.label} className="rounded-2xl bg-neutral-800/40 p-4 ring-1 ring-neutral-700">
                        <div className="text-xs text-neutral-400">{k.label}</div>
                        <div className="mt-1 text-2xl font-bold">{k.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 rounded-2xl bg-neutral-800/40 p-4 ring-1 ring-neutral-700">
                    <div className="text-xs text-neutral-400">Next Milestone</div>
                    <div className="mt-1 text-xl font-semibold">50,000 pledges by Election Day</div>
                    <div className="mt-3 h-2 w-full rounded-full bg-neutral-700">
                      <div className="h-2 w-[82%] rounded-full bg-emerald-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-neutral-900/80 bg-neutral-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">What we believe</h2>
              <p className="mt-4 text-neutral-300">
                Polls shape headlines—not reality. We believe attention should go to organizing,
                persuasion, and turnout. So we keep our opinions private, starve the horse‑race,
                and put our energy into real‑world action.
              </p>
            </div>
            <div className="space-y-4">
              {[
                {
                  t: "Privacy first",
                  d: "You don't owe pollsters your data. Keep your views to yourself and your ballot.",
                },
                {
                  t: "Action over optics",
                  d: "Votes beat vibes. We trade performative arguments for concrete outcomes.",
                },
                {
                  t: "Community",
                  d: "Neighbors > Narratives. Help friends register, get to the polls, and be counted.",
                },
              ].map((item) => (
                <div key={item.t} className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5">
                  <div className="text-lg font-semibold">{item.t}</div>
                  <div className="mt-1 text-neutral-300">{item.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pledge */}
      <section id="pledge" className="border-t border-neutral-900/80 bg-neutral-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl sm:text-3xl font-bold">Take the Pledge</h2>
          <p className="mt-3 max-w-2xl text-neutral-300">
            Join thousands who choose signal over noise. Keep your views private—and make them count where it matters most.
          </p>

          <div className="mt-6 rounded-3xl border border-neutral-800 bg-neutral-900 p-6">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5">
              <p className="text-xl font-semibold">{pledge}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button onClick={handleCopy} className="rounded-xl bg-emerald-400 px-4 py-2 font-semibold text-neutral-900 hover:bg-emerald-300">
                {copied ? "Copied!" : "Copy Pledge"}
              </button>
              <a href="#join" className="rounded-xl border border-neutral-700 px-4 py-2 font-semibold hover:border-neutral-500">
                Add your name
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { k: "Register friends", v: "Share resources and deadlines in your state." },
              { k: "Make a plan", v: "Vote early if you can. Arrange a ride if needed." },
              { k: "Ignore the noise", v: "Don’t feed bad polling with good attention." },
            ].map((s) => (
              <div key={s.k} className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5">
                <div className="text-sm uppercase tracking-widest text-neutral-400">{s.k}</div>
                <div className="mt-1 text-lg font-semibold">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join / Newsletter */}
      <section id="join" className="border-t border-neutral-900/80 bg-neutral-950">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl sm:text-3xl font-bold">Join the movement</h2>
          <p className="mt-3 text-neutral-300">
            Get updates, turnout tools, and organizing tactics. No polling. No spam.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
              <input
                type="email"
                required
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <button
                type="submit"
                className="rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-neutral-900 hover:bg-emerald-300"
              >
                Join
              </button>
              <p className="col-span-full text-xs text-neutral-500">
                By joining, you agree to receive emails from I Don't Talk To Pollsters. Unsubscribe any time.
              </p>
            </form>
          ) : (
            <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-emerald-200">
              Thanks! You're on the list. We'll be in touch soon with tools you can use.
            </div>
          )}
        </div>
      </section>

      {/* Press Kit */}
      <section id="press" className="border-t border-neutral-900/80 bg-neutral-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold">Press / Partners</h2>
              <p className="mt-3 text-neutral-300">
                Use these assets to mention or collaborate with the movement. Attribution: “I Don't Talk To Pollsters”.
              </p>
              <ul className="mt-6 space-y-3 text-neutral-300">
                <li>
                  <a className="underline underline-offset-4 hover:text-white" href="#">
                    Logo (SVG)
                  </a>
                </li>
                <li>
                  <a className="underline underline-offset-4 hover:text-white" href="#">
                    Brand Guide (PDF)
                  </a>
                </li>
                <li>
                  <a className="underline underline-offset-4 hover:text-white" href="#">
                    One‑pager (PDF)
                  </a>
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-6">
              <div className="text-sm text-neutral-400">Boilerplate</div>
              <p className="mt-2 text-neutral-200">
                <strong>I Don't Talk To Pollsters</strong> is a privacy‑first civic movement encouraging voters to
                ignore polling requests and focus on real turnout. We believe action beats analysis and
                that elections are decided by ballots, not surveys.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-neutral-900/80 bg-neutral-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl sm:text-3xl font-bold">FAQ</h2>
          <div className="mt-6 divide-y divide-neutral-800 rounded-2xl border border-neutral-800">
            {[
              {
                q: "Is this partisan?",
                a: "No. Anyone who values privacy and real‑world turnout is welcome.",
              },
              {
                q: "Do you discourage polling entirely?",
                a: "We discourage feeding low‑quality polls and phone banks. We encourage action and credible research methods that respect consent and privacy.",
              },
              {
                q: "How can I help today?",
                a: "Take the pledge, invite three friends to register, and make a plan to vote early if available in your state.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group px-6 py-5 open:bg-neutral-900/50"
                open={openFAQ === item.q}
                onClick={(e) => {
                  e.preventDefault();
                  setOpenFAQ((prev) => (prev === item.q ? null : item.q));
                }}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold">
                  <span>{item.q}</span>
                  <span className="text-neutral-500 group-open:rotate-180 transition-transform">⌃</span>
                </summary>
                {openFAQ === item.q && (
                  <p className="mt-3 text-neutral-300">{item.a}</p>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-neutral-900/80 bg-neutral-950">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl sm:text-3xl font-bold">Contact</h2>
          <p className="mt-3 text-neutral-300">
            Media, partnerships, volunteering—reach out below. For security, avoid sending sensitive information.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <a href="mailto:hello@idonttalktopollsters.com" className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5 hover:border-neutral-600">
              <div className="text-sm uppercase tracking-widest text-neutral-400">Email</div>
              <div className="mt-1 text-lg font-semibold">hello@idonttalktopollsters.com</div>
            </a>
            <a href="#" className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5 hover:border-neutral-600">
              <div className="text-sm uppercase tracking-widest text-neutral-400">X / Twitter</div>
              <div className="mt-1 text-lg font-semibold">@NoPollsterTalk</div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-900/80 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-neutral-400">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>© {new Date().getFullYear()} I Don't Talk To Pollsters</div>
            <div className="flex flex-wrap gap-4">
              <a href="#privacy" className="hover:text-neutral-200">Privacy</a>
              <a href="#terms" className="hover:text-neutral-200">Terms</a>
              <a href="#press" className="hover:text-neutral-200">Press</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
