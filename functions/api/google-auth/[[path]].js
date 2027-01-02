/* Dedicated Google sign-in adapter. No secrets. */
const ORIGIN = "https://easymedicalink.sastoukadigital.com";
const PREFIX = "/api/google-auth";
const ALLOWED = {
  [PREFIX+"/v1/start"]: ["POST"],
  [PREFIX+"/v1/finish"]: ["POST"],
  [PREFIX+"/authorize"]: ["GET","POST"],
  [PREFIX+"/oauth/callback"]: ["GET"],
  [PREFIX+"/done"]: ["GET"]
};
export async function onRequest(context) {
  const request = context.request;
  const url = new URL(request.url);
  if (url.origin !== ORIGIN || !ALLOWED[url.pathname]?.includes(request.method)
      || !context.env.AUTH_SERVICE) {
    return new Response("Service indisponible", {status:404,headers:{"Cache-Control":"no-store","Referrer-Policy":"no-referrer"}});
  }
  try {
    // Private service binding; never fetch a URL supplied by the caller.
    return await context.env.AUTH_SERVICE.fetch(request);
  } catch {
    return new Response("Service indisponible", {status:503,headers:{"Cache-Control":"no-store","Referrer-Policy":"no-referrer"}});
  }
}
