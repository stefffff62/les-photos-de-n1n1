// supabase/functions/get_signed_urls/index.ts

import { serve } from "https://deno.land/std@0.203.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// ⚠️ ENV VARS (renommées chez toi)
const SUPABASE_URL = Deno.env.get("SB_URL")!;
const SERVICE_ROLE_KEY = Deno.env.get("SB_SERVICE_ROLE_KEY")!;

// ⚠️ NOM EXACT DU BUCKET
const BUCKET = "session-photos";

// Durée des URLs signées
const URL_EXPIRES = 60 * 5;

// --- Fonction auxiliaire --- //
function extractStoragePath(url: string) {
  if (!url.includes("/object/public/")) return url;

  const idx = url.indexOf("/object/public/");
  return url.slice(idx + "/object/public/".length);
}

// --- Serveur Edge --- //
serve(async (req) => {
  try {
    const url = new URL(req.url);

    const sessionId = url.searchParams.get("sessionId");
    const shareToken = url.searchParams.get("share_token");

    if (!sessionId) {
      return new Response(JSON.stringify({ error: "Missing: sessionId" }), {
        status: 400,
      });
    }

    const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // 1) Vérifie que la session existe
    const { data: session, error: sessionErr } = await supabase
      .from("sessions")
      .select("id, share_token")
      .eq("id", sessionId)
      .single();

    if (sessionErr || !session) {
      return new Response(JSON.stringify({ error: "Session not found" }), {
        status: 404,
      });
    }

    // 2) Vérifie le share_token si nécessaire
    if (session.share_token) {
      if (!shareToken || shareToken !== session.share_token) {
        return new Response(JSON.stringify({ error: "Invalid token" }), {
          status: 403,
        });
      }
    }

    // 3) Récupération des photos
    const { data: photos, error: photosErr } = await supabase
      .from("photos")
      .select("id, image_url, file_name")
      .eq("session_id", sessionId);

    if (photosErr) {
      return new Response(JSON.stringify({ error: photosErr.message }), {
        status: 500,
      });
    }

    const signedUrls = [];

    // 4) Génération URLs signées
    for (const p of photos || []) {
      const path = extractStoragePath(p.image_url);

      const { data, error } = await supabase.storage
        .from(BUCKET)
        .createSignedUrl(path, URL_EXPIRES);

      if (error) {
        console.error("Signed URL error:", path, error);
        continue;
      }

      signedUrls.push({
        id: p.id,
        file: p.file_name || `${p.id}.jpg`,
        url: data.signedUrl,
      });
    }

    // OK
    return new Response(JSON.stringify({ urls: signedUrls }), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });

  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
    });
  }
});

