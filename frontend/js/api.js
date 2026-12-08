const API = {
  async request(url, options = {}) {
    const response = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Ошибка сервера");
    return data;
  },
  createLobby(name) {
    return this.request("/api/lobbies", { method: "POST", body: JSON.stringify({ name }) });
  },
  joinLobby(code, name) {
    return this.request(`/api/lobbies/${encodeURIComponent(code)}/join`, {
      method: "POST", body: JSON.stringify({ name })
    });
  },
  leaveLobby(code, playerId) {
    return this.request(`/api/lobbies/${encodeURIComponent(code)}/leave`, {
      method: "POST", body: JSON.stringify({ playerId })
    });
  },
  getMap() {
    return this.request("/api/maps/default");
  },
  createSingle(name) {
    return this.request("/api/games/single", { method: "POST", body: JSON.stringify({ name }) });
  }
};
