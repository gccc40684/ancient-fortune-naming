// 中文起名数据库
const namingData = {
    // 男孩名字组合
    male: {
        firstChar: ['志', '建', '文', '明', '国', '德', '华', '军', '伟', '强', '勇', '刚', '正', '义', '智', '勤', '博', '宇', '轩', '浩', '晨', '阳', '鹏', '飞', '天', '星', '月', '云', '风', '雨'],
        secondChar: ['强', '勇', '刚', '军', '伟', '华', '明', '亮', '辉', '峰', '山', '海', '川', '河', '林', '森', '松', '柏', '竹', '梅', '兰', '菊', '莲', '桂', '枫', '春', '夏', '秋', '冬'],
        meanings: {
            '志强': '志向远大，意志坚强',
            '建华': '建设美好，才华横溢',
            '文明': '文采飞扬，品德高尚',
            '国伟': '报效国家，事业伟大',
            '德华': '品德高尚，才华出众',
            '智勇': '智慧与勇气并存',
            '正义': '正直善良，伸张正义',
            '博文': '博学多才，文采斐然',
            '宇轩': '气宇轩昂，风度翩翩',
            '浩然': '浩然正气，胸怀坦荡',
            '晨阳': '朝阳初升，前程似锦',
            '鹏飞': '鹏程万里，展翅高飞',
            '天宇': '胸怀天下，气宇不凡',
            '星辰': '如星辰般璀璨耀眼',
            '云帆': '扬帆起航，直挂云帆'
        }
    },
    // 女孩名字组合
    female: {
        firstChar: ['美', '丽', '雅', '静', '慧', '敏', '琳', '玉', '珍', '花', '月', '春', '夏', '秋', '冬', '晨', '曦', '霞', '云', '雪', '梅', '兰', '菊', '莲', '桃', '柳', '桂', '芳', '香', '蕊'],
        secondChar: ['丽', '美', '雅', '静', '慧', '敏', '琳', '玉', '珍', '花', '月', '春', '夏', '秋', '冬', '晨', '曦', '霞', '云', '雪', '梅', '兰', '菊', '莲', '桃', '柳', '桂', '芳', '香', '蕊'],
        meanings: {
            '美丽': '容貌美丽，品格高尚',
            '雅静': '优雅恬静，温文尔雅',
            '慧敏': '聪慧敏捷，才思敏捷',
            '琳玉': '如美玉般珍贵美好',
            '春花': '如春花般娇艳美丽',
            '月华': '如月华般清雅脱俗',
            '晨曦': '如晨曦般温暖明亮',
            '云霞': '如云霞般绚烂多彩',
            '雪梅': '如雪梅般高洁坚韧',
            '兰菊': '如兰菊般幽雅清香',
            '桃花': '如桃花般娇美可人',
            '柳絮': '如柳絮般轻盈优雅',
            '桂香': '如桂花般芳香怡人',
            '芳华': '青春美好，芳华正茂',
            '蕊心': '如花蕊般纯洁美好'
        }
    },
    // 通用美好寓意字
    common: {
        auspicious: ['吉', '祥', '福', '禄', '寿', '喜', '康', '宁', '安', '泰', '顺', '昌', '盛', '荣', '贵', '富'],
        virtues: ['仁', '义', '礼', '智', '信', '忠', '孝', '廉', '节', '勇', '恭', '敬', '和', '谦', '诚', '善'],
        nature: ['山', '水', '木', '火', '土', '金', '日', '月', '星', '辰', '风', '雷', '雨', '雪', '云', '霞'],
        colors: ['红', '橙', '黄', '绿', '青', '蓝', '紫', '白', '黑', '金', '银', '彩', '素', '淡', '浓', '深']
    }
};

// 运势数据
const fortuneData = {
    advice: [
        '今日宜保持平和心态，适合处理日常事务，与人为善可带来意外收获',
        '今日运势旺盛，适合开展新计划，贵人运强，合作事宜容易成功',
        '今日宜多与人交流，有贵人相助，人际关系和谐，社交活动频繁',
        '今日宜静心思考，避免冲动决定，深思熟虑后的选择更为明智',
        '今日适合学习充电，提升自我，知识积累将为未来发展奠定基础',
        '今日宜关注健康，注意休息，劳逸结合才能保持最佳状态',
        '今日财运不错，可考虑投资理财，但需谨慎分析，切勿盲目跟风',
        '今日感情运佳，适合表达心意，真诚的沟通能拉近彼此距离',
        '今日事业运强，工作效率高，重要项目有望取得突破性进展',
        '今日宜低调行事，避免锋芒毕露，谦逊的态度更容易获得认可',
        '今日适合整理思绪，规划未来，明确的目标是成功的第一步',
        '今日人缘极佳，朋友圈活跃，可能收到来自远方的好消息',
        '今日创意灵感丰富，艺术天分突出，适合从事创意性工作',
        '今日家庭运势良好，与亲人关系和睦，家庭聚会其乐融融',
        '今日学习运强，记忆力佳，适合攻克难题或学习新技能'
    ],
    // 详细运势模板
    detailedFortune: {
        comprehensive: [
            '今日整体运势呈上升趋势，各方面发展较为顺利。工作上可能遇到新的机遇，感情方面也有不错的进展。建议保持积极乐观的心态，主动把握机会。',
            '今日运势平稳，适合巩固现有成果。虽然没有太大的突破，但胜在稳定可靠。建议专注于手头的工作，脚踏实地地前进。',
            '今日运势略有起伏，需要格外注意细节。可能会遇到一些小挫折，但都不是大问题。保持冷静理性的判断，困难很快就会过去。',
            '今日运势极佳，是难得的幸运日。各方面都有可能超出预期，特别是在人际交往和财运方面。建议大胆尝试，积极行动。',
            '今日运势中等偏上，整体发展态势良好。虽然可能会遇到一些小困难，但凭借个人能力都能顺利解决。建议保持信心，坚持到底。'
        ],
        love: [
            '单身者今日桃花运旺盛，可能会在社交场合遇到心仪的对象，建议主动一些，不要错过良机。',
            '恋爱中的人感情稳定甜蜜，与恋人的关系更加亲密，适合规划未来或讨论重要话题。',
            '已婚者夫妻关系和谐，家庭氛围温馨，是增进感情的好时机，可以安排一些浪漫的活动。',
            '今日感情方面可能会有小波折，需要多一些包容和理解，真诚的沟通能化解误会。',
            '感情运势一般，建议将注意力转向自我提升，提高个人魅力，为未来的恋情做准备。'
        ],
        career: [
            '工作运势强劲，项目进展顺利，可能会得到上司的认可或同事的赞赏，是展现能力的好时机。',
            '事业发展稳中有进，虽然没有大的突破，但每一步都很扎实，为未来的成功奠定基础。',
            '工作中可能会遇到一些挑战，需要发挥团队合作精神，群策群力才能找到最佳解决方案。',
            '今日适合进行重要的商务谈判或项目汇报，表达能力强，说服力佳，成功率较高。',
            '事业运势平平，建议将重点放在学习提升上，积累更多的专业知识和技能。'
        ],
        wealth: [
            '财运亨通，可能会有意外的收入或投资收益，但也要注意理性消费，避免冲动购买。',
            '今日财运稳定，适合进行一些稳健的投资或理财规划，切忌投机取巧。',
            '财运一般，收支基本平衡。建议制定详细的财务计划，为未来的大额支出做准备。',
            '今日不宜进行高风险的投资，可能会有损失。建议将资金投入到更安全的渠道中。',
            '财运有小幅提升，可以考虑一些短期的理财产品，但要注意分散风险。'
        ]
    }
};

// 星座数据
const constellationData = {
    names: {
        'aries': '白羊座',
        'taurus': '金牛座',
        'gemini': '双子座',
        'cancer': '巨蟹座',
        'leo': '狮子座',
        'virgo': '处女座',
        'libra': '天秤座',
        'scorpio': '天蝎座',
        'sagittarius': '射手座',
        'capricorn': '摩羯座',
        'aquarius': '水瓶座',
        'pisces': '双鱼座'
    },
    fortunes: {
        month: {
            'aries': '白羊座本月冲劲十足，事业运势强劲。上半月工作压力较大但收获颇丰，下半月感情生活丰富多彩。财运方面需要谨慎理财，避免冲动消费。健康状况良好，但要注意休息。',
            'taurus': '金牛座本月财运亨通，投资理财有不错收益。工作上稳扎稳打，得到领导认可。感情方面需要更多耐心和包容，真诚沟通是关键。健康方面需要注意饮食调理，多运动。',
            'gemini': '双子座本月人际关系活跃，社交运势极佳。工作中创意频出，容易获得他人认可。学习运势也很不错，适合提升技能。感情上可能会有新的发展，单身者桃花运旺。',
            'cancer': '巨蟹座本月家庭运势良好，与亲人关系和谐温馨。工作上需要保持专注，避免情绪化影响效率。财运平稳，适合储蓄但不宜大额投资。感情生活甜蜜，有望进一步发展。',
            'leo': '狮子座本月表现欲强，容易成为焦点人物。事业上有突破性进展，领导能力得到认可。但要注意控制脾气，避免与人发生冲突。财运不错，可适当投资但需谨慎。',
            'virgo': '处女座本月做事细致入微，工作效率很高，完美主义得到发挥。感情上可能有新的发展机会，需要主动把握。健康运势佳，但要注意劳逸结合，避免过度劳累。',
            'libra': '天秤座本月运势平稳，适合维护现有关系和成果。工作中需要做出重要决定时要果断一些。感情方面和谐美满，但要避免过分犹豫。财运一般，不宜进行大宗投资。',
            'scorpio': '天蝎座本月直觉敏锐，洞察力强，适合进行深度思考和规划。投资方面可能有意外收获，但要控制风险。感情较为神秘，可能有地下情或暗恋情况。健康需要关注心理调节。',
            'sagittarius': '射手座本月适合出行和学习，视野开阔心情愉悦。工作中可能有外派机会或新项目。但要注意理财规划，避免挥霍无度。感情上保持乐观开朗，魅力指数上升。',
            'capricorn': '摩羯座本月事业运强，踏实努力会有回报。可能获得晋升机会或重要项目。感情需要主动出击，不要过于被动。财运稳定上升，适合长期投资规划。健康状况良好。',
            'aquarius': '水瓶座本月创意十足，适合创新工作和团队合作。朋友运势特别好，可能结识志同道合的伙伴。感情上有些理想化倾向，需要更加现实一些。财运起伏较大。',
            'pisces': '双鱼座本月感情丰富，艺术灵感充沛，创作力强。工作中要避免过于理想化，需要更加务实。财运一般，要理性消费。健康方面注意情绪调节，保持心理平衡。'
        },
        quarter: {
            'aries': '本季度白羊座整体运势上扬，特别是在事业发展方面将有重大突破。第一个月冲劲十足但需要耐心，第二个月迎来转机，第三个月收获满满。感情方面先抑后扬，财运稳中有进。',
            'taurus': '金牛座本季度以稳为主，虽然进展缓慢但根基扎实。财运是最大亮点，投资理财颇有收获。工作上需要更多创新思维，不要过于保守。感情生活平稳甜蜜，家庭和睦。',
            'gemini': '双子座本季度变化较多，机遇与挑战并存。社交运势极佳，人脉资源丰富。工作中创意频出但执行力需要加强。感情上可能面临选择，需要理性判断。学习运势强劲。',
            'cancer': '巨蟹座本季度家庭和事业并重，需要平衡各方面关系。情感丰富但有时过于敏感，需要控制情绪。财运平稳，适合保守投资。健康方面需要关注肠胃和情绪健康。',
            'leo': '狮子座本季度光芒四射，各方面都有不错表现。事业上可能获得重要机会，但要注意团队合作。感情热烈但要避免过于强势。财运旺盛，但消费也较大，需要控制。',
            'virgo': '处女座本季度细致入微，工作效率极高。健康运势特别好，身心状态佳。感情方面可能有新的开始，但要放下完美主义包袱。财运稳定，适合长期规划。',
            'libra': '天秤座本季度在选择和平衡中度过，需要更加果断。人际关系和谐，合作运势佳。感情方面可能面临重要决定，要跟随内心。财运一般，支出较大需要控制。',
            'scorpio': '天蝎座本季度深度和力量并存，内在能量强大。工作中可能有重大变革，要积极适应。投资运势不错但要控制风险。感情深刻但略显神秘，需要更多坦诚。',
            'sagittarius': '射手座本季度充满冒险精神，适合探索新领域。可能有旅行或学习机会，眼界大开。但要注意脚踏实地，不要过于理想化。感情自由但需要承诺，财运起伏较大。',
            'capricorn': '摩羯座本季度稳扎稳打，事业发展势头良好。可能获得重要职位或项目，责任加重但收获也大。感情虽然发展缓慢但很稳固。财运稳定增长，投资眼光独到。',
            'aquarius': '水瓶座本季度创新能力强，适合团队合作和科技项目。朋友运势极佳，可能因朋友获得机会。感情上有些不按常理出牌，需要更多理解。财运变化较大。',
            'pisces': '双鱼座本季度直觉敏锐，艺术天赋突出。工作中要加强执行力，不要只停留在想象中。感情浪漫但要避免过于理想化。财运一般，要理性理财，避免感性消费。'
        },
        year: {
            'aries': '白羊座今年整体运势强劲，是开创新局面的绝佳时机。上半年冲劲十足，事业上有重大突破；下半年需要巩固成果，避免急功近利。全年感情运势波动较大，单身者有望脱单，恋爱者可能面临考验。财运先抑后扬，年底有望有大的收获。健康方面需要注意劳逸结合，避免过度透支体力。',
            'taurus': '金牛座今年以稳为主，虽然进展缓慢但根基扎实。财运是最大亮点，特别是在房产和理财方面有不错收益。工作上需要更多变通，不要过于固执己见。感情生活平稳发展，可能有结婚或置业的打算。健康状况良好，但要注意饮食和运动的平衡。全年适合做长远规划，为未来奠定基础。',
            'gemini': '双子座今年变化频繁，机会多但也需要做出选择。社交运势极佳，人脉资源成为最大财富。工作中创意频出，但要加强执行力和持续性。感情上可能同时面临多个选择，需要理性判断。学习运势强劲，适合提升技能。财运起伏较大，要合理规划支出。',
            'cancer': '巨蟹座今年家庭和事业并重，在照顾他人的同时也要关注自己的发展。情感丰富但有时过于敏感，需要学会情绪管理。工作上可能有与家庭相关的机会。财运平稳，适合保守投资和储蓄。健康方面需要关注情绪健康，保持内心平衡。年底家庭可能有喜事。',
            'leo': '狮子座今年光芒四射，是展现领导才能的绝佳时机。事业上可能获得重要提升或独当一面的机会。但要注意团队协作，避免过于独断专行。感情热烈但要学会包容，可能有重要的感情决定。财运旺盛但消费也大，需要控制奢侈品购买。健康状况良好，但要注意心脏和血压。',
            'virgo': '处女座今年注重细节和完美，工作效率达到新高度。健康运势特别好，可能养成良好的生活习惯。工作中的专业能力得到认可，可能有专业资格的提升。感情方面要放下完美主义包袱，学会接受不完美。财运稳定增长，适合制定详细的理财计划。',
            'libra': '天秤座今年在平衡中寻求发展，人际关系是最大资本。可能面临重要的人生选择，需要更加果断。合作运势佳，适合寻找合作伙伴。感情方面可能有重要进展，但要避免过于犹豫。财运一般，支出较大需要控制。艺术和美学方面有不错发展。',
            'scorpio': '天蝎座今年深度变革，是彻底转型的关键年份。工作中可能面临重大变化，要积极拥抱改变。投资眼光独到，可能有意外收获但要控制风险。感情深刻而神秘，可能有地下恋情或复杂关系。健康需要关注生殖系统和心理健康。年底可能有重大决定。',
            'sagittarius': '射手座今年充满冒险精神，是扩展视野的绝佳时机。可能有出国或远行的机会，学习运势强劲。工作中要避免过于理想化，需要更多实际行动。感情自由奔放但要学会承诺。财运起伏较大，要避免投机和赌博。哲学和宗教方面可能有新的体悟。',
            'capricorn': '摩羯座今年稳步攀升，是收获的一年。事业发展势头良好，可能获得重要职位或权威认可。责任虽然加重但成就感也很强。感情发展缓慢但很稳固，可能有结婚计划。财运稳定增长，投资眼光独到。健康状况良好，但要注意骨骼和关节保养。',
            'aquarius': '水瓶座今年创新突破，是实现理想的关键年份。科技和团队合作是发展重点，可能参与重要的创新项目。朋友运势极佳，社交圈子扩大。感情上不按常理出牌，可能有非传统的恋爱模式。财运变化较大，要关注新兴投资领域。注意神经系统健康。',
            'pisces': '双鱼座今年直觉敏锐，艺术灵感爆发。创作能力达到新高度，可能在艺术领域有重要作品。工作中要加强现实感，不要过于理想化。感情浪漫而梦幻，但要注意区分现实和幻想。财运一般，要避免感性消费。健康方面注意足部和免疫系统保养。精神世界丰富多彩。'
        }
    }
};

// 页面初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeDateDisplay();
    initializePeriodSelector();

    // 默认显示起名器页面
    showSection('naming');
});

// 导航功能
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // 移除所有活动状态
            navLinks.forEach(nav => nav.classList.remove('active'));

            // 添加当前活动状态
            this.classList.add('active');

            // 显示对应页面
            const section = this.getAttribute('data-section');
            showSection(section);
        });
    });
}

// 显示指定页面
function showSection(sectionName) {
    const sections = document.querySelectorAll('.section');

    sections.forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// 中文起名器功能
function generateName() {
    const surname = document.getElementById('surname').value.trim();
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const keyword = document.getElementById('keyword').value.trim();

    if (!surname) {
        alert('请输入姓氏');
        return;
    }

    if (surname.length > 2) {
        alert('姓氏最多输入2个字');
        return;
    }

    // 生成名字建议
    const names = generateNameSuggestions(surname, gender, keyword);
    displayNames(names);
}

function generateNameSuggestions(surname, gender, keyword) {
    const genderData = namingData[gender];
    const suggestions = [];

    // 如果有关键字，优先包含关键字的名字
    if (keyword) {
        for (let i = 0; i < 3; i++) {
            const randomChar = getRandomElement(genderData.firstChar);
            const name = surname + keyword + randomChar;
            const meaning = generateMeaning(keyword, randomChar, gender);
            suggestions.push({ name, meaning });
        }

        for (let i = 0; i < 3; i++) {
            const randomChar = getRandomElement(genderData.secondChar);
            const name = surname + randomChar + keyword;
            const meaning = generateMeaning(randomChar, keyword, gender);
            suggestions.push({ name, meaning });
        }
    }

    // 生成其他建议名字
    const remainingCount = Math.max(6 - suggestions.length, 6);
    for (let i = 0; i < remainingCount; i++) {
        const firstChar = getRandomElement(genderData.firstChar);
        const secondChar = getRandomElement(genderData.secondChar);
        const name = surname + firstChar + secondChar;
        const meaning = genderData.meanings[firstChar + secondChar] || generateMeaning(firstChar, secondChar, gender);
        suggestions.push({ name, meaning });
    }

    return suggestions.slice(0, 6);
}

function generateMeaning(char1, char2, gender) {
    const meanings = {
        '志': '志向远大',
        '建': '建设未来',
        '文': '文采飞扬',
        '明': '聪明睿智',
        '国': '报效祖国',
        '德': '品德高尚',
        '华': '才华横溢',
        '军': '勇敢坚强',
        '伟': '伟大非凡',
        '强': '意志坚强',
        '美': '美丽动人',
        '丽': '丽质天成',
        '雅': '优雅脱俗',
        '静': '恬静安详',
        '慧': '聪慧伶俐',
        '敏': '敏捷聪颖',
        '琳': '美玉无瑕',
        '玉': '品格如玉',
        '珍': '珍贵稀有',
        '花': '如花似玉'
    };

    const meaning1 = meanings[char1] || '品格优秀';
    const meaning2 = meanings[char2] || '前程似锦';

    return `${meaning1}，${meaning2}，寓意美好未来`;
}

function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function displayNames(names) {
    const resultContainer = document.getElementById('naming-result');
    const nameList = document.getElementById('name-list');

    nameList.innerHTML = '';

    names.forEach(nameData => {
        const nameItem = document.createElement('div');
        nameItem.className = 'name-item';
        nameItem.innerHTML = `
            <div class="name-text">${nameData.name}</div>
            <div class="name-meaning">${nameData.meaning}</div>
        `;
        nameList.appendChild(nameItem);
    });

    resultContainer.style.display = 'block';
    resultContainer.scrollIntoView({ behavior: 'smooth' });
}

// 日期显示功能
function initializeDateDisplay() {
    updateDateDisplay();
}

function updateDateDisplay() {
    const now = new Date();
    const currentDateElement = document.getElementById('current-date');
    const lunarDateElement = document.getElementById('lunar-date');

    if (currentDateElement) {
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
        };
        currentDateElement.textContent = now.toLocaleDateString('zh-CN', options);
    }

    if (lunarDateElement) {
        // 简化的农历显示（实际项目中应使用专业的农历转换库）
        const lunarMonths = ['正月', '二月', '三月', '四月', '五月', '六月',
                            '七月', '八月', '九月', '十月', '冬月', '腊月'];
        const lunarDays = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
                          '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
                          '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'];

        const lunarMonth = lunarMonths[(now.getMonth() + 1) % 12];
        const lunarDay = lunarDays[now.getDate() % 30];
        lunarDateElement.textContent = `农历 ${lunarMonth}${lunarDay}`;
    }
}

// 今日运势功能
function getTodayFortune() {
    const resultContainer = document.getElementById('today-fortune-result');
    const overallFortune = document.getElementById('overall-fortune');
    const loveFortune = document.getElementById('love-fortune');
    const moneyFortune = document.getElementById('money-fortune');
    const careerFortune = document.getElementById('career-fortune');
    const todayAdvice = document.getElementById('today-advice');

    // 显示加载动画
    resultContainer.style.display = 'block';
    resultContainer.innerHTML = '<div style="text-align: center; padding: 20px;"><div class="loading">正在为您查询今日运势...</div></div>';

    // 模拟API调用延迟
    setTimeout(() => {
        // 根据当前日期生成相对固定但每日不同的运势
        const today = new Date();
        const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();

        // 使用日期作为种子生成相对固定的随机数
        function seededRandom(seed) {
            const x = Math.sin(seed) * 10000;
            return x - Math.floor(x);
        }

        // 生成今日运势评分（基于日期种子，确保同一天查询结果相同）
        const scores = {
            overall: Math.floor(seededRandom(seed) * 5) + 1,
            love: Math.floor(seededRandom(seed + 1) * 5) + 1,
            money: Math.floor(seededRandom(seed + 2) * 5) + 1,
            career: Math.floor(seededRandom(seed + 3) * 5) + 1
        };

        // 重新设置HTML结构
        resultContainer.innerHTML = `
            <div class="fortune-item">
                <span class="fortune-label">综合运势：</span>
                <div class="fortune-stars" id="overall-fortune"></div>
            </div>
            <div class="fortune-item">
                <span class="fortune-label">爱情运势：</span>
                <div class="fortune-stars" id="love-fortune"></div>
            </div>
            <div class="fortune-item">
                <span class="fortune-label">财运：</span>
                <div class="fortune-stars" id="money-fortune"></div>
            </div>
            <div class="fortune-item">
                <span class="fortune-label">事业运势：</span>
                <div class="fortune-stars" id="career-fortune"></div>
            </div>
            <div class="fortune-advice">
                <h4>今日综合建议：</h4>
                <p id="today-advice"></p>
            </div>
            <div class="fortune-details">
                <h4>详细运势分析：</h4>
                <div class="fortune-detail-item">
                    <strong>综合运势：</strong>
                    <p id="detailed-overall"></p>
                </div>
                <div class="fortune-detail-item">
                    <strong>爱情指数：</strong>
                    <p id="detailed-love"></p>
                </div>
                <div class="fortune-detail-item">
                    <strong>事业发展：</strong>
                    <p id="detailed-career"></p>
                </div>
                <div class="fortune-detail-item">
                    <strong>财富状况：</strong>
                    <p id="detailed-wealth"></p>
                </div>
            </div>
        `;

        // 显示星级评分
        displayStars(document.getElementById('overall-fortune'), scores.overall);
        displayStars(document.getElementById('love-fortune'), scores.love);
        displayStars(document.getElementById('money-fortune'), scores.money);
        displayStars(document.getElementById('career-fortune'), scores.career);

        // 显示建议和详细分析
        const adviceIndex = Math.floor(seededRandom(seed + 4) * fortuneData.advice.length);
        document.getElementById('today-advice').textContent = fortuneData.advice[adviceIndex];

        // 显示详细运势分析
        const overallIndex = Math.floor(seededRandom(seed + 5) * fortuneData.detailedFortune.comprehensive.length);
        const loveIndex = Math.floor(seededRandom(seed + 6) * fortuneData.detailedFortune.love.length);
        const careerIndex = Math.floor(seededRandom(seed + 7) * fortuneData.detailedFortune.career.length);
        const wealthIndex = Math.floor(seededRandom(seed + 8) * fortuneData.detailedFortune.wealth.length);

        document.getElementById('detailed-overall').textContent = fortuneData.detailedFortune.comprehensive[overallIndex];
        document.getElementById('detailed-love').textContent = fortuneData.detailedFortune.love[loveIndex];
        document.getElementById('detailed-career').textContent = fortuneData.detailedFortune.career[careerIndex];
        document.getElementById('detailed-wealth').textContent = fortuneData.detailedFortune.wealth[wealthIndex];

        resultContainer.scrollIntoView({ behavior: 'smooth' });
    }, 1500);
}

// 根据分数获取运势文字描述
function getFortuneText(score) {
    const texts = ['很差', '差', '还不错', '好', '极好'];
    return texts[score - 1] || '还不错';
}

function displayStars(container, score) {
    container.innerHTML = '';

    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        if (i <= score) {
            star.classList.add('active');
        }
        container.appendChild(star);
    }
}

// 星座运势功能
function initializePeriodSelector() {
    const periodBtns = document.querySelectorAll('.period-btn');

    periodBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            periodBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function getConstellationFortune() {
    const constellation = document.getElementById('constellation-select').value;
    const activePeriod = document.querySelector('.period-btn.active').getAttribute('data-period');

    if (!constellation) {
        alert('请选择星座');
        return;
    }

    const resultContainer = document.getElementById('constellation-result');

    // 显示加载动画
    resultContainer.style.display = 'block';
    resultContainer.innerHTML = '<div style="text-align: center; padding: 20px;"><div class="loading">正在为您查询星座运势...</div></div>';

    // 模拟API调用延迟
    setTimeout(() => {
        const constellationName = constellationData.names[constellation];
        const periodNames = {
            'month': '本月',
            'quarter': '本季度',
            'year': '本年'
        };

        // 生成基于星座和时期的固定运势评分
        function getConstellationScore(constellation, period, type) {
            const seed = constellation.length + period.length + type.length;
            // 使用更可靠的哈希算法确保结果在1-5范围内
            const hash = Math.abs(seed * 12345 + constellation.charCodeAt(0) * 100 + type.charCodeAt(0));
            return (hash % 5) + 1;
        }

        const scores = {
            overall: getConstellationScore(constellation, activePeriod, 'overall'),
            love: getConstellationScore(constellation, activePeriod, 'love'),
            money: getConstellationScore(constellation, activePeriod, 'money'),
            career: getConstellationScore(constellation, activePeriod, 'career')
        };

        // 获取运势文本
        const fortuneText = constellationData.fortunes[activePeriod][constellation] || '运势平稳，保持积极心态，机会就在前方等待。';

        // 重新设置HTML结构
        resultContainer.innerHTML = `
            <h3 id="constellation-period-title">${constellationName} ${periodNames[activePeriod]}运势</h3>
            <div class="constellation-fortune">
                <div class="fortune-item">
                    <span class="fortune-label">综合运势：</span>
                    <div class="fortune-stars" id="const-overall"></div>
                </div>
                <div class="fortune-item">
                    <span class="fortune-label">爱情运势：</span>
                    <div class="fortune-stars" id="const-love"></div>
                </div>
                <div class="fortune-item">
                    <span class="fortune-label">财运：</span>
                    <div class="fortune-stars" id="const-money"></div>
                </div>
                <div class="fortune-item">
                    <span class="fortune-label">事业运势：</span>
                    <div class="fortune-stars" id="const-career"></div>
                </div>
                <div class="constellation-advice">
                    <h4>${periodNames[activePeriod]}运势详细分析：</h4>
                    <p id="constellation-advice">${fortuneText}</p>
                </div>
                <div class="constellation-suggestions">
                    <h4>开运建议：</h4>
                    <div class="suggestion-list">
                        <div class="suggestion-item">
                            <strong>幸运颜色：</strong><span id="lucky-color"></span>
                        </div>
                        <div class="suggestion-item">
                            <strong>幸运数字：</strong><span id="lucky-number"></span>
                        </div>
                        <div class="suggestion-item">
                            <strong>开运方位：</strong><span id="lucky-direction"></span>
                        </div>
                        <div class="suggestion-item">
                            <strong>贵人星座：</strong><span id="beneficial-sign"></span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // 显示星级评分
        displayStars(document.getElementById('const-overall'), scores.overall);
        displayStars(document.getElementById('const-love'), scores.love);
        displayStars(document.getElementById('const-money'), scores.money);
        displayStars(document.getElementById('const-career'), scores.career);

        // 显示开运信息
        const luckyInfo = getLuckyInfo(constellation);
        document.getElementById('lucky-color').textContent = luckyInfo.color;
        document.getElementById('lucky-number').textContent = luckyInfo.number;
        document.getElementById('lucky-direction').textContent = luckyInfo.direction;
        document.getElementById('beneficial-sign').textContent = luckyInfo.beneficialSign;

        resultContainer.scrollIntoView({ behavior: 'smooth' });
    }, 1500);
}

// 获取星座开运信息
function getLuckyInfo(constellation) {
    const luckyData = {
        'aries': { color: '红色、橙色', number: '6、21', direction: '东方', beneficialSign: '狮子座、射手座' },
        'taurus': { color: '绿色、粉色', number: '2、14', direction: '南方', beneficialSign: '处女座、摩羯座' },
        'gemini': { color: '黄色、银色', number: '3、18', direction: '西方', beneficialSign: '天秤座、水瓶座' },
        'cancer': { color: '白色、银色', number: '7、25', direction: '北方', beneficialSign: '天蝎座、双鱼座' },
        'leo': { color: '金色、橙色', number: '1、19', direction: '东南', beneficialSign: '白羊座、射手座' },
        'virgo': { color: '蓝色、灰色', number: '4、23', direction: '西南', beneficialSign: '金牛座、摩羯座' },
        'libra': { color: '粉色、淡蓝', number: '9、27', direction: '西北', beneficialSign: '双子座、水瓶座' },
        'scorpio': { color: '深红、黑色', number: '8、13', direction: '东北', beneficialSign: '巨蟹座、双鱼座' },
        'sagittarius': { color: '紫色、蓝色', number: '5、22', direction: '南方', beneficialSign: '白羊座、狮子座' },
        'capricorn': { color: '黑色、深绿', number: '10、26', direction: '北方', beneficialSign: '金牛座、处女座' },
        'aquarius': { color: '天蓝、青色', number: '11、29', direction: '东方', beneficialSign: '双子座、天秤座' },
        'pisces': { color: '海蓝、紫色', number: '12、16', direction: '西方', beneficialSign: '巨蟹座、天蝎座' }
    };

    return luckyData[constellation] || { color: '白色', number: '7', direction: '南方', beneficialSign: '暂无' };
}

// 添加一些动画效果
function addInteractiveEffects() {
    // 为按钮添加点击效果
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.add('pulse');
            setTimeout(() => {
                this.classList.remove('pulse');
            }, 600);
        });
    });

    // 为卡片添加悬停效果
    const cards = document.querySelectorAll('.name-item, .fortune-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('glow');
        });

        card.addEventListener('mouseleave', function() {
            this.classList.remove('glow');
        });
    });
}

// 在页面加载完成后添加交互效果
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addInteractiveEffects, 500);
});

// 输入验证
function validateInput() {
    const surnameInput = document.getElementById('surname');
    const keywordInput = document.getElementById('keyword');

    // 改为在提交时验证，而不是输入时限制
    surnameInput.addEventListener('blur', function() {
        // 只在失去焦点时验证中文字符
        this.value = this.value.replace(/[^\u4e00-\u9fa5]/g, '');
        if (this.value.length > 2) {
            this.value = this.value.substring(0, 2);
        }
    });

    keywordInput.addEventListener('blur', function() {
        // 只在失去焦点时验证中文字符
        this.value = this.value.replace(/[^\u4e00-\u9fa5]/g, '');
        if (this.value.length > 5) {
            this.value = this.value.substring(0, 5);
        }
    });
}

// 初始化输入验证
document.addEventListener('DOMContentLoaded', validateInput);

// 工具函数：获取农历日期（简化版本）
function getLunarDate() {
    // 这里是简化的农历转换，实际应用中建议使用专业的农历库
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();

    // 简单的农历月份映射
    const lunarMonths = ['正月', '二月', '三月', '四月', '五月', '六月',
                        '七月', '八月', '九月', '十月', '冬月', '腊月'];

    const lunarDays = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
                      '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
                      '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'];

    return {
        year: year,
        month: lunarMonths[month - 1],
        day: lunarDays[day - 1]
    };
}