import { z } from "zod";

const optional = z.string().trim().max(500).optional().default("");
export const leadSchema = z.object({
  contactPerson: z.string().trim().min(2).max(100), company: z.string().trim().min(2).max(150),
  phone: z.string().trim().regex(/^[+()\-\s\d]{8,20}$/), email: z.union([z.literal(""), z.email()]).default(""),
  city: z.string().trim().min(2).max(100), state: z.string().trim().min(2).max(100),
  businessType: z.enum(["Wholesaler","Distributor","Dealer","Retailer seeking dealership","Other business"]),
  formMode: z.enum(["wholesale-quote","product-enquiry","distributor","general"]),
  productSlug: optional, productName: optional, quantity: optional, gstin: optional, territory: optional,
  experience: optional, message: optional, landingPage: optional, campaign: optional, referrer: optional,
  utmSource: optional, utmMedium: optional, utmCampaign: optional, utmId: optional, utmContent: optional, utmTerm: optional,
  gclid: optional, fbclid: optional, consent: z.boolean().default(false), website: optional,
});

export type LeadInput = z.infer<typeof leadSchema>;

export function leadRow(leadId: string, input: LeadInput) {
  return [leadId,new Date().toISOString(),"New","","","",input.contactPerson,input.company,input.phone,input.email,input.city,input.state,input.businessType,input.formMode,input.productSlug,input.productName,input.quantity,input.gstin,input.territory,input.experience,input.message,input.landingPage,input.campaign,input.referrer,input.utmSource,input.utmMedium,input.utmCampaign,input.utmId,input.utmContent,input.utmTerm,input.gclid,input.fbclid,input.consent,"" ];
}
