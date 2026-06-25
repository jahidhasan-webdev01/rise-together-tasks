import { z } from "zod";

// Define the Football Player schema
const PlayerSchema = z.object({
    name: z.string().min(3).max(20),
    age: z.number().max(50, "You are too old to play"),
    email: z.email().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalide email address"),
    password: z.string().min(6, "Password must be at least 6 chars"),
    confirmPassword: z.string(),
    jerseyNumber: z.number(),
    position: z.enum(["Goalkeeper", "Defender", "Midfielder", "Forward"]),
    club: z.string(),
    hasWonWorldCup: z.boolean(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Password is not match!"
})

// Infer the TypeScript type
type TPlayer = z.infer<typeof PlayerSchema>;

// Create object
const leomessi: TPlayer = {
    name: "Lionel Messi",
    age: 39,
    email: "leomessi.10@yahoo.com",
    password: "goat10",
    confirmPassword: "goat10",
    jerseyNumber: 10,
    position: "Midfielder",
    club: "Inter Miami",
    hasWonWorldCup: true
};

const result = PlayerSchema.safeParse(leomessi);
console.log(result);