const BASE = "https://jsonplaceholder.typicode.com/users";

export const getUsers = async () => {
    const res = await fetch(BASE);
    if(!res.ok) throw new Error("Failed to fetch users");
    return res.json();
}

export const createUser = async (user) => {
    const res = await fetch(BASE, {
        method: 'POST',
        header: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
    });
    return res.json();
}

export const deleteUser = async (id) => {
    await fetch(`${BASE}/${id}`, {method: 'DELETE'});
    return id;
}