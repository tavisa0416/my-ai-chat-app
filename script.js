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
    "蛋白质组学": "蛋白质组学研究细胞、组织或生物体中所有蛋白质的表达水平、修饰状态和功能，是系统生物学的重要组成部分。",

    // 常见疾病与治疗
    "糖尿病": "糖尿病是一种以高血糖为特征的代谢性疾病，主要分为1型糖尿病和2型糖尿病。典型症状包括多饮、多尿、多食和体重下降。治疗包括饮食控制、运动、药物治疗和胰岛素治疗。",
    "高血压": "高血压是指动脉血压持续升高的慢性疾病，通常定义为收缩压≥140mmHg和/或舒张压≥90mmHg。长期高血压可导致心脑血管疾病。治疗包括生活方式干预和降压药物。",
    "冠心病": "冠心病是由于冠状动脉粥样硬化导致心肌缺血缺氧而引起的心脏病。典型症状为胸痛（心绞痛）。治疗包括药物治疗、介入治疗和外科手术。",
    "癌症": "癌症是机体细胞异常增殖形成的恶性肿瘤。常见类型包括肺癌、胃癌、肝癌、乳腺癌等。治疗方法包括手术、放疗、化疗、靶向治疗和免疫治疗。",
    "心脏病": "心脏病是心脏疾病的总称，包括冠心病、心律失常、心肌病、心脏瓣膜病等多种类型。常见症状有胸痛、心悸、气短、水肿等。预防措施包括健康饮食、规律运动、戒烟限酒、控制体重。治疗方法根据具体类型而定，可能包括药物治疗、介入治疗或外科手术。",
    "心律失常": "心律失常是指心脏跳动的节律异常，包括心跳过快、过慢或不规则。常见类型有房颤、室性早搏等。可能由心脏疾病、电解质紊乱、药物等因素引起。治疗方法包括药物治疗、电复律、射频消融等。",
    "心肌梗死": "心肌梗死是由于冠状动脉急性闭塞导致心肌缺血性坏死的严重疾病。典型症状为剧烈胸痛、出汗、恶心、气短等。紧急处理包括立即就医、溶栓治疗或介入治疗。预防措施包括控制危险因素如高血压、糖尿病、高血脂等。",

    // 药物知识
    "抗生素": "抗生素是一类能抑制或杀灭细菌的药物。常见类型包括青霉素类、头孢菌素类、大环内酯类等。使用时需注意适应症、剂量和不良反应，避免滥用导致耐药性。",
    "疫苗": "疫苗是用于预防传染病的生物制品，通过激发人体免疫反应产生特异性免疫力。常见疫苗包括乙肝疫苗、流感疫苗、HPV疫苗等。",

    // 健康管理
    "健康饮食": "健康饮食应遵循多样化、均衡化原则，包括充足的蔬菜水果、适量的蛋白质、控制油脂和盐分摄入。避免过度加工食品和高糖饮料。",
    "运动健身": "规律运动有助于维持身体健康，推荐每周至少150分钟中等强度有氧运动。运动类型包括有氧运动、力量训练和柔韧性训练。",
    "心理健康": "心理健康与身体健康同等重要。保持良好心理状态的方法包括压力管理、社交支持、充足睡眠和寻求专业帮助。",

    // 具体疾病详细信息
    "冠心病详细信息": "冠心病是由于冠状动脉粥样硬化导致心肌缺血缺氧而引起的心脏病。病理机制：血脂沉积在动脉壁形成斑块，导致血管狭窄，心肌供血不足。典型症状：胸痛（心绞痛）、胸闷、气短，尤其在活动时加重。诊断方法：心电图、心脏彩超、冠状动脉造影等。治疗原则：药物治疗（抗血小板药、他汀类药、β受体阻滞剂）、介入治疗（支架植入）、外科手术（冠状动脉搭桥）。预防措施：控制血压、血糖、血脂，戒烟限酒，规律运动，健康饮食。",
    "糖尿病详细信息": "糖尿病是一种以高血糖为特征的代谢性疾病。病理机制：1型糖尿病是胰岛β细胞被破坏导致胰岛素绝对缺乏；2型糖尿病是胰岛素抵抗和胰岛功能缺陷。典型症状：多饮、多尿、多食、体重下降（三多一少）。慢性并发症：糖尿病肾病、视网膜病变、神经病变、心血管疾病。治疗原则：1型糖尿病需胰岛素治疗；2型糖尿病采用生活方式干预和药物治疗。血糖控制目标：空腹血糖4.4-7.0mmol/L，餐后2小时<10.0mmol/L，HbA1c<7%。",
    "高血压详细信息": "高血压是指动脉血压持续升高的慢性疾病。病理机制：外周血管阻力增加和/或心输出量增加导致血压升高。分类：原发性高血压（90-95%，原因不明）和继发性高血压（5-10%，由其他疾病引起）。危险因素：遗传、高盐饮食、肥胖、缺乏运动、精神压力、吸烟饮酒。靶器官损害：左心室肥厚、肾功能损害、视网膜病变、脑血管病变。治疗原则：生活方式干预（限盐、减重、运动）和降压药物治疗。血压控制目标：<140/90mmHg，糖尿病或肾病患者<130/80mmHg。",

    // 2025年医学前沿内容
    "2025年医学前沿": "2025年医学领域的最新进展包括：1. 精准医学：基于基因组学、蛋白质组学等多组学数据的个体化治疗方案；2. 人工智能医学：大语言模型在临床决策支持、医学影像诊断中的应用；3. 基因编辑：CRISPR技术在遗传病治疗中的临床应用扩展；4. 再生医学：干细胞治疗和组织工程在器官修复中的突破；5. 微生物组学：肠道菌群调节在疾病治疗中的应用；6. 数字医学：可穿戴设备和远程监护技术的发展。",
    "肿瘤免疫治疗2025": "2025年肿瘤免疫治疗的最新进展：1. 双特异性抗体：同时靶向肿瘤细胞和免疫细胞，增强治疗效果；2. 个体化肿瘤疫苗：基于患者肿瘤突变谱定制的疫苗；3. CAR-T细胞疗法优化：新一代CAR-T细胞具有更好的安全性和疗效；4. 免疫联合治疗：免疫检查点抑制剂与其他疗法的组合应用；5. 微生物组调节：通过调节肠道菌群增强免疫治疗效果。",
    "心血管疾病2025": "2025年心血管疾病诊疗新进展：1. 人工智能辅助诊断：AI心电图分析提高心律失常识别准确率；2. 经导管介入技术：TAVR适应症扩大至低风险患者；3. 心肌再生治疗：干细胞和基因治疗促进心肌修复；4. 精准抗凝治疗：基因检测指导抗凝药物选择；5. 远程监护：可穿戴设备实时监测心血管风险。"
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
const CACHE_EXPIRY = 10 * 60 * 1000; // 10分钟缓存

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
        const timeoutId = setTimeout(() => controller.abort(), 8000); // 8秒超时
        
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4-turbo", // 使用默认模型
                messages: conversationHistory,
                temperature: 0.3, // 进一步降低随机性以提高一致性
                max_tokens: 500 // 减少token数量以提高速度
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
        if (conversationHistory.length > 10) {
            // 保留系统消息和最近的9条对话
            conversationHistory = [conversationHistory[0], ...conversationHistory.slice(-9)];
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
    // 精确匹配
    const cached = responseCache.get(query);
    if (cached && (Date.now() - cached.timestamp) < CACHE_EXPIRY) {
        return cached.response;
    }
    
    // 模糊匹配相似问题
    const lowerQuery = query.toLowerCase();
    for (const [key, value] of responseCache.entries()) {
        if (key.toLowerCase().includes(lowerQuery) || lowerQuery.includes(key.toLowerCase())) {
            if ((Date.now() - value.timestamp) < CACHE_EXPIRY) {
                return value.response;
            }
        }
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
        return "精准医学是一种基于个体基因、环境和生活方式差异的医疗模式。它通过基因组学、蛋白质组学等组学技术，为每位患者提供最合适的治疗方案。这种方法在肿瘤治疗、罕见病诊断等领域显示出巨大潜力。\n\n精准医学的核心要素包括：\n1. 基因组测序：识别个体遗传变异\n2. 生物标志物检测：评估疾病风险和药物反应\n3. 个体化治疗：根据患者特征制定治疗方案\n4. 动态调整：根据治疗反应调整方案\n\n实际应用案例：\n• 肿瘤靶向治疗：根据肿瘤基因突变选择靶向药物\n• 华法林剂量调整：根据基因型确定抗凝药物剂量\n• 罕见病诊断：通过全外显子测序识别致病基因\n\n技术挑战：\n• 数据解读复杂性\n• 伦理和隐私问题\n• 成本效益平衡\n• 临床转化难度";
    } else if (lowerMessage.includes('免疫治疗')) {
        return "免疫治疗是通过激活或增强患者自身免疫系统来对抗疾病的治疗方法。主要技术包括:\n1. 免疫检查点抑制剂（如PD-1/PD-L1抑制剂）\n2. CAR-T细胞疗法\n3. 癌症疫苗\n4. 细胞因子治疗\n\n免疫治疗的优势：\n• 靶向性更强，副作用相对较小\n• 可能产生持久的抗肿瘤免疫记忆\n• 对某些传统治疗无效的患者有效\n\n局限性：\n• 并非对所有患者都有效\n• 可能引发免疫相关不良反应\n• 治疗成本较高\n\n最新进展（2025年）：\n• 双特异性抗体药物：同时靶向两个抗原\n• 个体化肿瘤疫苗：基于患者肿瘤突变定制\n• 微生物组调节：通过肠道菌群增强疗效\n• 联合治疗策略：多种免疫疗法组合使用";
    } else if (lowerMessage.includes('基因编辑') || lowerMessage.includes('crispr')) {
        return "CRISPR-Cas9是目前最常用的基因编辑技术，具有以下特点:\n• 精确性：可针对特定DNA序列进行切割\n• 高效性：编辑效率远超传统方法\n• 简单性：设计和操作相对简便\n\n应用领域包括:\n1. 遗传病治疗：如镰状细胞病、地中海贫血\n2. 肿瘤治疗：改造免疫细胞增强抗癌能力\n3. 基础研究：构建疾病模型\n4. 农业：改良作物性状\n\n伦理和安全性问题:\n• 脱靶效应风险\n• 生殖细胞编辑的伦理争议\n• 长期影响尚不明确\n\n2025年最新进展:\n• 碱基编辑技术：精确改变单个DNA碱基\n• 引导编辑技术：更安全的基因修改方法\n• 体内基因编辑：直接在患者体内进行编辑\n• 监管框架完善：各国制定相关法规";
    } else if (lowerMessage.includes('微生物组')) {
        return "人体微生物组是指与人体共生的微生物群落，具有以下功能:\n• 参与营养物质代谢\n• 调节免疫系统发育\n• 维持肠道屏障功能\n• 影响药物代谢\n\n失调与多种疾病相关:\n• 炎症性肠病\n• 肥胖和糖尿病\n• 自闭症\n• 过敏性疾病\n\n调节方法:\n• 合理使用抗生素\n• 增加膳食纤维摄入\n• 适量补充益生菌\n• 保持健康生活方式\n\n临床应用进展:\n• 粪菌移植治疗复发性艰难梭菌感染\n• 微生物组检测指导个体化治疗\n• 益生菌产品治疗特定疾病\n• 微生物组药物研发";
    } else if (lowerMessage.includes('再生医学')) {
        return "再生医学旨在修复、替代或再生人体细胞、组织或器官，恢复其正常功能。主要方向包括:\n1. 干细胞治疗\n2. 组织工程\n3. 器官3D打印\n4. 基因治疗\n\n临床应用:\n• 造血干细胞移植治疗血液系统疾病\n• 皮肤组织工程修复烧伤\n• 软骨修复\n• 角膜再生\n\n前景与挑战:\n• 为器官衰竭患者带来希望\n• 技术复杂，成本高昂\n• 安全性和有效性需长期验证\n\n2025年最新突破:\n• 诱导多能干细胞（iPSC）临床试验\n• 3D生物打印复杂组织\n• 器官芯片技术模拟人体器官\n• 个性化再生治疗方案";
    } else if (lowerMessage.includes('人工智能医学') || lowerMessage.includes('ai医学')) {
        return "人工智能在医学领域的应用主要包括:\n• 医学影像诊断（如CT、MRI图像识别）\n• 病理切片分析\n• 药物发现与设计\n• 个性化治疗方案推荐\n• 疾病风险预测\n\n具体案例:\n• Google DeepMind's AI在眼科疾病诊断方面达到专家水平\n• IBM Watson for Oncology辅助肿瘤治疗决策\n• AI辅助新冠肺炎影像诊断\n\n挑战:\n• 数据隐私和安全\n• 算法透明度和可解释性\n• 医生与AI的协作模式\n\n2025年最新进展:\n• 大语言模型在医学问答中的应用\n• 多模态AI整合影像、文本和基因数据\n• 边缘计算设备实现实时诊断\n• 联邦学习保护患者隐私";
    } else if (lowerMessage.includes('基础医学')) {
        return "基础医学是研究人的生命和疾病的现象与本质及其变化规律的自然科学，为疾病防治提供理论和技术基础。主要学科包括:\n• 人体解剖学\n• 组织胚胎学\n• 生理学\n• 生物化学\n• 分子生物学\n• 病理学\n• 药理学\n• 免疫学\n• 微生物学\n• 寄生虫学\n\n研究方法:\n• 实验研究\n• 临床观察\n• 流行病学调查\n• 分子生物学技术\n\n意义:\n• 揭示生命现象本质\n• 阐明疾病发生机制\n• 为临床医学提供理论基础\n\n2025年发展趋势:\n• 系统生物学整合多组学数据\n• 单细胞测序技术解析细胞异质性\n• 人工智能辅助基础医学研究\n• 精准医学基础理论发展";
    } else if (lowerMessage.includes('人体九大系统')) {
        return "人体由九大系统组成:\n1. 运动系统：骨、关节、骨骼肌\n2. 消化系统：消化道和消化腺\n3. 呼吸系统：呼吸道和肺\n4. 泌尿系统：肾脏、输尿管、膀胱、尿道\n5. 生殖系统：男女生殖器官\n6. 内分泌系统：内分泌腺体\n7. 免疫系统：免疫器官、细胞和分子\n8. 神经系统：脑、脊髓、周围神经\n9. 循环系统：心血管系统和淋巴系统\n\n各系统特点:\n• 相互独立又相互联系\n• 协调工作维持机体稳态\n• 任何一个系统异常都可能影响整体健康\n• 系统间存在复杂的调节机制\n\n2025年新发现:\n• 脑-肠轴调节机制\n• 免疫-神经系统交互作用\n• 微生物组对各系统的影响\n• 系统间信号分子网络";
    } else if (lowerMessage.includes('糖尿病')) {
        return "糖尿病是一种以高血糖为特征的代谢性疾病，主要分为1型糖尿病和2型糖尿病。\n\n1型糖尿病:\n• 多发生在儿童和青少年\n• 胰岛β细胞被破坏，胰岛素绝对缺乏\n• 需要终身胰岛素治疗\n\n2型糖尿病:\n• 多发生在成年人，尤其肥胖者\n• 胰岛素抵抗和胰岛功能缺陷\n• 可通过生活方式干预和药物治疗\n\n典型症状:\n• 多饮、多尿、多食\n• 体重下降\n• 疲乏无力\n\n并发症:\n• 心血管疾病\n• 肾病\n• 视网膜病变\n• 神经病变\n\n治疗原则:\n• 血糖控制目标\n• 综合管理\n• 预防并发症\n\n2025年治疗新进展:\n• 人工胰腺闭环系统\n• GLP-1受体激动剂心血管保护\n• 个体化血糖控制目标\n• 肠道菌群调节治疗";
    } else if (lowerMessage.includes('高血压')) {
        return "高血压是指动脉血压持续升高的慢性疾病，通常定义为收缩压≥140mmHg和/或舒张压≥90mmHg。\n\n分类:\n• 原发性高血压（90-95%）：原因不明\n• 继发性高血压（5-10%）：由其他疾病引起\n\n危险因素:\n• 遗传因素\n• 高盐饮食\n• 肥胖\n• 缺乏运动\n• 精神压力\n• 吸烟饮酒\n\n危害:\n• 心脏病\n• 脑卒中\n• 肾功能衰竭\n• 视网膜病变\n\n治疗:\n• 生活方式干预\n• 降压药物治疗\n• 定期监测\n• 并发症预防\n\n2025年诊疗新趋势:\n• 家庭血压监测智能化\n• 个体化降压药物选择\n• 肾脏去交感神经术\n• 精准医学指导治疗";
    } else if (lowerMessage.includes('心脏病')) {
        return "心脏病是心脏疾病的总称，涵盖了多种类型的心脏问题。\n\n主要类型包括:\n1. 冠心病：由于冠状动脉狭窄或阻塞导致心肌缺血\n2. 心律失常：心跳节律异常，如房颤、室性早搏等\n3. 心肌病：心肌结构和功能异常\n4. 心脏瓣膜病：心脏瓣膜狭窄或关闭不全\n5. 先天性心脏病：出生时就存在的心脏结构异常\n\n常见症状:\n• 胸痛或不适\n• 心悸（心跳加快或不规则）\n• 气短，尤其在活动时\n• 疲劳\n• 下肢水肿\n• 头晕或昏厥\n\n预防措施:\n• 健康饮食：低盐、低脂、富含蔬果\n• 规律运动：每周至少150分钟中等强度运动\n• 控制体重\n• 戒烟限酒\n• 管理压力\n• 定期体检\n\n治疗方法根据具体类型而定，可能包括:\n• 药物治疗\n• 介入治疗（如支架植入）\n• 外科手术\n• 生活方式调整\n\n2025年心脏病治疗进展:\n• 经导管主动脉瓣置换术（TAVR）适应症扩大\n• 心肌再生治疗临床试验\n• 人工智能辅助心脏病诊断\n• 个体化抗凝治疗\n\n如果您有心脏病相关症状，建议及时就医进行专业诊断和治疗。";
    } else if (lowerMessage.includes('心律失常')) {
        return "心律失常是指心脏跳动的节律异常，包括心跳过快、过慢或不规则。\n\n常见类型:\n1. 房颤：心房不规则快速跳动\n2. 室性早搏：心室提前收缩\n3. 心动过缓：心跳过慢\n4. 室上性心动过速：快速但规律的心跳\n\n可能原因:\n• 心脏疾病（如冠心病、心肌病）\n• 电解质紊乱（如钾、镁异常）\n• 药物副作用\n• 甲状腺功能异常\n• 咖啡因或酒精过量\n• 压力和焦虑\n\n症状:\n• 心悸\n• 胸闷\n• 头晕\n• 气短\n• 胸痛\n• 晕厥\n\n治疗方法:\n• 药物治疗（抗心律失常药）\n• 电复律（用电击恢复正常心律）\n• 射频消融术（通过导管消除异常电信号）\n• 起搏器植入\n• 生活方式调整\n\n2025年新技术:\n• 消融技术精准度提升\n• 可穿戴设备实时监测\n• 人工智能预测心律失常\n• 基因检测指导用药\n\n如果您经常感到心悸或有其他心律失常症状，建议咨询心脏科医生进行详细检查。";
    } else if (lowerMessage.includes('心肌梗死')) {
        return "心肌梗死是由于冠状动脉急性闭塞导致心肌缺血性坏死的严重疾病。\n\n典型症状:\n• 剧烈胸痛，常描述为压迫感或紧缩感\n• 疼痛可能放射到左臂、颈部、下颌或背部\n• 出汗\n• 恶心和呕吐\n• 气短\n• 头晕或昏厥\n\n紧急处理:\n1. 立即拨打急救电话\n2. 如有医嘱可嚼服阿司匹林\n3. 保持安静，避免活动\n4. 等待专业医疗救助\n\n治疗方法:\n• 溶栓治疗：通过药物溶解血栓\n• 经皮冠状动脉介入治疗（PCI）：通过导管开通阻塞血管\n• 冠状动脉搭桥手术\n• 药物治疗：抗血小板、抗凝、他汀类等\n\n预防措施:\n• 控制危险因素：高血压、糖尿病、高血脂\n• 健康生活方式：合理饮食、规律运动、戒烟\n• 定期体检\n• 遵医嘱用药\n\n2025年治疗进展:\n• 急救流程优化\n• 心肌保护技术\n• 干细胞心肌再生\n• 远程监护预防\n\n心肌梗死是医疗急症，出现症状应立即就医，时间就是心肌，时间就是生命。";
    } else if (lowerMessage.includes('你好') || lowerMessage.includes('您好')) {
        return "您好！我是医学AI智能助手，可以为您提供专业的医学知识问答和前沿信息解读。请问有什么我可以帮助您的吗？\n\n我可以帮助您了解:\n• 基础医学知识\n• 常见疾病防治\n• 前沿医学技术\n• 健康管理建议\n• 用药指导\n\n2025年医学新进展:\n• 精准医学个体化治疗\n• 人工智能辅助诊断\n• 基因编辑技术应用\n• 再生医学突破\n\n请直接提问您想了解的医学问题，我会提供具体详细的信息。";
    } else if (lowerMessage.includes('谢谢') || lowerMessage.includes('感谢')) {
        return "不客气！如果您有任何医学相关问题，随时可以向我提问。我会尽力为您提供准确、专业的信息。\n\n如果您对某个医学话题特别感兴趣，也可以告诉我，我可以为您提供更详细的信息。\n\n2025年医学热点话题:\n• 人工智能在医学中的应用\n• 基因编辑治疗遗传病\n• 微生物组与健康关系\n• 精准医学发展\n\n欢迎继续提问！";
    } else if (lowerMessage.includes('再见') || lowerMessage.includes('拜拜')) {
        return "再见！希望我们的交流对您有所帮助。如有其他医学问题，欢迎随时回来咨询。\n\n记得保持健康的生活方式，定期体检，预防疾病的发生。\n\n2025年健康管理建议:\n• 定期进行健康体检\n• 保持均衡饮食\n• 规律适量运动\n• 充足睡眠\n• 良好心理状态\n\n祝您身体健康！";
    } else {
        // 基于知识库的回复
        const knowledgeBaseResponses = searchKnowledgeBase(userMessage);
        if (knowledgeBaseResponses.length > 0 && knowledgeBaseResponses[0] !== "未找到相关基础知识内容") {
            return knowledgeBaseResponses.slice(0, 2).join("\n\n");
        }
        
        // 默认回复
        const defaultResponses = [
            "这是一个很有意义的医学问题。为了给您提供更准确的信息，请您详细描述一下具体想了解的内容？\n\n例如，您可以询问关于某种疾病的具体症状、诊断方法、治疗方案，或者某种药物的作用机制等。\n\n2025年医学前沿话题包括：\n• 精准医学个体化治疗\n• 人工智能辅助诊断\n• 基因编辑技术应用\n• 再生医学突破\n\n请具体说明您想了解的方面。",
            "我理解您的关注点。医学问题往往涉及多个方面，您最关心的是哪个具体环节呢？\n\n比如，您可以具体询问疾病的病因、病理机制、临床表现、诊断标准、治疗原则或预防措施等。\n\n最新医学研究方向：\n• 多组学整合分析\n• 人工智能医学应用\n• 微生物组研究\n• 精准医学发展\n\n请告诉我您想深入了解的具体内容。",
            "感谢您的提问。基于当前医学研究，我可以为您提供以下信息:\n\n如果您能提供更具体的问题描述，我将能够给出更有针对性的回答。\n\n2025年医学热点领域：\n• 肿瘤免疫治疗\n• 基因编辑技术\n• 再生医学\n• 数字医学\n\n请详细说明您的问题。",
            "关于这个问题，最新的医学研究显示...\n\n为了给您提供更精确的信息，您可以告诉我您关注的是哪个方面吗？例如，是疾病的诊断、治疗还是预防？\n\n当前医学发展趋势：\n• 个体化精准治疗\n• 人工智能辅助\n• 多学科协作\n• 预防医学重视\n\n请具体描述您的关注点。",
            "这是临床上常见的关注点。根据循证医学证据，建议从以下几个方面考虑:\n\n1. 明确诊断\n2. 评估病情\n3. 制定治疗方案\n4. 随访监测\n\n您希望了解其中哪个方面呢？\n\n2025年临床实践新进展：\n• 诊断技术提升\n• 治疗方案优化\n• 随访管理智能化\n• 患者参与度提高\n\n请告诉我您的具体需求。"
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