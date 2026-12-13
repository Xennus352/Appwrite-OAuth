import { Account, type Models } from "node-appwrite";
import { createSessionClient } from "@/lib/appwrite";

export type AppwriteUser = Models.User<Models.Preferences>;

export async function getCurrentUser(): Promise<AppwriteUser | null> {
  try {
    const client = await createSessionClient();
    return await new Account(client).get();
  } catch {
    return null;
  }
}
