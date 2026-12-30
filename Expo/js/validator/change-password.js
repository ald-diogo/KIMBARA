// ============================================================
    //  TRADUÇÕES (7 idiomas: pt, en, fr, es, kmb, umb, tck)
    // ============================================================
    const translations = {
        pt: {
            changeTitle: "Alterar senha",
            changeSubtitle: "Identifique-se e defina uma nova senha",
            sectionIdentity: "Identificação",
            sectionSecurity: "Segurança",
            emailLabel: "E-mail institucional",
            phoneLabel: "Telefone",
            tokenLabel: "Token de verificação",
            currentPasswordLabel: "Senha atual",
            newPasswordLabel: "Nova senha",
            confirmPasswordLabel: "Confirmar nova senha",
            btnText: "Alterar senha",
            demoNote: "🔐 Simulação: email @kimbara.ao + telefone + token de 6 dígitos + nova senha com mínimo 8 caracteres.",
            emailRequired: "E-mail é obrigatório",
            emailInvalid: "Formato de e-mail inválido (@kimbara.ao)",
            phoneRequired: "Telefone é obrigatório",
            phoneInvalid: "Formato de telefone inválido",
            tokenRequired: "Solicite o token de verificação",
            tokenInvalid: "O token deve ter 6 dígitos numéricos",
            currentRequired: "Senha atual é obrigatória",
            newPasswordRequired: "Nova senha é obrigatória",
            newPasswordMinLength: "A nova senha deve ter pelo menos 8 caracteres",
            confirmRequired: "Confirme sua nova senha",
            confirmMismatch: "As senhas não coincidem",
            strengthPlaceholder: "Força: —",
            weak: "Fraca", medium: "Média", strong: "Forte",
            successMsg: "✅ Senha alterada com sucesso! Sua nova senha foi atualizada.",
            errorMsg: "❌ Falha ao alterar senha. Verifique os dados e tente novamente.",
            requestTokenText: "Solicitar Token",
            tokenSentText: "Token Enviado",
            requestTokenFirst: "⚠️ Preencha o e-mail e telefone antes de solicitar o token.",
            tokenSentMsg: "📧 Token enviado para o seu e-mail institucional! Verifique a sua caixa de entrada.",
            tokenLegendText: "Clique em 'Solicitar Token' para receber um código de 6 dígitos no seu e-mail institucional.",
            tokenReceivedLegend: "Token enviado! Introduza o código de 6 dígitos recebido no seu e-mail.",
            tokenPlaceholder: "Introduza o token de 6 dígitos",
            mapDescription: "Ligando vidas através da tecnologia — sistema integrado de gestão hospitalar para uma saúde mais eficiente e humanizada.",
            loadingMap: "A carregar mapa de Angola...",
            searchPlaceholder: "Pesquisar locais em Angola...",
            myLocation: "Minha localização",
            zoomIn: "Ampliar",
            zoomOut: "Reduzir",
            shareLocation: "Partilhar localização",
            all: "Todos", hospitals: "Hospitais", clinics: "Clínicas", pharmacies: "Farmácias",
            shareSuccess: "Localização copiada para partilha!",
            shareError: "Partilha não suportada neste navegador.",
            locationSuccess: "Localização obtida com sucesso!",
            locationError: "Não foi possível obter a sua localização.",
            emailPlaceholder: "usuario@kimbara.ao",
            phonePlaceholder: "+244 9XX XXX XXX",
            newPasswordPlaceholder: "Mínimo 8 caracteres",
            confirmPasswordPlaceholder: "Digite a nova senha novamente",
            currentPasswordPlaceholder: "••••••••",
            themeToggle: "Alternar tema",
            languageSelector: "Idioma",
            profileMenu: "Perfil",
            settingsMenu: "Configurações",
            privacyMenu: "Privacidade",
            logoutMenu: "Sair",
            backToLogin: "Voltar para o login",
            detailSelected: "Local selecionado",
            detailAddress: "Endereço",
            mapCopyright: "&copy; OpenStreetMap",
            lockHintText: "Os campos de senha serão desbloqueados após a validação do token.",
            tokenValidated: "Token validado! Campos de senha desbloqueados.",
            tokenNotValidated: "Introduza o token correto para desbloquear as senhas.",
            avatarTitle: "Foto de perfil",
            uploadFile: "Carregar ficheiro",
            takePhoto: "Tirar foto",
            removeAvatar: "Remover",
            capture: "Capturar",
            cancelCapture: "Cancelar",
            saveAvatar: "Guardar",
            avatarSaved: "Avatar atualizado com sucesso!",
            avatarRemoved: "Avatar removido.",
            cameraError: "Não foi possível acessar a câmara.",
            fileTooLarge: "A imagem deve ter menos de 5 MB.",
            invalidFile: "Por favor, selecione um ficheiro de imagem válido.",
            editAvatarMenuItem: "Alterar avatar",
            cameraHint: "Aponte a câmara e clique em Capturar."
        },
        en: {
            changeTitle: "Change password",
            changeSubtitle: "Identify yourself and set a new password",
            sectionIdentity: "Identification",
            sectionSecurity: "Security",
            emailLabel: "Institutional email",
            phoneLabel: "Phone",
            tokenLabel: "Verification token",
            currentPasswordLabel: "Current password",
            newPasswordLabel: "New password",
            confirmPasswordLabel: "Confirm new password",
            btnText: "Change password",
            demoNote: "🔐 Simulation: @kimbara.ao email + phone + 6-digit token + new password with at least 8 characters.",
            emailRequired: "Email is required",
            emailInvalid: "Invalid email format (@kimbara.ao)",
            phoneRequired: "Phone is required",
            phoneInvalid: "Invalid phone format",
            tokenRequired: "Request the verification token",
            tokenInvalid: "Token must be 6 numeric digits",
            currentRequired: "Current password is required",
            newPasswordRequired: "New password is required",
            newPasswordMinLength: "New password must be at least 8 characters",
            confirmRequired: "Please confirm your new password",
            confirmMismatch: "Passwords do not match",
            strengthPlaceholder: "Strength: —",
            weak: "Weak", medium: "Medium", strong: "Strong",
            successMsg: "✅ Password changed successfully! Your new password has been updated.",
            errorMsg: "❌ Failed to change password. Please check the data and try again.",
            requestTokenText: "Request Token",
            tokenSentText: "Token Sent",
            requestTokenFirst: "⚠️ Please fill in email and phone before requesting the token.",
            tokenSentMsg: "📧 Token sent to your institutional email! Check your inbox.",
            tokenLegendText: "Click 'Request Token' to receive a 6-digit code at your institutional email.",
            tokenReceivedLegend: "Token sent! Enter the 6-digit code received in your email.",
            tokenPlaceholder: "Enter the 6-digit token",
            mapDescription: "Connecting lives through technology — integrated hospital management system for more efficient and humane healthcare.",
            loadingMap: "Loading Angola map...",
            searchPlaceholder: "Search places in Angola...",
            myLocation: "My location",
            zoomIn: "Zoom in",
            zoomOut: "Zoom out",
            shareLocation: "Share location",
            all: "All", hospitals: "Hospitals", clinics: "Clinics", pharmacies: "Pharmacies",
            shareSuccess: "Location copied for sharing!",
            shareError: "Sharing not supported in this browser.",
            locationSuccess: "Location obtained successfully!",
            locationError: "Could not get your location.",
            emailPlaceholder: "user@kimbara.ao",
            phonePlaceholder: "+244 9XX XXX XXX",
            newPasswordPlaceholder: "Minimum 8 characters",
            confirmPasswordPlaceholder: "Enter new password again",
            currentPasswordPlaceholder: "••••••••",
            themeToggle: "Toggle theme",
            languageSelector: "Language",
            profileMenu: "Profile",
            settingsMenu: "Settings",
            privacyMenu: "Privacy",
            logoutMenu: "Logout",
            backToLogin: "Back to login",
            detailSelected: "Selected location",
            detailAddress: "Address",
            mapCopyright: "&copy; OpenStreetMap",
            lockHintText: "Password fields will be unlocked after token validation.",
            tokenValidated: "Token validated! Password fields unlocked.",
            tokenNotValidated: "Enter the correct token to unlock passwords.",
            avatarTitle: "Profile picture",
            uploadFile: "Upload file",
            takePhoto: "Take photo",
            removeAvatar: "Remove",
            capture: "Capture",
            cancelCapture: "Cancel",
            saveAvatar: "Save",
            avatarSaved: "Avatar updated successfully!",
            avatarRemoved: "Avatar removed.",
            cameraError: "Could not access the camera.",
            fileTooLarge: "Image must be less than 5 MB.",
            invalidFile: "Please select a valid image file.",
            editAvatarMenuItem: "Change avatar",
            cameraHint: "Point the camera and click Capture."
        },
        fr: {
            changeTitle: "Changer le mot de passe",
            changeSubtitle: "Identifiez-vous et définissez un nouveau mot de passe",
            sectionIdentity: "Identification",
            sectionSecurity: "Sécurité",
            emailLabel: "E-mail institutionnel",
            phoneLabel: "Téléphone",
            tokenLabel: "Jeton de vérification",
            currentPasswordLabel: "Mot de passe actuel",
            newPasswordLabel: "Nouveau mot de passe",
            confirmPasswordLabel: "Confirmer le nouveau mot de passe",
            btnText: "Changer le mot de passe",
            demoNote: "🔐 Simulation : e-mail @kimbara.ao + téléphone + jeton à 6 chiffres + nouveau mot de passe d'au moins 8 caractères.",
            emailRequired: "L'e-mail est obligatoire",
            emailInvalid: "Format d'e-mail invalide (@kimbara.ao)",
            phoneRequired: "Le téléphone est obligatoire",
            phoneInvalid: "Format de téléphone invalide",
            tokenRequired: "Demandez le jeton de vérification",
            tokenInvalid: "Le jeton doit comporter 6 chiffres",
            currentRequired: "Le mot de passe actuel est obligatoire",
            newPasswordRequired: "Le nouveau mot de passe est obligatoire",
            newPasswordMinLength: "Le nouveau mot de passe doit contenir au moins 8 caractères",
            confirmRequired: "Confirmez votre nouveau mot de passe",
            confirmMismatch: "Les mots de passe ne correspondent pas",
            strengthPlaceholder: "Force : —",
            weak: "Faible", medium: "Moyen", strong: "Fort",
            successMsg: "✅ Mot de passe changé avec succès ! Votre nouveau mot de passe a été mis à jour.",
            errorMsg: "❌ Échec du changement de mot de passe. Vérifiez les données et réessayez.",
            requestTokenText: "Demander un jeton",
            tokenSentText: "Jeton envoyé",
            requestTokenFirst: "⚠️ Veuillez remplir l'e-mail et le téléphone avant de demander le jeton.",
            tokenSentMsg: "📧 Jeton envoyé à votre e-mail institutionnel ! Vérifiez votre boîte de réception.",
            tokenLegendText: "Cliquez sur « Demander un jeton » pour recevoir un code à 6 chiffres sur votre e-mail institutionnel.",
            tokenReceivedLegend: "Jeton envoyé ! Entrez le code à 6 chiffres reçu dans votre e-mail.",
            tokenPlaceholder: "Entrez le jeton à 6 chiffres",
            mapDescription: "Relier des vies grâce à la technologie — système intégré de gestion hospitalière.",
            loadingMap: "Chargement de la carte de l'Angola...",
            searchPlaceholder: "Rechercher des lieux en Angola...",
            myLocation: "Ma position",
            zoomIn: "Agrandir",
            zoomOut: "Réduire",
            shareLocation: "Partager la localisation",
            all: "Tous", hospitals: "Hôpitaux", clinics: "Cliniques", pharmacies: "Pharmacies",
            shareSuccess: "Localisation copiée pour le partage!",
            shareError: "Partage non pris en charge par ce navigateur.",
            locationSuccess: "Localisation obtenue avec succès!",
            locationError: "Impossible d'obtenir votre localisation.",
            emailPlaceholder: "utilisateur@kimbara.ao",
            phonePlaceholder: "+244 9XX XXX XXX",
            newPasswordPlaceholder: "Minimum 8 caractères",
            confirmPasswordPlaceholder: "Entrez à nouveau le nouveau mot de passe",
            currentPasswordPlaceholder: "••••••••",
            themeToggle: "Changer de thème",
            languageSelector: "Langue",
            profileMenu: "Profil",
            settingsMenu: "Paramètres",
            privacyMenu: "Confidentialité",
            logoutMenu: "Déconnexion",
            backToLogin: "Retour à la connexion",
            detailSelected: "Lieu sélectionné",
            detailAddress: "Adresse",
            mapCopyright: "&copy; OpenStreetMap",
            lockHintText: "Les champs de mot de passe seront déverrouillés après la validation du jeton.",
            tokenValidated: "Jeton validé ! Champs de mot de passe déverrouillés.",
            tokenNotValidated: "Entrez le bon jeton pour déverrouiller les mots de passe.",
            avatarTitle: "Photo de profil",
            uploadFile: "Télécharger un fichier",
            takePhoto: "Prendre une photo",
            removeAvatar: "Supprimer",
            capture: "Capturer",
            cancelCapture: "Annuler",
            saveAvatar: "Enregistrer",
            avatarSaved: "Avatar mis à jour avec succès !",
            avatarRemoved: "Avatar supprimé.",
            cameraError: "Impossible d'accéder à la caméra.",
            fileTooLarge: "L'image doit faire moins de 5 Mo.",
            invalidFile: "Veuillez sélectionner un fichier image valide.",
            editAvatarMenuItem: "Changer d'avatar",
            cameraHint: "Pointez la caméra et cliquez sur Capturer."
        },
        es: {
            changeTitle: "Cambiar contraseña",
            changeSubtitle: "Identifíquese y establezca una nueva contraseña",
            sectionIdentity: "Identificación",
            sectionSecurity: "Seguridad",
            emailLabel: "Correo institucional",
            phoneLabel: "Teléfono",
            tokenLabel: "Token de verificación",
            currentPasswordLabel: "Contraseña actual",
            newPasswordLabel: "Nueva contraseña",
            confirmPasswordLabel: "Confirmar nueva contraseña",
            btnText: "Cambiar contraseña",
            demoNote: "🔐 Simulación: correo @kimbara.ao + teléfono + token de 6 dígitos + nueva contraseña con al menos 8 caracteres.",
            emailRequired: "El correo es obligatorio",
            emailInvalid: "Formato de correo inválido (@kimbara.ao)",
            phoneRequired: "El teléfono es obligatorio",
            phoneInvalid: "Formato de teléfono inválido",
            tokenRequired: "Solicite el token de verificación",
            tokenInvalid: "El token debe tener 6 dígitos numéricos",
            currentRequired: "La contraseña actual es obligatoria",
            newPasswordRequired: "La nueva contraseña es obligatoria",
            newPasswordMinLength: "La nueva contraseña debe tener al menos 8 caracteres",
            confirmRequired: "Confirme su nueva contraseña",
            confirmMismatch: "Las contraseñas no coinciden",
            strengthPlaceholder: "Fortaleza: —",
            weak: "Débil", medium: "Media", strong: "Fuerte",
            successMsg: "✅ ¡Contraseña cambiada con éxito! Su nueva contraseña ha sido actualizada.",
            errorMsg: "❌ Error al cambiar la contraseña. Verifique los datos e intente de nuevo.",
            requestTokenText: "Solicitar Token",
            tokenSentText: "Token Enviado",
            requestTokenFirst: "⚠️ Complete el correo y teléfono antes de solicitar el token.",
            tokenSentMsg: "📧 ¡Token enviado a su correo institucional! Revise su bandeja de entrada.",
            tokenLegendText: "Haga clic en 'Solicitar Token' para recibir un código de 6 dígitos en su correo institucional.",
            tokenReceivedLegend: "¡Token enviado! Introduzca el código de 6 dígitos recibido en su correo.",
            tokenPlaceholder: "Introduzca el token de 6 dígitos",
            mapDescription: "Conectando vidas a través de la tecnología — sistema integrado de gestión hospitalaria.",
            loadingMap: "Cargando mapa de Angola...",
            searchPlaceholder: "Buscar lugares en Angola...",
            myLocation: "Mi ubicación",
            zoomIn: "Acercar",
            zoomOut: "Alejar",
            shareLocation: "Compartir ubicación",
            all: "Todos", hospitals: "Hospitales", clinics: "Clínicas", pharmacies: "Farmacias",
            shareSuccess: "¡Ubicación copiada para compartir!",
            shareError: "Compartir no soportado en este navegador.",
            locationSuccess: "¡Ubicación obtenida con éxito!",
            locationError: "No se pudo obtener su ubicación.",
            emailPlaceholder: "usuario@kimbara.ao",
            phonePlaceholder: "+244 9XX XXX XXX",
            newPasswordPlaceholder: "Mínimo 8 caracteres",
            confirmPasswordPlaceholder: "Ingrese la nueva contraseña nuevamente",
            currentPasswordPlaceholder: "••••••••",
            themeToggle: "Cambiar tema",
            languageSelector: "Idioma",
            profileMenu: "Perfil",
            settingsMenu: "Configuración",
            privacyMenu: "Privacidad",
            logoutMenu: "Salir",
            backToLogin: "Volver al inicio de sesión",
            detailSelected: "Lugar seleccionado",
            detailAddress: "Dirección",
            mapCopyright: "&copy; OpenStreetMap",
            lockHintText: "Los campos de contraseña se desbloquearán después de validar el token.",
            tokenValidated: "¡Token validado! Campos de contraseña desbloqueados.",
            tokenNotValidated: "Introduzca el token correcto para desbloquear las contraseñas.",
            avatarTitle: "Foto de perfil",
            uploadFile: "Subir archivo",
            takePhoto: "Tomar foto",
            removeAvatar: "Eliminar",
            capture: "Capturar",
            cancelCapture: "Cancelar",
            saveAvatar: "Guardar",
            avatarSaved: "¡Avatar actualizado con éxito!",
            avatarRemoved: "Avatar eliminado.",
            cameraError: "No se pudo acceder a la cámara.",
            fileTooLarge: "La imagen debe ser menor de 5 MB.",
            invalidFile: "Seleccione un archivo de imagen válido.",
            editAvatarMenuItem: "Cambiar avatar",
            cameraHint: "Apunte la cámara y haga clic en Capturar."
        },
        kmb: {
            changeTitle: "Kubadilisha senha",
            changeSubtitle: "Kudizola ni kubanga senha mubwa",
            sectionIdentity: "Kudizola",
            sectionSecurity: "Segurança",
            emailLabel: "E-mail institusional",
            phoneLabel: "Telefone",
            tokenLabel: "Token ya kubanga",
            currentPasswordLabel: "Senha ya kala",
            newPasswordLabel: "Senha mubwa",
            confirmPasswordLabel: "Kubanga senha mubwa",
            btnText: "Kubadilisha senha",
            demoNote: "🔐 Simulação: e-mail @kimbara.ao + telefone + token ya 6 dígitos + senha mubwa ni 8 caracteres.",
            emailRequired: "E-mail ni obrigatóriu",
            emailInvalid: "Formatu ya e-mail ye invalidu (@kimbara.ao)",
            phoneRequired: "Telefone ni obrigatóriu",
            phoneInvalid: "Formatu ya telefone ye invalidu",
            tokenRequired: "Solicita token ya kubanga",
            tokenInvalid: "Token ni 6 dígitos numériku",
            currentRequired: "Senha ya kala ni obrigatória",
            newPasswordRequired: "Senha mubwa ni obrigatória",
            newPasswordMinLength: "Senha mubwa ni 8 caracteres",
            confirmRequired: "Kubanga senha mubwa",
            confirmMismatch: "Senhas kazidi kubanga",
            strengthPlaceholder: "Força: —",
            weak: "Fraca", medium: "Média", strong: "Forte",
            successMsg: "✅ Senha kubadilishwa ni sucesso! Senha mubwa yabangwa.",
            errorMsg: "❌ Falha kubadilisha senha. Verifika dados ni tenta.",
            requestTokenText: "Solicitar Token",
            tokenSentText: "Token Enviado",
            requestTokenFirst: "⚠️ Preenche e-mail ni telefone antes de solicitar token.",
            tokenSentMsg: "📧 Token enviado para e-mail institusional! Verifika caixa de entrada.",
            tokenLegendText: "Klik 'Solicitar Token' kubanga código de 6 dígitos no e-mail institusional.",
            tokenReceivedLegend: "Token enviado! Introduza código de 6 dígitos no e-mail.",
            tokenPlaceholder: "Introduza token de 6 dígitos",
            mapDescription: "Kukwatisa mwenyu ni tecnologia — sistema ya hospital.",
            loadingMap: "Kubhita mapa ya Angola...",
            searchPlaceholder: "Kusaka pa Angola...",
            myLocation: "Kubhita kwami",
            zoomIn: "Kukulisa",
            zoomOut: "Kudiminuisa",
            shareLocation: "Kubhita kwami",
            all: "Yoso", hospitals: "Hospital", clinics: "Clínica", pharmacies: "Farmácia",
            shareSuccess: "Kubhita ikwatwa!",
            shareError: "Kubhita kaxhi.",
            locationSuccess: "Kubhita ibangwa!",
            locationError: "Kubhita kaxhi ibangwa.",
            emailPlaceholder: "usuario@kimbara.ao",
            phonePlaceholder: "+244 9XX XXX XXX",
            newPasswordPlaceholder: "8 caracteres",
            confirmPasswordPlaceholder: "Kubanga senha mubwa",
            currentPasswordPlaceholder: "••••••••",
            themeToggle: "Kubadilisha tema",
            languageSelector: "Idioma",
            profileMenu: "Perfil",
            settingsMenu: "Configurações",
            privacyMenu: "Privacidade",
            logoutMenu: "Sair",
            backToLogin: "Kubhita login",
            detailSelected: "Local selecionado",
            detailAddress: "Endereço",
            mapCopyright: "&copy; OpenStreetMap",
            lockHintText: "Senha campos ni kubangwa após validação token.",
            tokenValidated: "Token validado! Senha campos abangwa.",
            tokenNotValidated: "Introduza token correcto para kubanga senhas.",
            avatarTitle: "Foto de perfil",
            uploadFile: "Carregar ficheiro",
            takePhoto: "Tirar foto",
            removeAvatar: "Remover",
            capture: "Capturar",
            cancelCapture: "Cancelar",
            saveAvatar: "Guardar",
            avatarSaved: "Avatar atualizado com sucesso!",
            avatarRemoved: "Avatar removido.",
            cameraError: "Não foi possível acessar a câmara.",
            fileTooLarge: "A imagem deve ter menos de 5 MB.",
            invalidFile: "Selecione um ficheiro de imagem válido.",
            editAvatarMenuItem: "Alterar avatar",
            cameraHint: "Aponte a câmara e clique em Capturar."
        },
        umb: {
            changeTitle: "Okulandula password",
            changeSubtitle: "Okulitambulula nokuteka password yokupya",
            sectionIdentity: "Okulitambulula",
            sectionSecurity: "Segurança",
            emailLabel: "E-mail institusional",
            phoneLabel: "Telefone",
            tokenLabel: "Token yokulandula",
            currentPasswordLabel: "Password yakale",
            newPasswordLabel: "Password yokupya",
            confirmPasswordLabel: "Okulandula password yokupya",
            btnText: "Okulandula password",
            demoNote: "🔐 Simulação: e-mail @kimbara.ao + telefone + token 6 dígitos + password yokupya 8 caracteres.",
            emailRequired: "E-mail ni obrigatóriu",
            emailInvalid: "Formatu ya e-mail ye invalidu (@kimbara.ao)",
            phoneRequired: "Telefone ni obrigatóriu",
            phoneInvalid: "Formatu ya telefone ye invalidu",
            tokenRequired: "Solicita token yokulandula",
            tokenInvalid: "Token ni 6 dígitos numériku",
            currentRequired: "Password yakale ni obrigatória",
            newPasswordRequired: "Password yokupya ni obrigatória",
            newPasswordMinLength: "Password yokupya ni 8 caracteres",
            confirmRequired: "Okulandula password yokupya",
            confirmMismatch: "Passwords kazidi kulandula",
            strengthPlaceholder: "Força: —",
            weak: "Fraca", medium: "Média", strong: "Forte",
            successMsg: "✅ Password yalandulwa ni sucesso! Password yokupya yatambululwa.",
            errorMsg: "❌ Falha okulandula password. Verifika dados ni tenta.",
            requestTokenText: "Solicitar Token",
            tokenSentText: "Token Enviado",
            requestTokenFirst: "⚠️ Preenche e-mail ni telefone antes de solicitar token.",
            tokenSentMsg: "📧 Token enviado para e-mail institusional! Verifika caixa de entrada.",
            tokenLegendText: "Klik 'Solicitar Token' okulandula código de 6 dígitos no e-mail institusional.",
            tokenReceivedLegend: "Token enviado! Introduza código de 6 dígitos no e-mail.",
            tokenPlaceholder: "Introduza token de 6 dígitos",
            mapDescription: "Okukwatisa omwenyo ni tecnologia — sistema ya hospital.",
            loadingMap: "Okuhita mapa ya Angola...",
            searchPlaceholder: "Okusaka pa Angola...",
            myLocation: "Okuhita kwange",
            zoomIn: "Okukulisa",
            zoomOut: "Okudiminuisa",
            shareLocation: "Okuhita kwange",
            all: "Yosi", hospitals: "Hospital", clinics: "Clínica", pharmacies: "Farmácia",
            shareSuccess: "Okuhita ikwatwa!",
            shareError: "Okuhita kavangile.",
            locationSuccess: "Okuhita ivangwa!",
            locationError: "Okuhita kavangile.",
            emailPlaceholder: "usuario@kimbara.ao",
            phonePlaceholder: "+244 9XX XXX XXX",
            newPasswordPlaceholder: "8 caracteres",
            confirmPasswordPlaceholder: "Okulandula password yokupya",
            currentPasswordPlaceholder: "••••••••",
            themeToggle: "Okulandula tema",
            languageSelector: "Idioma",
            profileMenu: "Perfil",
            settingsMenu: "Configurações",
            privacyMenu: "Privacidade",
            logoutMenu: "Sair",
            backToLogin: "Okuhita login",
            detailSelected: "Local selecionado",
            detailAddress: "Endereço",
            mapCopyright: "&copy; OpenStreetMap",
            lockHintText: "Password campos ni okulandulwa após validação token.",
            tokenValidated: "Token validado! Password campos alandulwa.",
            tokenNotValidated: "Introduza token correcto para okulandula passwords.",
            avatarTitle: "Foto de perfil",
            uploadFile: "Carregar ficheiro",
            takePhoto: "Tirar foto",
            removeAvatar: "Remover",
            capture: "Capturar",
            cancelCapture: "Cancelar",
            saveAvatar: "Guardar",
            avatarSaved: "Avatar atualizado com sucesso!",
            avatarRemoved: "Avatar removido.",
            cameraError: "Não foi possível acessar a câmara.",
            fileTooLarge: "A imagem deve ter menos de 5 MB.",
            invalidFile: "Selecione um ficheiro de imagem válido.",
            editAvatarMenuItem: "Alterar avatar",
            cameraHint: "Aponte a câmara e clique em Capturar."
        },
        tck: {
            changeTitle: "Kukwasa password",
            changeSubtitle: "Kudihana ni kukwasa password mwahya",
            sectionIdentity: "Kudihana",
            sectionSecurity: "Segurança",
            emailLabel: "E-mail institusional",
            phoneLabel: "Telefone",
            tokenLabel: "Token ya kukwasa",
            currentPasswordLabel: "Password ya kala",
            newPasswordLabel: "Password mwahya",
            confirmPasswordLabel: "Kukwasa password mwahya",
            btnText: "Kukwasa password",
            demoNote: "🔐 Simulação: e-mail @kimbara.ao + telefone + token 6 dígitos + password mwahya 8 caracteres.",
            emailRequired: "E-mail ni obrigatóriu",
            emailInvalid: "Formatu ya e-mail ye invalidu (@kimbara.ao)",
            phoneRequired: "Telefone ni obrigatóriu",
            phoneInvalid: "Formatu ya telefone ye invalidu",
            tokenRequired: "Solicita token ya kukwasa",
            tokenInvalid: "Token ni 6 dígitos numériku",
            currentRequired: "Password ya kala ni obrigatória",
            newPasswordRequired: "Password mwahya ni obrigatória",
            newPasswordMinLength: "Password mwahya ni 8 caracteres",
            confirmRequired: "Kukwasa password mwahya",
            confirmMismatch: "Passwords kazidi kukwasa",
            strengthPlaceholder: "Força: —",
            weak: "Fraca", medium: "Média", strong: "Forte",
            successMsg: "✅ Password yakwaswa ni sucesso! Password mwahya yatambululwa.",
            errorMsg: "❌ Falha kukwasa password. Verifika dados ni tenta.",
            requestTokenText: "Solicitar Token",
            tokenSentText: "Token Enviado",
            requestTokenFirst: "⚠️ Preenche e-mail ni telefone antes de solicitar token.",
            tokenSentMsg: "📧 Token enviado para e-mail institusional! Verifika caixa de entrada.",
            tokenLegendText: "Klik 'Solicitar Token' kukwasa código de 6 dígitos no e-mail institusional.",
            tokenReceivedLegend: "Token enviado! Introduza código de 6 dígitos no e-mail.",
            tokenPlaceholder: "Introduza token de 6 dígitos",
            mapDescription: "Kukwatisa mwenyu ni tecnologia — sistema ya hospital.",
            loadingMap: "Kubhita mapa ya Angola...",
            searchPlaceholder: "Kusaka pa Angola...",
            myLocation: "Kuya kwami",
            zoomIn: "Kukulisa",
            zoomOut: "Kudiminuisa",
            shareLocation: "Kuya kwami",
            all: "Yoso", hospitals: "Hospital", clinics: "Clínica", pharmacies: "Farmácia",
            shareSuccess: "Kuya ikwatwa!",
            shareError: "Kuya kaxhi.",
            locationSuccess: "Kuya ibangwa!",
            locationError: "Kuya kaxhi ibangwa.",
            emailPlaceholder: "usuario@kimbara.ao",
            phonePlaceholder: "+244 9XX XXX XXX",
            newPasswordPlaceholder: "8 caracteres",
            confirmPasswordPlaceholder: "Kukwasa password mwahya",
            currentPasswordPlaceholder: "••••••••",
            themeToggle: "Kukwasa tema",
            languageSelector: "Idioma",
            profileMenu: "Perfil",
            settingsMenu: "Configurações",
            privacyMenu: "Privacidade",
            logoutMenu: "Sair",
            backToLogin: "Kuya login",
            detailSelected: "Local selecionado",
            detailAddress: "Endereço",
            mapCopyright: "&copy; OpenStreetMap",
            lockHintText: "Password campos ni kukwaswa após validação token.",
            tokenValidated: "Token validado! Password campos akwaswa.",
            tokenNotValidated: "Introduza token correcto para kukwasa passwords.",
            avatarTitle: "Foto de perfil",
            uploadFile: "Carregar ficheiro",
            takePhoto: "Tirar foto",
            removeAvatar: "Remover",
            capture: "Capturar",
            cancelCapture: "Cancelar",
            saveAvatar: "Guardar",
            avatarSaved: "Avatar atualizado com sucesso!",
            avatarRemoved: "Avatar removido.",
            cameraError: "Não foi possível acessar a câmara.",
            fileTooLarge: "A imagem deve ter menos de 5 MB.",
            invalidFile: "Selecione um ficheiro de imagem válido.",
            editAvatarMenuItem: "Alterar avatar",
            cameraHint: "Aponte a câmara e clique em Capturar."
        }
    };

    // ============================================================
    //  ESTADO GLOBAL
    // ============================================================
    let currentLang = localStorage.getItem('humanNexusLang') || 'pt';
    let isDark = localStorage.getItem('humanNexusTheme') === 'dark';
    let tokenSent = false;
    let tokenValue = '';
    let tokenValidated = false;
    let map = null;
    let markers = [];
    let selectedMarker = null;
    let userMarker = null;
    let currentFilter = 'all';

    // Avatar - imagem padrão importada
    const DEFAULT_AVATAR = '../../images/assets/validator/avatar-gamer.png';
    let avatarDataUrl = localStorage.getItem('humanNexusAvatar') || '';
    let pendingAvatarDataUrl = '';
    let cameraStream = null;
    let isCameraActive = false;

    // ============================================================
    //  DOM REFS
    // ============================================================
    const themeBtn = document.getElementById('themeToggleBtn');
    const changeForm = document.getElementById('changePasswordForm');
    const emailInput = document.getElementById('emailInput');
    const phoneInput = document.getElementById('phoneInput');
    const tokenInput = document.getElementById('tokenInput');
    const currentPasswordInput = document.getElementById('currentPasswordInput');
    const newPasswordInput = document.getElementById('newPasswordInput');
    const confirmPasswordInput = document.getElementById('confirmPasswordInput');
    const changeBtn = document.getElementById('changeBtn');
    const btnTextSpan = document.getElementById('btnText');
    const btnSpinner = document.getElementById('btnSpinner');
    const toastEl = document.getElementById('notificationToast');
    const toastMessageSpan = document.getElementById('toastMessage');
    const closeToastBtn = document.getElementById('closeToast');
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');

    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    const tokenError = document.getElementById('tokenError');
    const currentError = document.getElementById('currentPasswordError');
    const newError = document.getElementById('newPasswordError');
    const confirmError = document.getElementById('confirmPasswordError');

    const toggleCurrentBtn = document.getElementById('toggleCurrentBtn');
    const toggleNewBtn = document.getElementById('toggleNewBtn');
    const toggleConfirmBtn = document.getElementById('toggleConfirmBtn');

    const currentPasswordGroup = document.getElementById('currentPasswordGroup');
    const newPasswordGroup = document.getElementById('newPasswordGroup');
    const confirmPasswordGroup = document.getElementById('confirmPasswordGroup');

    const lockHint = document.getElementById('lockHint');
    const lockHintText = document.getElementById('lockHintText');

    const requestTokenBtn = document.getElementById('requestTokenBtn');
    const requestTokenText = document.getElementById('requestTokenText');
    const tokenSpinner = document.getElementById('tokenSpinner');
    const tokenIcon = document.getElementById('tokenIcon');
    const tokenLegendText = document.getElementById('tokenLegendText');

    const mapSearchInput = document.getElementById('mapSearchInput');
    const mapLoading = document.getElementById('mapLoading');
    const loadingText = document.getElementById('loadingText');
    const mapDetailPanel = document.getElementById('mapDetailPanel');
    const detailTitle = document.getElementById('detailTitle');
    const detailAddress = document.getElementById('detailAddress');
    const closeDetailBtn = document.getElementById('closeDetailBtn');
    const myLocationBtn = document.getElementById('myLocationBtn');
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    const shareBtn = document.getElementById('shareBtn');

    // Avatar refs
    const profileAvatarImg = document.getElementById('profileAvatarImg');
    const profileAvatarFallback = document.getElementById('profileAvatarFallback');
    const avatarModalEl = document.getElementById('avatarModal');
    const avatarModal = new bootstrap.Modal(avatarModalEl);
    const avatarPreviewImg = document.getElementById('avatarPreviewImg');
    const avatarPreviewFallback = document.getElementById('avatarPreviewFallback');
    const avatarCameraPreview = document.getElementById('avatarCameraPreview');
    const avatarFileInput = document.getElementById('avatarFileInput');
    const uploadAvatarBtn = document.getElementById('uploadAvatarBtn');
    const cameraAvatarBtn = document.getElementById('cameraAvatarBtn');
    const removeAvatarBtn = document.getElementById('removeAvatarBtn');
    const captureAvatarBtn = document.getElementById('captureAvatarBtn');
    const cancelCaptureBtn = document.getElementById('cancelCaptureBtn');
    const saveAvatarBtn = document.getElementById('saveAvatarBtn');
    const avatarCancelBtn = document.getElementById('avatarCancelBtn');
    const cameraHint = document.getElementById('cameraHint');
    const captureActions = document.getElementById('captureActions');
    const avatarModalLabel = document.getElementById('avatarModalLabel');
    const editAvatarMenuItem = document.getElementById('editAvatarMenuItem');

    const i18nEls = {
        changeTitle: document.getElementById('changeTitle'),
        changeSubtitle: document.getElementById('changeSubtitle'),
        sectionIdentity: document.getElementById('sectionIdentity'),
        sectionSecurity: document.getElementById('sectionSecurity'),
        emailLabel: document.getElementById('emailLabel'),
        phoneLabel: document.getElementById('phoneLabel'),
        tokenLabel: document.getElementById('tokenLabel'),
        currentPasswordLabel: document.getElementById('currentPasswordLabel'),
        newPasswordLabel: document.getElementById('newPasswordLabel'),
        confirmPasswordLabel: document.getElementById('confirmPasswordLabel'),
        demoNote: document.getElementById('demoNote'),
        mapDescription: document.getElementById('mapDescription'),
        filterAll: document.getElementById('filterAll'),
        filterHospital: document.getElementById('filterHospital'),
        filterClinic: document.getElementById('filterClinic'),
        filterPharmacy: document.getElementById('filterPharmacy'),
        mapSearchInput: mapSearchInput,
        backToLoginText: document.getElementById('backToLoginText'),
        profileText: document.getElementById('profileText'),
        settingsText: document.getElementById('settingsText'),
        privacyText: document.getElementById('privacyText'),
        logoutText: document.getElementById('logoutText')
    };

    // ============================================================
    //  DADOS DE LOCAIS PARA O MAPA
    // ============================================================
    const locationsData = [
        { name: "Hospital Josina Machel", type: "hospital", lat: -8.8383, lng: 13.2344, address: "Luanda" },
        { name: "Hospital Central de Luanda", type: "hospital", lat: -8.8150, lng: 13.2300, address: "Luanda" },
        { name: "Clínica Sagrada Esperança", type: "clinic", lat: -8.8200, lng: 13.2400, address: "Luanda" },
        { name: "Farmácia Popular", type: "pharmacy", lat: -8.8300, lng: 13.2500, address: "Luanda" },
        { name: "Hospital Provincial de Benguela", type: "hospital", lat: -12.5763, lng: 13.4055, address: "Benguela" },
        { name: "Clínica de Benguela", type: "clinic", lat: -12.5800, lng: 13.4100, address: "Benguela" },
        { name: "Hospital Central do Huambo", type: "hospital", lat: -12.7761, lng: 15.7392, address: "Huambo" },
        { name: "Farmácia Huambo", type: "pharmacy", lat: -12.7800, lng: 15.7400, address: "Huambo" },
        { name: "Hospital da Huíla", type: "hospital", lat: -14.9177, lng: 13.4925, address: "Lubango" },
        { name: "Clínica do Lubango", type: "clinic", lat: -14.9200, lng: 13.5000, address: "Lubango" },
        { name: "Hospital de Cabinda", type: "hospital", lat: -5.5500, lng: 12.2000, address: "Cabinda" },
        { name: "Hospital do Namibe", type: "hospital", lat: -15.1961, lng: 12.1522, address: "Namibe" },
    ];

    // ============================================================
    //  FUNÇÕES DO MAPA
    // ============================================================
    function getMarkerIcon(type) {
        const colors = {
            hospital: '#e53e3e',
            clinic: '#2b7a4b',
            pharmacy: '#ed8936'
        };
        const icons = {
            hospital: '🏥',
            clinic: '⚕️',
            pharmacy: '💊'
        };
        return L.divIcon({
            className: 'custom-marker',
            html: `<div style="background:${colors[type]};width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.3);font-size:14px;">${icons[type]}</div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });
    }

    function initMap() {
        if (map) return;
        map = L.map('map', {
            center: [-11.2027, 17.8739],
            zoom: 5,
            zoomControl: false
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap',
            maxZoom: 19
        }).addTo(map);

        locationsData.forEach(loc => {
            const marker = L.marker([loc.lat, loc.lng], { icon: getMarkerIcon(loc.type) })
                .addTo(map)
                .bindPopup(`<strong>${loc.name}</strong><br><small>${loc.address}</small>`);
            marker.locationData = loc;
            markers.push(marker);

            marker.on('click', () => {
                selectedMarker = marker;
                const t = translations[currentLang] || translations.pt;
                detailTitle.textContent = loc.name;
                detailAddress.textContent = loc.address;
                mapDetailPanel.classList.add('show');
            });
        });

        mapLoading.classList.add('hide');
    }

    function updateMapMarkers() {
        if (!map) return;
        markers.forEach(m => {
            const type = m.locationData.type;
            if (currentFilter === 'all' || type === currentFilter) {
                if (!map.hasLayer(m)) m.addTo(map);
            } else {
                if (map.hasLayer(m)) map.removeLayer(m);
            }
        });
    }

    function searchLocation(query) {
        if (!map || !query || query.trim().length < 2) return;
        const q = query.toLowerCase();
        const found = locationsData.find(loc =>
            loc.name.toLowerCase().includes(q) || loc.address.toLowerCase().includes(q)
        );
        if (found) {
            map.setView([found.lat, found.lng], 12);
            const marker = markers.find(m => m.locationData === found);
            if (marker) marker.openPopup();
            const t = translations[currentLang] || translations.pt;
            detailTitle.textContent = found.name;
            detailAddress.textContent = found.address;
            mapDetailPanel.classList.add('show');
        }
    }

    function getUserLocation() {
        if (!navigator.geolocation) {
            showToast(translations[currentLang].locationError, true);
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                if (!map) return;
                map.setView([latitude, longitude], 13);
                if (userMarker) map.removeLayer(userMarker);
                userMarker = L.circleMarker([latitude, longitude], {
                    radius: 10, color: '#2b7a4b', fillColor: '#2b7a4b', fillOpacity: 0.4, weight: 3
                }).addTo(map);
                userMarker.bindPopup('<strong>Minha localização</strong>').openPopup();
                showToast(translations[currentLang].locationSuccess);
            },
            () => {
                showToast(translations[currentLang].locationError, true);
            }
        );
    }

    function shareLocation() {
        const text = 'Angola, Luanda';
        if (navigator.share) {
            navigator.share({ title: 'KIMBARA', text: `Localização: ${text}`, url: window.location.href })
                .catch(() => {});
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(`${text} - ${window.location.href}`)
                .then(() => showToast(translations[currentLang].shareSuccess))
                .catch(() => showToast(translations[currentLang].shareError, true));
        } else {
            showToast(translations[currentLang].shareError, true);
        }
    }

    // ============================================================
    //  BLOQUEIO / DESBLOQUEIO DOS CAMPOS DE SENHA
    // ============================================================
    function setPasswordFieldsEnabled(enabled) {
        currentPasswordInput.disabled = !enabled;
        newPasswordInput.disabled = !enabled;
        confirmPasswordInput.disabled = !enabled;
        toggleCurrentBtn.disabled = !enabled;
        toggleNewBtn.disabled = !enabled;
        toggleConfirmBtn.disabled = !enabled;
        [currentPasswordGroup, newPasswordGroup, confirmPasswordGroup].forEach(group => {
            if (enabled) {
                group.classList.remove('locked');
            } else {
                group.classList.add('locked');
            }
        });

        if (lockHint) {
            lockHint.style.display = enabled ? 'none' : 'flex';
        }

        if (enabled) {
            currentPasswordInput.focus();
        }
    }

    function checkTokenAndUnlock() {
        const t = translations[currentLang] || translations.pt;
        const token = tokenInput.value.trim();

        if (tokenValidated && token === tokenValue) {
            setPasswordFieldsEnabled(true);
            if (lockHintText) lockHintText.innerText = t.tokenValidated;
            return;
        }

        if (tokenSent && tokenValue && /^\d{6}$/.test(token) && token === tokenValue) {
            if (!tokenValidated) {
                tokenValidated = true;
                if (lockHintText) lockHintText.innerText = t.tokenValidated;
                showToast(t.tokenValidated);
            }
            setPasswordFieldsEnabled(true);
            tokenError.innerText = '';
        } else {
            tokenValidated = false;
            setPasswordFieldsEnabled(false);
            if (lockHintText) lockHintText.innerText = t.lockHintText;
        }
    }

    // ============================================================
    //  FUNÇÕES DE IDIOMA
    // ============================================================
    function applyLanguage() {
        const t = translations[currentLang] || translations.pt;

        if (i18nEls.changeTitle) i18nEls.changeTitle.innerText = t.changeTitle;
        if (i18nEls.changeSubtitle) i18nEls.changeSubtitle.innerText = t.changeSubtitle;
        if (i18nEls.sectionIdentity) i18nEls.sectionIdentity.innerText = t.sectionIdentity;
        if (i18nEls.sectionSecurity) i18nEls.sectionSecurity.innerText = t.sectionSecurity;
        if (i18nEls.emailLabel) i18nEls.emailLabel.innerText = t.emailLabel;
        if (i18nEls.phoneLabel) i18nEls.phoneLabel.innerText = t.phoneLabel;
        if (i18nEls.tokenLabel) i18nEls.tokenLabel.innerText = t.tokenLabel;
        if (i18nEls.currentPasswordLabel) i18nEls.currentPasswordLabel.innerText = t.currentPasswordLabel;
        if (i18nEls.newPasswordLabel) i18nEls.newPasswordLabel.innerText = t.newPasswordLabel;
        if (i18nEls.confirmPasswordLabel) i18nEls.confirmPasswordLabel.innerText = t.confirmPasswordLabel;
        if (i18nEls.demoNote) i18nEls.demoNote.innerText = t.demoNote;
        if (btnTextSpan) btnTextSpan.innerText = t.btnText;
        if (i18nEls.backToLoginText) i18nEls.backToLoginText.innerText = t.backToLogin;
        if (i18nEls.profileText) i18nEls.profileText.innerText = t.profileMenu;
        if (i18nEls.settingsText) i18nEls.settingsText.innerText = t.settingsMenu;
        if (i18nEls.privacyText) i18nEls.privacyText.innerText = t.privacyMenu;
        if (i18nEls.logoutText) i18nEls.logoutText.innerText = t.logoutMenu;

        // Avatar
        if (avatarModalLabel) avatarModalLabel.innerHTML = `<i class="bi bi-person-circle me-2" style="color: var(--accent-green);"></i>${t.avatarTitle}`;
        if (uploadAvatarBtn) uploadAvatarBtn.innerHTML = `<i class="bi bi-upload"></i> ${t.uploadFile}`;
        if (cameraAvatarBtn) cameraAvatarBtn.innerHTML = `<i class="bi bi-camera"></i> ${t.takePhoto}`;
        if (removeAvatarBtn) removeAvatarBtn.innerHTML = `<i class="bi bi-trash"></i> ${t.removeAvatar}`;
        if (captureAvatarBtn) captureAvatarBtn.innerHTML = `<i class="bi bi-camera-fill"></i> ${t.capture}`;
        if (cancelCaptureBtn) cancelCaptureBtn.innerHTML = `<i class="bi bi-x-lg"></i> ${t.cancelCapture}`;
        if (saveAvatarBtn) saveAvatarBtn.innerHTML = `<i class="bi bi-check-lg"></i> ${t.saveAvatar}`;
        if (cameraHint) cameraHint.innerHTML = `<i class="bi bi-info-circle me-1"></i> ${t.cameraHint}`;
        if (editAvatarMenuItem) editAvatarMenuItem.innerHTML = `<i class="bi bi-camera"></i> <span>${t.editAvatarMenuItem}</span>`;

        // Botão token e legenda
        if (requestTokenText && !tokenSent) requestTokenText.innerText = t.requestTokenText;
        if (tokenLegendText && !tokenSent) tokenLegendText.innerText = t.tokenLegendText;
        if (tokenSent) {
            requestTokenText.innerText = t.tokenSentText;
            tokenLegendText.innerText = t.tokenReceivedLegend;
        }

        if (lockHintText) {
            if (tokenValidated) {
                lockHintText.innerText = t.tokenValidated;
            } else {
                lockHintText.innerText = t.lockHintText;
            }
        }

        if (i18nEls.mapDescription) i18nEls.mapDescription.innerText = t.mapDescription;
        if (i18nEls.filterAll) i18nEls.filterAll.innerText = t.all;
        if (i18nEls.filterHospital) i18nEls.filterHospital.innerText = t.hospitals;
        if (i18nEls.filterClinic) i18nEls.filterClinic.innerText = t.clinics;
        if (i18nEls.filterPharmacy) i18nEls.filterPharmacy.innerText = t.pharmacies;
        if (loadingText) loadingText.innerText = t.loadingMap;
        if (detailTitle && !selectedMarker) detailTitle.textContent = t.detailSelected;
        if (detailAddress && !selectedMarker) detailAddress.textContent = t.detailAddress;

        if (emailInput) emailInput.placeholder = t.emailPlaceholder;
        if (phoneInput) phoneInput.placeholder = t.phonePlaceholder;
        if (tokenInput) tokenInput.placeholder = t.tokenPlaceholder;
        if (currentPasswordInput) currentPasswordInput.placeholder = t.currentPasswordPlaceholder;
        if (newPasswordInput) newPasswordInput.placeholder = t.newPasswordPlaceholder;
        if (confirmPasswordInput) confirmPasswordInput.placeholder = t.confirmPasswordPlaceholder;
        if (mapSearchInput) mapSearchInput.placeholder = t.searchPlaceholder;

        if (themeBtn) themeBtn.title = t.themeToggle;
        if (myLocationBtn) myLocationBtn.title = t.myLocation;
        if (zoomInBtn) zoomInBtn.title = t.zoomIn;
        if (zoomOutBtn) zoomOutBtn.title = t.zoomOut;
        if (shareBtn) shareBtn.title = t.shareLocation;
        const langBtn = document.getElementById('langDropdown');
        if (langBtn) langBtn.title = t.languageSelector;
        const profileBtn = document.getElementById('profileDropdown');
        if (profileBtn) profileBtn.title = t.profileMenu;

        updateStrengthTextAndBar();
        updateMapMarkers();
    }

    // ============================================================
    //  FORÇA DE SENHA
    // ============================================================
    function checkPasswordStrength(password) {
        let score = 0;
        if (!password) return { score: 0, level: 'weak' };
        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        let level = 'weak';
        if (score >= 4) level = 'strong';
        else if (score >= 2) level = 'medium';
        return { score: Math.min(100, score * 20), level };
    }

    function updateStrengthTextAndBar() {
        const pwd = newPasswordInput.value;
        const { score, level } = checkPasswordStrength(pwd);
        strengthBar.style.width = `${score}%`;
        const t = translations[currentLang] || translations.pt;
        let levelText = '', color = '';
        if (level === 'weak') { levelText = t.weak; color = 'var(--progress-weak)'; }
        else if (level === 'medium') { levelText = t.medium; color = 'var(--progress-medium)'; }
        else { levelText = t.strong; color = 'var(--progress-strong)'; }
        strengthText.innerText = pwd ? `Força: ${levelText}` : t.strengthPlaceholder;
        strengthBar.style.backgroundColor = color;
        return level;
    }

    // ============================================================
    //  VALIDAÇÕES
    // ============================================================
    function validateEmail() {
        const t = translations[currentLang] || translations.pt;
        const value = emailInput.value.trim();
        if (!value) {
            emailError.innerText = t.emailRequired;
            return false;
        }
        const re = /^[^\s@]+@kimbara\.ao$/;
        if (!re.test(value)) {
            emailError.innerText = t.emailInvalid;
            return false;
        }
        emailError.innerText = '';
        return true;
    }

    function validatePhone() {
        const t = translations[currentLang] || translations.pt;
        const value = phoneInput.value.trim();
        if (!value) {
            phoneError.innerText = t.phoneRequired;
            return false;
        }
        const re = /^(\+244\s?)?\d{9}$/;
        if (!re.test(value.replace(/\s/g, ''))) {
            phoneError.innerText = t.phoneInvalid;
            return false;
        }
        phoneError.innerText = '';
        return true;
    }

    function validateToken() {
        const t = translations[currentLang] || translations.pt;
        const value = tokenInput.value.trim();
        if (!value) {
            tokenError.innerText = t.tokenRequired;
            return false;
        }
        if (!/^\d{6}$/.test(value)) {
            tokenError.innerText = t.tokenInvalid;
            return false;
        }
        tokenError.innerText = '';
        return true;
    }

    function validateCurrentPassword() {
        const t = translations[currentLang] || translations.pt;
        const value = currentPasswordInput.value.trim();
        if (!value) {
            currentError.innerText = t.currentRequired;
            return false;
        }
        currentError.innerText = '';
        return true;
    }

    function validateNewPassword() {
        const t = translations[currentLang] || translations.pt;
        const value = newPasswordInput.value;
        if (!value) {
            newError.innerText = t.newPasswordRequired;
            return false;
        }
        if (value.length < 8) {
            newError.innerText = t.newPasswordMinLength;
            return false;
        }
        newError.innerText = '';
        return true;
    }

    function validateConfirmPassword() {
        const t = translations[currentLang] || translations.pt;
        const newPwd = newPasswordInput.value;
        const confirmPwd = confirmPasswordInput.value;
        if (!confirmPwd) {
            confirmError.innerText = t.confirmRequired;
            return false;
        }
        if (newPwd !== confirmPwd) {
            confirmError.innerText = t.confirmMismatch;
            return false;
        }
        confirmError.innerText = '';
        return true;
    }

    function validateAllFields() {
        const okEmail = validateEmail();
        const okPhone = validatePhone();
        const okToken = validateToken();
        let okCurrent = true, okNew = true, okConfirm = true;
        if (tokenValidated) {
            okCurrent = validateCurrentPassword();
            okNew = validateNewPassword();
            okConfirm = validateConfirmPassword();
        }
        return okEmail && okPhone && okToken && okCurrent && okNew && okConfirm;
    }

    // ============================================================
    //  TOAST
    // ============================================================
    function showToast(message, isError = false) {
        toastMessageSpan.innerText = message;
        toastEl.classList.remove('d-none');
        toastEl.style.borderLeftColor = isError ? '#e53e3e' : 'var(--accent-green)';
        setTimeout(() => toastEl.classList.add('d-none'), 4000);
    }

    // ============================================================
    //  SOLICITAR TOKEN
    // ============================================================
    function requestToken() {
        const t = translations[currentLang] || translations.pt;

        if (!validateEmail() || !validatePhone()) {
            showToast(t.requestTokenFirst, true);
            return;
        }

        requestTokenBtn.disabled = true;
        requestTokenText.classList.add('d-none');
        tokenSpinner.classList.remove('d-none');

        setTimeout(() => {
            tokenSent = true;
            tokenValue = String(Math.floor(100000 + Math.random() * 900000));
            tokenInput.value = tokenValue;

            requestTokenBtn.classList.add('sent');
            requestTokenBtn.disabled = true;
            requestTokenText.classList.remove('d-none');
            requestTokenText.innerText = t.tokenSentText;
            tokenSpinner.classList.add('d-none');
            tokenIcon.className = 'bi bi-check-circle-fill';
            tokenLegendText.innerText = t.tokenReceivedLegend;
            showToast(t.tokenSentMsg + ' Token: ' + tokenValue);
            tokenError.innerText = '';

            checkTokenAndUnlock();
        }, 1500);
    }

    // ============================================================
    //  SIMULAÇÃO DE ALTERAÇÃO
    // ============================================================
    async function simulateChangePassword(email, phone, token, currentPwd, newPwd, confirmPwd) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const ok =
                    email && phone && token &&
                    currentPwd && newPwd && confirmPwd &&
                    newPwd === confirmPwd &&
                    newPwd.length >= 8 &&
                    /^\d{6}$/.test(token) &&
                    token === tokenValue;
                if (ok) {
                    resolve({ success: true, message: translations[currentLang].successMsg });
                } else {
                    resolve({ success: false, message: translations[currentLang].errorMsg });
                }
            }, 800);
        });
    }

    // ============================================================
    //  EVENTOS DO FORMULÁRIO
    // ============================================================
    changeForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!validateAllFields()) return;

        if (!tokenValidated) {
            showToast(translations[currentLang].tokenNotValidated, true);
            return;
        }

        btnTextSpan.classList.add('d-none');
        btnSpinner.classList.remove('d-none');
        changeBtn.disabled = true;

        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const token = tokenInput.value.trim();
        const currentPwd = currentPasswordInput.value.trim();
        const newPwd = newPasswordInput.value;
        const confirmPwd = confirmPasswordInput.value;

        const result = await simulateChangePassword(email, phone, token, currentPwd, newPwd, confirmPwd);

        btnTextSpan.classList.remove('d-none');
        btnSpinner.classList.add('d-none');
        changeBtn.disabled = false;

        showToast(result.message, !result.success);

        if (result.success) {
            emailInput.value = '';
            phoneInput.value = '';
            tokenInput.value = '';
            currentPasswordInput.value = '';
            newPasswordInput.value = '';
            confirmPasswordInput.value = '';
            emailError.innerText = '';
            phoneError.innerText = '';
            tokenError.innerText = '';
            currentError.innerText = '';
            newError.innerText = '';
            confirmError.innerText = '';

            tokenSent = false;
            tokenValue = '';
            tokenValidated = false;
            requestTokenBtn.classList.remove('sent');
            requestTokenBtn.disabled = false;
            requestTokenText.innerText = translations[currentLang].requestTokenText;
            tokenIcon.className = 'bi bi-shield-lock';
            tokenLegendText.innerText = translations[currentLang].tokenLegendText;

            setPasswordFieldsEnabled(false);
            if (lockHintText) lockHintText.innerText = translations[currentLang].lockHintText;

            updateStrengthTextAndBar();
        }
    });

    // ============================================================
    //  EVENTOS DE INPUT
    // ============================================================
    emailInput.addEventListener('input', validateEmail);
    phoneInput.addEventListener('input', validatePhone);

    tokenInput.addEventListener('input', () => {
        validateToken();
        checkTokenAndUnlock();
    });

    currentPasswordInput.addEventListener('input', validateCurrentPassword);
    newPasswordInput.addEventListener('input', () => {
        updateStrengthTextAndBar();
        validateNewPassword();
        if (confirmPasswordInput.value) validateConfirmPassword();
    });
    confirmPasswordInput.addEventListener('input', validateConfirmPassword);

    requestTokenBtn.addEventListener('click', requestToken);

    // ============================================================
    //  MOSTRAR/OCULTAR SENHA
    // ============================================================
    toggleCurrentBtn.addEventListener('click', () => {
        if (currentPasswordInput.disabled) return;
        const type = currentPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        currentPasswordInput.setAttribute('type', type);
        toggleCurrentBtn.querySelector('i').className = type === 'text' ? 'bi bi-eye' : 'bi bi-eye-slash';
    });

    toggleNewBtn.addEventListener('click', () => {
        if (newPasswordInput.disabled) return;
        const type = newPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        newPasswordInput.setAttribute('type', type);
        toggleNewBtn.querySelector('i').className = type === 'text' ? 'bi bi-eye' : 'bi bi-eye-slash';
    });

    toggleConfirmBtn.addEventListener('click', () => {
        if (confirmPasswordInput.disabled) return;
        const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        confirmPasswordInput.setAttribute('type', type);
        toggleConfirmBtn.querySelector('i').className = type === 'text' ? 'bi bi-eye' : 'bi bi-eye-slash';
    });

    // ============================================================
    //  TEMA
    // ============================================================
    function setTheme(enableDark) {
        if (enableDark) {
            document.body.classList.add('dark');
            localStorage.setItem('humanNexusTheme', 'dark');
            themeBtn.querySelector('i').className = 'bi bi-sun-fill';
        } else {
            document.body.classList.remove('dark');
            localStorage.setItem('humanNexusTheme', 'light');
            themeBtn.querySelector('i').className = 'bi bi-moon-stars';
        }
    }

    themeBtn.addEventListener('click', () => {
        isDark = !isDark;
        setTheme(isDark);
    });

    // ============================================================
    //  IDIOMA
    // ============================================================
    document.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            currentLang = option.getAttribute('data-lang');
            localStorage.setItem('humanNexusLang', currentLang);
            applyLanguage();
            validateAllFields();
        });
    });

    // ============================================================
    //  EVENTOS DO MAPA
    // ============================================================
    myLocationBtn.addEventListener('click', getUserLocation);
    zoomInBtn.addEventListener('click', () => { if (map) map.zoomIn(); });
    zoomOutBtn.addEventListener('click', () => { if (map) map.zoomOut(); });
    shareBtn.addEventListener('click', shareLocation);

    mapSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            searchLocation(mapSearchInput.value);
        }
    });

    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.getAttribute('data-filter');
            updateMapMarkers();
        });
    });

    closeDetailBtn.addEventListener('click', () => {
        mapDetailPanel.classList.remove('show');
    });

    // ============================================================
    //  FECHAR TOAST
    // ============================================================
    if (closeToastBtn) {
        closeToastBtn.addEventListener('click', () => toastEl.classList.add('d-none'));
    }

    // ============================================================
    //  AVATAR – FUNÇÕES ATUALIZADAS COM IMAGEM IMPORTADA
    // ============================================================
    function updateProfileAvatarUI() {
        if (avatarDataUrl) {
            // Temos uma imagem personalizada guardada
            profileAvatarImg.src = avatarDataUrl;
            profileAvatarImg.style.display = 'block';
            profileAvatarImg.onerror = () => {
                // Se a imagem falhar, usar fallback
                profileAvatarImg.style.display = 'none';
                profileAvatarFallback.style.display = 'flex';
            };
            profileAvatarFallback.style.display = 'none';
        } else {
            // Sem avatar personalizado — usar imagem padrão importada
            profileAvatarImg.src = DEFAULT_AVATAR;
            profileAvatarImg.style.display = 'block';
            profileAvatarImg.onerror = () => {
                // Se a imagem padrão falhar, mostrar ícone
                profileAvatarImg.style.display = 'none';
                profileAvatarFallback.style.display = 'flex';
            };
            profileAvatarFallback.style.display = 'none';
        }
    }

    function showAvatarPreview(dataUrl) {
        if (dataUrl) {
            avatarPreviewImg.src = dataUrl;
            avatarPreviewImg.style.display = 'block';
            avatarPreviewImg.onerror = () => {
                avatarPreviewImg.style.display = 'none';
                avatarPreviewFallback.style.display = 'flex';
            };
            avatarPreviewFallback.style.display = 'none';
        } else {
            avatarPreviewImg.style.display = 'none';
            avatarPreviewFallback.style.display = 'flex';
        }
    }

    function resetAvatarModal() {
        pendingAvatarDataUrl = avatarDataUrl;
        showAvatarPreview(pendingAvatarDataUrl || DEFAULT_AVATAR);
        stopCamera();
        captureActions.style.display = 'none';
        cameraHint.style.display = 'none';
        avatarCameraPreview.style.display = 'none';
        uploadAvatarBtn.style.display = 'inline-flex';
        cameraAvatarBtn.style.display = 'inline-flex';
        removeAvatarBtn.style.display = 'inline-flex';
        avatarFileInput.value = '';
    }

    function openAvatarModal() {
        resetAvatarModal();
        avatarModal.show();
    }

    editAvatarMenuItem.addEventListener('click', (e) => {
        e.preventDefault();
        const dropdown = bootstrap.Dropdown.getInstance(document.getElementById('profileDropdown'));
        if (dropdown) dropdown.hide();
        openAvatarModal();
    });

    // Upload de ficheiro
    uploadAvatarBtn.addEventListener('click', () => {
        avatarFileInput.click();
    });

    avatarFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const t = translations[currentLang] || translations.pt;
        if (!file.type.startsWith('image/')) {
            showToast(t.invalidFile, true);
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            showToast(t.fileTooLarge, true);
            return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
            pendingAvatarDataUrl = ev.target.result;
            showAvatarPreview(pendingAvatarDataUrl);
        };
        reader.readAsDataURL(file);
    });

    // Câmara
    async function startCamera() {
        const t = translations[currentLang] || translations.pt;
        try {
            cameraStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } },
                audio: false
            });
            avatarCameraPreview.srcObject = cameraStream;
            avatarCameraPreview.style.display = 'block';
            avatarPreviewImg.style.display = 'none';
            avatarPreviewFallback.style.display = 'none';
            cameraHint.style.display = 'block';
            captureActions.style.display = 'flex';
            uploadAvatarBtn.style.display = 'none';
            cameraAvatarBtn.style.display = 'none';
            removeAvatarBtn.style.display = 'none';
            isCameraActive = true;
        } catch (err) {
            showToast(t.cameraError, true);
            console.warn('Camera error:', err);
        }
    }

    function stopCamera() {
        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
            cameraStream = null;
        }
        avatarCameraPreview.srcObject = null;
        avatarCameraPreview.style.display = 'none';
        isCameraActive = false;
        cameraHint.style.display = 'none';
        captureActions.style.display = 'none';
        uploadAvatarBtn.style.display = 'inline-flex';
        cameraAvatarBtn.style.display = 'inline-flex';
        removeAvatarBtn.style.display = 'inline-flex';
        showAvatarPreview(pendingAvatarDataUrl || DEFAULT_AVATAR);
    }

    cameraAvatarBtn.addEventListener('click', startCamera);

    captureAvatarBtn.addEventListener('click', () => {
        if (!isCameraActive || !cameraStream) return;
        const video = avatarCameraPreview;
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 640;
        const ctx = canvas.getContext('2d');
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        pendingAvatarDataUrl = dataUrl;
        stopCamera();
        showAvatarPreview(dataUrl);
    });

    cancelCaptureBtn.addEventListener('click', () => {
        stopCamera();
    });

    // Remover avatar — volta à imagem padrão
    removeAvatarBtn.addEventListener('click', () => {
        const t = translations[currentLang] || translations.pt;
        pendingAvatarDataUrl = '';
        showAvatarPreview(DEFAULT_AVATAR);
        showToast(t.avatarRemoved);
    });

    // Guardar avatar
    saveAvatarBtn.addEventListener('click', () => {
        const t = translations[currentLang] || translations.pt;
        avatarDataUrl = pendingAvatarDataUrl;
        if (avatarDataUrl) {
            localStorage.setItem('humanNexusAvatar', avatarDataUrl);
        } else {
            localStorage.removeItem('humanNexusAvatar');
        }
        updateProfileAvatarUI();
        showToast(t.avatarSaved);
        avatarModal.hide();
        stopCamera();
    });

    // Cancelar / fechar modal
    avatarCancelBtn.addEventListener('click', () => {
        stopCamera();
    });

    avatarModalEl.addEventListener('hidden.bs.modal', () => {
        stopCamera();
        pendingAvatarDataUrl = avatarDataUrl;
    });

    // Inicializar avatar com imagem importada padrão
    updateProfileAvatarUI();

    // ============================================================
    //  INICIALIZAÇÃO
    // ============================================================
    setTheme(isDark);
    applyLanguage();
    initMap();
    validateAllFields();

    setPasswordFieldsEnabled(false);
    if (lockHintText) lockHintText.innerText = (translations[currentLang] || translations.pt).lockHintText;
