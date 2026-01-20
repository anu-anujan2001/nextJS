import postModel from "../../../models/postModel";
import connectMongoDB from "../../../utils/connectMongoDB";

export async function GET(req) {
  const query = req.nextUrl.searchParams.get('q')
  console.log(query)
  try {
    await connectMongoDB();
    let postData;
    if(query){
      postData = await postModel.find({
        $or:[
          {title:new RegExp(query,'i')},
          {description:new RegExp(query,'i')},
        ]
      })
    }
    else{
      postData = await postModel.find({})
    }
    
    return Response.json(postData)
  } catch (error) {
    return Response.json({message :error.message})
  }
  
}