import express, { Request, Response, NextFunction } from "express";
import { CreateUserRequest, CreateUserResponse, UserDTO } from "../../shared/types/user";

const app = express();
app.use(express.json());

// Health BEFORE auth
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ ok: true });
});

const PORT = Number(process.env.PORT ?? 4000);
const SHARED_SECRET = process.env.SHARED_SECRET;

// Auth for everything else
app.use((req: Request, res: Response, next: NextFunction) => {
  const hdr = req.header("x-internal-secret");
  if (!SHARED_SECRET || hdr !== SHARED_SECRET) {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
});

// Example route
app.get("/hello", (_req: Request, res: Response) => {
  res.json({ msg: "Hello from private API", ts: new Date().toISOString() });
});

app.post("/echo", (req: Request, res: Response) => {
  // req.body is 'any' by default from express.json(); annotate if you want stricter typing
  res.json({ you_sent: req.body, ts: new Date().toISOString() });
});

app.post("/users", (req, res) => {
  const body: CreateUserRequest = req.body;

  const newUser: UserDTO = {
    id: "123",
    name: body.name,
  };

  const response: CreateUserResponse = newUser;
  res.json(response);
});

app.listen(PORT, () => {
  console.log(`Private API listening on :${PORT}`);
});
