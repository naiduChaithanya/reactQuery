import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUsers, createUser, deleteUser } from "../api/usersApi";
import { useState } from "react";

export default function UsersPage() {
  const queryClient = useQueryClient();

  // -------- FETCH USERS --------
  const {
    data: users,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  // -------- ADD USER --------
 const addMutation = useMutation({
  mutationFn: createUser,

  onSuccess: (newUser, variables) => {
    const userToAdd = {
      id: newUser.id || Date.now(),
      name: variables.name, // 👈 comes from input
    };

    queryClient.setQueryData(["users"], (old) => {
      return old ? [userToAdd, ...old] : [userToAdd];
    });
  },
});


  // -------- DELETE USER --------
const deleteMutation = useMutation({
  mutationFn: deleteUser,

  onSuccess: (deletedId) => {
    queryClient.setQueryData(["users"], (old) =>
      old.filter((u) => u.id !== deletedId)
    );
  },
});

  const [name, setName] = useState("");

  const handleAdd = () => {
    if (!name.trim()) return;
    addMutation.mutate({ name });
    setName("");
  };

  if (isLoading) return <p>Loading users...</p>;
  if (error) return <p>Error loading users</p>;

  return (
    <div>
      <h2>Users (React Query)</h2>

      <button onClick={refetch}>Manual Refresh</button>

      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.name}
            <button onClick={() => deleteMutation.mutate(u.id)}>
              ❌
            </button>
          </li>
        ))}
      </ul>

      <input
        value={name}
        placeholder="New user"
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleAdd}>
        {addMutation.isLoading ? "Adding..." : "Add"}
      </button>
    </div>
  );
}
