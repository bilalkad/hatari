import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/apply — Apply to Work Abroad form submission.
 * TODO: send confirmation email, store in CRM (Pipedrive, HubSpot, or custom).
 */
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Log to console (for dev; replace with email + CRM in production).
    console.log("[api/apply] Received application:");
    formData.forEach((v, k) => {
      if (k !== "cvUpload") {
        console.log(`  ${k}: ${v}`);
      } else {
        console.log(`  ${k}: [File] ${(v as File).name}`);
      }
    });

    // TODO: Send confirmation email to applicant
    // TODO: Store in CRM with full details
    // TODO: Alert operations team

    return NextResponse.json(
      { success: true, message: "Application received" },
      { status: 200 }
    );
  } catch (e) {
    console.error("[api/apply] Error:", e);
    return NextResponse.json(
      { error: "Submission failed" },
      { status: 500 }
    );
  }
}
