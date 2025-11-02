import connectToDb from "@/lib/dbConnect";
import UserModel from "@/model/user";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

export async function POST(request: Request) {
  await connectToDb();
  try {
    const userdata = await request.json();
    const { email, password } = userdata;

    const ExistingUser = await UserModel.findOne({ email });
    console.log(ExistingUser, "user");
    if (!ExistingUser) {
      return Response.json(
        {
          success: false,
          message: "User not exist",
        },
        { status: 400 }
      );
    } else {
      const isPasswordMatch = await bcrypt.compare(
        password,
        ExistingUser.password
      );
      console.log(isPasswordMatch, "passowrd match");
      if (!isPasswordMatch) {
        return Response.json(
          {
            success: false,
            message: "User not exist",
          },
          { status: 400 }
        );
      } else {
        return Response.json(
          {
            success: true,
            message: "Login successfull!",
          },
          { status: 200 }
        );
      }
    }
  } catch (err) {
    console.log("login Error", err);
    return Response.json(
      { success: false, message: "something went wrong!" },
      { status: 500 }
    );
  }
}
