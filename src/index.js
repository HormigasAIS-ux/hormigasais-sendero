export default {
  async fetch(request) {
    const url = new URL(request.url);
    const routes = {
      "/ant/avatar": "https://github.com/Thrumanshow/hormigas-avatar-lbh",
      "/ant/lounge": "https://ai.lounge.ai/@thrumanshow",
      "/ant/showcase": "https://github.com/HormigasAIS-ux/hormigas-avatar-lbh-showcase",
    };
    const destino = routes[url.pathname];
    if (destino) {
      return Response.redirect(destino, 302);
    }
    return new Response("No encontrado", { status: 404 });
  },
};
