import { describe,expect,it } from "vitest";
import { fallbackProducts } from "@/data/catalog";
import { parseProduct } from "@/lib/catalog";
describe("catalogue",()=>{it("contains all 39 unique products",()=>{expect(fallbackProducts).toHaveLength(39);expect(new Set(fallbackProducts.map(p=>p.slug)).size).toBe(39)});it("hides unpublished or invalid rows",()=>{expect(parseProduct({published:false,slug:"hidden",name:"Hidden",category:"x",image:"/x"})).toBeNull();expect(parseProduct({published:true,name:"Missing slug"})).toBeNull()});it("removes blank specs",()=>{const p=parseProduct({published:true,id:"1",slug:"test",name:"Test",category:"fans",image:"/test.webp",specs:"Speed::400 RPM|Power::|::blank"});expect(p?.specs).toEqual([{label:"Speed",value:"400 RPM"}])})});
