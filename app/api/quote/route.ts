import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/quote — Request a Guard quote form submission.
 * TODO: send confirmation email, store in CRM, trigger assessment workflow.
 */
export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    console.log("[api/quote] Received quote request:");
    console.log(JSON.stringify(data, null, 2));

    // TODO: Send confirmation email to requester
    // TODO: Store in CRM with full details
    // TODO: Schedule site assessment (assign to operations team)

    return NextResponse.json(
      { success: true, message: "Quote request received" },
      { status: 200 }
    );
  } catch (e) {
    console.error("[api/quote] Error:", e);
    return NextResponse.json(
      { error: "Submission failed" },
      { status: 500 }
    );
  }
}
