const API_BASE = "http://127.0.0.1:8000";

export async function loginUser(data) {
    const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    return res.json();
}

export async function uploadResume(file, token) {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(`${API_BASE}/resume/analyze`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`
        },
        body: formData
    });

    return res.json();
}

export async function getDashboard(token) {
    const res = await fetch(`${API_BASE}/dashboard/summary`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return res.json();
}
