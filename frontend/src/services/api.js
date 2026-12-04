const BASE = 'http://localhost:4000/api/tasks';

async function handle(res) {
  if (!res.ok) {
    let msg = 'request failed';
    try {
      const data = await res.json();
      if (data && data.message) msg = data.message;
    } catch (e) {
      console.log('no error body', e);
    }
    throw new Error(msg);
  }

  if (res.status === 204) return null;
  return res.json();
}

export async function getTasks() {
  const res = await fetch(BASE);
  return handle(res);
}

export async function createTask(body) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return handle(res);
}

export async function updateTask(id, body) {
  const res = await fetch(BASE + '/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return handle(res);
}

export async function deleteTask(id) {
  const res = await fetch(BASE + '/' + id, { method: 'DELETE' });
  return handle(res);
}

export async function toggleTask(id) {
  const res = await fetch(BASE + '/' + id + '/toggle', { method: 'PATCH' });
  return handle(res);
}
