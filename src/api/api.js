// All calls to our own REST API (json-server). Run it with: npm run server
// The address comes from the .env file, so a deployed site can point somewhere else.
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

// Send a request with a JSON body and return the JSON the server sends back
async function sendJSON(path, method, body) {
  const response = await fetch(API_URL + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!response.ok) {
    throw new Error(`Server replied with error ${response.status}`)
  }
  return response.json()
}

// ---- Leave & certificate requests ----
export const addRequest = (request) => sendJSON('/requests', 'POST', request) // Create
export const updateRequest = (id, changes) => sendJSON(`/requests/${id}`, 'PATCH', changes) // Update
export const deleteRequest = (id) => sendJSON(`/requests/${id}`, 'DELETE') // Delete

// ---- Hostel tickets ----
export const addTicket = (ticket) => sendJSON('/tickets', 'POST', ticket)

// Reading lists (GET) is done with the useFetch hook, e.g. useFetch(`${API_URL}/requests`)
