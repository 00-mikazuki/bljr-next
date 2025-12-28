import { comments } from "../data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const comment = comments.find((comment) => comment.id === parseInt(id));
  return Response.json(comment || { message: "Comment not found" }, {
    status: comment ? 200 : 404,
  });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { text } = await request.json();
  const comment = comments.find((comment) => comment.id === parseInt(id));
  if (comment) {
    comment.text = text;
    return Response.json(comment);
  }
  return Response.json({ message: "Comment not found" }, { status: 404 });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = comments.findIndex((comment) => comment.id === parseInt(id));
  if (index !== -1) {
    comments.splice(index, 1);
    return Response.json({ message: "Comment deleted" }, { status: 200 });
  }
  return Response.json({ message: "Comment not found" }, { status: 404 });
}
