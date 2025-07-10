import dbConnect from "@/lib/mongoose";
import limiter from "@/lib/rateLimiter";
import User from "@/models/User";
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      clientSecret: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user }) {
      try {
        await dbConnect();

        const existingUser = await User.findOne({ email: user.email });

        if (!existingUser) {
          // Split name from Google into first and last
          const nameParts = user.name?.split(" ") || [];
          const firstName = nameParts[0] || "Google";
          const lastName = nameParts.slice(1).join(" ") || "User";

          await User.create({
            firstName: firstName,
            lastName: lastName,
            email: user.email,
            password: "GOOGLE_AUTH", 
            isVerified: true,
            googleId: user.id,
            image: user.image || "",
            provider: "google",
          });
        }

        //save to user slice
        
        

        return true;
      } catch (err) {
        console.error("Error during Google sign-in:", err);
        return false;
      }
    },

    async session({ session, user }) {
      try {
        await dbConnect();

        const existingUser = await User.findOne({ email: session.user.email });

        if (existingUser) {
            session.user.id = existingUser._id.toString();
            session.user.firstName = existingUser.firstName;
            session.user.lastName = existingUser.lastName;
            session.user.isSeller = existingUser.isSeller;
            session.user.isAdmin = existingUser.isAdmin;
            session.user.email = existingUser.email;
        }

        return session;
      } catch (err) {
        console.error("Error fetching user during session callback:", err);
        return session;
      }
    },

  },
});

export { handler as GET, handler as POST };
