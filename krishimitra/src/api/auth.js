// Login with email and password
export async function login(credentials) {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: credentials.email, password: credentials.password }),
  });
  // Try to parse JSON response body for details
  let json;
  try {
    json = await res.json();
  } catch {
    json = null;
  }
  if (res.ok && json?.data) {
    return json.data; // contains token, refreshToken, and user
  }
  // Try to extract meaningful error message from possible Spring validation errors
  let error = 'Login failed';
  if (json?.message) error = json.message;
  if (json?.errors && Array.isArray(json.errors)) {
    error = json.errors.map((e) => e.defaultMessage || e.message || JSON.stringify(e)).join('; ');
  }
  throw new Error(error);
}

// Register a new user
export async function signup(payload) {
  // payload can include email, password, name, village, phone, role
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: payload.email,
      password: payload.password,
      name: payload.name,
      village: payload.village,
      phone: payload.phone,
      role: payload.role,
    }),
  });
  let json;
  try {
    json = await res.json();
  } catch {
    json = null;
  }
  if (res.ok && json?.data) {
    return json.data;
  }
  let error = 'Signup failed';
  if (json?.message) error = json.message;
  if (json?.errors && Array.isArray(json.errors)) {
    error = json.errors.map((e) => e.defaultMessage || e.message || JSON.stringify(e)).join('; ');
  }
  throw new Error(error);
}
