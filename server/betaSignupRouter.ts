import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { createBetaSignup, getAllBetaSignups } from "./db";
import { TRPCError } from "@trpc/server";

const betaSignupInputSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  webBrowser: z.string().min(1, "Web browser is required"),
  roles: z.array(z.string()).min(1, "At least one role is required"),
  industries: z.array(z.string()).min(1, "At least one industry is required"),
  howHeard: z.string().optional(),
  agreedToTest: z.boolean(),
});

export const betaSignupRouter = router({
  /**
   * Public procedure to submit a beta signup
   */
  submit: publicProcedure
    .input(betaSignupInputSchema)
    .mutation(async ({ input }) => {
      if (!input.agreedToTest) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "You must agree to test and give feedback",
        });
      }

      const signup = await createBetaSignup({
        firstName: input.firstName,
        lastName: input.lastName,
        email: input.email,
        webBrowser: input.webBrowser,
        roles: JSON.stringify(input.roles),
        industries: JSON.stringify(input.industries),
        howHeard: input.howHeard || null,
        agreedToTest: input.agreedToTest ? 1 : 0,
      });

      return { success: true, id: signup.id };
    }),

  /**
   * Protected procedure to list all signups (admin only)
   */
  list: protectedProcedure.query(async () => {
    const signups = await getAllBetaSignups();
    
    return signups.map(signup => ({
      ...signup,
      roles: JSON.parse(signup.roles) as string[],
      industries: JSON.parse(signup.industries) as string[],
      agreedToTest: signup.agreedToTest === 1,
    }));
  }),

  /**
   * Protected procedure to export signups as CSV (admin only)
   */
  exportCsv: protectedProcedure.query(async () => {
    const signups = await getAllBetaSignups();
    
    // CSV header
    const header = "ID,First Name,Last Name,Email,Web Browser,Roles,Industries,How Heard,Agreed To Test,Created At";
    
    // CSV rows
    const rows = signups.map(signup => {
      const roles = JSON.parse(signup.roles) as string[];
      const industries = JSON.parse(signup.industries) as string[];
      
      return [
        signup.id,
        `"${signup.firstName}"`,
        `"${signup.lastName}"`,
        `"${signup.email}"`,
        `"${signup.webBrowser}"`,
        `"${roles.join(", ")}"`,
        `"${industries.join(", ")}"`,
        `"${signup.howHeard || ""}"`,
        signup.agreedToTest === 1 ? "Yes" : "No",
        signup.createdAt.toISOString(),
      ].join(",");
    });
    
    return {
      csv: [header, ...rows].join("\n"),
      filename: `beta-signups-${new Date().toISOString().split('T')[0]}.csv`,
    };
  }),
});
