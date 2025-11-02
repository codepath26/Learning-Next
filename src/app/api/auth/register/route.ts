import connectToDb from "@/lib/dbConnect";
import UserModel from "@/model/user";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  await connectToDb();
  try {
    const userdata = await request.json();
    console.log(userdata);
    const { username, email, password } = userdata;

    const ExistingUser = await UserModel.findOne({ email });
    if (ExistingUser) {
      return Response.json(
        {
          success: false,
          message: "User already exist with this email",
        },
        { status: 400 }
      );
    } else {
      const hashPassword = await bcrypt.hash(password, 10);
      await UserModel.create({
        username,
        email,
        password: hashPassword,
        todos: [],
      });
      return Response.json(
        {
          success: true,
          message: "user registed successfully",
        },
        {
          status: 201,
        }
      );
    }
  } catch (err) {
    console.log("Error registering user", err);
    return Response.json(
      { success: false, message: "Error registering user!" },
      { status: 500 }
    );
  }
}
