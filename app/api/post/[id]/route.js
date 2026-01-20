import postModel from "../../../../models/postModel";
import connectMongoDB from "../../../../utils/connectMongoDB";

export async function GET(req, {params}) {
  const {id} = await params;
  try {
    
    await connectMongoDB();
    const postData = await postModel.findById(id);
    return Response.json(postData)
  } catch (error) {
    
    return Response.json({message :error.message})
  }
  
} 