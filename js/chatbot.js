/**
 * ==================== Dify 智能客服助手 - 嵌入模块 ====================
 * 
 * 使用说明：
 * 1. 在 Dify 后台创建应用并发布
 * 2. 获取应用的 API Key 和 API 地址
 * 3. 替换下方 CONFIG 中的配置
 * 4. 如果需要自定义样式，修改 CSS 中的 .chatbot-* 类
 * 
 * Dify API 文档：https://docs.dify.ai/zh-hans
 */

// ==================== Dify 配置（请替换为您的实际信息） ====================
const DIFY_CONFIG = {
    // Dify 应用 API 地址
    apiBase: 'https://api.dify.ai/v1',
    // Dify 应用的 API Key（从 Dify 后台 -> 应用 -> API访问 获取）
    apiKey: 'YOUR_DIFY_API_KEY_HERE',
    // 是否启用 Dify（设为 true 后将直接调用 Dify API）
    enabled: false,
};

// ==================== 本地模拟回复（Dify 未启用时的演示模式） ====================
const mockReplies = [
    {
        keywords: ['价格', '多少钱', '费用', '贵'],
        reply: '我们的产品价格因品牌和规格而异。例如：3M树脂约¥285/支，种植体系统从¥2800起。您可以在商品页面查看具体价格。需要我帮您查找特定产品吗？'
    },
    {
        keywords: ['配送', '物流', '快递', '发货', '多久'],
        reply: '我们支持全国配送，顺丰包邮。一般情况下，下单后24小时内发货，1-3个工作日送达。特殊偏远地区可能需要3-5个工作日。'
    },
    {
        keywords: ['退换', '退货', '退款', '售后'],
        reply: '我们提供7天无理由退换货服务（未拆封产品）。如产品有质量问题，请在收货后48小时内联系客服，我们将为您安排退换。售后热线：400-XXX-XXXX。'
    },
    {
        keywords: ['支付', '付款', '怎么买', '下单'],
        reply: '目前您可以直接联系在线客服下单。我们支持公对公转账、微信支付、支付宝等多种支付方式。大额采购还可申请账期服务。'
    },
    {
        keywords: ['正品', '真伪', '保证', '授权'],
        reply: '牙科优品所有商品均为品牌授权正品，可提供完整的授权链文件和质检报告。部分进口产品可提供报关单。如发现假货，我们承诺假一赔十！'
    },
    {
        keywords: ['树脂', '补牙', '修复', '充填'],
        reply: '我们提供多种树脂产品：3M Z350XT纳米树脂（¥285）、登士柏SDR大块充填树脂（¥420）、GC玻璃离子（¥185）等。不同产品适用于不同临床场景，需要我为您推荐吗？'
    },
    {
        keywords: ['种植', '种植体', '植体'],
        reply: '我们有Straumann（¥4800）、奥齿泰（¥2800）等品牌种植体系统，以及配套的骨粉（Bio-Oss ¥880）、骨膜等GBR材料。请问您需要哪个品牌？'
    },
    {
        keywords: ['正畸', '托槽', '矫正'],
        reply: '正畸产品包括3M金属自锁托槽（¥1580）、Damon陶瓷托槽（¥2680）、正畸弓丝套装（¥380）等。您还可以咨询隐形矫正相关产品。'
    },
    {
        keywords: ['优惠', '折扣', '活动', '促销'],
        reply: '我们定期推出促销活动！目前新客户首单享95折，满5000元减200元。大额采购还有阶梯折扣，具体可以咨询我们的销售顾问。'
    },
    {
        keywords: ['发票', '开票', '税'],
        reply: '我们支持开具增值税普通发票和增值税专用发票。下单时请提供准确的开票信息，发票将在确认收货后3个工作日内寄出或发送电子版。'
    },
    {
        keywords: ['联系', '电话', '微信', '客服'],
        reply: '您可以通过以下方式联系我们：\n📞 客服热线：400-XXX-XXXX\n📧 邮箱：service@dentalbest.com\n💬 微信：DentalBest_CS\n🕐 工作时间：周一至周五 9:00-18:00'
    },
    {
        keywords: ['口罩', '手套', '一次性'],
        reply: '我们有一次性的全套耗材：医用口罩¥45/50只、丁腈手套¥68/100只、口腔检查包¥8.5/套、吸唾管¥28/100根。量大从优，欢迎咨询！'
    },
];

const fallbackReply = '感谢您的咨询！这是一个更具体的问题，我建议您：\n\n1. 浏览商品页面查找具体产品\n2. 拨打客服热线 400-XXX-XXXX\n3. 发送邮件至 service@dentalbest.com\n\n我们的专业客服团队将在工作时间内尽快回复您！';

// ==================== Dify API 调用 ====================
async function callDifyApi(userMessage, conversationId = '') {
    try {
        const response = await fetch(`${DIFY_CONFIG.apiBase}/chat-messages`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${DIFY_CONFIG.apiKey}`,
            },
            body: JSON.stringify({
                inputs: {},
                query: userMessage,
                response_mode: 'blocking',
                conversation_id: conversationId,
                user: 'website-user',
            }),
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        return {
            reply: data.answer,
            conversationId: data.conversation_id,
        };
    } catch (error) {
        console.error('Dify API 调用失败:', error);
        // API 失败时降级为本地回复
        return { reply: getMockReply(userMessage), conversationId: '' };
    }
}

// ==================== 本地模拟回复 ====================
function getMockReply(message) {
    const msg = message.toLowerCase();
    for (const reply of mockReplies) {
        if (reply.keywords.some(kw => msg.includes(kw))) {
            return reply.reply;
        }
    }
    return fallbackReply;
}

// ==================== 聊天UI逻辑 ====================
let chatConversationId = '';

document.addEventListener('DOMContentLoaded', () => {
    initChatbot();
});

function initChatbot() {
    const toggle = document.getElementById('chatbotToggle');
    const window = document.getElementById('chatbotWindow');
    const minimize = document.getElementById('chatbotMinimize');
    const input = document.getElementById('chatbotInput');
    const sendBtn = document.getElementById('chatbotSendBtn');
    const badge = document.getElementById('chatbotBadge');
    const placeholder = document.getElementById('chatbotPlaceholder');

    // 如果配置了 Dify，更新提示
    if (DIFY_CONFIG.enabled && DIFY_CONFIG.apiKey !== 'YOUR_DIFY_API_KEY_HERE') {
        placeholder.textContent = '✅ 已连接 Dify AI · 牙科优品智能助手';
        placeholder.style.color = '#10b981';
    }

    // 展开/收起聊天窗口
    toggle.addEventListener('click', () => {
        const isVisible = window.style.display !== 'none';
        window.style.display = isVisible ? 'none' : 'flex';
        toggle.querySelector('.chatbot-icon').textContent = isVisible ? '💬' : '✕';
        badge.style.display = isVisible ? 'block' : 'none';
    });

    minimize.addEventListener('click', () => {
        window.style.display = 'none';
        toggle.querySelector('.chatbot-icon').textContent = '💬';
        badge.style.display = 'block';
    });

    // 发送消息
    function sendMessage() {
        const message = input.value.trim();
        if (!message) return;
        addChatMessage(message, 'user');
        input.value = '';
        processMessage(message);
    }

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
}

function addChatMessage(content, type) {
    const container = document.getElementById('chatbotMessages');
    const div = document.createElement('div');
    div.className = `chatbot-message ${type}`;
    const avatar = type === 'bot' ? '🦷' : '👤';
    const formattedContent = content.replace(/\n/g, '<br>');

    div.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-bubble">${formattedContent}</div>
    `;

    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

// 显示"正在输入"效果
function showTyping() {
    const container = document.getElementById('chatbotMessages');
    const div = document.createElement('div');
    div.className = 'chatbot-message bot typing-indicator';
    div.id = 'typingIndicator';
    div.innerHTML = `
        <div class="message-avatar">🦷</div>
        <div class="message-bubble">
            <span class="typing-dot">●</span>
            <span class="typing-dot">●</span>
            <span class="typing-dot">●</span>
        </div>
    `;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function hideTyping() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
}

async function processMessage(message) {
    showTyping();
    await new Promise(r => setTimeout(r, 600 + Math.random() * 800));
    hideTyping();

    let reply;
    if (DIFY_CONFIG.enabled && DIFY_CONFIG.apiKey !== 'YOUR_DIFY_API_KEY_HERE') {
        const result = await callDifyApi(message, chatConversationId);
        reply = result.reply;
        if (result.conversationId) chatConversationId = result.conversationId;
    } else {
        reply = getMockReply(message);
    }

    addChatMessage(reply, 'bot');
}

// 添加打字动画的CSS样式
const typingStyle = document.createElement('style');
typingStyle.textContent = `
    .typing-dot {
        animation: typingBounce 1.4s infinite;
        display: inline-block;
        margin: 0 1px;
        color: #94a3b8;
    }
    .typing-dot:nth-child(2) { animation-delay: 0.2s; }
    .typing-dot:nth-child(3) { animation-delay: 0.4s; }
    @keyframes typingBounce {
        0%, 60%, 100% { opacity: 0.3; transform: translateY(0); }
        30% { opacity: 1; transform: translateY(-4px); }
    }
`;
document.head.appendChild(typingStyle);
