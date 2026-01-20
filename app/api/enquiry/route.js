import enquiryModel from "../../../models/enquiryModel";
import connectMongoDB from "../../../utils/connectMongoDB";

export async function POST(req) {
  try {
    const {name,email,message} = await req.json();
    const enquiry = {name,email,message};
    await connectMongoDB();
    await enquiryModel.create(enquiry)
    return Response.json({message : "Enquiry has been sent!!"})
  } catch (error) {
    return Response.json({message :error._message})
  }
  
} 