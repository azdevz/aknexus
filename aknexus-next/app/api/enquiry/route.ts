import { z } from "zod";
import { sendSubmissionEmail } from "@/lib/submission-email";
import { ENQUIRY_OPTIONS } from "@/data/retainer";

const oneOf = (values: string[]) => z.string().refine((v) => values.includes(v));
const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

const enquiry = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.email().max(254),
  company: z.string().trim().min(1).max(300),
  companyType: oneOf(ENQUIRY_OPTIONS.companyTypes),
  location: z.string().trim().min(1).max(200),
  services: z.array(oneOf(ENQUIRY_OPTIONS.services)).min(1).max(ENQUIRY_OPTIONS.services.length),
  weeklyHours: oneOf(ENQUIRY_OPTIONS.weeklyHours),
  plan: z.union([oneOf(ENQUIRY_OPTIONS.plans), z.literal("")]).optional().default(""),
  tools: optionalText(500),
  timeframe: oneOf(ENQUIRY_OPTIONS.timeframes),
  details: z.string().trim().min(1).max(10000),
});

export async function POST(request: Request) {
  const result = enquiry.safeParse(await request.json().catch(() => null));
  if (!result.success) {
    return Response.json({ error: "Please complete the required fields." }, { status: 400 });
  }

  const d = result.data;
  try {
    await sendSubmissionEmail(
      `AK Nexus enquiry — ${d.company}`,
      d.email,
      [
        `Name: ${d.name}`,
        `Email: ${d.email}`,
        `Company / website: ${d.company}`,
        `Company type: ${d.companyType}`,
        `Country & timezone: ${d.location}`,
        `Services: ${[...new Set(d.services)].join(", ")}`,
        `Estimated weekly hours: ${d.weeklyHours}`,
        `Preferred plan: ${d.plan || "Not specified"}`,
        `Current tools: ${d.tools || "Not specified"}`,
        `Start timeframe: ${d.timeframe}`,
        "",
        d.details,
      ].join("\n"),
    );
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "We could not send your enquiry. Please email us directly." }, { status: 502 });
  }
}
