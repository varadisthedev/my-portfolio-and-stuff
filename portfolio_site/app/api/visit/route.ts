import "server-only";
import connectToMongo from "@/lib/connectToMongo";
import Visitor from "@/models/Visitor";

export async function GET() {
  try {
    await connectToMongo();

    const updatedDoc = await Visitor.findOneAndUpdate(
      { name: "main" },
      { $inc: { count: 1 } },
      { upsert: true, new: true },
    );

    return Response.json({
      count: updatedDoc?.count ?? 0,
    });
  } catch (error) {
    console.error("GET /api/visit failed:", error);
    return Response.json(
      { error: "Unable to load visitor count" },
      { status: 500 },
    );
  }
}

