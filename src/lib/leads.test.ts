import { describe,expect,it } from "vitest";
import { leadSchema } from "@/lib/leads";
describe("lead validation",()=>{it("accepts a valid wholesale lead",()=>{const result=leadSchema.safeParse({contactPerson:"Aman Kumar",company:"Aman Electricals",phone:"+91 9313170171",email:"",city:"Delhi",state:"Delhi",businessType:"Wholesaler",formMode:"wholesale-quote",consent:true});expect(result.success).toBe(true)});it("rejects incomplete and malformed leads",()=>{expect(leadSchema.safeParse({company:"X",phone:"abc"}).success).toBe(false)})});
