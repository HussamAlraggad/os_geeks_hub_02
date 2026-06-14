export const posts = [
  {
    slug: 'what-is-an-operating-system',
    title: 'What Is an Operating System, Really?',
    date: '2026-06-01',
    excerpt: 'A grounded look at the layer between your hardware and everything else — no jargon, no shortcuts.',
    content: `Every device you own runs one. Your laptop, your phone, your router, your smart TV, your car's infotainment system — even the microcontroller in your toothbrush. But ask most people what an operating system actually does, and you'll get a brand name back: Windows, macOS, Linux, iOS, Android.

An operating system is the permanent middleware between the physical machine and everything that runs on it. It manages three things:

**Hardware access.** Your CPU, memory, disk, network card, GPU, USB ports — the OS abstracts these into clean interfaces so applications don't need to know which specific chipset you're running. When Firefox writes a file to disk, it doesn't talk to the SSD controller directly; it calls a filesystem syscall, and the kernel translates that into storage commands.

**Process scheduling.** A modern CPU can look like it's running dozens of programs simultaneously, but physically it's switching between them at microsecond intervals. The OS decides who gets the next slice, for how long, and what happens when a program hangs.

**Isolation and security.** One crashed app shouldn't take down the whole machine. The OS enforces memory protection boundaries between processes and controls access to privileged operations through system calls.

That's the core. Everything else — graphical desktops, package managers, window compositors, notification daemons — is user-space infrastructure running on top of that foundation. Knowing where the kernel stops and the OS "experience" begins is the first step toward actually understanding what you're running.`,
  },
  {
    slug: 'linux-kernel-versions-explained',
    title: 'Linux Kernel Versions: What the Numbers Mean',
    date: '2026-05-28',
    excerpt: 'Mainline, LTS, stable, RC — a quick decoder for anyone who\'s ever wondered what to install.',
    content: `If you've ever looked at a Linux kernel version string and felt a flicker of confusion, you're not alone. Let's decode it.

A typical version looks like: \`6.12.7-arch1-1\`

Breaking it down:
- **6** — the major version. Changes when significant architectural, API, or feature shifts land. The jump from 5.x to 6.x in 2022 marked the addition of massive Rust-for-Linux infrastructure.
- **12** — the minor version. A new one ships roughly every 6–8 weeks. Each release contains thousands of patches: new drivers, filesystem improvements, scheduler tweaks. You track this number to know how current your kernel is.
- **7** — the patch level. Bug fixes, security backports, small regression fixes. Incremented between minor releases.
- **arch1** — distribution-specific suffix. Arch Linux builds the kernel with its own config and patches. Ubuntu, Fedora, and Debian each append their own string.
- **1** — the distribution's own sub-release of this kernel build. Incremented when the distro rebuilds the same upstream version with different options.

**Which version should you run?**

Most desktop users should run their distribution's default kernel. Distros pick an LTS (Long Term Support) or stable branch and backport security fixes. Arch and Fedora track the latest stable closely. Ubuntu LTS ships an older kernel with hardware-enablement (HWE) stacks for newer hardware.

If you're compiling your own, the general rule: run the latest **stable** branch for desktops, and an **LTS** branch for servers or production systems where predictability matters more than freshness.`,
  },
  {
    slug: 'bsd-vs-linux-differences',
    title: 'BSD vs Linux: The Differences That Matter',
    date: '2026-05-20',
    excerpt: 'They\'re both Unix-like. They both run servers. But the philosophy, licensing, and engineering culture diverge sharply.',
    content: `Ask a BSD developer why they don't use Linux, and the answer usually isn't about features. It's about engineering culture and licensing. Here's what actually separates them.

**The kernel is the whole OS.** Linux is strictly a kernel. A "Linux distribution" assembles the kernel with GNU userspace, systemd, X11/Wayland, package managers, and init systems — all independently developed projects. BSDs ship as **complete operating systems** where the kernel, C library, userland utilities, init system, and package manager are developed together in a single source tree. This is why OpenBSD's security auditing covers the entire base system, not just the kernel.

**Licensing.** The Linux kernel uses the GPLv2, which requires derivative works to be released under the same license. The BSDs use permissive licenses (BSD, ISC, MIT) that allow proprietary use without source redistribution. This is why Netflix's content delivery servers run FreeBSD — they can integrate proprietary modules without GPL obligations.

**The pf firewall.** FreeBSD and OpenBSD ship with pf (packet filter), a stateful firewall originally developed for OpenBSD that is widely considered cleaner and more readable than Linux's iptables/nftables. A pf rule like \`block in quick from 10.0.0.0/8 to any\` is a complete, readable line; the equivalent nftables ruleset requires multiple lines and explicit chains.

**ZFS.** FreeBSD has native, in-kernel ZFS support. On Linux, ZFS must be loaded as an external kernel module (OpenZFS) due to licensing incompatibilities. This means FreeBSD users get ZFS as a first-class filesystem out of the box, while Linux users are on ext4/btrfs/XFS unless they opt into the third-party module.

**The practical takeaway.** For a server or appliance where you control the full stack and want a coherent, audited base system, a BSD is a strong choice. For desktop use, broad hardware support, and the largest software ecosystem, Linux wins. Neither is "better" — they're designed for different tradeoffs.`,
  },
  {
    slug: 'first-linux-distro-guide',
    title: 'How to Pick Your First Linux Distro',
    date: '2026-05-15',
    excerpt: 'You\'ve decided to try Linux. Here\'s how to choose the right starting point without getting lost in the options.',
    content: `The hardest part about switching to Linux isn't the terminal or the lack of Photoshop — it's the paradox of choice. Hundreds of distributions exist, and the wrong first pick can make you think "Linux isn't ready" when actually you just picked the wrong distro.

**Start with your tolerance for setup.**

If you want something that works out of the box with a familiar interface: **Linux Mint**. It ships with Cinnamon, a traditional desktop that former Windows users adapt to within hours. Multimedia codecs, font rendering, and driver management are handled for you.

If you're a developer who wants modern packages and doesn't mind some configuration: **Fedora Workstation**. It's upstream of Red Hat Enterprise Linux, ships cutting-edge kernels and GNOME, and has excellent developer tooling built in.

If you want the largest community and most third-party support: **Ubuntu**. It's the default Linux for a reason — every tutorial assumes Ubuntu, every proprietary app that supports Linux ships for Ubuntu first. Not the most elegant distro, but the safest bet.

If you want to learn Linux by building your system from the ground up: **Arch Linux**. Not recommended as a first Linux, but as a second or third Linux. The Arch Wiki is the best technical documentation in the OS world, and the rolling-release model teaches you package management and system internals through daily use.

**The general rule:** Pick one of the top five on DistroWatch, use it for a month, then decide if you want something different. Your first distro is not your last distro.`,
  },
  {
    slug: 'os-geeks-hub-launch',
    title: 'os_geeks_hub: Why We Built This',
    date: '2026-06-10',
    excerpt: 'The idea behind this project and what we hope it becomes.',
    content: `Every OS enthusiast has the same experience. Someone asks "what OS should I use?" and you launch into a fifteen-minute explanation covering kernels, package managers, desktop environments, init systems, and the philosophical differences between GNU and BSD userlands. Their eyes glaze over. They install Windows.

This site is our attempt to replace that firehose with a funnel. Browse OSes by category. Read enough to make an informed choice. Then get routed straight to the official documentation or download — no clickbait, no ads, no "Top 10 Linux Distros" slideshows.

Right now we track 17 operating systems across Linux, BSD, proprietary, and alternative OS families. Each entry includes an overview, history, key features, and direct links to the source. We'll keep adding more as we research and verify the information.

This is a resource for curious people. Whether you're a sysadmin looking for your next server OS or someone who's never installed an operating system in their life, the signal is here. No gatekeeping.`,
  },
];
