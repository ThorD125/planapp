// client/app/page.tsx
export const dynamic = "force-dynamic";

import { UserDTO, CreateUserRequest, CreateUserResponse } from "../../shared/types/user";

async function createUser(user: CreateUserRequest): Promise<CreateUserResponse> {
  const base = process.env.INTERNAL_API_URL!;
  const secret = process.env.SHARED_SECRET!;
  const res = await fetch(`${base}/users`, {
    method: "post",
    headers: { "Content-Type": "application/json", "x-internal-secret": secret },
    body: JSON.stringify(user),
    cache: "no-store",
  });

  return res.json();
}

export default async function Page() {
  const base = process.env.INTERNAL_API_URL!;
  const secret = process.env.SHARED_SECRET!;
  const res = await fetch(`${base}/hello`, {
    headers: { "x-internal-secret": secret },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  const data = await res.json();


  // Example usage
  const newUserRequest: CreateUserRequest = {
    name: "Alice",
  };

  const x_user: UserDTO = await createUser(newUserRequest)
    .then((user: UserDTO) => {
      console.log(user);
      return user;
    })

  return (
    <main>
      <h1>Next.js client ↔ private API (direct)</h1>
      <pre>
        {JSON.stringify(data, null, 2)}
      </pre>
      <pre>
        {JSON.stringify(x_user, null, 2)}
      </pre>
    </main>
  );
}
