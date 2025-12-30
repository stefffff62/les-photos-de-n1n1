#!/bin/bash

echo "=========================================================="
echo " 🧪 SCRIPT DE TEST — LesPhotosDeN1N1"
echo "=========================================================="
echo ""
echo "Ce script va exécuter une série de tests pour vérifier :"
echo " - Connexion CLI Supabase"
echo " - Base de données et tables"
echo " - Sessions de test"
echo " - Fonction Edge get_signed_urls"
echo ""
echo "Assure-toi d'être dans la racine du projet."
echo ""

pause() {
    echo ""
    read -p "➡️   Appuie sur ENTER pour continuer..." temp
    echo ""
}

echo "1️⃣  Vérification : Supabase CLI est-il installé ?"
echo ""

if command -v supabase >/dev/null 2>&1; then
    echo "✅ Supabase CLI est installé : $(supabase --version)"
else
    echo "❌ Supabase CLI non trouvé. Installe-le avant d'utiliser ce script."
    exit 1
fi

pause


echo "2️⃣  Vérification : Le projet Supabase est-il correctement lié ?"
echo ""
supabase status
echo ""
echo "Si le projet est lié, tu dois voir ton ID Supabase."
pause


echo "3️⃣  Vérification des tables indispensables (sessions, photos)"
echo ""

SQL_CHECK=$(supabase db query "SELECT table_name FROM information_schema.tables WHERE table_schema='public'" | grep -E 'sessions|photos')

if [ -z "$SQL_CHECK" ]; then
    echo "❌ Tables manquantes."
    echo "Tu dois avoir : 'sessions' et 'photos'"
else
    echo "✅ Tables détectées :"
    echo "$SQL_CHECK"
fi

pause


echo "4️⃣  Vérification du contenu de la table sessions"
echo ""
supabase db query "SELECT * FROM sessions LIMIT 5;"
pause


echo "5️⃣  Création d'une session de test"
echo ""
SESSION_ID=$(supabase db query "INSERT INTO sessions (share_token) VALUES (null) RETURNING id;" | awk 'NR==3 {print $1}')

echo "✅ Session créée avec l'ID : $SESSION_ID"

pause


echo "6️⃣  Vérification de l'Edge Function get_signed_urls"
echo ""
FUNCTION_URL="$(grep -oP 'https:\/\/[a-z0-9]+\.supabase\.co' supabase/config.toml | head -n1)/functions/v1/get_signed_urls?sessionId=$SESSION_ID"

echo "➡️ Test avec l'URL :"
echo "$FUNCTION_URL"
echo ""

HTTP_RESPONSE=$(curl -s "$FUNCTION_URL")
echo "Réponse de la fonction :"
echo "$HTTP_RESPONSE"

pause


echo "7️⃣  Injection de FAUSSES photos dans la base pour tester le ZIP"
echo ""
supabase db query "
INSERT INTO photos (session_id, storage_path, file_name)
VALUES
($SESSION_ID, 'test/photo1.jpg', 'photo1.jpg'),
($SESSION_ID, 'test/photo2.jpg', 'photo2.jpg');"

echo "➡️  Photos fictives ajoutées dans la session $SESSION_ID (note : les fichiers n'existent pas, c'est normal pour le test)"
pause


echo "8️⃣  Rappel de la fonction Edge pour vérifier les URLs signées"
echo ""
HTTP_RESPONSE2=$(curl -s "$FUNCTION_URL")

echo "Réponse :"
echo "$HTTP_RESPONSE2"

pause


echo "9️⃣  CONCLUSION DES TESTS"
echo ""

echo "➡️  Si tu as obtenu :
 - une liste d'URLs signées (même si elles renvoient du 404)
 - aucune erreur serveur
 - une session valide
 ... alors TON SYSTÈME EST OPÉRATIONNEL ! 🎉"

echo ""
echo "=========================================================="
echo " 🎉 FIN DU SCRIPT DE TEST"
echo "=========================================================="

