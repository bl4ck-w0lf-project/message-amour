// Variables globales
let userName = "";
let selectedMessageType = "";
let customMessage = "";
let recipientName = "";
let messageLink = "";
let isDarkMode = false;
let escapeAttempts = 0;

// Messages modèles pour chaque type
const messageTemplates = {
    romantic: "Quand tu es là, tout devient plus lent, plus profond, plus intense. J’aime la façon dont ton sourire s’installe dans mes pensées sans demander la permission. Et dans ce calme brûlant que tu crées, je trouve enfin un lieu où mon cœur peut reposer et vibrer à la fois.Et chaque fois que je pense à toi, c’est mon âme entière qui se penche vers la tienne. 💘",
    sweet: "Je veux t’aimer doucement, comme on effleure quelque chose de fragile et précieux. Ta voix est une mélodie calme qui apaise mes pensées les plus agitées. Avec toi, même le silence devient une présence rassurante.Et sans le savoir, tu rends tout autour de toi plus paisible.🥰",
    poetic: "Ton regard est une mer calme où mon âme aime se perdre. Chaque battement de mon cœur écrit ton nom sur les rivages de mes pensées. Et même quand tu es loin, je te sens encore vibrer en moi comme une douce musique.Je t’aime comme la nuit aime les étoiles, sans les posséder, mais sans jamais les oublier. Tu es cette lumière discrète qui éclaire mes ombres les plus silencieuses. 🌙",
    humorous: "Je ne savais pas que quelqu’un pouvait être à la fois aussi doux et aussi troublant. Mon cœur hésite entre rester calme et battre plus fort. Finalement, il choisit toujours toi.Tu devrais être illégale : tu rends accro.  😄",
    passionate: "Il y a des endroits en toi que mon cœur reconnaît sans jamais les avoir touchés. Je brûle lentement… et tu es la seule raison pour laquelle je ne veux pas m’éteindre. Tu es mon obsession la plus douce, ma passion la plus folle. Et mon cœur, docile, s’y abandonne doucement. 🔥",
    sincere: "Il y a dans ta présence une douceur qui apaise mes tempêtes. Tes mots me touchent sans me blesser, comme une caresse invisible. Je pourrais rester là, simplement, à t’aimer en silence. Ton sourire suffit à alléger mes journées les plus lourdes. Et ton existence, à elle seule, rend la mienne plus belle. 🤗"
};

// Titres pour chaque type
const messageTitles = {
    romantic: "Romantique Passionné 💘",
    sweet: "Doux et Tendre 🥰",
    poetic: "Poétique et Lyrique 🌙",
    humorous: "Humoristique et Léger 😄",
    passionate: "Passionné et Intense 🔥",
    sincere: "Simple et Sincère 🤗"
};

// Éléments DOM
const welcomeScreen = document.getElementById('welcomeScreen');
const mainApp = document.getElementById('mainApp');
const messageViewPage = document.getElementById('messageViewPage');
const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const userNameInput = document.getElementById('userName');
const continueBtn = document.getElementById('continueBtn');
const currentUserName = document.getElementById('currentUserName');

// Éléments pour les étapes de messages
const stepMessageType = document.getElementById('stepMessageType');
const stepCustomize = document.getElementById('stepCustomize');
const stepShare = document.getElementById('stepShare');
const nextStepBtn = document.getElementById('nextStepBtn');
const messageCards = document.querySelectorAll('.message-card');
const customMessageInput = document.getElementById('customMessage');
const charCount = document.getElementById('charCount');
const useTemplateBtn = document.getElementById('useTemplateBtn');
const previewMessageBtn = document.getElementById('previewMessageBtn');
const backToTypesBtn = document.getElementById('backToTypesBtn');
const previewTitle = document.getElementById('previewTitle');
const previewRecipient = document.getElementById('previewRecipient');
const previewMessage = document.getElementById('previewMessage');
const previewSignature = document.getElementById('previewSignature');
const recipientNameInput = document.getElementById('recipientName');
const emojiButtons = document.querySelectorAll('.emoji-btn');

// Éléments pour le partage
const backToCustomizeBtn = document.getElementById('backToCustomizeBtn');
const finalRecipient = document.getElementById('finalRecipient');
const finalMessage = document.getElementById('finalMessage');
const finalSignature = document.getElementById('finalSignature');
const messageLinkInput = document.getElementById('messageLink');
const copyLinkBtn = document.getElementById('copyLinkBtn');
const newMessageBtn = document.getElementById('newMessageBtn');
const resetBtn = document.getElementById('resetBtn');

// Boutons de partage dans l'application principale
const whatsappBtn = document.getElementById('whatsappBtn');
const messengerBtn = document.getElementById('messengerBtn');
const snapchatBtn = document.getElementById('snapchatBtn');
const emailBtn = document.getElementById('emailBtn');

// Éléments pour la page de visualisation
const viewSenderName = document.getElementById('viewSenderName');
const viewRecipientName = document.getElementById('viewRecipientName');
const viewMessage = document.getElementById('viewMessage');
const viewSignature = document.getElementById('viewSignature');
const viewMessageLink = document.getElementById('viewMessageLink');
const viewCopyLinkBtn = document.getElementById('viewCopyLinkBtn');
const createYourOwnBtn = document.getElementById('createYourOwnBtn');
const viewWhatsappBtn = document.getElementById('viewWhatsappBtn');
const viewMessengerBtn = document.getElementById('viewMessengerBtn');
const viewSnapchatBtn = document.getElementById('viewSnapchatBtn');
const viewEmailBtn = document.getElementById('viewEmailBtn');
const shareToNewPersonBtn = document.getElementById('shareToNewPersonBtn');

// ===== NOUVELLES FONCTIONS DE SAUVEGARDE =====
function saveAppState() {
    const state = {
        userName: userName,
        selectedMessageType: selectedMessageType,
        customMessage: customMessage,
        recipientName: recipientName,
        currentStep: getCurrentStep(),
        welcomeStep: getWelcomeStep()
    };
    sessionStorage.setItem('appState', JSON.stringify(state));
}

function getCurrentStep() {
    if (!mainApp.classList.contains('hidden')) {
        if (!stepMessageType.classList.contains('hidden')) return 'messageType';
        if (!stepCustomize.classList.contains('hidden')) return 'customize';
        if (!stepShare.classList.contains('hidden')) return 'share';
        return 'main';
    }
    if (!messageViewPage.classList.contains('hidden')) return 'view';
    return null;
}

function getWelcomeStep() {
    if (!welcomeScreen.classList.contains('hidden')) {
        if (!step1.classList.contains('hidden')) return 'step1';
        if (!step2.classList.contains('hidden')) return 'step2';
    }
    return null;
}

function restoreAppState() {
    const savedState = sessionStorage.getItem('appState');
    if (!savedState) return false;
    
    try {
        const state = JSON.parse(savedState);
        
        // Restaurer les données
        userName = state.userName || "";
        selectedMessageType = state.selectedMessageType || "";
        customMessage = state.customMessage || "";
        recipientName = state.recipientName || "";
        
        // Afficher le nom si présent
        if (userName && currentUserName) {
            currentUserName.textContent = userName;
        }
        
        // Restaurer la sélection du type de message
        if (selectedMessageType) {
            messageCards.forEach(card => {
                if (card.getAttribute('data-type') === selectedMessageType) {
                    card.classList.add('selected');
                    if (nextStepBtn) {
                        nextStepBtn.classList.remove('hidden');
                        nextStepBtn.classList.add('pulse');
                    }
                }
            });
        }
        
        // Restaurer les champs de texte
        if (customMessage && customMessageInput) {
            customMessageInput.value = customMessage;
        }
        if (recipientName && recipientNameInput) {
            recipientNameInput.value = recipientName;
        }
        
        // Mettre à jour l'aperçu et le compteur
        updatePreview();
        updateCharCount();
        
        return true;
    } catch (e) {
        console.error("Erreur de restauration", e);
        return false;
    }
}

// ===== FONCTIONS EXISTANTES =====
// Fonction pour créer des cœurs qui tombent
function createHearts(count, emoji = "❤️") {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'falling-heart';
            heart.innerHTML = emoji;
            
            const left = Math.random() * 100;
            heart.style.left = `${left}vw`;
            
            const duration = 3 + Math.random() * 3;
            heart.style.animationDuration = `${duration}s`;
            
            const size = 20 + Math.random() * 30;
            heart.style.fontSize = `${size}px`;
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, duration * 1000);
        }, i * 200);
    }
}

// Fonction pour faire fuir le bouton "Non"
function escapeButton(button) {
    escapeAttempts++;
    
    const messages = [
        "😅 Non, pas encore...",
        "🤔 Peut-être l'année prochaine ?",
        "😬 L'amour c'est compliqué...",
        "😳 Je préfère ne pas répondre",
        "🙈 La vérité fait peur",
        "🥺 Je cherche encore mon âme sœur",
        "😔 L'amour m'a oublié",
        "🤫 C'est un secret",
        "😇 L'amour viendra quand il voudra",
        "💔 Mon cœur est en réparation"
    ];
    
    const messageIndex = Math.min(escapeAttempts - 1, messages.length - 1);
    button.textContent = messages[messageIndex];
    
    const colors = ['bg-red-100', 'bg-yellow-100', 'bg-blue-100', 'bg-green-100', 'bg-purple-100', 'bg-pink-100'];
    const textColors = ['text-red-800', 'text-yellow-800', 'text-blue-800', 'text-green-800', 'text-purple-800', 'text-pink-800'];
    
    colors.forEach(color => button.classList.remove(color));
    textColors.forEach(color => button.classList.remove(color));
    
    const randomIndex = Math.floor(Math.random() * colors.length);
    button.classList.add(colors[randomIndex], textColors[randomIndex]);
    
    const difficulty = Math.min(escapeAttempts * 15, 80);
    
    const maxX = window.innerWidth - button.offsetWidth - 40;
    const maxY = window.innerHeight - button.offsetHeight - 40;
    
    const randomX = Math.max(20, Math.min(maxX, Math.random() * maxX));
    const randomY = Math.max(20, Math.min(maxY, Math.random() * maxY));
    
    button.style.position = 'fixed';
    button.style.left = `${randomX}px`;
    button.style.top = `${randomY}px`;
    button.style.zIndex = '10000';
    
    button.classList.add('shake');
    setTimeout(() => button.classList.remove('shake'), 500);
    
    createHearts(3, ["❤️", "💔", "💖"][escapeAttempts % 3]);
    
    if (escapeAttempts >= 8) {
        button.style.display = 'none';
        yesBtn.innerHTML = '<i class="fas fa-heart mr-2"></i> OK, créons un message ! ✍️';
        yesBtn.style.animation = 'pulse 1s infinite';
        yesBtn.style.transform = 'scale(1.1)';
        
        createHearts(10, "💘");
        
        const message = document.createElement('p');
        message.className = 'text-pink-500 font-bold mt-4 animate-bounce';
        message.innerHTML = 'Les plus belles histoires commencent par un message ! 💌';
        step1.appendChild(message);
    }
}

// Gestion du bouton "Non"
noBtn.addEventListener('mouseover', function() {
    escapeButton(this);
});

noBtn.addEventListener('touchstart', function(e) {
    e.preventDefault();
    escapeButton(this);
});

// Gestion du bouton "Oui"
yesBtn.addEventListener('click', function() {
    createHearts(8, "💖");
    
    setTimeout(() => {
        step1.classList.add('hidden');
        step2.classList.remove('hidden');
        saveAppState(); // Sauvegarde après changement d'étape
        
        setTimeout(() => createHearts(5, "✨"), 500);
    }, 800);
});

// Gestion de la continuation
continueBtn.addEventListener('click', function() {
    userName = userNameInput.value.trim();
    
    if (userName) {
        createHearts(12, "🎉");
        
        currentUserName.textContent = userName;
        
        welcomeScreen.style.opacity = '0';
        setTimeout(() => {
            welcomeScreen.style.display = 'none';
            mainApp.classList.remove('hidden');
            
            document.querySelectorAll('.slide-in').forEach((el, index) => {
                setTimeout(() => {
                    el.style.animation = 'slideIn 0.8s ease-out forwards';
                }, index * 150);
            });
            
            setTimeout(() => createHearts(15, "❤️"), 1000);
            saveAppState(); // Sauvegarde après transition
        }, 800);
    } else {
        userNameInput.style.borderColor = '#ef4444';
        userNameInput.style.animation = 'shake 0.5s ease';
        
        setTimeout(() => {
            userNameInput.style.borderColor = '#fbcfe8';
            userNameInput.style.animation = '';
        }, 500);
        
        createHearts(2, "💔");
    }
});

// Gestion de la touche Entrée
userNameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        continueBtn.click();
    }
});

// Vérifier si on arrive avec des paramètres de message
function checkForMessageInURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const senderParam = urlParams.get('sender');
    const recipientParam = urlParams.get('recipient');
    const messageParam = urlParams.get('message');
    
    if (senderParam || recipientParam || messageParam) {
        // Décoder les paramètres
        const sender = decodeURIComponent(senderParam || "Quelqu'un");
        const recipient = decodeURIComponent(recipientParam || "vous");
        const message = decodeURIComponent(messageParam || "Je pense à vous 💖");
        
        showMessageView({
            sender: sender,
            recipient: recipient,
            message: message
        });
        
        return true;
    }
    return false;
}

// Afficher la page de visualisation du message
function showMessageView(messageData) {
    mainApp.classList.add('hidden');
    welcomeScreen.classList.add('hidden');
    messageViewPage.classList.remove('hidden');
    messageViewPage.classList.add('slide-in');
    
    if (isDarkMode) {
        messageViewPage.classList.add('dark-mode');
    }
    
    // Remplir les données du message
    viewSenderName.textContent = messageData.sender || "Quelqu'un";
    viewRecipientName.textContent = messageData.recipient || "vous";
    viewMessage.textContent = messageData.message;
    viewSignature.textContent = messageData.sender || "Quelqu'un";
    
    // Générer le lien pour ce message
    const currentUrl = window.location.origin + window.location.pathname + 
        `?sender=${encodeURIComponent(messageData.sender)}` +
        `&recipient=${encodeURIComponent(messageData.recipient)}` +
        `&message=${encodeURIComponent(messageData.message)}`;
    
    viewMessageLink.value = currentUrl;
    
    // Mettre à jour les liens de partage
    const shareText = `💌 Message d'amour de ${messageData.sender} pour vous! ${currentUrl}`;
    
    viewWhatsappBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    viewMessengerBtn.href = `fb-messenger://share?link=${encodeURIComponent(currentUrl)}`;
    viewSnapchatBtn.href = `https://www.snapchat.com/add?text=${encodeURIComponent(shareText)}`;
    viewEmailBtn.href = `mailto:?subject=Message d'Amour de ${messageData.sender}&body=${encodeURIComponent(shareText)}`;
    
    createHearts(10, "💌");
}

// Gestion du bouton "Partager à mon tour"
function setupShareToNewPersonButton() {
    if (shareToNewPersonBtn) {
        shareToNewPersonBtn.addEventListener('click', function() {
            // Créer des cœurs qui tombent
            createHearts(10, "💝");
            
            // Rediriger vers la première page (écran de bienvenue)
            messageViewPage.classList.add('hidden');
            mainApp.classList.add('hidden');
            welcomeScreen.classList.remove('hidden');
            welcomeScreen.style.opacity = '1';
            welcomeScreen.style.display = 'flex';
            
            // Réinitialiser l'écran de bienvenue à l'étape 1
            step1.classList.remove('hidden');
            step2.classList.add('hidden');
            
            // Réinitialiser les champs
            userNameInput.value = '';
            
            // Supprimer les paramètres de l'URL
            window.history.replaceState({}, document.title, window.location.pathname);
            
            // Sauvegarde après réinitialisation
            saveAppState();
            
            // Animation de retour
            setTimeout(() => {
                createHearts(5, "🎯");
                
                // Afficher un message de bienvenue
                const welcomeMessage = document.createElement('div');
                welcomeMessage.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-pink-500 text-white px-6 py-3 rounded-full z-50 animate-bounce';
                welcomeMessage.innerHTML = '<i class="fas fa-heart mr-2"></i> Créez votre message d\'amour ! 💌';
                document.body.appendChild(welcomeMessage);
                
                setTimeout(() => {
                    if (welcomeMessage.parentNode) {
                        welcomeMessage.parentNode.removeChild(welcomeMessage);
                    }
                }, 3000);
            }, 500);
        });
    }
}

// ===== NOUVELLE INITIALISATION AVEC RESTAURATION =====
document.addEventListener('DOMContentLoaded', function() {
    // 1. Vérifier d'abord si des paramètres de message sont dans l'URL
    const hasMessage = checkForMessageInURL();
    
    if (!hasMessage) {
        // 2. Essayer de restaurer l'état précédent
        const restored = restoreAppState();
        
        // 3. Restaurer la navigation si nécessaire
        const savedState = sessionStorage.getItem('appState');
        if (savedState) {
            try {
                const state = JSON.parse(savedState);
                
                // Restaurer l'écran de bienvenue
                if (state.welcomeStep) {
                    welcomeScreen.style.display = 'flex';
                    welcomeScreen.classList.remove('hidden');
                    mainApp.classList.add('hidden');
                    messageViewPage.classList.add('hidden');
                    
                    if (state.welcomeStep === 'step1') {
                        step1.classList.remove('hidden');
                        step2.classList.add('hidden');
                    } else if (state.welcomeStep === 'step2') {
                        step1.classList.add('hidden');
                        step2.classList.remove('hidden');
                    }
                }
                // Restaurer l'application principale
                else if (state.currentStep) {
                    welcomeScreen.style.display = 'none';
                    mainApp.classList.remove('hidden');
                    messageViewPage.classList.add('hidden');
                    
                    // Cacher toutes les étapes d'abord
                    stepMessageType.classList.add('hidden');
                    stepCustomize.classList.add('hidden');
                    stepShare.classList.add('hidden');
                    
                    // Afficher l'étape appropriée
                    if (state.currentStep === 'messageType') {
                        stepMessageType.classList.remove('hidden');
                    } else if (state.currentStep === 'customize') {
                        stepCustomize.classList.remove('hidden');
                        stepCustomize.classList.add('slide-in');
                    } else if (state.currentStep === 'share') {
                        stepShare.classList.remove('hidden');
                        stepShare.classList.add('slide-in');
                    }
                }
                // Restaurer la page de visualisation
                else if (state.currentStep === 'view') {
                    // Ne rien faire, on reste sur messageViewPage
                }
                // Sinon, afficher l'accueil
                else {
                    welcomeScreen.style.display = 'flex';
                    welcomeScreen.classList.remove('hidden');
                    mainApp.classList.add('hidden');
                    messageViewPage.classList.add('hidden');
                    step1.classList.remove('hidden');
                    step2.classList.add('hidden');
                }
            } catch (e) {
                console.error("Erreur de restauration de navigation", e);
                // En cas d'erreur, afficher l'accueil
                welcomeScreen.style.display = 'flex';
                welcomeScreen.classList.remove('hidden');
                mainApp.classList.add('hidden');
                messageViewPage.classList.add('hidden');
                step1.classList.remove('hidden');
                step2.classList.add('hidden');
            }
        } else {
            // Pas d'état sauvegardé, afficher l'accueil
            welcomeScreen.style.display = 'flex';
            welcomeScreen.classList.remove('hidden');
            mainApp.classList.add('hidden');
            messageViewPage.classList.add('hidden');
            step1.classList.remove('hidden');
            step2.classList.add('hidden');
        }
    }
    
    // Configurer le bouton "Partager à mon tour"
    setupShareToNewPersonButton();
    
    // Initialiser les animations de fade-in
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (Math.random() > 0.7) {
                    createHearts(1, "✨");
                }
            }
        });
    }, { threshold: 0.1 });
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
    
    // Créer quelques cœurs au chargement
    setTimeout(() => createHearts(3, "💖"), 1000);
    
    // Observer pour détecter les changements dynamiques
    const mutationObserver = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList') {
                // Vérifier si le bouton "Partager à mon tour" a été ajouté
                const newShareBtn = document.getElementById('shareToNewPersonBtn');
                if (newShareBtn && !newShareBtn.hasAttribute('data-listener-added')) {
                    newShareBtn.setAttribute('data-listener-added', 'true');
                    setupShareToNewPersonButton();
                }
            }
        });
    });
    
    // Observer les changements dans le body
    mutationObserver.observe(document.body, { childList: true, subtree: true });
});

// Sélection du type de message
messageCards.forEach(card => {
    card.addEventListener('click', function() {
        messageCards.forEach(c => c.classList.remove('selected'));
        this.classList.add('selected');
        selectedMessageType = this.getAttribute('data-type');
        nextStepBtn.classList.remove('hidden');
        nextStepBtn.classList.add('pulse');
        updatePreview();
        createHearts(2, "✨");
        saveAppState(); // Sauvegarde après sélection
    });
});

// Bouton suivant
nextStepBtn.addEventListener('click', function() {
    stepMessageType.classList.add('hidden');
    stepCustomize.classList.remove('hidden');
    stepCustomize.classList.add('slide-in');
    
    if (selectedMessageType && messageTemplates[selectedMessageType]) {
        customMessageInput.value = messageTemplates[selectedMessageType];
        updateCharCount();
        updatePreview();
    }
    
    createHearts(5, "💝");
    saveAppState(); // Sauvegarde après changement d'étape
});

// Compteur de caractères
customMessageInput.addEventListener('input', function() {
    updateCharCount();
    customMessage = this.value;
    updatePreview();
    saveAppState(); // Sauvegarde après modification
});

function updateCharCount() {
    const length = customMessageInput.value.length;
    charCount.textContent = `${length}/500 caractères`;
    
    if (length > 450) {
        charCount.classList.add('text-red-500');
    } else {
        charCount.classList.remove('text-red-500');
    }
}

// Utiliser le modèle
useTemplateBtn.addEventListener('click', function() {
    if (selectedMessageType && messageTemplates[selectedMessageType]) {
        customMessageInput.value = messageTemplates[selectedMessageType];
        updateCharCount();
        customMessage = customMessageInput.value;
        updatePreview();
        createHearts(2, "✨");
        saveAppState(); // Sauvegarde après utilisation du modèle
    }
});

// Boutons d'emoji
emojiButtons.forEach(button => {
    button.addEventListener('click', function() {
        const emoji = this.getAttribute('data-emoji');
        const textarea = customMessageInput;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        
        textarea.value = textarea.value.substring(0, start) + emoji + textarea.value.substring(end);
        textarea.selectionStart = textarea.selectionEnd = start + emoji.length;
        customMessage = textarea.value;
        updateCharCount();
        updatePreview();
        textarea.focus();
        
        createHearts(1, emoji);
        saveAppState(); // Sauvegarde après ajout d'emoji
    });
});

// Mettre à jour l'aperçu
function updatePreview() {
    if (selectedMessageType) {
        previewTitle.textContent = messageTitles[selectedMessageType];
        
        const recipient = recipientNameInput.value || "mon amour";
        previewRecipient.innerHTML = `Cher/Chère <span class="font-bold">${recipient}</span>,`;
        
        const message = customMessageInput.value || messageTemplates[selectedMessageType] || "Je pense à vous 💖";
        previewMessage.textContent = message;
        previewSignature.innerHTML = `Avec tout mon amour,<br><span class="font-bold">${userName}</span>`;
        
        finalRecipient.innerHTML = `Cher/Chère <span class="font-bold">${recipient}</span>,`;
        finalMessage.textContent = message;
        finalSignature.innerHTML = `Avec tout mon amour,<br><span class="font-bold">${userName}</span>`;
    }
}

// Écouter les changements dans les champs
recipientNameInput.addEventListener('input', function() {
    recipientName = this.value;
    updatePreview();
    saveAppState(); // Sauvegarde après modification
});

customMessageInput.addEventListener('input', updatePreview);

// Sauvegarder et générer le lien
function generateMessageLink() {
    const sender = userName;
    const recipient = recipientNameInput.value || "mon amour";
    const message = customMessageInput.value || messageTemplates[selectedMessageType] || "Je pense à vous 💖";
    
    // Générer le lien avec les données encodées dans l'URL
    const baseUrl = window.location.origin + window.location.pathname;
    messageLink = `${baseUrl}?sender=${encodeURIComponent(sender)}&recipient=${encodeURIComponent(recipient)}&message=${encodeURIComponent(message)}`;
    messageLinkInput.value = messageLink;
    
    return {
        sender: sender,
        recipient: recipient,
        message: message
    };
}

// Prévisualiser le message
previewMessageBtn.addEventListener('click', function() {
    recipientName = recipientNameInput.value;
    customMessage = customMessageInput.value;
    
    // Générer le lien avec les données
    const messageData = generateMessageLink();
    
    // Mettre à jour les liens de partage
    const shareText = `💌 Message d'amour de ${userName} pour ${recipientName || "vous"}! ${messageLink}`;
    
    whatsappBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    messengerBtn.href = `fb-messenger://share?link=${encodeURIComponent(messageLink)}`;
    snapchatBtn.href = `https://www.snapchat.com/add?text=${encodeURIComponent(shareText)}`;
    emailBtn.href = `mailto:?subject=Message d'Amour de ${userName}&body=${encodeURIComponent(shareText)}`;
    
    // Passer à l'étape de partage
    stepCustomize.classList.add('hidden');
    stepShare.classList.remove('hidden');
    stepShare.classList.add('slide-in');
    
    createHearts(8, "🚀");
    saveAppState(); // Sauvegarde après changement d'étape
});

// Retour au choix du type
backToTypesBtn.addEventListener('click', function() {
    stepCustomize.classList.add('hidden');
    stepMessageType.classList.remove('hidden');
    createHearts(3, "↩️");
    saveAppState(); // Sauvegarde après retour
});

// Retour à la personnalisation
backToCustomizeBtn.addEventListener('click', function() {
    stepShare.classList.add('hidden');
    stepCustomize.classList.remove('hidden');
    createHearts(3, "✏️");
    saveAppState(); // Sauvegarde après retour
});

// Copier le lien dans l'application principale
copyLinkBtn.addEventListener('click', function() {
    messageLinkInput.select();
    document.execCommand('copy');
    
    const originalText = this.innerHTML;
    this.innerHTML = '<i class="fas fa-check"></i>';
    this.classList.add('copied');
    
    createHearts(3, "📋");
    
    setTimeout(() => {
        this.innerHTML = originalText;
        this.classList.remove('copied');
    }, 2000);
});

// Copier le lien dans la page de visualisation
viewCopyLinkBtn.addEventListener('click', function() {
    viewMessageLink.select();
    document.execCommand('copy');
    
    const originalText = this.innerHTML;
    this.innerHTML = '<i class="fas fa-check"></i>';
    this.classList.add('copied');
    
    createHearts(3, "📋");
    
    setTimeout(() => {
        this.innerHTML = originalText;
        this.classList.remove('copied');
    }, 2000);
});

// Nouveau message depuis l'application principale
newMessageBtn.addEventListener('click', function() {
    resetApp();
    saveAppState(); // Sauvegarde après réinitialisation
});

// Nouveau message depuis la page de visualisation
createYourOwnBtn.addEventListener('click', function() {
    messageViewPage.classList.add('hidden');
    mainApp.classList.remove('hidden');
    resetApp();
    createHearts(10, "✨");
    saveAppState(); // Sauvegarde après transition
});

// Réinitialiser
resetBtn.addEventListener('click', function() {
    resetApp();
    saveAppState(); // Sauvegarde après réinitialisation
});

function resetApp() {
    selectedMessageType = "";
    customMessage = "";
    recipientName = "";
    
    messageCards.forEach(card => card.classList.remove('selected'));
    stepShare.classList.add('hidden');
    stepCustomize.classList.add('hidden');
    stepMessageType.classList.remove('hidden');
    nextStepBtn.classList.add('hidden');
    
    customMessageInput.value = "";
    recipientNameInput.value = "";
    messageLinkInput.value = "";
    
    previewTitle.textContent = "Message d'Amour";
    previewRecipient.innerHTML = "Cher/Chère [Destinataire],";
    previewMessage.textContent = "Votre message d'amour apparaîtra ici. Personnalisez-le pour qu'il reflète parfaitement vos sentiments. ❤️";
    previewSignature.innerHTML = "Avec tout mon amour,<br><span class='font-bold'>[Votre nom]</span>";
    
    document.querySelectorAll('.slide-in').forEach(el => {
        el.style.animation = 'none';
        setTimeout(() => {
            el.style.animation = 'slideIn 0.8s ease-out forwards';
        }, 10);
    });
    
    // Supprimer les paramètres de l'URL
    window.history.replaceState({}, document.title, window.location.pathname);
}

// Sauvegarde avant de quitter la page
window.addEventListener('beforeunload', function() {
    saveAppState();
});