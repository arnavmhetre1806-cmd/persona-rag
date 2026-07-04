const conversations = new Map();

function addMessage(sessionId, role, content) {

    if (!conversations.has(sessionId)) {
        conversations.set(sessionId, []);
    }

    conversations.get(sessionId).push({
        role,
        content,
    });
}

function getHistory(sessionId) {

    return conversations.get(sessionId) || [];
}

function clearHistory(sessionId) {

    conversations.delete(sessionId);
}

export {
    addMessage,
    getHistory,
    clearHistory,
};