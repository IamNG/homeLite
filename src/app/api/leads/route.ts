import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";
import nodemailer from "nodemailer";
import { leadRow, leadSchema } from "@/lib/leads";

const recent = new Map<string, number[]>();
const duplicates = new Map<string, number>();

function auth() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !key) return null;
  return new google.auth.JWT({ email, key, scopes:["https://www.googleapis.com/auth/spreadsheets"] });
}

async function saveLead(row: unknown[]) {
  const client = auth();
  const id = process.env.GOOGLE_SPREADSHEET_ID;
  if (!client || !id) return false;
  await google.sheets({version:"v4",auth:client}).spreadsheets.values.append({ spreadsheetId:id, range:"Leads!A:AH", valueInputOption:"USER_ENTERED", requestBody:{values:[row]} });
  return true;
}

async function notify(leadId: string, input: ReturnType<typeof leadSchema.parse>) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD) return false;
  const transport = nodemailer.createTransport({ host:process.env.SMTP_HOST, port:Number(process.env.SMTP_PORT||587), secure:Number(process.env.SMTP_PORT)===465, auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASSWORD} });
  await transport.sendMail({ from:process.env.SMTP_FROM||"Homelite Website <sales@thehomelite.com>", to:process.env.LEAD_NOTIFICATION_EMAIL||"sales@thehomelite.com", replyTo:input.email||undefined, subject:`New Homelite lead: ${input.company} (${leadId})`, text:[`Lead ID: ${leadId}`,`Mode: ${input.formMode}`,`Company: ${input.company}`,`Contact: ${input.contactPerson}`,`Phone: ${input.phone}`,`Email: ${input.email}`,`Location: ${input.city}, ${input.state}`,`Business: ${input.businessType}`,`Product: ${input.productName||"General"}`,`Quantity: ${input.quantity}`,`Territory: ${input.territory}`,`Message: ${input.message}`,`Campaign: ${input.campaign}`,`Source: ${input.utmSource} / ${input.utmMedium} / ${input.utmCampaign}`].join("\n") });
  return true;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const attempts = (recent.get(ip)||[]).filter((time)=>now-time<60_000);
  if (attempts.length >= 5) return NextResponse.json({error:"Too many submissions. Please try again shortly."},{status:429});
  recent.set(ip,[...attempts,now]);
  try {
    const parsed = leadSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({error:"Please check the highlighted fields.",fields:parsed.error.flatten().fieldErrors},{status:400});
    if (parsed.data.website) return NextResponse.json({ok:true,leadId:"received"});
    const duplicateKey=`${parsed.data.phone.replace(/\D/g,"")}:${parsed.data.productSlug}:${parsed.data.formMode}`;
    if ((duplicates.get(duplicateKey)||0)>now-10*60_000) return NextResponse.json({error:"We already received this enquiry. Our team will contact you."},{status:409});
    const leadId=`HL-${new Date().toISOString().slice(0,10).replaceAll("-","")}-${crypto.randomUUID().slice(0,8).toUpperCase()}`;
    const row=leadRow(leadId,parsed.data);
    const [saved,emailed]=await Promise.allSettled([saveLead(row),notify(leadId,parsed.data)]);
    const persisted=saved.status==="fulfilled"&&saved.value;
    const notified=emailed.status==="fulfilled"&&emailed.value;
    if (!persisted && !notified && process.env.NODE_ENV==="production") throw new Error("No lead delivery channel is configured");
    duplicates.set(duplicateKey,now);
    return NextResponse.json({ok:true,leadId});
  } catch (error) {
    console.error("Lead submission failed",error);
    return NextResponse.json({error:"We could not submit your enquiry. Please use WhatsApp or try again."},{status:500});
  }
}
