import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = createClient();

    // Safe, non-destructive connection test
    const { data: authData, error: authError } = await supabase.auth.getSession();

    if (authError) {
      return NextResponse.json(
        {
          status: "warning",
          connected: false,
          message: `Supabase reachable but auth check reported: ${authError.message}`,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        status: "ok",
        connected: true,
        sessionActive: !!authData.session,
        message: "Successfully initialized Supabase client and verified session status.",
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Unknown error during Supabase connection test.";
    return NextResponse.json(
      {
        status: "error",
        connected: false,
        message: errorMsg,
      },
      { status: 500 }
    );
  }
}
