// Consolidated mock data and logic for static hosting (GitHub Pages)

const translations = {
    'zh-hk': {
        // Header
        header: {
            logo: 'OneDegree'
        },

        // Hero section
        hero: {
            title: '{userName}的寵物險年度投保回顧',
            subtitle: '感謝你，幫{petName}完成了一年的保障',
            noPetPhotoAlt: {
                cat: '貓咪插畫',
                dog: '狗狗插畫'
            }
        },

        // Plan cards
        plan: {
            mainPlan: '主要方案',
            addOn: '附加保障',
            monthlyPremium: '每月保費',
            perMonth: '/月'
        },

        // Claims review
        claims: {
            withClaimsTitle: '今年，這份保障替你省了 HK${amount}',
            withClaimsDesc: '謝謝你選擇我們作為你和{petName}的後盾',
            noClaimsTitle: '這一年中，{petName}沒有用到理賠',
            noClaimsDesc: '很多人會忽略這種狀態，但其實這正是保險最理想的樣子。'
        },

        // Diary section
        diary: {
            title: '這段時間，你用心幫{petName}紀錄生活點滴',
            statsTitle: '生理數值平均',
            weight: '平均體重',
            foodIntake: '每日平均食量',
            waterIntake: '每日平均飲水量',
            weightUnit: '公斤',
            foodUnit: '克',
            waterUnit: '毫升',
            moodTitle: '心情紀錄',
            moods: {
                happy: '快樂',
                sad: '傷心',
                calm: '平靜',
                angry: '嬲嬲'
            },
            times: '次',
            footer: '你透過陪胖日記留下的生活軌跡，讓照顧不只停留在感覺，而是多了一份可以回頭看的紀錄。'
        },

        // Age-based recommendations
        ageRecommend: {
            title: '{petName}又長了一歲，讓我們幫助你重新評估他的保障需求',
            subtitle: '{age}歲，{stage}（{range}歲）',
            stages: {
                kitten: '幼貓期',
                puppy: '幼犬期',
                adult_cat: '成貓期',
                adult_dog: '成犬期',
                senior_cat: '熟齡貓期',
                senior_dog: '熟齡犬期'
            },
            stageDescriptions: {
                kitten: '幼貓期的貓咪，身體正在快速發育，免疫系統尚未完全成熟，容易受到各種疾病的侵襲。建議定期進行健康檢查，確保疫苗接種完整。',
                puppy: '幼犬期的狗狗，活潑好動，容易發生意外受傷。同時免疫系統正在建立，需要特別注意傳傳染病的預防。',
                adult_cat: '成貓期的貓咪，個性更加穩定，看醫生的次數可能變多，不一定是大病，但若有慢性疾病可能會慢慢浮現，需要多注意反覆出現的問題，必要時需做更詳細的檢查。',
                adult_dog: '成犬期的狗狗，身體狀況相對穩定，但需要注意體重管理和定期健康檢查，及早發現潛在的健康問題。',
                senior_cat: '熟齡貓咪的身體機能開始下降，慢性疾病如腎病、關節炎可能逐漸出現，需要更頻繁的健康監測和更全面的保障。',
                senior_dog: '熟齡狗狗可能面臨心臟病、關節問題等年齡相關疾病，需要更全面的醫療保障和定期的專業檢查。'
            },
            recommendTitle: '推薦{stage}的保障組合',
            recommendDesc: '根據投保/理賠數據與專業團隊的評估，推薦你以下的保障組合',
            starRating: '推薦程度',
            extraMonthly: '每月額外需增加',
            totalMonthly: '套用後月繳總額',
            includes: '組合包含',
            ctaLabel: '了解更多'
        },

        // Additional insurance recommendations
        additionalInsurance: {
            title: '很多飼主，也會把這些保障一起準備好',
            subtitle: '謝謝你讓我們為{petName}提供保障，也希望能陪你，把生活的其他重要部分一起顧好',
            yearlyTotal: '年繳總額',
            originalPrice: '原價',
            discount: '折扣',
            cta: '立即投保',
            features: '保障重點'
        },

        // Diary app promotion
        appPromo: {
            title: '除了保障以外，也讓我們陪伴你紀錄{petName}的每一天',
            subtitle: '透過陪胖日記 APP 留下的生活軌跡以外，也讓你一站式管理{petName}的大小事',
            features: [
                '記錄日常及管理身體數據',
                '免費線上獸醫諮詢服務',
                '直接於 App 內管理保單'
            ],
            downloadTitle: '立即下載',
            appStore: 'App Store',
            googlePlay: 'Google Play'
        },

        // Closing section
        closing: {
            title: '謝謝你，讓我們陪你走過這一年',
            desc1: '謝謝你選擇讓我們為{petName}提供保障。這一年，不論你是否真的用到保險，你都已經為牠做了很重要的準備。',
            desc2: '接下來的一年，我們會繼續守護，你生活中每個重要的時刻'
        },

        // Common
        common: {
            hkd: 'HK$',
            perMonth: '/月',
            perYear: '/年'
        }
    },
    'en-us': {
        header: { logo: 'OneDegree' },
        hero: {
            title: "{userName}'s Pet Insurance Annual Review",
            subtitle: 'Thank you for providing {petName} with a year of protection',
            noPetPhotoAlt: { cat: 'Cat illustration', dog: 'Dog illustration' }
        },
        plan: {
            mainPlan: 'Main Plan',
            addOn: 'Add-on Protection',
            monthlyPremium: 'Monthly Premium',
            perMonth: '/mo'
        },
        claims: {
            withClaimsTitle: 'This year, this protection saved you HK${amount}',
            withClaimsDesc: 'Thank you for choosing us to be your and {petName}\'s support',
            noClaimsTitle: 'This year, {petName} didn\'t need to use any claims',
            noClaimsDesc: 'Many overlook this, but this is actually the ideal state of insurance.'
        },
        diary: {
            title: 'During this time, you carefully recorded {petName}\'s daily life',
            statsTitle: 'Average Health Data',
            weight: 'Avg Weight',
            foodIntake: 'Daily Food Intake',
            waterIntake: 'Daily Water Intake',
            weightUnit: 'kg',
            foodUnit: 'g',
            waterUnit: 'ml',
            moodTitle: 'Mood Records',
            moods: { happy: 'Happy', sad: 'Sad', calm: 'Calm', angry: 'Angry' },
            times: 'times',
            footer: 'The life traces you left through PawBook let your care go beyond feelings, giving you records to look back on.'
        },
        ageRecommend: {
            title: '{petName} has grown another year, let us help you reassess their protection needs',
            subtitle: '{age} years old, {stage} ({range} years)',
            stages: {
                kitten: 'Kitten Stage',
                puppy: 'Puppy Stage',
                adult_cat: 'Adult Cat Stage',
                adult_dog: 'Adult Dog Stage',
                senior_cat: 'Senior Cat Stage',
                senior_dog: 'Senior Dog Stage'
            },
            stageDescriptions: {
                kitten: 'Kittens are rapidly developing, with immature immune systems vulnerable to various diseases.',
                puppy: 'Puppies are active and playful, prone to accidental injuries.',
                adult_cat: 'Adult cats have more stable personalities but may visit the vet more often.',
                adult_dog: 'Adult dogs have relatively stable health but need weight management.',
                senior_cat: 'Senior cats may experience declining body functions, with chronic diseases appearing.',
                senior_dog: 'Senior dogs may face heart disease, joint problems, and other age-related conditions.'
            },
            recommendTitle: 'Recommended protection packages for {stage}',
            recommendDesc: 'Based on our professional team\'s assessment, we recommend the following packages',
            starRating: 'Recommendation Level',
            extraMonthly: 'Additional Monthly Cost',
            totalMonthly: 'Total Monthly After Applying',
            includes: 'Package Includes',
            ctaLabel: 'Learn More'
        },
        additionalInsurance: {
            title: 'Many pet owners also prepare these protections',
            subtitle: 'Thank you for letting us protect {petName}.',
            yearlyTotal: 'Annual Total',
            originalPrice: 'Original',
            discount: 'Discount',
            cta: 'Get Quote',
            features: 'Key Benefits'
        },
        appPromo: {
            title: 'Beyond protection, let us accompany you in recording {petName}\'s every day',
            subtitle: 'Besides life traces on PawBook App, manage all of {petName}\'s matters in one place',
            features: [
                'Record daily activities and manage health data',
                'Free online vet consultation service',
                'Manage insurance policies directly in the App'
            ],
            downloadTitle: 'Download Now',
            appStore: 'App Store',
            googlePlay: 'Google Play'
        },
        closing: {
            title: 'Thank you for letting us accompany you through this year',
            desc1: 'Thank you for choosing us to protect {petName}.',
            desc2: 'In the coming year, we will continue to guard every important moment in your life'
        },
        common: {
            hkd: 'HK$',
            perMonth: '/mo',
            perYear: '/yr'
        }
    }
};

const mockUsers = [
    {
        userId: 'user001',
        userName: '陳小明',
        locale: 'zh-hk',
        pet: {
            name: '肥肥',
            age: 5,
            species: 'cat',
            photo: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400'
        },
        plan: {
            id: 'plan_elite',
            name: '尊寵計劃',
            monthlyPremium: 356,
            annualCoverage: 30000,
            benefits: [
                '手術、過夜住院、X光超聲波、化驗費用、處方藥物費用保障',
                '普通科、專科診金保障',
                '癌症現金保障'
            ]
        },
        addOns: [
            {
                id: 'addon_critical',
                name: '危急現金保障',
                monthlyPremium: 38,
                benefits: [
                    '癲癇、因意外或疾病導致的四肢癱瘓，以及髕骨脫臼等指定危急',
                    '一次性現金保障 HK$10,000'
                ]
            }
        ],
        claims: {
            hasClaims: true,
            totalAmount: 12500
        },
        diaryEntries: [
            {
                date: '2025-02-14',
                title: '情人節的特別驚喜',
                description: '今天肥肥特別乖，陪我過了一個溫馨的情人節',
                photo: 'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?w=300',
                mood: 'happy',
                weight: 4.2,
                foodIntake: 80,
                waterIntake: 150
            },
            {
                date: '2025-04-20',
                title: '春天的午後',
                description: '在陽台曬太陽，肥肥看起來很享受',
                photo: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=300',
                mood: 'calm',
                weight: 4.3,
                foodIntake: 75,
                waterIntake: 160
            },
            {
                date: '2025-06-15',
                title: '夏日炎炎',
                description: '天氣好熱，肥肥整天躲在冷氣房',
                photo: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=300',
                mood: 'calm',
                weight: 4.1,
                foodIntake: 70,
                waterIntake: 180
            },
            {
                date: '2025-08-08',
                title: '健康檢查',
                description: '帶肥肥去做年度健康檢查，一切正常',
                photo: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=300',
                mood: 'happy',
                weight: 4.2,
                foodIntake: 78,
                waterIntake: 155
            },
            {
                date: '2025-09-22',
                title: '中秋團圓',
                description: '和家人一起過中秋，肥肥也有月餅造型的零食',
                photo: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300',
                mood: 'happy',
                weight: 4.4,
                foodIntake: 85,
                waterIntake: 145
            },
            {
                date: '2025-10-31',
                title: '萬聖節裝扮',
                description: '幫肥肥穿上南瓜裝，超級可愛',
                photo: 'https://images.unsplash.com/photo-1548247416-ec66f4900b2e?w=300',
                mood: 'happy',
                weight: 4.3,
                foodIntake: 80,
                waterIntake: 150
            },
            {
                date: '2025-12-25',
                title: '聖誕快樂',
                description: '送給肥肥一個新的貓抓板作為聖誕禮物',
                photo: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=300',
                mood: 'happy',
                weight: 4.5,
                foodIntake: 82,
                waterIntake: 160
            }
        ]
    },
    {
        userId: 'user002',
        userName: 'Emily Wong',
        locale: 'en-us',
        pet: {
            name: 'Buddy',
            age: 3,
            species: 'dog',
            photo: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400'
        },
        plan: {
            id: 'plan_comprehensive',
            name: '全方位計劃',
            nameEn: 'Comprehensive Plan',
            monthlyPremium: 361,
            annualCoverage: 30000,
            benefits: [
                '手術、過夜住院、X光超聲波、化驗費用、處方藥物費用保障',
                '普通科、專科診金保障',
                '癌症現金保障'
            ],
            benefitsEn: [
                'Surgery, overnight hospitalization, X-ray ultrasound, lab fees, prescription medication coverage',
                'General and specialist consultation coverage',
                'Cancer cash benefit'
            ]
        },
        addOns: [
            {
                id: 'addon_premium_critical',
                name: '高級危急現金保障',
                nameEn: 'Premium Critical Cash Benefit',
                monthlyPremium: 63,
                benefits: [
                    '癲癇、因意外或疾病導致的四肢癱瘓，以及髕骨脫臼、心臟衰竭、中風等指定危急',
                    '一次性現金保障 HK$10,000'
                ],
                benefitsEn: [
                    'Epilepsy, paralysis due to accident or illness, patella dislocation, heart failure, stroke',
                    'One-time cash benefit of HK$10,000'
                ]
            }
        ],
        claims: {
            hasClaims: false,
            totalAmount: 0
        },
        diaryEntries: [
            {
                date: '2025-03-15',
                title: 'Morning Walk',
                description: 'Buddy enjoyed a great morning walk at the park',
                photo: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=300',
                mood: 'happy',
                weight: 12.5,
                foodIntake: 350,
                waterIntake: 500
            },
            {
                date: '2025-07-20',
                title: 'Beach Day',
                description: 'First time at the beach, Buddy loved playing in the water',
                photo: 'https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?w=300',
                mood: 'happy',
                weight: 12.8,
                foodIntake: 380,
                waterIntake: 600
            }
        ]
    },
    {
        userId: 'user003',
        userName: '林美玲',
        locale: 'zh-hk',
        pet: {
            name: '小白',
            age: 8,
            species: 'cat',
            photo: null
        },
        plan: {
            id: 'plan_precious',
            name: '珍寵計劃',
            monthlyPremium: 420,
            annualCoverage: 30000,
            benefits: [
                '手術、過夜住院、X光超聲波、化驗費用、處方藥物費用保障',
                '普通科、專科診金保障',
                '癌症現金保障',
                '磁力共振及電腦掃描保障'
            ]
        },
        addOns: [
            {
                id: 'addon_critical',
                name: '危急現金保障',
                monthlyPremium: 38,
                benefits: [
                    '癲癇、因意外或疾病導致的四肢癱瘓，以及髕骨脫臼等指定危急',
                    '一次性現金保障 HK$10,000'
                ]
            },
            {
                id: 'addon_fip',
                name: '貓傳染性腹膜炎（FIP）額外保額',
                monthlyPremium: 66,
                benefits: [
                    '賠償治療 FIP 處方藥物 GS-441524 的 7 成費用',
                    '支援最長 84 日療程'
                ]
            }
        ],
        claims: {
            hasClaims: true,
            totalAmount: 28000
        },
        diaryEntries: []
    },
    {
        userId: 'user004',
        userName: '張大偉',
        locale: 'zh-hk',
        pet: {
            name: '旺財',
            age: 1,
            species: 'dog',
            photo: null
        },
        plan: {
            id: 'plan_essential',
            name: '精選計劃',
            monthlyPremium: 262,
            annualCoverage: 30000,
            benefits: [
                '手術、過夜住院、X光超聲波、化驗費用、處方藥物費用保障',
                '癌症現金保障'
            ]
        },
        addOns: [],
        claims: {
            hasClaims: false,
            totalAmount: 0
        },
        diaryEntries: [
            {
                date: '2025-06-01',
                title: '第一次散步',
                description: '帶旺財第一次去公園散步，他超級興奮',
                photo: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=300',
                mood: 'happy',
                weight: 8.5,
                foodIntake: 250,
                waterIntake: 400
            }
        ]
    }
];

const insurancePlans = {
    essential: {
        id: 'plan_essential',
        name: '精選計劃',
        nameEn: 'Essential Plan',
        monthlyPremium: 262,
        annualCoverage: 30000,
        benefits: [
            '手術、過夜住院、X光超聲波、化驗費用、處方藥物費用保障',
            '癌症現金保障'
        ],
        benefitsEn: [
            'Surgery, overnight hospitalization, X-ray ultrasound, lab fees, prescription medication coverage',
            'Cancer cash benefit'
        ]
    },
    comprehensive: {
        id: 'plan_comprehensive',
        name: '全方位計劃',
        nameEn: 'Comprehensive Plan',
        monthlyPremium: 361,
        annualCoverage: 30000,
        benefits: [
            '手術、過夜住院、X光超聲波、化驗費用、處方藥物費用保障',
            '普通科、專科診金保障',
            '癌症現金保障'
        ],
        benefitsEn: [
            'Surgery, overnight hospitalization, X-ray ultrasound, lab fees, prescription medication coverage',
            'General and specialist consultation coverage',
            'Cancer cash benefit'
        ]
    },
    elite: {
        id: 'plan_elite',
        name: '尊寵計劃',
        nameEn: 'Elite Plan',
        monthlyPremium: 356,
        annualCoverage: 30000,
        benefits: [
            '手術、過夜住院、X光超聲波、化驗費用、處方藥物費用保障',
            '普通科、專科診金保障',
            '癌症現金保障'
        ],
        benefitsEn: [
            'Surgery, overnight hospitalization, X-ray ultrasound, lab fees, prescription medication coverage',
            'General and specialist consultation coverage',
            'Cancer cash benefit'
        ]
    },
    precious: {
        id: 'plan_precious',
        name: '珍寵計劃',
        nameEn: 'Precious Plan',
        monthlyPremium: 420,
        annualCoverage: 30000,
        benefits: [
            '手術、過夜住院、X光超聲波、化驗費用、處方藥物費用保障',
            '普通科、專科診金保障',
            '癌症現金保障',
            '磁力共振及電腦掃描保障'
        ],
        benefitsEn: [
            'Surgery, overnight hospitalization, X-ray ultrasound, lab fees, prescription medication coverage',
            'General and specialist consultation coverage',
            'Cancer cash benefit',
            'MRI and CT scan coverage'
        ]
    }
};

const addOnProtections = {
    critical: {
        id: 'addon_critical',
        name: '危急現金保障',
        nameEn: 'Critical Cash Benefit',
        monthlyPremium: 38,
        benefits: [
            '癲癇、因意外或疾病導致的四肢癱瘓，以及髕骨脫臼等指定危急',
            '一次性現金保障 HK$10,000'
        ],
        benefitsEn: [
            'Epilepsy, paralysis due to accident or illness, patella dislocation',
            'One-time cash benefit of HK$10,000'
        ]
    },
    premiumCritical: {
        id: 'addon_premium_critical',
        name: '高級危急現金保障',
        nameEn: 'Premium Critical Cash Benefit',
        monthlyPremium: 63,
        benefits: [
            '癲癇、因意外或疾病導致的四肢癱瘓，以及髕骨脫臼、心臟衰竭、中風等指定危急',
            '一次性現金保障 HK$10,000'
        ],
        benefitsEn: [
            'Epilepsy, paralysis due to accident or illness, patella dislocation, heart failure, stroke',
            'One-time cash benefit of HK$10,000'
        ]
    },
    fip: {
        id: 'addon_fip',
        name: '貓傳染性腹膜炎（FIP）額外保額',
        nameEn: 'FIP Extra Coverage',
        monthlyPremium: 66,
        catOnly: true,
        benefits: [
            '賠償治療 FIP 處方藥物 GS-441524 的 7 成費用',
            '支援最長 84 日療程'
        ],
        benefitsEn: [
            'Covers 70% of FIP treatment drug GS-441524',
            'Supports up to 84 days of treatment'
        ]
    }
};

const otherInsuranceProducts = {
    turtleBird: {
        id: 'turtle_bird',
        name: '龜鳥保險',
        nameEn: 'Turtle & Bird Insurance',
        yearlyPremium: 2988,
        discountedPremium: 2988,
        discount: null,
        icon: '🐢',
        benefits: [
            '全港唯一龜、鳥類寵物保險，涵蓋多達 68 種鳥類及 53 種龜類',
            '每年診金賠償次數高達 20 次，包括門診診金、住院及手術費用'
        ],
        benefitsEn: [
            'Hong Kong\'s only turtle and bird pet insurance',
            'Up to 20 consultation reimbursements per year'
        ]
    },
    fire: {
        id: 'fire',
        name: '火險',
        nameEn: 'Fire Insurance',
        yearlyPremium: 450,
        discountedPremium: 400,
        discount: '11% OFF',
        icon: '🔥',
        benefits: ['價格全港最低', '不限住宅物業種類或樓齡'],
        benefitsEn: ['Lowest price in HK', 'No building age limit']
    },
    home: {
        id: 'home',
        name: '家居保險',
        nameEn: 'Home Insurance',
        yearlyPremium: 850,
        discountedPremium: 735,
        discount: '13% OFF',
        icon: '🏠',
        benefits: ['高達 HK$120 萬家居財物保障', '高達 HK$1,500 萬第三者責任保障'],
        benefitsEn: ['Up to HK$1.2M coverage', 'Up to HK$15M liability']
    }
};

// Logic functions
function getAgeStage(age, species) {
    if (age < 1) return species === 'cat' ? 'kitten' : 'puppy';
    if (age < 7) return species === 'cat' ? 'adult_cat' : 'adult_dog';
    return species === 'cat' ? 'senior_cat' : 'senior_dog';
}

function getAgeRange(stage) {
    const ranges = { kitten: '0-1', puppy: '0-1', adult_cat: '1-7', adult_dog: '1-7', senior_cat: '7+', senior_dog: '7+' };
    return ranges[stage] || '1-7';
}

function calculateDiaryStats(entries) {
    if (!entries || entries.length === 0) return null;
    const validWeights = entries.filter(e => e.weight != null).map(e => e.weight);
    const validFood = entries.filter(e => e.foodIntake != null).map(e => e.foodIntake);
    const validWater = entries.filter(e => e.waterIntake != null).map(e => e.waterIntake);
    const moodCounts = { happy: 0, sad: 0, calm: 0, angry: 0 };
    entries.forEach(e => { if (e.mood && moodCounts.hasOwnProperty(e.mood)) moodCounts[e.mood]++; });
    const sortedEntries = [...entries].sort((a, b) => new Date(a.date) - new Date(b.date));
    let selectedEntries = sortedEntries.length >= 3 ? [sortedEntries[0], sortedEntries[Math.floor(sortedEntries.length / 2)], sortedEntries[sortedEntries.length - 1]] : sortedEntries;
    const hasEnoughData = validWeights.length >= 7 || validFood.length >= 7 || validWater.length >= 7;
    return {
        totalEntries: entries.length,
        selectedEntries,
        averages: hasEnoughData ? {
            weight: validWeights.length >= 7 ? (validWeights.reduce((a, b) => a + b, 0) / validWeights.length).toFixed(1) : null,
            foodIntake: validFood.length >= 7 ? Math.round(validFood.reduce((a, b) => a + b, 0) / validFood.length) : null,
            waterIntake: validWater.length >= 7 ? Math.round(validWater.reduce((a, b) => a + b, 0) / validWater.length) : null
        } : null,
        moodCounts,
        showStats: hasEnoughData
    };
}

function generateRecommendations(user) {
    const currentTotal = user.plan.monthlyPremium + user.addOns.reduce((sum, addon) => sum + addon.monthlyPremium, 0);
    const stage = getAgeStage(user.pet.age, user.pet.species);
    const recs = [];
    if (stage.includes('senior')) {
        recs.push({ id: 'rec_1', name: '全面守護組合', stars: 5, plan: insurancePlans.precious, addOns: [addOnProtections.premiumCritical], extraMonthly: 483 - currentTotal, totalMonthly: 483 });
        recs.push({ id: 'rec_2', name: '進階保障組合', stars: 4, plan: insurancePlans.elite, addOns: [addOnProtections.critical], extraMonthly: 394 - currentTotal, totalMonthly: 394 });
    } else if (stage.includes('adult')) {
        recs.push({ id: 'rec_1', name: '均衡守護組合', stars: 5, plan: insurancePlans.comprehensive, addOns: [addOnProtections.critical], extraMonthly: 399 - currentTotal, totalMonthly: 399 });
        if (user.pet.species === 'cat') recs.push({ id: 'rec_2', name: 'FIP 防護組合', stars: 4, plan: insurancePlans.elite, addOns: [addOnProtections.fip], extraMonthly: 422 - currentTotal, totalMonthly: 422 });
    } else {
        recs.push({ id: 'rec_1', name: '幼寵守護組合', stars: 5, plan: insurancePlans.comprehensive, addOns: [addOnProtections.critical], extraMonthly: 399 - currentTotal, totalMonthly: 399 });
    }
    return recs.slice(0, 3);
}

// Export for static usage
window.StaticData = {
    mockUsers,
    translations,
    calculateDiaryStats,
    generateRecommendations,
    insurancePlans,
    addOnProtections,
    otherInsuranceProducts,
    getAgeStage,
    getAgeRange
};
