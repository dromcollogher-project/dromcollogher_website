import { collection, config, fields, singleton, type Config } from "@keystatic/core";
import { uploadMediaToBlob } from "./src/lib/keystatic-blob";

const internalDestinations = [
  { label: "Homepage (top of the page)", value: "/" },
  { label: "About section", value: "#about" },
  { label: "Committee section", value: "#committee" },
  { label: "Stories section", value: "#stories" },
  { label: "Our communities section", value: "#groups" },
  { label: "Roles section", value: "#roles" },
  { label: "Resources section", value: "#resources" },
  { label: "Contact section", value: "#contact" },
  { label: "Training page", value: "/training" },
  { label: "Employee handbook file", value: "/employee-handbook.txt" },
] as const;

function linkField(label = "Link destination") {
  return fields.conditional(
    fields.select({
      label: "Where should this link go?",
      options: [
        { label: "A page or section on this website", value: "internal" },
        { label: "A story (choose it below)", value: "story" },
        { label: "Another web address or email (type it below)", value: "external" },
      ],
      defaultValue: "internal",
    }),
    {
      internal: fields.select({
        label,
        options: internalDestinations,
        defaultValue: "#about",
        description: "Pick the page or section this link opens.",
      }),
      story: fields.relationship({
        label: "Choose a story",
        collection: "stories",
        description: "This link will open the story you pick.",
      }),
      external: fields.text({
        label: "Web address or email",
        description: "Paste an address like https://example.com or an email like mailto:name@example.com",
      }),
    },
  );
}

function optionalLinkField(label = "Link destination (optional)") {
  return fields.conditional(
    fields.select({
      label: "Where should this link go?",
      options: [
        { label: "No link", value: "none" },
        { label: "A page or section on this website", value: "internal" },
        { label: "A story (choose it below)", value: "story" },
        { label: "Another web address or email (type it below)", value: "external" },
      ],
      defaultValue: "none",
    }),
    {
      none: fields.empty(),
      internal: fields.select({
        label,
        options: internalDestinations,
        defaultValue: "#about",
        description: "Pick the page or section this link opens.",
      }),
      story: fields.relationship({
        label: "Choose a story",
        collection: "stories",
        description: "This link will open the story you pick.",
      }),
      external: fields.text({
        label: "Web address or email",
        description: "Paste an address like https://example.com or an email like mailto:name@example.com",
      }),
    },
  );
}

function sectionToneField() {
  return fields.select({
    label: "Section Background",
    options: [
      { label: "Default (usual look for this section)", value: "default" },
      { label: "Soft Tint (gentle background colour)", value: "soft" },
      { label: "Dark / Accent (strong background colour)", value: "accent" },
    ],
    defaultValue: "default",
    description:
      "Leave on Default for the usual look. Soft Tint and Dark / Accent always match the website's colour scheme — pick whichever fits best.",
  });
}

export default config({
  cloud: {
    project: process.env.NEXT_PUBLIC_KEYSTATIC_CLOUD_PROJECT || "your-org/your-project",
  },
  ui: {
    brand: { name: "Dromcollogher Broadford CE Scheme" },
    navigation: {
      "Homepage text, photos & sections": ["home", "committee", "communityGroups", "roles"],
      "Stories & Resources (add, edit or remove)": ["stories", "resources"],
      "Menus & Site Colours": ["navigation", "appearance"],
    },
  },
  storage: {
    ...(process.env.NODE_ENV === "production"
      ? ({
          kind: "cloud",
        } as const)
      : ({
          kind: "local",
        } as const)),
    media: { upload: uploadMediaToBlob },
  } as unknown as Config["storage"],
  collections: {
    stories: collection({
      label: "Stories",
      slugField: "title",
      path: "src/content/stories/*",
      previewUrl: "/api/preview/start?to=/stories/{slug}",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description:
              "Give the story a clear title. The web address is made automatically from it — you never need to type one.",
            validation: { isRequired: true },
          },
        }),
        date: fields.date({
          label: "Date (optional)",
          description: "Fills in today's date automatically. Change it only if the story is about an earlier date.",
          defaultValue: { kind: "today" },
        }),
        category: fields.select({
          label: "Type of story",
          options: [
            { label: "Community", value: "Community" },
            { label: "Care", value: "Care" },
            { label: "Training", value: "Training" },
            { label: "Policy", value: "Policy" },
          ],
          defaultValue: "Community",
          description: "Pick the closest match. This shows as a small label on the story.",
        }),
        excerpt: fields.text({
          label: "Short Summary (optional)",
          multiline: true,
          description:
            "One or two sentences about the story. Leave blank and we'll use the first sentence of the story text automatically.",
        }),
        coverImage: fields.image({
          label: "Main Photo (optional)",
          directory: "public/images/stories",
          publicPath: "/images/stories/",
          description:
            "Upload a photo from your PC. Leave blank if the story has no photo — a placeholder will show instead. Any size or shape works; photos are cropped neatly on the website.",
        }),
        showOnWebsite: fields.checkbox({
          label: "Show on website",
          description: "Ticked = visitors can see this story. Untick to hide it without deleting it.",
          defaultValue: true,
        }),
        content: fields.markdoc({
          label: "Story Text",
          description: "Write the story here. Use the simple formatting buttons above — headings, bold, lists, links and photos.",
          options: {
            heading: [2, 3],
            bold: true,
            italic: true,
            strikethrough: false,
            code: false,
            codeBlock: false,
            blockquote: false,
            orderedList: true,
            unorderedList: true,
            table: false,
            link: true,
            divider: false,
            image: { directory: "public/images/stories", publicPath: "/images/stories/" },
          },
        }),
      },
    }),
    resources: collection({
      label: "Resources",
      slugField: "title",
      path: "src/content/resources/*",
      previewUrl: "/api/preview/start?to=/#resources",
      format: { data: "yaml" },
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description: "Name of this card, e.g. “Training & support”. The web address is made automatically.",
            validation: { isRequired: true },
          },
        }),
        description: fields.text({
          label: "Short description (optional)",
          multiline: true,
          description: "One sentence shown under the title on the website.",
        }),
        icon: fields.select({
          label: "Picture symbol",
          options: [
            { label: "Clipboard list", value: "clipboard" },
            { label: "Briefcase", value: "briefcase" },
            { label: "Sparkles", value: "sparkles" },
          ],
          defaultValue: "clipboard",
          description: "Pick the small picture shown on this card.",
        }),
        links: fields.array(
          fields.object({
            label: fields.text({
              label: "Button text",
              description: "Words shown on the button, e.g. “Employee handbook”.",
              validation: { isRequired: true },
            }),
            href: linkField("Link destination"),
            download: fields.checkbox({
              label: "This link downloads a file",
              description: "Tick this if clicking the button should download a document.",
            }),
          }),
          {
            label: "Buttons on this card",
            description: "Add, edit, reorder (drag) or remove buttons. Each button needs text and a destination.",
            itemLabel: (props) => props.fields.label.value || "New button",
          },
        ),
      },
    }),
  },
  singletons: {
    home: singleton({
      label: "Homepage",
      path: "src/content/home",
      previewUrl: "/api/preview/start?to=/",
      format: { data: "yaml" },
      schema: {
        heroBadge: fields.text({
          label: "Small label above the big heading (top banner)",
          description: "The little line of text at the very top of the page.",
        }),
        heroTitle: fields.text({ label: "Big heading (top banner)" }),
        heroTitleHighlight: fields.text({
          label: "Highlighted part of the big heading (top banner)",
          description: "The words shown in a different colour at the end of the big heading.",
        }),
        heroSubtitle: fields.text({
          label: "Intro text under the big heading (top banner)",
          multiline: true,
        }),
        heroPrimaryCta: fields.object(
          {
            label: fields.text({
              label: "Button text",
              description: "Words on the main button.",
              validation: { isRequired: true },
            }),
            href: linkField(),
          },
          { label: "Main button (top banner)" },
        ),
        heroSecondaryCta: fields.object(
          {
            label: fields.text({
              label: "Button text",
              description: "Words on the second button.",
              validation: { isRequired: true },
            }),
            href: linkField(),
          },
          { label: "Second button (top banner)" },
        ),
        aboutEyebrow: fields.text({
          label: "Small label above the “About” heading",
        }),
        aboutHeading: fields.text({ label: "“About” heading" }),
        aboutHeadingHighlight: fields.text({
          label: "Highlighted part of the “About” heading",
          description: "The words shown in a different colour at the end of the heading.",
        }),
        aboutLead: fields.text({
          label: "Opening sentence of the “About” text",
          multiline: true,
        }),
        aboutBody: fields.text({ label: "Rest of the “About” text", multiline: true }),
        aboutLinkLabel: fields.text({ label: "Link text (About section)" }),
        aboutLinkHref: linkField("Link destination (About section)"),
        heading: fields.text({
          label: "Stories heading",
          description: "Heading above the story cards. Leave blank to use the usual wording automatically.",
        }),
        description: fields.text({
          label: "Stories intro text",
          multiline: true,
          description: "Sentence under the stories heading. Leave blank to use the usual wording automatically.",
        }),
        featuredStories: fields.multiRelationship({
          label: "Stories to show on the homepage",
          collection: "stories",
          description:
            "Pick stories to feature, in the order you want them shown (drag to reorder). Leave empty and the newest stories will show automatically.",
        }),
        contactHeading: fields.text({ label: "“Contact” heading" }),
        contactHeadingHighlight: fields.text({
          label: "Highlighted part of the “Contact” heading",
          description: "The words shown in a different colour at the end of the heading.",
        }),
        contactIntro: fields.text({ label: "Intro text above the contact details", multiline: true }),
        blocks: fields.blocks(
          {
            richText: {
              label: "Text Section",
              itemLabel: (props) => props.fields.heading.value || "New text section",
              schema: fields.object({
                heading: fields.text({ label: "Heading (optional)" }),
                body: fields.text({ label: "Text", multiline: true }),
                tone: sectionToneField(),
              }),
            },
            imageText: {
              label: "Photo + Text",
              itemLabel: (props) => props.fields.heading.value || "New photo + text section",
              schema: fields.object({
                heading: fields.text({ label: "Heading (optional)" }),
                body: fields.text({ label: "Text", multiline: true }),
                image: fields.image({
                  label: "Photo (optional)",
                  directory: "public/images/blocks",
                  publicPath: "/images/blocks/",
                  description: "Upload a photo from your PC, or leave this empty for a text-only section.",
                }),
                imageAlt: fields.text({
                  label: "Photo description (optional)",
                  description: "Describe the photo for visitors who can't see it. Leave blank and we'll use the heading instead.",
                }),
                reversed: fields.checkbox({
                  label: "Photo on the right",
                  description: "Tick to put the photo on the right-hand side instead of the left.",
                }),
                tone: sectionToneField(),
              }),
            },
            cardGrid: {
              label: "Cards Row",
              itemLabel: (props) => props.fields.heading.value || "New cards row",
              schema: fields.object({
                heading: fields.text({ label: "Heading (optional)" }),
                cards: fields.array(
                  fields.object({
                    title: fields.text({ label: "Card title", validation: { isRequired: true } }),
                    description: fields.text({ label: "Card text (optional)", multiline: true }),
                    href: optionalLinkField(),
                  }),
                  { label: "Cards", itemLabel: (props) => props.fields.title.value || "New card" },
                ),
                tone: sectionToneField(),
              }),
            },
            ctaBanner: {
              label: "Coloured Banner with Button",
              itemLabel: (props) => props.fields.heading.value || "New coloured banner",
              schema: fields.object({
                heading: fields.text({ label: "Heading (optional)" }),
                body: fields.text({ label: "Text (optional)", multiline: true }),
                buttonLabel: fields.text({ label: "Button text (optional)" }),
                buttonHref: optionalLinkField(),
                tone: sectionToneField(),
              }),
            },
          },
          {
            label: "Extra sections on the homepage",
            description:
              "Optional extra sections shown between Resources and Contact. Add, edit, drag to reorder or remove them. The fixed sections above are edited through the fields on this page.",
          },
        ),
        seoTitle: fields.text({
          label: "Search title (optional)",
          description:
            "Advanced — leave blank and we'll use the website's usual title automatically. Only fill this in for search engines (e.g. Google).",
        }),
        seoDescription: fields.text({
          label: "Search description (optional)",
          multiline: true,
          description:
            "Advanced — leave blank and we'll use the intro text at the top of the page automatically. Only fill this in for search engines (e.g. Google).",
        }),
      },
    }),
    navigation: singleton({
      label: "Menus (top bar & footer)",
      path: "src/content/navigation",
      previewUrl: "/api/preview/start?to=/",
      format: { data: "yaml" },
      schema: {
        links: fields.array(
          fields.object({
            label: fields.text({
              label: "Menu words",
              description: "Text shown in the top menu, e.g. “About”.",
              validation: { isRequired: true },
            }),
            href: linkField(),
          }),
          {
            label: "Top menu links",
            description:
              "Main menu at the top of every page. Add, edit, drag to reorder or remove links. The logo, “Scheme” button and “Contact us” button are fixed and can't be changed here.",
            itemLabel: (props) => props.fields.label.value || "New link",
          },
        ),
        schemeLinks: fields.array(
          fields.object({
            label: fields.text({
              label: "Menu words",
              description: "Text shown in the “Scheme” menu, e.g. “Meals on Wheels”.",
              validation: { isRequired: true },
            }),
            href: linkField(),
          }),
          {
            label: "“Scheme” menu links",
            description:
              "Links inside the “Scheme” menu at the top of the page. Usually one per scheme area — pick a story for each. Add, edit, drag to reorder or remove.",
            itemLabel: (props) => props.fields.label.value || "New link",
          },
        ),
        footerLinks: fields.array(
          fields.object({
            label: fields.text({
              label: "Menu words",
              description: "Text shown in the footer (bottom of the page).",
              validation: { isRequired: true },
            }),
            href: linkField(),
          }),
          {
            label: "Footer links (bottom of the page)",
            description:
              "Optional links shown at the bottom of the page. Leave this empty to show no footer links. Add, edit, drag to reorder or remove.",
            itemLabel: (props) => props.fields.label.value || "New link",
          },
        ),
      },
    }),
    appearance: singleton({
      label: "Site Colour Scheme",
      path: "src/content/appearance",
      previewUrl: "/api/preview/start?to=/",
      format: { data: "yaml" },
      schema: {
        colourScheme: fields.select({
          label: "Colour Scheme",
          options: [
            { label: "Classic — the current look (recommended)", value: "classic" },
            { label: "Warm Neutral — soft cream and brown tones", value: "warm" },
            { label: "Sage Green — calm, natural greens", value: "sage" },
            { label: "Deep Navy — strong blue with gold highlights", value: "navy" },
            { label: "Modern Dark — easy on the eyes, dark background", value: "dark" },
          ],
          defaultValue: "classic",
          description:
            "Pick the colours for the whole website — backgrounds, cards, text and buttons all change together and stay easy to read. The editor itself (this admin area) is not affected. Use Preview to see the result before saving.",
        }),
      },
    }),
    committee: singleton({
      label: "Committee",
      path: "src/content/committee",
      previewUrl: "/api/preview/start?to=/#committee",
      format: { data: "yaml" },
      schema: {
        members: fields.array(
          fields.object({
            name: fields.text({
              label: "Name",
              description: "The person's full name.",
              validation: { isRequired: true },
            }),
            role: fields.text({
              label: "Job / role (optional)",
              description: "e.g. Chairperson, Scheme supervisor.",
            }),
            initials: fields.text({
              label: "Initials for the circle picture (optional)",
              description: "1–2 letters shown in the circle, e.g. TB for Ted Bradley.",
            }),
          }),
          {
            label: "Committee members",
            description: "Add, edit, drag to reorder or remove people.",
            itemLabel: (props) => props.fields.name.value || "New member",
          },
        ),
      },
    }),
    communityGroups: singleton({
      label: "Community Groups",
      path: "src/content/communityGroups",
      previewUrl: "/api/preview/start?to=/#groups",
      format: { data: "yaml" },
      schema: {
        groups: fields.array(
          fields.object({
            title: fields.text({
              label: "Title",
              description: "Heading of this card, e.g. “Looking after one another”.",
              validation: { isRequired: true },
            }),
            label: fields.text({
              label: "Small label (optional)",
              description: "Small line above the title, e.g. “Care & support”.",
            }),
            number: fields.text({
              label: "Number shown on the card (optional)",
              description: "e.g. 01, 02, 03.",
            }),
            icon: fields.select({
              label: "Picture symbol",
              options: [
                { label: "Heart handshake", value: "heartHandshake" },
                { label: "Sparkles", value: "sparkles" },
                { label: "House", value: "house" },
                { label: "People", value: "users" },
              ],
              defaultValue: "heartHandshake",
              description: "Pick the small picture shown on this card.",
            }),
            tone: fields.select({
              label: "Card background colour",
              options: [
                { label: "Soft green", value: "bg-secondary" },
                { label: "Soft warm cream", value: "bg-accent/45" },
                { label: "Light grey", value: "bg-muted" },
                { label: "Slightly deeper green", value: "bg-secondary/70" },
              ],
              defaultValue: "bg-secondary",
              description: "Pick the background colour for this card.",
            }),
            items: fields.array(fields.text({ label: "Item", description: "One line in the list on this card." }), {
              label: "List on this card",
              description: "Add, edit, drag to reorder or remove lines.",
              itemLabel: (props) => props.value || "New item",
            }),
          }),
          {
            label: "Community group cards",
            description: "Add, edit, drag to reorder or remove cards.",
            itemLabel: (props) =>
              props.fields.title.value
                ? `${props.fields.number.value} · ${props.fields.title.value}`
                : "New group",
          },
        ),
      },
    }),
    roles: singleton({
      label: "Roles",
      path: "src/content/roles",
      previewUrl: "/api/preview/start?to=/#roles",
      format: { data: "yaml" },
      schema: {
        roles: fields.array(
          fields.object({
            title: fields.text({
              label: "Role title",
              description: "e.g. “Environmental worker · Maintenance worker”.",
              validation: { isRequired: true },
            }),
            category: fields.text({
              label: "Small label (optional)",
              description: "e.g. “Environment & care”.",
            }),
            icon: fields.select({
              label: "Picture symbol",
              options: [
                { label: "Leaf", value: "leaf" },
                { label: "Heart handshake", value: "heartHandshake" },
                { label: "Radio", value: "radio" },
              ],
              defaultValue: "leaf",
              description: "Pick the small picture shown on this card.",
            }),
          }),
          {
            label: "Role cards",
            description: "Add, edit, drag to reorder or remove cards.",
            itemLabel: (props) => props.fields.title.value || "New role",
          },
        ),
      },
    }),
  },
});
