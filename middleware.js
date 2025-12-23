
import { auth, clerkMiddleware ,createRouteMatcher} from "@clerk/nextjs/server";


const isProtectedRoute = createRouteMatcher([ 
  "/dashboard",
  "/account",
  "/transactions",
 ])
export default clerkMiddleware(async(auth, req) => {
  const { userId } = await auth();
  if (isProtectedRoute(req) && !userId) {
    const{redirectToSignIn} = await auth();
    return redirectToSignIn();
  }});

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
