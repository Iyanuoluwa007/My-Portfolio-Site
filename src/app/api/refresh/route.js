// Refreshes the home page at 12am UK time.
//
// Vercel cron schedules are in UTC, so vercel.json calls this at both 23:00
// and 00:00 UTC. Only the call that lands in the midnight hour in the UK does
// anything, which covers winter (GMT) and summer (BST) time. The same check
// keeps the public URL harmless: at any other hour it does nothing.
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

const ukHour = () =>
  Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/London",
      hour: "2-digit",
      hourCycle: "h23",
    }).format(new Date())
  );

export function GET() {
  const refreshed = ukHour() === 0;
  if (refreshed) revalidatePath("/");
  return Response.json({ refreshed });
}
