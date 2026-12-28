import { z } from "zod";
import { SCENES } from "@/components/scene/scenes";

/** Rows of UserActivity that hold personal details and photos, not things that the learner did. */
export const PROFILE_TYPES = [
  "profile",
  "photo_avatar",
  "photo_cover",
  "league",
  "invite",
  "friend",
  "reminders",
  "certificate",
];

/** What a learner can tell about themselves. Only they see it. */
const line = (max: number) => z.string().trim().max(max).default("");

export const profileSchema = z.object({
  name: z.string().trim().min(2).max(40),
  about: line(300),
  goal: line(120),
  city: line(60),
  /** Kept as + and digits */
  phone: z
    .string()
    .max(30)
    .default("")
    .transform((value) => value.replace(/[\s()-]/g, ""))
    .refine((value) => value === "" || /^\+?\d{7,15}$/.test(value)),
  /** Kept without @ */
  telegram: z
    .string()
    .max(80)
    .default("")
    .transform((value) => value.trim().replace(/^(https?:\/\/)?(t\.me\/)?@?/i, ""))
    .refine((value) => value === "" || /^[a-zA-Z]\w{3,31}$/.test(value)),
});

export const coverSchema = z.enum([...SCENES, "photo"]);
export type Cover = z.infer<typeof coverSchema>;

export type ProfileInfo = Omit<z.infer<typeof profileSchema>, "name">;
export type Profile = ProfileInfo & {
  name: string;
  image: string | null;
  /** When the account was made, ISO */
  since: string;
  cover: Cover;
  /** Address of the learner's own cover photo */
  coverPhoto: string | null;
};

export const EMPTY_INFO: ProfileInfo = { about: "", goal: "", city: "", phone: "", telegram: "" };

/** The largest picture that we keep, in bytes. The browser makes pictures much smaller than this. */
export const PHOTO_LIMIT = { avatar: 150_000, cover: 400_000 } as const;
export type PhotoKind = keyof typeof PHOTO_LIMIT;
