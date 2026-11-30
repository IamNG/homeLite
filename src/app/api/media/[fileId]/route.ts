import { NextResponse } from "next/server";
import { google } from "googleapis";

export async function GET(_request: Request, { params }: { params: Promise<{ fileId:string }> }) {
  const {fileId}=await params;
  if (!/^[a-zA-Z0-9_-]{20,}$/.test(fileId)) return new NextResponse("Invalid file",{status:400});
  const email=process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key=process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g,"\n");
  if(!email||!key) return new NextResponse("Media service is not configured",{status:503});
  try {
    const auth=new google.auth.JWT({email,key,scopes:["https://www.googleapis.com/auth/drive.readonly"]});
    const drive=google.drive({version:"v3",auth});
    const [meta,file]=await Promise.all([drive.files.get({fileId,fields:"mimeType,name"}),drive.files.get({fileId,alt:"media"},{responseType:"arraybuffer"})]);
    return new NextResponse(file.data as ArrayBuffer,{headers:{"Content-Type":meta.data.mimeType||"application/octet-stream","Cache-Control":"public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800"}});
  } catch { return new NextResponse("Media not found",{status:404}); }
}
