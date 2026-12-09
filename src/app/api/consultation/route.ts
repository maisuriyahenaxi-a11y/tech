import { NextResponse } from "next/server";

interface ConsultationPayload {
  fullName?: string;
  businessEmail?: string;
  companyName?: string;
  jobTitle?: string;
  country?: string;
  industry?: string;
  areaOfInterest?: string;
  projectRequirements?: string;
  expectedTimeline?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ConsultationPayload;

    const fullName = body.fullName?.trim() ?? "";
    const businessEmail = body.businessEmail?.trim() ?? "";
    const companyName = body.companyName?.trim() ?? "";
    const jobTitle = body.jobTitle?.trim() ?? "";
    const country = body.country?.trim() ?? "";
    const industry = body.industry?.trim() ?? "";
    const areaOfInterest = body.areaOfInterest?.trim() ?? "";
    const projectRequirements = body.projectRequirements?.trim() ?? "";
    const expectedTimeline = body.expectedTimeline?.trim() ?? "";

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) fieldErrors.fullName = "Please enter your full name.";
    if (!EMAIL_REGEX.test(businessEmail))
      fieldErrors.businessEmail = "Please enter a valid business email address.";
    if (companyName.length < 2)
      fieldErrors.companyName = "Please enter your company name.";
    if (jobTitle.length < 2) fieldErrors.jobTitle = "Please enter your job title.";
    if (!country) fieldErrors.country = "Please select a country or region.";
    if (!industry) fieldErrors.industry = "Please select an industry.";
    if (!areaOfInterest)
      fieldErrors.areaOfInterest = "Please select an area of interest.";
    if (projectRequirements.length < 10)
      fieldErrors.projectRequirements =
        "Please provide at least 10 characters describing your project requirements.";
    if (!expectedTimeline)
      fieldErrors.expectedTimeline = "Please select an expected timeline.";

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please correct the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `TM-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: {
          fullName,
          businessEmail,
          companyName,
          industry,
          areaOfInterest,
          expectedTimeline,
        },
        message:
          "Your consultation request was validated and recorded by the Tech Mahindra portal endpoint.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to parse consultation request payload.",
      },
      { status: 400 }
    );
  }
}
