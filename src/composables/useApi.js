import { ref } from 'vue'

export function useApi(baseUrl) {
  const data = ref(null)
  const error = ref(null)
  const loading = ref(false)

  async function request(url, options = {}) {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
        },
        ...options,
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const result = await response.json()
      data.value = result
      return result
    } catch (err) {
      console.error(err)
      error.value = err instanceof Error ? err.message : String(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  async function getAll() {
    return request(baseUrl)
  }

  async function getOne(id) {
    return request(`${baseUrl}/${id}`)
  }

  async function update(id, payload) {
    return request(`${baseUrl}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    })
  }

  return {
    data,
    error,
    loading,
    getAll,
    getOne,
    update,
  }
}

