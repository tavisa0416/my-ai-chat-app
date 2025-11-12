// trustoken API 配置
const API_KEY = 'sk-Q6PtokWkiYJ03Fky9sy0x9ODSKPexarEDBbZXyD43gsfGkIn'; // 使用原始的 aiPY API 密钥
const API_URL = 'https://api.trustoken.ai/v1/chat/completions'; // 根据搜索结果更新的 API 端点

// 扩展的知识库数据，包含更多医学专业知识和前沿信息
const knowledgeBase = {
    // 基础医学概念
    "基础医学": "基础医学是研究人的生命和疾病的现象与本质及其变化规律的自然科学，为疾病防治提供理论和技术基础。现代基础医学融合了分子生物学、细胞生物学、生物化学、生理学、病理学等多学科知识。",
    "人体九大系统": "人体由九大系统组成：运动系统、消化系统、呼吸系统、泌尿系统、生殖系统、内分泌系统、免疫系统、神经系统和循环系统。各系统相互协调，维持机体稳态。",
    "运动系统": "由骨、关节和骨骼肌组成，约占成人体重的60%。主要功能是支撑身体、保护内脏和产生运动。近年来研究发现，骨骼肌还具有内分泌功能，可分泌肌因子调节全身代谢。",
    "消化系统": "包括消化道（口腔、咽、食管、胃、小肠、大肠）和消化腺（唾液腺、肝脏、胰腺等），负责食物分解吸收。肠道微生物群作为人体第二基因组，在消化、免疫调节中发挥重要作用。",
    "呼吸系统": "由呼吸道（鼻、咽、喉、气管、支气管）和肺组成，主要功能是进行气体交换，吸入氧气，呼出二氧化碳。肺泡-毛细血管屏障是呼吸系统的关键结构。",
    "泌尿系统": "由肾脏、输尿管、膀胱和尿道组成，主要功能是排出机体新陈代谢中产生的废物和多余的液体。肾脏还参与血压调节、红细胞生成和骨骼健康维持。",
    "生殖系统": "分为男性生殖系统（睾丸、附睾、输精管等）和女性生殖系统（卵巢、输卵管、子宫等），承担繁殖功能。辅助生殖技术为不孕不育患者带来希望。",
    "内分泌系统": "通过腺体分泌激素调节生理活动，主要腺体包括垂体、甲状腺、肾上腺、胰腺等。内分泌干扰物对人类健康的影响是当前研究热点。",
    "免疫系统": "由免疫器官（骨髓、胸腺、脾脏、淋巴结等）、免疫细胞和免疫分子组成，是人体抵御病原菌侵犯的保卫系统。免疫检查点抑制剂在肿瘤治疗中取得突破性进展。",
    "神经系统": "由脑、脊髓和周围神经组成，是人体结构和功能最复杂的系统，在体内起主导作用。神经可塑性是神经系统适应环境变化的重要机制。",
    "循环系统": "由心血管系统（心脏、血管、血液）和淋巴系统组成，主要功能是运输氧气、营养物质、激素和代谢废物。心血管疾病仍是全球死亡的主要原因。",
    "人体概述": "人体是由各种不同单个细胞构成的复杂而又有高度组织的结构，它们协同工作，可实现维持生命所必需的特定功能。系统生物学为理解人体复杂性提供了新视角。",

    // 医学前沿领域
    "精准医学": "精准医学是一种基于个体基因、环境和生活方式差异的医疗模式，旨在为每位患者提供最合适的治疗方案。基因组学、蛋白质组学等组学技术是精准医学的重要支撑。",
    "免疫治疗": "免疫治疗通过激活或增强患者自身免疫系统来对抗疾病，尤其在肿瘤治疗中显示出巨大潜力。CAR-T细胞疗法、PD-1抑制剂等是免疫治疗的代表性技术。",
    "基因编辑": "CRISPR-Cas9等基因编辑技术使精确修改DNA序列成为可能，在遗传病治疗、作物改良等领域具有广阔应用前景。伦理和安全性问题是当前关注焦点。",
    "再生医学": "再生医学旨在修复、替代或再生人体细胞、组织或器官，恢复其正常功能。干细胞治疗、组织工程是再生医学的重要方向。",
    "人工智能医学": "人工智能在医学影像诊断、药物发现、个性化治疗等方面发挥重要作用。深度学习算法在某些领域已达到或超越人类专家水平。",
    "微生物组学": "人体微生物组被称为第二基因组，与多种疾病发生发展密切相关。微生物组调节为疾病治疗提供了新思路。",
    "纳米医学": "纳米医学利用纳米技术改善药物递送、疾病诊断和治疗效果。纳米载体可提高药物靶向性，减少副作用。",
    "数字医学": "数字医学利用数字技术改善医疗服务质量和效率。远程医疗、可穿戴设备、电子健康记录等是数字医学的重要组成部分。",

    // 专业医学术语
    "细胞因子": "细胞因子是由多种细胞产生的具有调节细胞功能的小分子蛋白质，包括白细胞介素、干扰素、肿瘤坏死因子等，在免疫调节、炎症反应中发挥关键作用。",
    "信号转导": "信号转导是指细胞外信号通过受体传递到细胞内，引起细胞生物学效应的过程。异常信号转导与多种疾病发生相关。",
    "表观遗传学": "表观遗传学研究基因表达的可遗传变化，不涉及DNA序列改变。DNA甲基化、组蛋白修饰是主要的表观遗传机制。",
    "代谢组学": "代谢组学是研究生物体内所有代谢物的科学，为疾病诊断、药物作用机制研究提供重要信息。",
    "蛋白质组学": "蛋白质组学研究细胞、组织或生物体中所有蛋白质的表达水平、修饰状态和功能，是系统生物学的重要组成部分。"
};

// 对话历史记录，用于实现渐进性对话
let conversationHistory = [
    {
        role: "system",
        content: "你是一个专业的医学智能助手，能够提供准确、简洁、专业的医学知识问答。请使用中文回答，保持逻辑清晰，术语准确。对于复杂问题，请分点阐述。"
    }
];

// 缓存机制，提高响应速度
const responseCache = new Map();
const CACHE_EXPIRY = 5 * 60 * 1000; // 5分钟缓存

// DOM元素
const chatHistory = document.getElementById('chatHistory');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');
const knowledgeBaseContent = document.getElementById('knowledgeBaseContent');

// 添加消息到聊天历史记录
function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.textContent = content;
    
    const messageTime = document.createElement('div');
    messageTime.className = 'message-time';
    messageTime.textContent = new Date().toLocaleTimeString();
    
    messageDiv.appendChild(messageContent);
    messageDiv.appendChild(messageTime);
    
    chatHistory.appendChild(messageDiv);
    
    // 滚动到最新消息
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

// 调用 trustoken API 获取回复
async function getAIResponse(userMessage) {
    // 检查缓存
    const cachedResponse = getFromCache(userMessage);
    if (cachedResponse) {
        return cachedResponse;
    }
    
    try {
        // 将用户消息添加到对话历史
        conversationHistory.push({
            role: "user",
            content: userMessage
        });
        
        // 设置较短的超时时间以提高响应速度
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000); // 15秒超时
        
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4-turbo", // 使用默认模型
                messages: conversationHistory,
                temperature: 0.5, // 降低随机性以提高一致性
                max_tokens: 800 // 减少token数量以提高速度
            }),
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`API 请求失败: ${response.status}`);
        }
        
        const data = await response.json();
        const aiResponse = data.choices?.[0]?.message?.content || data.reply || "抱歉，我没有理解您的问题。";
        
        // 将AI回复添加到对话历史
        conversationHistory.push({
            role: "assistant",
            content: aiResponse
        });
        
        // 限制对话历史长度，避免过长
        if (conversationHistory.length > 8) {
            // 保留系统消息和最近的7条对话
            conversationHistory = [conversationHistory[0], ...conversationHistory.slice(-7)];
        }
        
        // 缓存响应
        addToCache(userMessage, aiResponse);
        
        return aiResponse;
    } catch (error) {
        console.error('API 调用错误:', error);
        // 如果 API 调用失败，使用本地模拟回复
        return getLocalAIResponse(userMessage);
    }
}

// 缓存管理函数
function addToCache(query, response) {
    const cacheEntry = {
        response: response,
        timestamp: Date.now()
    };
    responseCache.set(query, cacheEntry);
}

function getFromCache(query) {
    const cached = responseCache.get(query);
    if (cached && (Date.now() - cached.timestamp) < CACHE_EXPIRY) {
        return cached.response;
    }
    // 清除过期缓存
    if (cached && (Date.now() - cached.timestamp) >= CACHE_EXPIRY) {
        responseCache.delete(query);
    }
    return null;
}

// 本地模拟回复（当 API 不可用时使用）
function getLocalAIResponse(userMessage) {
    // 简单的关键词匹配回复逻辑
    const lowerMessage = userMessage.toLowerCase();
    
    // 医学专业回复
    if (lowerMessage.includes('精准医学')) {
        return "精准医学是一种基于个体基因、环境和生活方式差异的医疗模式。它通过基因组学、蛋白质组学等组学技术，为每位患者提供最合适的治疗方案。这种方法在肿瘤治疗、罕见病诊断等领域显示出巨大潜力。";
    } else if (lowerMessage.includes('免疫治疗')) {
        return "免疫治疗是通过激活或增强患者自身免疫系统来对抗疾病的治疗方法。主要技术包括:\n1. 免疫检查点抑制剂（如PD-1/PD-L1抑制剂）\n2. CAR-T细胞疗法\n3. 癌症疫苗\n4. 细胞因子治疗\n这类疗法在多种恶性肿瘤治疗中取得了突破性进展。";
    } else if (lowerMessage.includes('基因编辑') || lowerMessage.includes('crispr')) {
        return "CRISPR-Cas9是目前最常用的基因编辑技术，具有以下特点:\n• 精确性：可针对特定DNA序列进行切割\n• 高效性：编辑效率远超传统方法\n• 简单性：设计和操作相对简便\n应用领域包括遗传病治疗、作物改良、基础研究等。但其伦理和安全性问题仍需谨慎考虑。";
    } else if (lowerMessage.includes('微生物组')) {
        return "人体微生物组是指与人体共生的微生物群落，具有以下功能:\n• 参与营养物质代谢\n• 调节免疫系统发育\n• 维持肠道屏障功能\n• 影响药物代谢\n失调与炎症性肠病、肥胖、糖尿病、自闭症等多种疾病相关。";
    } else if (lowerMessage.includes('再生医学')) {
        return "再生医学旨在修复、替代或再生人体细胞、组织或器官，恢复其正常功能。主要方向包括:\n1. 干细胞治疗\n2. 组织工程\n3. 器官3D打印\n4. 基因治疗\n为器官衰竭、组织损伤等提供了新的治疗希望。";
    } else if (lowerMessage.includes('人工智能医学') || lowerMessage.includes('ai医学')) {
        return "人工智能在医学领域的应用主要包括:\n• 医学影像诊断（如CT、MRI图像识别）\n• 病理切片分析\n• 药物发现与设计\n• 个性化治疗方案推荐\n• 疾病风险预测\n深度学习算法在某些领域已达到或超越人类专家水平。";
    } else if (lowerMessage.includes('基础医学')) {
        return "基础医学是研究人的生命和疾病的现象与本质及其变化规律的自然科学，为疾病防治提供理论和技术基础。主要学科包括:\n• 人体解剖学\n• 组织胚胎学\n• 生理学\n• 生物化学\n• 分子生物学\n• 病理学\n• 药理学\n• 免疫学\n• 微生物学\n• 寄生虫学";
    } else if (lowerMessage.includes('人体九大系统')) {
        return "人体由九大系统组成:\n1. 运动系统：骨、关节、骨骼肌\n2. 消化系统：消化道和消化腺\n3. 呼吸系统：呼吸道和肺\n4. 泌尿系统：肾脏、输尿管、膀胱、尿道\n5. 生殖系统：男女生殖器官\n6. 内分泌系统：内分泌腺体\n7. 免疫系统：免疫器官、细胞和分子\n8. 神经系统：脑、脊髓、周围神经\n9. 循环系统：心血管系统和淋巴系统\n各系统相互协调，维持机体稳态。";
    } else if (lowerMessage.includes('你好') || lowerMessage.includes('您好')) {
        return "您好！我是医学AI智能助手，可以为您提供专业的医学知识问答和前沿信息解读。请问有什么我可以帮助您的吗？";
    } else if (lowerMessage.includes('谢谢') || lowerMessage.includes('感谢')) {
        return "不客气！如果您有任何医学相关问题，随时可以向我提问。我会尽力为您提供准确、专业的信息。";
    } else if (lowerMessage.includes('再见') || lowerMessage.includes('拜拜')) {
        return "再见！希望我们的交流对您有所帮助。如有其他医学问题，欢迎随时回来咨询。";
    } else {
        // 默认回复
        const defaultResponses = [
            "这是一个很有意义的医学问题。为了给您提供更准确的信息，请您详细描述一下具体想了解的内容？",
            "我理解您的关注点。医学问题往往涉及多个方面，您最关心的是哪个具体环节呢？",
            "感谢您的提问。基于当前医学研究，我可以为您提供以下信息...",
            "关于这个问题，最新的医学研究显示...",
            "这是临床上常见的关注点。根据循证医学证据，建议从以下几个方面考虑..."
        ];
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
}

// 检索相关知识
function searchKnowledgeBase(query) {
    const lowerQuery = query.toLowerCase();
    const results = [];
    
    // 在知识库中查找匹配的条目
    for (const [key, value] of Object.entries(knowledgeBase)) {
        if (key.includes(query) || value.includes(query) || lowerQuery.includes(key.toLowerCase())) {
            results.push(`${key}: ${value}`);
        }
    }
    
    // 如果没有找到精确匹配，尝试更宽松的匹配
    if (results.length === 0) {
        for (const [key, value] of Object.entries(knowledgeBase)) {
            const keywords = query.split(' ');
            for (const keyword of keywords) {
                if (keyword.length > 1 && (key.includes(keyword) || value.includes(keyword))) {
                    results.push(`${key}: ${value}`);
                    break;
                }
            }
        }
    }
    
    return results.length > 0 ? results.slice(0, 3) : ["未找到相关基础知识内容"];
}

// 更新知识库显示
function updateKnowledgeBase(query) {
    const results = searchKnowledgeBase(query);
    knowledgeBaseContent.innerHTML = '';
    
    if (results.length > 0 && results[0] !== "未找到相关基础知识内容") {
        results.forEach(result => {
            const p = document.createElement('p');
            p.textContent = result;
            knowledgeBaseContent.appendChild(p);
        });
    } else {
        knowledgeBaseContent.innerHTML = '<p>暂无相关基础知识内容</p>';
    }
}

// 发送消息
async function sendMessage() {
    const message = userInput.value.trim();
    
    if (message) {
        // 添加用户消息
        addMessage(message, true);
        
        // 清空输入框
        userInput.value = '';
        
        // 检索相关知识
        updateKnowledgeBase(message);
        
        // 显示"AI正在输入"的提示
        const thinkingMessage = addThinkingMessage();
        
        try {
            // 获取AI回复
            const aiResponse = await getAIResponse(message);
            
            // 移除"AI正在输入"的提示
            if (thinkingMessage && thinkingMessage.parentNode) {
                thinkingMessage.parentNode.removeChild(thinkingMessage);
            }
            
            // 添加AI回复
            addMessage(aiResponse, false);
        } catch (error) {
            // 移除"AI正在输入"的提示
            if (thinkingMessage && thinkingMessage.parentNode) {
                thinkingMessage.parentNode.removeChild(thinkingMessage);
            }
            
            // 添加错误消息
            addMessage("抱歉，获取回复时出现了问题。请稍后再试。", false);
        }
    }
}

// 添加"AI正在输入"的提示消息
function addThinkingMessage() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.id = 'thinkingMessage';
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.textContent = 'AI正在快速处理中...';
    
    const messageTime = document.createElement('div');
    messageTime.className = 'message-time';
    messageTime.textContent = new Date().toLocaleTimeString();
    
    messageDiv.appendChild(messageContent);
    messageDiv.appendChild(messageTime);
    
    chatHistory.appendChild(messageDiv);
    
    // 滚动到最新消息
    chatHistory.scrollTop = chatHistory.scrollHeight;
    
    return messageDiv;
}

// 事件监听器
sendButton.addEventListener('click', sendMessage);

userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// 页面加载完成后聚焦到输入框
document.addEventListener('DOMContentLoaded', () => {
    userInput.focus();
});