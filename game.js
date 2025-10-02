// 游戏关卡数据
const levels = [
    {
        // 第1关
        // 横向：一心一意
        // 纵向：一往无前、心花怒放
        grid: 5,
        layout: [
            ['一', '心', '一', '意', null],
            ['往', '花', null, null, null],
            ['无', '怒', null, null, null],
            ['前', '放', null, null, null],
            [null, null, null, null, null]
        ],
        answers: [
            ['一', '心', '一', '意', null],
            ['往', '花', null, null, null],
            ['无', '怒', null, null, null],
            ['前', '放', null, null, null],
            [null, null, null, null, null]
        ],
        editable: [
            [false, false, false, true, null],
            [true, false, null, null, null],
            [true, false, null, null, null],
            [true, false, null, null, null],
            [null, null, null, null, null]
        ]
    },
    {
        // 第2关
        // 横向：马到成功、一心一意
        // 纵向：一马当先、心花怒放
        grid: 6,
        layout: [
            [null, null, '马', '到', '成', '功'],
            [null, null, null, null, null, null],
            ['一', '心', '一', '意', null, null],
            ['马', '花', null, null, null, null],
            ['当', '怒', null, null, null, null],
            ['先', '放', null, null, null, null]
        ],
        answers: [
            [null, null, '马', '到', '成', '功'],
            [null, null, null, null, null, null],
            ['一', '心', '一', '意', null, null],
            ['马', '花', null, null, null, null],
            ['当', '怒', null, null, null, null],
            ['先', '放', null, null, null, null]
        ],
        editable: [
            [null, null, false, true, true, true],
            [null, null, null, null, null, null],
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, false, null, null, null, null]
        ]
    },
    {
        // 第3关
        // 横向：守株待兔、一马当先、水到渠成
        // 纵向：守望相助、株连九族
        grid: 6,
        layout: [
            [null, '守', '株', '待', '兔', null],
            [null, '望', '连', null, null, null],
            [null, '相', '九', null, null, null],
            [null, '助', '族', null, null, null],
            ['一', '马', '当', '先', null, null],
            [null, null, '水', '到', '渠', '成']
        ],
        answers: [
            [null, '守', '株', '待', '兔', null],
            [null, '望', '连', null, null, null],
            [null, '相', '九', null, null, null],
            [null, '助', '族', null, null, null],
            ['一', '马', '当', '先', null, null],
            [null, null, '水', '到', '渠', '成']
        ],
        editable: [
            [null, false, false, true, true, null],
            [null, true, true, null, null, null],
            [null, true, true, null, null, null],
            [null, true, true, null, null, null],
            [true, false, false, true, null, null],
            [null, null, true, true, true, true]
        ]
    },
    {
        // 第4关
        // 横向：画龙点睛、风调雨顺
        // 纵向：画蛇添足、龙飞凤舞
        grid: 6,
        layout: [
            [null, '画', '龙', '点', '睛', null],
            [null, '蛇', '飞', null, null, null],
            [null, '添', '凤', null, null, null],
            [null, '足', '舞', null, null, null],
            [null, null, null, '风', '调', '雨'],
            [null, null, null, null, null, '顺']
        ],
        answers: [
            [null, '画', '龙', '点', '睛', null],
            [null, '蛇', '飞', null, null, null],
            [null, '添', '凤', null, null, null],
            [null, '足', '舞', null, null, null],
            [null, null, null, '风', '调', '雨'],
            [null, null, null, null, null, '顺']
        ],
        editable: [
            [null, false, false, true, true, null],
            [null, true, false, null, null, null],
            [null, true, false, null, null, null],
            [null, true, false, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第5关
        // 横向：金石为开、开门见山、山清水秀
        // 纵向：金榜题名、石破天惊
        grid: 5,
        layout: [
            ['金', '石', '为', '开', null],
            ['榜', '破', null, '门', '见'],
            ['题', '天', null, null, '山'],
            ['名', '惊', null, null, '清'],
            [null, null, null, null, '水']
        ],
        answers: [
            ['金', '石', '为', '开', null],
            ['榜', '破', null, '门', '见'],
            ['题', '天', null, null, '山'],
            ['名', '惊', null, null, '清'],
            [null, null, null, null, '水']
        ],
        editable: [
            [false, false, true, false, null],
            [false, false, null, false, true],
            [true, false, null, null, false],
            [true, false, null, null, true],
            [null, null, null, null, true]
        ]
    },
    {
        // 第6关
        // 横向：花好月圆、月落星沉、星火燎原
        // 纵向：花言巧语、好事多磨
        grid: 6,
        layout: [
            [null, '花', '好', '月', '圆', null],
            [null, '言', '事', null, null, null],
            [null, '巧', '多', null, null, null],
            [null, '语', '磨', null, null, null],
            [null, null, null, '月', '落', '星'],
            [null, null, null, null, null, '沉']
        ],
        answers: [
            [null, '花', '好', '月', '圆', null],
            [null, '言', '事', null, null, null],
            [null, '巧', '多', null, null, null],
            [null, '语', '磨', null, null, null],
            [null, null, null, '月', '落', '星'],
            [null, null, null, null, null, '沉']
        ],
        editable: [
            [null, false, false, false, true, null],
            [null, true, false, null, null, null],
            [null, true, true, null, null, null],
            [null, true, true, null, null, null],
            [null, null, null, false, true, false],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第7关
        // 横向：自力更生、生龙活虎
        // 纵向：自强不息、力不从心
        grid: 6,
        layout: [
            ['自', '力', '更', '生', null, null],
            ['强', '不', null, '龙', '活', '虎'],
            ['不', '从', null, null, null, null],
            ['息', '心', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['自', '力', '更', '生', null, null],
            ['强', '不', null, '龙', '活', '虎'],
            ['不', '从', null, null, null, null],
            ['息', '心', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, true, false, null, null],
            [false, false, null, false, true, false],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第8关
        // 横向：天长地久、长生不老
        // 纵向：天下无双、地大物博
        grid: 6,
        layout: [
            ['天', '长', '地', '久', null, null],
            ['下', '生', '大', null, null, null],
            ['无', '不', '物', null, null, null],
            ['双', '老', '博', null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['天', '长', '地', '久', null, null],
            ['下', '生', '大', null, null, null],
            ['无', '不', '物', null, null, null],
            ['双', '老', '博', null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, false, null, null, null],
            [true, false, false, null, null, null],
            [true, false, false, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第9关
        // 横向：春暖花开、花团锦簇、锦上添花
        // 纵向：春风得意、暖风和煦
        grid: 7,
        layout: [
            ['春', '暖', '花', '开', null, null, null],
            ['风', '风', null, '花', '团', '锦', '簇'],
            ['得', '和', null, null, null, null, null],
            ['意', '煦', null, null, null, null, null],
            [null, null, null, null, null, '锦', '上'],
            [null, null, null, null, null, null, '添'],
            [null, null, null, null, null, null, '花']
        ],
        answers: [
            ['春', '暖', '花', '开', null, null, null],
            ['风', '风', null, '花', '团', '锦', '簇'],
            ['得', '和', null, null, null, null, null],
            ['意', '煦', null, null, null, null, null],
            [null, null, null, null, null, '锦', '上'],
            [null, null, null, null, null, null, '添'],
            [null, null, null, null, null, null, '花']
        ],
        editable: [
            [false, false, false, true, null, null, null],
            [false, false, null, true, true, false, true],
            [true, false, null, null, null, null, null],
            [true, true, null, null, null, null, null],
            [null, null, null, null, null, false, true],
            [null, null, null, null, null, null, true],
            [null, null, null, null, null, null, true]
        ]
    },
    {
        // 第10关 - 终极挑战
        // 横向：望子成龙、龙飞凤舞
        // 纵向：望尘莫及、子虚乌有
        grid: 6,
        layout: [
            [null, '望', '子', '成', '龙', null],
            [null, '尘', '虚', null, '飞', '凤'],
            [null, '莫', '乌', null, null, '舞'],
            [null, '及', '有', null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        answers: [
            [null, '望', '子', '成', '龙', null],
            [null, '尘', '虚', null, '飞', '凤'],
            [null, '莫', '乌', null, null, '舞'],
            [null, '及', '有', null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [null, false, false, true, false, null],
            [null, true, false, null, false, true],
            [null, true, true, null, null, true],
            [null, true, true, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第11关
        // 横向：胸有成竹、竹报平安
        // 纵向：胸怀大志、有口皆碑
        grid: 6,
        layout: [
            ['胸', '有', '成', '竹', null, null],
            ['怀', '口', null, '报', '平', '安'],
            ['大', '皆', null, null, null, null],
            ['志', '碑', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['胸', '有', '成', '竹', null, null],
            ['怀', '口', null, '报', '平', '安'],
            ['大', '皆', null, null, null, null],
            ['志', '碑', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, true, false, null, null],
            [false, false, null, false, true, true],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第12关
        // 横向：东山再起、起死回生
        // 纵向：东张西望、山清水秀
        grid: 6,
        layout: [
            ['东', '山', '再', '起', null, null],
            ['张', '清', null, '死', '回', '生'],
            ['西', '水', null, null, null, null],
            ['望', '秀', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['东', '山', '再', '起', null, null],
            ['张', '清', null, '死', '回', '生'],
            ['西', '水', null, null, null, null],
            ['望', '秀', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, true, false, null, null],
            [false, false, null, true, true, false],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第13关
        // 横向：鸟语花香、香飘四海
        // 纵向：鸟尽弓藏、语重心长
        grid: 6,
        layout: [
            ['鸟', '语', '花', '香', null, null],
            ['尽', '重', null, '飘', '四', '海'],
            ['弓', '心', null, null, null, null],
            ['藏', '长', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['鸟', '语', '花', '香', null, null],
            ['尽', '重', null, '飘', '四', '海'],
            ['弓', '心', null, null, null, null],
            ['藏', '长', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, false, null, null],
            [true, false, null, true, true, true],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第14关
        // 横向：青山绿水、水落石出
        // 纵向：青云直上、山高水长
        grid: 6,
        layout: [
            ['青', '山', '绿', '水', null, null],
            ['云', '高', null, '落', '石', '出'],
            ['直', '水', null, null, null, null],
            ['上', '长', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['青', '山', '绿', '水', null, null],
            ['云', '高', null, '落', '石', '出'],
            ['直', '水', null, null, null, null],
            ['上', '长', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, false, null, null],
            [false, false, null, true, true, true],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第15关
        // 横向：风和日丽
        // 纵向：风平浪静、和气生财、日新月异
        grid: 6,
        layout: [
            ['风', '和', '日', '丽', null, null],
            ['平', '气', '新', null, null, null],
            ['浪', '生', '月', null, null, null],
            ['静', '财', '异', null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['风', '和', '日', '丽', null, null],
            ['平', '气', '新', null, null, null],
            ['浪', '生', '月', null, null, null],
            ['静', '财', '异', null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, false, null, null, null],
            [true, false, false, null, null, null],
            [true, true, false, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第16关
        // 横向：海阔天空、空前绝后
        // 纵向：海誓山盟、阔步前进
        grid: 6,
        layout: [
            ['海', '阔', '天', '空', null, null],
            ['誓', '步', null, '前', '绝', '后'],
            ['山', '前', null, null, null, null],
            ['盟', '进', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['海', '阔', '天', '空', null, null],
            ['誓', '步', null, '前', '绝', '后'],
            ['山', '前', null, null, null, null],
            ['盟', '进', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, false, null, null],
            [true, false, null, false, true, true],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第17关
        // 横向：雪中送炭、火树银花
        // 纵向：雪上加霜、中流砥柱
        grid: 6,
        layout: [
            ['雪', '中', '送', '炭', null, null],
            ['上', '流', null, null, null, null],
            ['加', '砥', null, null, null, null],
            ['霜', '柱', null, null, null, null],
            [null, null, null, '火', '树', '银'],
            [null, null, null, null, null, '花']
        ],
        answers: [
            ['雪', '中', '送', '炭', null, null],
            ['上', '流', null, null, null, null],
            ['加', '砥', null, null, null, null],
            ['霜', '柱', null, null, null, null],
            [null, null, null, '火', '树', '银'],
            [null, null, null, null, null, '花']
        ],
        editable: [
            [false, false, true, false, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第18关
        // 横向：笑口常开、开天辟地
        // 纵向：笑里藏刀、口若悬河
        grid: 6,
        layout: [
            ['笑', '口', '常', '开', null, null],
            ['里', '若', null, '天', '辟', '地'],
            ['藏', '悬', null, null, null, null],
            ['刀', '河', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['笑', '口', '常', '开', null, null],
            ['里', '若', null, '天', '辟', '地'],
            ['藏', '悬', null, null, null, null],
            ['刀', '河', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, false, null, null],
            [true, false, null, true, true, true],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第19关
        // 横向：耳聪目明、明察秋毫
        // 纵向：耳濡目染、聪明伶俐
        grid: 6,
        layout: [
            ['耳', '聪', '目', '明', null, null],
            ['濡', '明', null, '察', '秋', '毫'],
            ['目', '伶', null, null, null, null],
            ['染', '俐', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['耳', '聪', '目', '明', null, null],
            ['濡', '明', null, '察', '秋', '毫'],
            ['目', '伶', null, null, null, null],
            ['染', '俐', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, false, null, null],
            [true, false, null, true, true, true],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第20关 - 最终挑战
        // 横向：志在四方、方兴未艾
        // 纵向：志同道合、在所不辞
        grid: 6,
        layout: [
            ['志', '在', '四', '方', null, null],
            ['同', '所', null, '兴', '未', '艾'],
            ['道', '不', null, null, null, null],
            ['合', '辞', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['志', '在', '四', '方', null, null],
            ['同', '所', null, '兴', '未', '艾'],
            ['道', '不', null, null, null, null],
            ['合', '辞', null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, false, null, null],
            [false, false, null, true, true, true],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, null, null, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第21关
        // 横向：韬光养晦、运筹帷幄
        // 纵向：韬略过人、光风霁月
        grid: 6,
        layout: [
            ['韬', '光', '养', '晦', null, null],
            ['略', '风', null, null, null, null],
            ['过', '霁', null, null, null, null],
            ['人', '月', null, null, null, null],
            [null, null, null, '运', '筹', '帷'],
            [null, null, null, null, null, '幄']
        ],
        answers: [
            ['韬', '光', '养', '晦', null, null],
            ['略', '风', null, null, null, null],
            ['过', '霁', null, null, null, null],
            ['人', '月', null, null, null, null],
            [null, null, null, '运', '筹', '帷'],
            [null, null, null, null, null, '幄']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第22关
        // 横向：卧薪尝胆、纸上谈兵
        // 纵向：卧虎藏龙、薪火相传
        grid: 6,
        layout: [
            ['卧', '薪', '尝', '胆', null, null],
            ['虎', '火', null, null, null, null],
            ['藏', '相', null, null, null, null],
            ['龙', '传', null, null, null, null],
            [null, null, null, '纸', '上', '谈'],
            [null, null, null, null, null, '兵']
        ],
        answers: [
            ['卧', '薪', '尝', '胆', null, null],
            ['虎', '火', null, null, null, null],
            ['藏', '相', null, null, null, null],
            ['龙', '传', null, null, null, null],
            [null, null, null, '纸', '上', '谈'],
            [null, null, null, null, null, '兵']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第23关
        // 横向：唇亡齿寒、囫囵吞枣
        // 纵向：唇枪舌剑、亡羊补牢
        grid: 6,
        layout: [
            ['唇', '亡', '齿', '寒', null, null],
            ['枪', '羊', null, null, null, null],
            ['舌', '补', null, null, null, null],
            ['剑', '牢', null, null, null, null],
            [null, null, null, '囫', '囵', '吞'],
            [null, null, null, null, null, '枣']
        ],
        answers: [
            ['唇', '亡', '齿', '寒', null, null],
            ['枪', '羊', null, null, null, null],
            ['舌', '补', null, null, null, null],
            ['剑', '牢', null, null, null, null],
            [null, null, null, '囫', '囵', '吞'],
            [null, null, null, null, null, '枣']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第24关
        // 横向：瓜田李下、削足适履
        // 纵向：瓜熟蒂落、田园风光
        grid: 6,
        layout: [
            ['瓜', '田', '李', '下', null, null],
            ['熟', '园', null, null, null, null],
            ['蒂', '风', null, null, null, null],
            ['落', '光', null, null, null, null],
            [null, null, null, '削', '足', '适'],
            [null, null, null, null, null, '履']
        ],
        answers: [
            ['瓜', '田', '李', '下', null, null],
            ['熟', '园', null, null, null, null],
            ['蒂', '风', null, null, null, null],
            ['落', '光', null, null, null, null],
            [null, null, null, '削', '足', '适'],
            [null, null, null, null, null, '履']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第25关
        // 横向：道听途说、叶公好龙
        // 纵向：道貌岸然、听天由命
        grid: 6,
        layout: [
            ['道', '听', '途', '说', null, null],
            ['貌', '天', null, null, null, null],
            ['岸', '由', null, null, null, null],
            ['然', '命', null, null, null, null],
            [null, null, null, '叶', '公', '好'],
            [null, null, null, null, null, '龙']
        ],
        answers: [
            ['道', '听', '途', '说', null, null],
            ['貌', '天', null, null, null, null],
            ['岸', '由', null, null, null, null],
            ['然', '命', null, null, null, null],
            [null, null, null, '叶', '公', '好'],
            [null, null, null, null, null, '龙']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第26关
        // 横向：狐假虎威、鹬蚌相争
        // 纵向：狐疑不决、假公济私
        grid: 6,
        layout: [
            ['狐', '假', '虎', '威', null, null],
            ['疑', '公', null, null, null, null],
            ['不', '济', null, null, null, null],
            ['决', '私', null, null, null, null],
            [null, null, null, '鹬', '蚌', '相'],
            [null, null, null, null, null, '争']
        ],
        answers: [
            ['狐', '假', '虎', '威', null, null],
            ['疑', '公', null, null, null, null],
            ['不', '济', null, null, null, null],
            ['决', '私', null, null, null, null],
            [null, null, null, '鹬', '蚌', '相'],
            [null, null, null, null, null, '争']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第27关
        // 横向：掩耳盗铃、杯弓蛇影
        // 纵向：掩人耳目、耳聪目明
        grid: 6,
        layout: [
            ['掩', '耳', '盗', '铃', null, null],
            ['人', '聪', null, null, null, null],
            ['耳', '目', null, null, null, null],
            ['目', '明', null, null, null, null],
            [null, null, null, '杯', '弓', '蛇'],
            [null, null, null, null, null, '影']
        ],
        answers: [
            ['掩', '耳', '盗', '铃', null, null],
            ['人', '聪', null, null, null, null],
            ['耳', '目', null, null, null, null],
            ['目', '明', null, null, null, null],
            [null, null, null, '杯', '弓', '蛇'],
            [null, null, null, null, null, '影']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第28关
        // 横向：曲高和寡、对牛弹琴
        // 纵向：曲意逢迎、高山流水
        grid: 6,
        layout: [
            ['曲', '高', '和', '寡', null, null],
            ['意', '山', null, null, null, null],
            ['逢', '流', null, null, null, null],
            ['迎', '水', null, null, null, null],
            [null, null, null, '对', '牛', '弹'],
            [null, null, null, null, null, '琴']
        ],
        answers: [
            ['曲', '高', '和', '寡', null, null],
            ['意', '山', null, null, null, null],
            ['逢', '流', null, null, null, null],
            ['迎', '水', null, null, null, null],
            [null, null, null, '对', '牛', '弹'],
            [null, null, null, null, null, '琴']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第29关
        // 横向：刻舟求剑、邯郸学步
        // 纵向：刻骨铭心、舟车劳顿
        grid: 6,
        layout: [
            ['刻', '舟', '求', '剑', null, null],
            ['骨', '车', null, null, null, null],
            ['铭', '劳', null, null, null, null],
            ['心', '顿', null, null, null, null],
            [null, null, null, '邯', '郸', '学'],
            [null, null, null, null, null, '步']
        ],
        answers: [
            ['刻', '舟', '求', '剑', null, null],
            ['骨', '车', null, null, null, null],
            ['铭', '劳', null, null, null, null],
            ['心', '顿', null, null, null, null],
            [null, null, null, '邯', '郸', '学'],
            [null, null, null, null, null, '步']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第30关 - 终极挑战
        // 横向：杯弓蛇影、滥竽充数
        // 纵向：杯水车薪、弓折刀尽
        grid: 6,
        layout: [
            ['杯', '弓', '蛇', '影', null, null],
            ['水', '折', null, null, null, null],
            ['车', '刀', null, null, null, null],
            ['薪', '尽', null, null, null, null],
            [null, null, null, '滥', '竽', '充'],
            [null, null, null, null, null, '数']
        ],
        answers: [
            ['杯', '弓', '蛇', '影', null, null],
            ['水', '折', null, null, null, null],
            ['车', '刀', null, null, null, null],
            ['薪', '尽', null, null, null, null],
            [null, null, null, '滥', '竽', '充'],
            [null, null, null, null, null, '数']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第31关
        // 横向：鸿鹄之志、醍醐灌顶
        // 纵向：鸿雁传书、鹄立不群
        grid: 6,
        layout: [
            ['鸿', '鹄', '之', '志', null, null],
            ['雁', '立', null, null, null, null],
            ['传', '不', null, null, null, null],
            ['书', '群', null, null, null, null],
            [null, null, null, '醍', '醐', '灌'],
            [null, null, null, null, null, '顶']
        ],
        answers: [
            ['鸿', '鹄', '之', '志', null, null],
            ['雁', '立', null, null, null, null],
            ['传', '不', null, null, null, null],
            ['书', '群', null, null, null, null],
            [null, null, null, '醍', '醐', '灌'],
            [null, null, null, null, null, '顶']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第32关
        // 横向：饮鸩止渴、釜底抽薪
        // 纵向：饮水思源、鸩毒攻心
        grid: 6,
        layout: [
            ['饮', '鸩', '止', '渴', null, null],
            ['水', '毒', null, null, null, null],
            ['思', '攻', null, null, null, null],
            ['源', '心', null, null, null, null],
            [null, null, null, '釜', '底', '抽'],
            [null, null, null, null, null, '薪']
        ],
        answers: [
            ['饮', '鸩', '止', '渴', null, null],
            ['水', '毒', null, null, null, null],
            ['思', '攻', null, null, null, null],
            ['源', '心', null, null, null, null],
            [null, null, null, '釜', '底', '抽'],
            [null, null, null, null, null, '薪']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第33关
        // 横向：鞭辟入里、振聋发聩
        // 纵向：鞭长莫及、辟邪除妖
        grid: 6,
        layout: [
            ['鞭', '辟', '入', '里', null, null],
            ['长', '邪', null, null, null, null],
            ['莫', '除', null, null, null, null],
            ['及', '妖', null, null, null, null],
            [null, null, null, '振', '聋', '发'],
            [null, null, null, null, null, '聩']
        ],
        answers: [
            ['鞭', '辟', '入', '里', null, null],
            ['长', '邪', null, null, null, null],
            ['莫', '除', null, null, null, null],
            ['及', '妖', null, null, null, null],
            [null, null, null, '振', '聋', '发'],
            [null, null, null, null, null, '聩']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第34关
        // 横向：画地为牢、栉风沐雨
        // 纵向：画龙点睛、地大物博
        grid: 6,
        layout: [
            ['画', '地', '为', '牢', null, null],
            ['龙', '大', null, null, null, null],
            ['点', '物', null, null, null, null],
            ['睛', '博', null, null, null, null],
            [null, null, null, '栉', '风', '沐'],
            [null, null, null, null, null, '雨']
        ],
        answers: [
            ['画', '地', '为', '牢', null, null],
            ['龙', '大', null, null, null, null],
            ['点', '物', null, null, null, null],
            ['睛', '博', null, null, null, null],
            [null, null, null, '栉', '风', '沐'],
            [null, null, null, null, null, '雨']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第35关
        // 横向：椎心泣血、呕心沥血
        // 纵向：椎骨之痛、心如刀割
        grid: 6,
        layout: [
            ['椎', '心', '泣', '血', null, null],
            ['骨', '如', null, null, null, null],
            ['之', '刀', null, null, null, null],
            ['痛', '割', null, null, null, null],
            [null, null, null, '呕', '心', '沥'],
            [null, null, null, null, null, '血']
        ],
        answers: [
            ['椎', '心', '泣', '血', null, null],
            ['骨', '如', null, null, null, null],
            ['之', '刀', null, null, null, null],
            ['痛', '割', null, null, null, null],
            [null, null, null, '呕', '心', '沥'],
            [null, null, null, null, null, '血']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第36关
        // 横向：鳞次栉比、殚精竭虑
        // 纵向：鳞光片羽、次第花开
        grid: 6,
        layout: [
            ['鳞', '次', '栉', '比', null, null],
            ['光', '第', null, null, null, null],
            ['片', '花', null, null, null, null],
            ['羽', '开', null, null, null, null],
            [null, null, null, '殚', '精', '竭'],
            [null, null, null, null, null, '虑']
        ],
        answers: [
            ['鳞', '次', '栉', '比', null, null],
            ['光', '第', null, null, null, null],
            ['片', '花', null, null, null, null],
            ['羽', '开', null, null, null, null],
            [null, null, null, '殚', '精', '竭'],
            [null, null, null, null, null, '虑']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第37关
        // 横向：蹉跎岁月、踌躇满志
        // 纵向：蹉跌失足、跎跎不前
        grid: 6,
        layout: [
            ['蹉', '跎', '岁', '月', null, null],
            ['跌', '跎', null, null, null, null],
            ['失', '不', null, null, null, null],
            ['足', '前', null, null, null, null],
            [null, null, null, '踌', '躇', '满'],
            [null, null, null, null, null, '志']
        ],
        answers: [
            ['蹉', '跎', '岁', '月', null, null],
            ['跌', '跎', null, null, null, null],
            ['失', '不', null, null, null, null],
            ['足', '前', null, null, null, null],
            [null, null, null, '踌', '躇', '满'],
            [null, null, null, null, null, '志']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第38关
        // 横向：觥筹交错、筚路蓝缕
        // 纵向：觥觥学士、筹划周密
        grid: 6,
        layout: [
            ['觥', '筹', '交', '错', null, null],
            ['觥', '划', null, null, null, null],
            ['学', '周', null, null, null, null],
            ['士', '密', null, null, null, null],
            [null, null, null, '筚', '路', '蓝'],
            [null, null, null, null, null, '缕']
        ],
        answers: [
            ['觥', '筹', '交', '错', null, null],
            ['觥', '划', null, null, null, null],
            ['学', '周', null, null, null, null],
            ['士', '密', null, null, null, null],
            [null, null, null, '筚', '路', '蓝'],
            [null, null, null, null, null, '缕']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第39关
        // 横向：耳濡目染、目不暇接
        // 纵向：耳鬓厮磨、濡沫相依
        grid: 6,
        layout: [
            ['耳', '濡', '目', '染', null, null],
            ['鬓', '沫', null, null, null, null],
            ['厮', '相', null, null, null, null],
            ['磨', '依', null, null, null, null],
            [null, null, '目', '不', '暇', '接'],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['耳', '濡', '目', '染', null, null],
            ['鬓', '沫', null, null, null, null],
            ['厮', '相', null, null, null, null],
            ['磨', '依', null, null, null, null],
            [null, null, '目', '不', '暇', '接'],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, false, true, true, true],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第40关
        // 横向：筚路蓝缕、荜门圭窦
        // 纵向：筚门蓬户、路断人稀
        grid: 6,
        layout: [
            ['筚', '路', '蓝', '缕', null, null],
            ['门', '断', null, null, null, null],
            ['蓬', '人', null, null, null, null],
            ['户', '稀', null, null, null, null],
            [null, null, null, '荜', '门', '圭'],
            [null, null, null, null, null, '窦']
        ],
        answers: [
            ['筚', '路', '蓝', '缕', null, null],
            ['门', '断', null, null, null, null],
            ['蓬', '人', null, null, null, null],
            ['户', '稀', null, null, null, null],
            [null, null, null, '荜', '门', '圭'],
            [null, null, null, null, null, '窦']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第41关
        // 横向：饔飧不继、枵腹从公
        // 纵向：饔餐晚食、飧粥糊口
        grid: 6,
        layout: [
            ['饔', '飧', '不', '继', null, null],
            ['餐', '粥', null, null, null, null],
            ['晚', '糊', null, null, null, null],
            ['食', '口', null, null, null, null],
            [null, null, null, '枵', '腹', '从'],
            [null, null, null, null, null, '公']
        ],
        answers: [
            ['饔', '飧', '不', '继', null, null],
            ['餐', '粥', null, null, null, null],
            ['晚', '糊', null, null, null, null],
            ['食', '口', null, null, null, null],
            [null, null, null, '枵', '腹', '从'],
            [null, null, null, null, null, '公']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第42关
        // 横向：龃龉不合、难以为继
        // 纵向：龃齿啮人、龉龃不入
        grid: 6,
        layout: [
            ['龃', '龉', '不', '合', null, null],
            ['齿', '龃', null, null, null, null],
            ['啮', '不', null, null, null, null],
            ['人', '入', null, null, null, null],
            [null, null, null, '难', '以', '为'],
            [null, null, null, null, null, '继']
        ],
        answers: [
            ['龃', '龉', '不', '合', null, null],
            ['齿', '龃', null, null, null, null],
            ['啮', '不', null, null, null, null],
            ['人', '入', null, null, null, null],
            [null, null, null, '难', '以', '为'],
            [null, null, null, null, null, '继']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第43关
        // 横向：踽踽独行、孑然一身
        // 纵向：踽踽凉凉、踽行天涯
        grid: 6,
        layout: [
            ['踽', '踽', '独', '行', null, null],
            ['踽', '行', null, null, null, null],
            ['凉', '天', null, null, null, null],
            ['凉', '涯', null, null, null, null],
            [null, null, null, '孑', '然', '一'],
            [null, null, null, null, null, '身']
        ],
        answers: [
            ['踽', '踽', '独', '行', null, null],
            ['踽', '行', null, null, null, null],
            ['凉', '天', null, null, null, null],
            ['凉', '涯', null, null, null, null],
            [null, null, null, '孑', '然', '一'],
            [null, null, null, null, null, '身']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第44关
        // 横向：鹏程万里、扶摇直上
        // 纵向：鹏举高飞、程门立雪
        grid: 6,
        layout: [
            ['鹏', '程', '万', '里', null, null],
            ['举', '门', null, null, null, null],
            ['高', '立', null, null, null, null],
            ['飞', '雪', null, null, null, null],
            [null, null, null, '扶', '摇', '直'],
            [null, null, null, null, null, '上']
        ],
        answers: [
            ['鹏', '程', '万', '里', null, null],
            ['举', '门', null, null, null, null],
            ['高', '立', null, null, null, null],
            ['飞', '雪', null, null, null, null],
            [null, null, null, '扶', '摇', '直'],
            [null, null, null, null, null, '上']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第45关
        // 横向：戛然而止、豁然开朗
        // 纵向：戛戛独造、然荻读书
        grid: 6,
        layout: [
            ['戛', '然', '而', '止', null, null],
            ['戛', '荻', null, null, null, null],
            ['独', '读', null, null, null, null],
            ['造', '书', null, null, null, null],
            [null, null, null, '豁', '然', '开'],
            [null, null, null, null, null, '朗']
        ],
        answers: [
            ['戛', '然', '而', '止', null, null],
            ['戛', '荻', null, null, null, null],
            ['独', '读', null, null, null, null],
            ['造', '书', null, null, null, null],
            [null, null, null, '豁', '然', '开'],
            [null, null, null, null, null, '朗']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第46关
        // 横向：庖丁解牛、游刃有余
        // 纵向：庖厨之技、丁忧守制
        grid: 6,
        layout: [
            ['庖', '丁', '解', '牛', null, null],
            ['厨', '忧', null, null, null, null],
            ['之', '守', null, null, null, null],
            ['技', '制', null, null, null, null],
            [null, null, null, '游', '刃', '有'],
            [null, null, null, null, null, '余']
        ],
        answers: [
            ['庖', '丁', '解', '牛', null, null],
            ['厨', '忧', null, null, null, null],
            ['之', '守', null, null, null, null],
            ['技', '制', null, null, null, null],
            [null, null, null, '游', '刃', '有'],
            [null, null, null, null, null, '余']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第47关
        // 横向：耄耋之年、桑榆晚景
        // 纵向：耄期颐寿、耋老龙钟
        grid: 6,
        layout: [
            ['耄', '耋', '之', '年', null, null],
            ['期', '老', null, null, null, null],
            ['颐', '龙', null, null, null, null],
            ['寿', '钟', null, null, null, null],
            [null, null, null, '桑', '榆', '晚'],
            [null, null, null, null, null, '景']
        ],
        answers: [
            ['耄', '耋', '之', '年', null, null],
            ['期', '老', null, null, null, null],
            ['颐', '龙', null, null, null, null],
            ['寿', '钟', null, null, null, null],
            [null, null, null, '桑', '榆', '晚'],
            [null, null, null, null, null, '景']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第48关
        // 横向：觞觥交错、醴泉无源
        // 纵向：觞酌流觞、觥筹既举
        grid: 6,
        layout: [
            ['觞', '觥', '交', '错', null, null],
            ['酌', '筹', null, null, null, null],
            ['流', '既', null, null, null, null],
            ['觞', '举', null, null, null, null],
            [null, null, null, '醴', '泉', '无'],
            [null, null, null, null, null, '源']
        ],
        answers: [
            ['觞', '觥', '交', '错', null, null],
            ['酌', '筹', null, null, null, null],
            ['流', '既', null, null, null, null],
            ['觞', '举', null, null, null, null],
            [null, null, null, '醴', '泉', '无'],
            [null, null, null, null, null, '源']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第49关
        // 横向：旖旎风光、霓裳羽衣
        // 纵向：旖丽多姿、旎风习习
        grid: 6,
        layout: [
            ['旖', '旎', '风', '光', null, null],
            ['丽', '风', null, null, null, null],
            ['多', '习', null, null, null, null],
            ['姿', '习', null, null, null, null],
            [null, null, null, '霓', '裳', '羽'],
            [null, null, null, null, null, '衣']
        ],
        answers: [
            ['旖', '旎', '风', '光', null, null],
            ['丽', '风', null, null, null, null],
            ['多', '习', null, null, null, null],
            ['姿', '习', null, null, null, null],
            [null, null, null, '霓', '裳', '羽'],
            [null, null, null, null, null, '衣']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第50关
        // 横向：醍醐灌顶、振聋发聩
        // 纵向：酩酊大醉、醐然开悟
        grid: 6,
        layout: [
            ['醍', '醐', '灌', '顶', null, null],
            ['酩', '然', null, null, null, null],
            ['酊', '开', null, null, null, null],
            ['大', '悟', null, null, null, null],
            ['醉', null, null, '振', '聋', '发'],
            [null, null, null, null, null, '聩']
        ],
        answers: [
            ['醍', '醐', '灌', '顶', null, null],
            ['酩', '然', null, null, null, null],
            ['酊', '开', null, null, null, null],
            ['大', '悟', null, null, null, null],
            ['醉', null, null, '振', '聋', '发'],
            [null, null, null, null, null, '聩']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [true, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第51关
        // 横向：魑魅魍魉、妖魔鬼怪
        // 纵向：魑魅罔两、魅力四射
        grid: 6,
        layout: [
            ['魑', '魅', '魍', '魉', null, null],
            ['魅', '力', null, null, null, null],
            ['罔', '四', null, null, null, null],
            ['两', '射', null, null, null, null],
            [null, null, null, '妖', '魔', '鬼'],
            [null, null, null, null, null, '怪']
        ],
        answers: [
            ['魑', '魅', '魍', '魉', null, null],
            ['魅', '力', null, null, null, null],
            ['罔', '四', null, null, null, null],
            ['两', '射', null, null, null, null],
            [null, null, null, '妖', '魔', '鬼'],
            [null, null, null, null, null, '怪']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第52关
        // 横向：耿耿于怀、孜孜不倦
        // 纵向：耿介之士、耿直不阿
        grid: 6,
        layout: [
            ['耿', '耿', '于', '怀', null, null],
            ['介', '直', null, null, null, null],
            ['之', '不', null, null, null, null],
            ['士', '阿', null, null, null, null],
            [null, null, null, '孜', '孜', '不'],
            [null, null, null, null, null, '倦']
        ],
        answers: [
            ['耿', '耿', '于', '怀', null, null],
            ['介', '直', null, null, null, null],
            ['之', '不', null, null, null, null],
            ['士', '阿', null, null, null, null],
            [null, null, null, '孜', '孜', '不'],
            [null, null, null, null, null, '倦']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第53关
        // 横向：踌躇满志、蹉跎岁月
        // 纵向：踌躇不前、躇步观望
        grid: 6,
        layout: [
            ['踌', '躇', '满', '志', null, null],
            ['躇', '步', null, null, null, null],
            ['不', '观', null, null, null, null],
            ['前', '望', null, null, null, null],
            [null, null, null, '蹉', '跎', '岁'],
            [null, null, null, null, null, '月']
        ],
        answers: [
            ['踌', '躇', '满', '志', null, null],
            ['躇', '步', null, null, null, null],
            ['不', '观', null, null, null, null],
            ['前', '望', null, null, null, null],
            [null, null, null, '蹉', '跎', '岁'],
            [null, null, null, null, null, '月']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第54关
        // 横向：龌龊不堪、趔趄而行
        // 纵向：龌龊小人、龊龊营营
        grid: 6,
        layout: [
            ['龌', '龊', '不', '堪', null, null],
            ['龊', '龊', null, null, null, null],
            ['小', '营', null, null, null, null],
            ['人', '营', null, null, null, null],
            [null, null, null, '趔', '趄', '而'],
            [null, null, null, null, null, '行']
        ],
        answers: [
            ['龌', '龊', '不', '堪', null, null],
            ['龊', '龊', null, null, null, null],
            ['小', '营', null, null, null, null],
            ['人', '营', null, null, null, null],
            [null, null, null, '趔', '趄', '而'],
            [null, null, null, null, null, '行']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第55关
        // 横向：孜孜不倦、汲汲营营
        // 纵向：孜孜矻矻、孜孜以求
        grid: 6,
        layout: [
            ['孜', '孜', '不', '倦', null, null],
            ['孜', '孜', null, null, null, null],
            ['矻', '以', null, null, null, null],
            ['矻', '求', null, null, null, null],
            [null, null, null, '汲', '汲', '营'],
            [null, null, null, null, null, '营']
        ],
        answers: [
            ['孜', '孜', '不', '倦', null, null],
            ['孜', '孜', null, null, null, null],
            ['矻', '以', null, null, null, null],
            ['矻', '求', null, null, null, null],
            [null, null, null, '汲', '汲', '营'],
            [null, null, null, null, null, '营']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第56关
        // 横向：鬼蜮伎俩、鬼斧神工
        // 纵向：鬼鬼祟祟、蜮伤暗箭
        grid: 6,
        layout: [
            ['鬼', '蜮', '伎', '俩', null, null],
            ['鬼', '伤', null, null, null, null],
            ['祟', '暗', null, null, null, null],
            ['祟', '箭', null, null, null, null],
            [null, null, null, '鬼', '斧', '神'],
            [null, null, null, null, null, '工']
        ],
        answers: [
            ['鬼', '蜮', '伎', '俩', null, null],
            ['鬼', '伤', null, null, null, null],
            ['祟', '暗', null, null, null, null],
            ['祟', '箭', null, null, null, null],
            [null, null, null, '鬼', '斧', '神'],
            [null, null, null, null, null, '工']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第57关
        // 横向：觊觎之心、岌岌可危
        // 纵向：觊觎非分、觎觎相望
        grid: 6,
        layout: [
            ['觊', '觎', '之', '心', null, null],
            ['觎', '觎', null, null, null, null],
            ['非', '相', null, null, null, null],
            ['分', '望', null, null, null, null],
            [null, null, null, '岌', '岌', '可'],
            [null, null, null, null, null, '危']
        ],
        answers: [
            ['觊', '觎', '之', '心', null, null],
            ['觎', '觎', null, null, null, null],
            ['非', '相', null, null, null, null],
            ['分', '望', null, null, null, null],
            [null, null, null, '岌', '岌', '可'],
            [null, null, null, null, null, '危']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第58关
        // 横向：囹圄之灾、桎梏难逃
        // 纵向：囹圄困厄、圄于成见
        grid: 6,
        layout: [
            ['囹', '圄', '之', '灾', null, null],
            ['圄', '于', null, null, null, null],
            ['困', '成', null, null, null, null],
            ['厄', '见', null, null, null, null],
            [null, null, null, '桎', '梏', '难'],
            [null, null, null, null, null, '逃']
        ],
        answers: [
            ['囹', '圄', '之', '灾', null, null],
            ['圄', '于', null, null, null, null],
            ['困', '成', null, null, null, null],
            ['厄', '见', null, null, null, null],
            [null, null, null, '桎', '梏', '难'],
            [null, null, null, null, null, '逃']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第59关
        // 横向：倥偬岁月、彷徨不安
        // 纵向：倥侗无知、偬促不暇
        grid: 6,
        layout: [
            ['倥', '偬', '岁', '月', null, null],
            ['侗', '促', null, null, null, null],
            ['无', '不', null, null, null, null],
            ['知', '暇', null, null, null, null],
            [null, null, null, '彷', '徨', '不'],
            [null, null, null, null, null, '安']
        ],
        answers: [
            ['倥', '偬', '岁', '月', null, null],
            ['侗', '促', null, null, null, null],
            ['无', '不', null, null, null, null],
            ['知', '暇', null, null, null, null],
            [null, null, null, '彷', '徨', '不'],
            [null, null, null, null, null, '安']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第60关
        // 横向：呶呶不休、絮絮叨叨
        // 纵向：呶呶逼人、呶嘴大喊
        grid: 6,
        layout: [
            ['呶', '呶', '不', '休', null, null],
            ['呶', '嘴', null, null, null, null],
            ['逼', '大', null, null, null, null],
            ['人', '喊', null, null, null, null],
            [null, null, null, '絮', '絮', '叨'],
            [null, null, null, null, null, '叨']
        ],
        answers: [
            ['呶', '呶', '不', '休', null, null],
            ['呶', '嘴', null, null, null, null],
            ['逼', '大', null, null, null, null],
            ['人', '喊', null, null, null, null],
            [null, null, null, '絮', '絮', '叨'],
            [null, null, null, null, null, '叨']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第61关
        // 横向：懵懵懂懂、昏昏沉沉
        // 纵向：懵然无知、懵懂初开
        grid: 6,
        layout: [
            ['懵', '懵', '懂', '懂', null, null],
            ['然', '懂', null, null, null, null],
            ['无', '初', null, null, null, null],
            ['知', '开', null, null, null, null],
            [null, null, null, '昏', '昏', '沉'],
            [null, null, null, null, null, '沉']
        ],
        answers: [
            ['懵', '懵', '懂', '懂', null, null],
            ['然', '懂', null, null, null, null],
            ['无', '初', null, null, null, null],
            ['知', '开', null, null, null, null],
            [null, null, null, '昏', '昏', '沉'],
            [null, null, null, null, null, '沉']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第62关
        // 横向：踟蹰不前、趑趄难行
        // 纵向：踟踟蹰蹰、蹰步不前
        grid: 6,
        layout: [
            ['踟', '蹰', '不', '前', null, null],
            ['踟', '步', null, null, null, null],
            ['蹰', '不', null, null, null, null],
            ['蹰', '前', null, null, null, null],
            [null, null, null, '趑', '趄', '难'],
            [null, null, null, null, null, '行']
        ],
        answers: [
            ['踟', '蹰', '不', '前', null, null],
            ['踟', '步', null, null, null, null],
            ['蹰', '不', null, null, null, null],
            ['蹰', '前', null, null, null, null],
            [null, null, null, '趑', '趄', '难'],
            [null, null, null, null, null, '行']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第63关
        // 横向：佝偻之身、踽踽独行
        // 纵向：佝步难移、偻背弯腰
        grid: 6,
        layout: [
            ['佝', '偻', '之', '身', null, null],
            ['步', '背', null, null, null, null],
            ['难', '弯', null, null, null, null],
            ['移', '腰', null, null, null, null],
            [null, null, null, '踽', '踽', '独'],
            [null, null, null, null, null, '行']
        ],
        answers: [
            ['佝', '偻', '之', '身', null, null],
            ['步', '背', null, null, null, null],
            ['难', '弯', null, null, null, null],
            ['移', '腰', null, null, null, null],
            [null, null, null, '踽', '踽', '独'],
            [null, null, null, null, null, '行']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第64关
        // 横向：滂沱大雨、淅淅沥沥
        // 纵向：滂湃澎湃、沱水滔滔
        grid: 6,
        layout: [
            ['滂', '沱', '大', '雨', null, null],
            ['湃', '水', null, null, null, null],
            ['澎', '滔', null, null, null, null],
            ['湃', '滔', null, null, null, null],
            [null, null, null, '淅', '淅', '沥'],
            [null, null, null, null, null, '沥']
        ],
        answers: [
            ['滂', '沱', '大', '雨', null, null],
            ['湃', '水', null, null, null, null],
            ['澎', '滔', null, null, null, null],
            ['湃', '滔', null, null, null, null],
            [null, null, null, '淅', '淅', '沥'],
            [null, null, null, null, null, '沥']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第65关
        // 横向：滔滔不绝、喋喋不休
        // 纵向：滔天之罪、滔滔江水
        grid: 6,
        layout: [
            ['滔', '滔', '不', '绝', null, null],
            ['天', '滔', null, null, null, null],
            ['之', '江', null, null, null, null],
            ['罪', '水', null, null, null, null],
            [null, null, null, '喋', '喋', '不'],
            [null, null, null, null, null, '休']
        ],
        answers: [
            ['滔', '滔', '不', '绝', null, null],
            ['天', '滔', null, null, null, null],
            ['之', '江', null, null, null, null],
            ['罪', '水', null, null, null, null],
            [null, null, null, '喋', '喋', '不'],
            [null, null, null, null, null, '休']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第66关
        // 横向：皈依佛门、遁入空门
        // 纵向：皈心向善、依山傍水
        grid: 6,
        layout: [
            ['皈', '依', '佛', '门', null, null],
            ['心', '山', null, null, null, null],
            ['向', '傍', null, null, null, null],
            ['善', '水', null, null, null, null],
            [null, null, null, '遁', '入', '空'],
            [null, null, null, null, null, '门']
        ],
        answers: [
            ['皈', '依', '佛', '门', null, null],
            ['心', '山', null, null, null, null],
            ['向', '傍', null, null, null, null],
            ['善', '水', null, null, null, null],
            [null, null, null, '遁', '入', '空'],
            [null, null, null, null, null, '门']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第67关
        // 横向：缱绻情深、缠绵悱恻
        // 纵向：缱绻难分、绻恋不舍
        grid: 6,
        layout: [
            ['缱', '绻', '情', '深', null, null],
            ['绻', '恋', null, null, null, null],
            ['难', '不', null, null, null, null],
            ['分', '舍', null, null, null, null],
            [null, null, null, '缠', '绵', '悱'],
            [null, null, null, null, null, '恻']
        ],
        answers: [
            ['缱', '绻', '情', '深', null, null],
            ['绻', '恋', null, null, null, null],
            ['难', '不', null, null, null, null],
            ['分', '舍', null, null, null, null],
            [null, null, null, '缠', '绵', '悱'],
            [null, null, null, null, null, '恻']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第68关
        // 横向：氤氲之气、氲氤缭绕
        // 纵向：氤氲满堂、氲气蒸腾
        grid: 6,
        layout: [
            ['氤', '氲', '之', '气', null, null],
            ['氲', '气', null, null, null, null],
            ['满', '蒸', null, null, null, null],
            ['堂', '腾', null, null, null, null],
            [null, '氲', '氤', '缭', '绕', null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['氤', '氲', '之', '气', null, null],
            ['氲', '气', null, null, null, null],
            ['满', '蒸', null, null, null, null],
            ['堂', '腾', null, null, null, null],
            [null, '氲', '氤', '缭', '绕', null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, false, false, true, true, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第69关
        // 横向：踽踽独行、蹑手蹑脚
        // 纵向：踽行独立、踽踽而行
        grid: 6,
        layout: [
            ['踽', '踽', '独', '行', null, null],
            ['行', '踽', null, null, null, null],
            ['独', '而', null, null, null, null],
            ['立', '行', null, null, null, null],
            [null, null, null, '蹑', '手', '蹑'],
            [null, null, null, null, null, '脚']
        ],
        answers: [
            ['踽', '踽', '独', '行', null, null],
            ['行', '踽', null, null, null, null],
            ['独', '而', null, null, null, null],
            ['立', '行', null, null, null, null],
            [null, null, null, '蹑', '手', '蹑'],
            [null, null, null, null, null, '脚']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第70关
        // 横向：踟躇不安、踯躅难行
        // 纵向：踟蹰满志、躇步维艰
        grid: 6,
        layout: [
            ['踟', '躇', '不', '安', null, null],
            ['蹰', '步', null, null, null, null],
            ['满', '维', null, null, null, null],
            ['志', '艰', null, null, null, null],
            [null, null, null, '踯', '躅', '难'],
            [null, null, null, null, null, '行']
        ],
        answers: [
            ['踟', '躇', '不', '安', null, null],
            ['蹰', '步', null, null, null, null],
            ['满', '维', null, null, null, null],
            ['志', '艰', null, null, null, null],
            [null, null, null, '踯', '躅', '难'],
            [null, null, null, null, null, '行']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第71关
        // 横向：踉踉跄跄、趑趄不前
        // 纵向：踉跄而行、踉跄难走
        grid: 6,
        layout: [
            ['踉', '踉', '跄', '跄', null, null],
            ['跄', '跄', null, null, null, null],
            ['而', '难', null, null, null, null],
            ['行', '走', null, null, null, null],
            [null, null, null, '趑', '趄', '不'],
            [null, null, null, null, null, '前']
        ],
        answers: [
            ['踉', '踉', '跄', '跄', null, null],
            ['跄', '跄', null, null, null, null],
            ['而', '难', null, null, null, null],
            ['行', '走', null, null, null, null],
            [null, null, null, '趑', '趄', '不'],
            [null, null, null, null, null, '前']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第72关
        // 横向：虬髯客传、龙盘虎踞
        // 纵向：虬曲盘旋、髯须飘飘
        grid: 6,
        layout: [
            ['虬', '髯', '客', '传', null, null],
            ['曲', '须', null, null, null, null],
            ['盘', '飘', null, null, null, null],
            ['旋', '飘', null, null, null, null],
            [null, null, null, '龙', '盘', '虎'],
            [null, null, null, null, null, '踞']
        ],
        answers: [
            ['虬', '髯', '客', '传', null, null],
            ['曲', '须', null, null, null, null],
            ['盘', '飘', null, null, null, null],
            ['旋', '飘', null, null, null, null],
            [null, null, null, '龙', '盘', '虎'],
            [null, null, null, null, null, '踞']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第73关
        // 横向：脍炙人口、炙手可热
        // 纵向：脍切细腻、炙热难耐
        grid: 6,
        layout: [
            ['脍', '炙', '人', '口', null, null],
            ['切', '热', null, null, null, null],
            ['细', '难', null, null, null, null],
            ['腻', '耐', null, null, null, null],
            [null, null, null, '炙', '手', '可'],
            [null, null, null, null, null, '热']
        ],
        answers: [
            ['脍', '炙', '人', '口', null, null],
            ['切', '热', null, null, null, null],
            ['细', '难', null, null, null, null],
            ['腻', '耐', null, null, null, null],
            [null, null, null, '炙', '手', '可'],
            [null, null, null, null, null, '热']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第74关
        // 横向：痈疽溃烂、疮痍满目
        // 纵向：痈疽之患、疽疮遍体
        grid: 6,
        layout: [
            ['痈', '疽', '溃', '烂', null, null],
            ['疽', '疮', null, null, null, null],
            ['之', '遍', null, null, null, null],
            ['患', '体', null, null, null, null],
            [null, null, null, '疮', '痍', '满'],
            [null, null, null, null, null, '目']
        ],
        answers: [
            ['痈', '疽', '溃', '烂', null, null],
            ['疽', '疮', null, null, null, null],
            ['之', '遍', null, null, null, null],
            ['患', '体', null, null, null, null],
            [null, null, null, '疮', '痍', '满'],
            [null, null, null, null, null, '目']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第75关
        // 横向：瘐死狱中、痼疾难医
        // 纵向：瘐毙监牢、死而无憾
        grid: 6,
        layout: [
            ['瘐', '死', '狱', '中', null, null],
            ['毙', '而', null, null, null, null],
            ['监', '无', null, null, null, null],
            ['牢', '憾', null, null, null, null],
            [null, null, null, '痼', '疾', '难'],
            [null, null, null, null, null, '医']
        ],
        answers: [
            ['瘐', '死', '狱', '中', null, null],
            ['毙', '而', null, null, null, null],
            ['监', '无', null, null, null, null],
            ['牢', '憾', null, null, null, null],
            [null, null, null, '痼', '疾', '难'],
            [null, null, null, null, null, '医']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第76关
        // 横向：籍籍无名、碌碌无为
        // 纵向：籍没家财、籍贯何处
        grid: 6,
        layout: [
            ['籍', '籍', '无', '名', null, null],
            ['没', '贯', null, null, null, null],
            ['家', '何', null, null, null, null],
            ['财', '处', null, null, null, null],
            [null, null, null, '碌', '碌', '无'],
            [null, null, null, null, null, '为']
        ],
        answers: [
            ['籍', '籍', '无', '名', null, null],
            ['没', '贯', null, null, null, null],
            ['家', '何', null, null, null, null],
            ['财', '处', null, null, null, null],
            [null, null, null, '碌', '碌', '无'],
            [null, null, null, null, null, '为']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第77关
        // 横向：赳赳武夫、翩翩公子
        // 纵向：赳气凛然、赳赳雄姿
        grid: 6,
        layout: [
            ['赳', '赳', '武', '夫', null, null],
            ['气', '赳', null, null, null, null],
            ['凛', '雄', null, null, null, null],
            ['然', '姿', null, null, null, null],
            [null, null, null, '翩', '翩', '公'],
            [null, null, null, null, null, '子']
        ],
        answers: [
            ['赳', '赳', '武', '夫', null, null],
            ['气', '赳', null, null, null, null],
            ['凛', '雄', null, null, null, null],
            ['然', '姿', null, null, null, null],
            [null, null, null, '翩', '翩', '公'],
            [null, null, null, null, null, '子']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第78关
        // 横向：觳觫战栗、惴惴不安
        // 纵向：觳觫畏惧、觫然害怕
        grid: 6,
        layout: [
            ['觳', '觫', '战', '栗', null, null],
            ['觫', '然', null, null, null, null],
            ['畏', '害', null, null, null, null],
            ['惧', '怕', null, null, null, null],
            [null, null, null, '惴', '惴', '不'],
            [null, null, null, null, null, '安']
        ],
        answers: [
            ['觳', '觫', '战', '栗', null, null],
            ['觫', '然', null, null, null, null],
            ['畏', '害', null, null, null, null],
            ['惧', '怕', null, null, null, null],
            [null, null, null, '惴', '惴', '不'],
            [null, null, null, null, null, '安']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第79关
        // 横向：龃龉不和、龇牙咧嘴
        // 纵向：龃牙难咬、龉龇相对
        grid: 6,
        layout: [
            ['龃', '龉', '不', '和', null, null],
            ['牙', '龇', null, null, null, null],
            ['难', '相', null, null, null, null],
            ['咬', '对', null, null, null, null],
            [null, null, null, '龇', '牙', '咧'],
            [null, null, null, null, null, '嘴']
        ],
        answers: [
            ['龃', '龉', '不', '和', null, null],
            ['牙', '龇', null, null, null, null],
            ['难', '相', null, null, null, null],
            ['咬', '对', null, null, null, null],
            [null, null, null, '龇', '牙', '咧'],
            [null, null, null, null, null, '嘴']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第80关
        // 横向：戕害身心、戕伐生灵
        // 纵向：戕贼恶行、害人匪浅
        grid: 6,
        layout: [
            ['戕', '害', '身', '心', null, null],
            ['贼', '人', null, null, null, null],
            ['恶', '匪', null, null, null, null],
            ['行', '浅', null, null, null, null],
            [null, null, null, '戕', '伐', '生'],
            [null, null, null, null, null, '灵']
        ],
        answers: [
            ['戕', '害', '身', '心', null, null],
            ['贼', '人', null, null, null, null],
            ['恶', '匪', null, null, null, null],
            ['行', '浅', null, null, null, null],
            [null, null, null, '戕', '伐', '生'],
            [null, null, null, null, null, '灵']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第81关
        // 横向：骈肩叠迹、摩肩接踵
        // 纵向：骈首就戮、肩负重任
        grid: 6,
        layout: [
            ['骈', '肩', '叠', '迹', null, null],
            ['首', '负', null, null, null, null],
            ['就', '重', null, null, null, null],
            ['戮', '任', null, null, null, null],
            [null, '摩', '肩', '接', '踵', null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['骈', '肩', '叠', '迹', null, null],
            ['首', '负', null, null, null, null],
            ['就', '重', null, null, null, null],
            ['戮', '任', null, null, null, null],
            [null, '摩', '肩', '接', '踵', null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, false, false, true, true, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第82关
        // 横向：缧绁之苦、桎梏加身
        // 纵向：缧囚羁押、绁索捆绑
        grid: 6,
        layout: [
            ['缧', '绁', '之', '苦', null, null],
            ['囚', '索', null, null, null, null],
            ['羁', '捆', null, null, null, null],
            ['押', '绑', null, null, null, null],
            [null, null, null, '桎', '梏', '加'],
            [null, null, null, null, null, '身']
        ],
        answers: [
            ['缧', '绁', '之', '苦', null, null],
            ['囚', '索', null, null, null, null],
            ['羁', '捆', null, null, null, null],
            ['押', '绑', null, null, null, null],
            [null, null, null, '桎', '梏', '加'],
            [null, null, null, null, null, '身']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第83关
        // 横向：赝品横行、膺品充市
        // 纵向：赝鼎伪作、品质卓越
        grid: 6,
        layout: [
            ['赝', '品', '横', '行', null, null],
            ['鼎', '质', null, null, null, null],
            ['伪', '卓', null, null, null, null],
            ['作', '越', null, null, null, null],
            [null, null, null, '膺', '品', '充'],
            [null, null, null, null, null, '市']
        ],
        answers: [
            ['赝', '品', '横', '行', null, null],
            ['鼎', '质', null, null, null, null],
            ['伪', '卓', null, null, null, null],
            ['作', '越', null, null, null, null],
            [null, null, null, '膺', '品', '充'],
            [null, null, null, null, null, '市']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第84关
        // 横向：饕餮盛宴、饕餮之徒
        // 纵向：饕餮大餐、餮足饱食
        grid: 6,
        layout: [
            ['饕', '餮', '盛', '宴', null, null],
            ['餮', '足', null, null, null, null],
            ['大', '饱', null, null, null, null],
            ['餐', '食', null, null, null, null],
            [null, '饕', '餮', '之', '徒', null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['饕', '餮', '盛', '宴', null, null],
            ['餮', '足', null, null, null, null],
            ['大', '饱', null, null, null, null],
            ['餐', '食', null, null, null, null],
            [null, '饕', '餮', '之', '徒', null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, false, false, true, true, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第85关
        // 横向：羸弱不堪、孱弱无力
        // 纵向：羸瘦如柴、弱不禁风
        grid: 6,
        layout: [
            ['羸', '弱', '不', '堪', null, null],
            ['瘦', '不', null, null, null, null],
            ['如', '禁', null, null, null, null],
            ['柴', '风', null, null, null, null],
            [null, null, null, '孱', '弱', '无'],
            [null, null, null, null, null, '力']
        ],
        answers: [
            ['羸', '弱', '不', '堪', null, null],
            ['瘦', '不', null, null, null, null],
            ['如', '禁', null, null, null, null],
            ['柴', '风', null, null, null, null],
            [null, null, null, '孱', '弱', '无'],
            [null, null, null, null, null, '力']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第86关
        // 横向：皴裂枯干、皲裂粗糙
        // 纵向：皴皱满面、裂痕累累
        grid: 6,
        layout: [
            ['皴', '裂', '枯', '干', null, null],
            ['皱', '痕', null, null, null, null],
            ['满', '累', null, null, null, null],
            ['面', '累', null, null, null, null],
            [null, null, null, '皲', '裂', '粗'],
            [null, null, null, null, null, '糙']
        ],
        answers: [
            ['皴', '裂', '枯', '干', null, null],
            ['皱', '痕', null, null, null, null],
            ['满', '累', null, null, null, null],
            ['面', '累', null, null, null, null],
            [null, null, null, '皲', '裂', '粗'],
            [null, null, null, null, null, '糙']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第87关
        // 横向：蹀躞而行、蹒跚学步
        // 纵向：蹀足不前、躞步难移
        grid: 6,
        layout: [
            ['蹀', '躞', '而', '行', null, null],
            ['足', '步', null, null, null, null],
            ['不', '难', null, null, null, null],
            ['前', '移', null, null, null, null],
            [null, null, null, '蹒', '跚', '学'],
            [null, null, null, null, null, '步']
        ],
        answers: [
            ['蹀', '躞', '而', '行', null, null],
            ['足', '步', null, null, null, null],
            ['不', '难', null, null, null, null],
            ['前', '移', null, null, null, null],
            [null, null, null, '蹒', '跚', '学'],
            [null, null, null, null, null, '步']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第88关
        // 横向：踔厉风发、奋发图强
        // 纵向：踔绝之能、厉行节约
        grid: 6,
        layout: [
            ['踔', '厉', '风', '发', null, null],
            ['绝', '行', null, null, null, null],
            ['之', '节', null, null, null, null],
            ['能', '约', null, null, null, null],
            [null, null, null, '奋', '发', '图'],
            [null, null, null, null, null, '强']
        ],
        answers: [
            ['踔', '厉', '风', '发', null, null],
            ['绝', '行', null, null, null, null],
            ['之', '节', null, null, null, null],
            ['能', '约', null, null, null, null],
            [null, null, null, '奋', '发', '图'],
            [null, null, null, null, null, '强']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第89关
        // 横向：癫狂失态、疯癫如狂
        // 纵向：癫痫发作、狂放不羁
        grid: 6,
        layout: [
            ['癫', '狂', '失', '态', null, null],
            ['痫', '放', null, null, null, null],
            ['发', '不', null, null, null, null],
            ['作', '羁', null, null, null, null],
            [null, null, null, '疯', '癫', '如'],
            [null, null, null, null, null, '狂']
        ],
        answers: [
            ['癫', '狂', '失', '态', null, null],
            ['痫', '放', null, null, null, null],
            ['发', '不', null, null, null, null],
            ['作', '羁', null, null, null, null],
            [null, null, null, '疯', '癫', '如'],
            [null, null, null, null, null, '狂']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第90关
        // 横向：蝇营狗苟、蝇头小利
        // 纵向：蝇蝇碌碌、营私舞弊
        grid: 6,
        layout: [
            ['蝇', '营', '狗', '苟', null, null],
            ['蝇', '私', null, null, null, null],
            ['碌', '舞', null, null, null, null],
            ['碌', '弊', null, null, null, null],
            [null, null, null, '蝇', '头', '小'],
            [null, null, null, null, null, '利']
        ],
        answers: [
            ['蝇', '营', '狗', '苟', null, null],
            ['蝇', '私', null, null, null, null],
            ['碌', '舞', null, null, null, null],
            ['碌', '弊', null, null, null, null],
            [null, null, null, '蝇', '头', '小'],
            [null, null, null, null, null, '利']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第91关
        // 横向：谄媚阿谀、趋炎附势
        // 纵向：谄上欺下、媚眼如丝
        grid: 6,
        layout: [
            ['谄', '媚', '阿', '谀', null, null],
            ['上', '眼', null, null, null, null],
            ['欺', '如', null, null, null, null],
            ['下', '丝', null, null, null, null],
            [null, null, null, '趋', '炎', '附'],
            [null, null, null, null, null, '势']
        ],
        answers: [
            ['谄', '媚', '阿', '谀', null, null],
            ['上', '眼', null, null, null, null],
            ['欺', '如', null, null, null, null],
            ['下', '丝', null, null, null, null],
            [null, null, null, '趋', '炎', '附'],
            [null, null, null, null, null, '势']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第92关
        // 横向：诽谤中伤、谗言惑众
        // 纵向：诽闻流言、谤毁名誉
        grid: 6,
        layout: [
            ['诽', '谤', '中', '伤', null, null],
            ['闻', '毁', null, null, null, null],
            ['流', '名', null, null, null, null],
            ['言', '誉', null, null, null, null],
            [null, null, null, '谗', '言', '惑'],
            [null, null, null, null, null, '众']
        ],
        answers: [
            ['诽', '谤', '中', '伤', null, null],
            ['闻', '毁', null, null, null, null],
            ['流', '名', null, null, null, null],
            ['言', '誉', null, null, null, null],
            [null, null, null, '谗', '言', '惑'],
            [null, null, null, null, null, '众']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第93关
        // 横向：标新立异、异想天开
        // 纵向：标本兼治、新陈代谢
        grid: 6,
        layout: [
            ['标', '新', '立', '异', null, null],
            ['本', '陈', null, null, null, null],
            ['兼', '代', null, null, null, null],
            ['治', '谢', null, null, null, null],
            [null, null, null, '异', '想', '天'],
            [null, null, null, null, null, '开']
        ],
        answers: [
            ['标', '新', '立', '异', null, null],
            ['本', '陈', null, null, null, null],
            ['兼', '代', null, null, null, null],
            ['治', '谢', null, null, null, null],
            [null, null, null, '异', '想', '天'],
            [null, null, null, null, null, '开']
        ],
        editable: [
            [false, false, false, false, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, false, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第94关
        // 横向：如火如荼、如梦如醉
        // 纵向：如虎添翼、火树银花
        grid: 6,
        layout: [
            ['如', '火', '如', '荼', null, null],
            ['虎', '树', null, null, null, null],
            ['添', '银', null, null, null, null],
            ['翼', '花', null, null, null, null],
            [null, null, null, '如', '梦', '如'],
            [null, null, null, null, null, '醉']
        ],
        answers: [
            ['如', '火', '如', '荼', null, null],
            ['虎', '树', null, null, null, null],
            ['添', '银', null, null, null, null],
            ['翼', '花', null, null, null, null],
            [null, null, null, '如', '梦', '如'],
            [null, null, null, null, null, '醉']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第95关
        // 横向：衅起萧墙、挑衅滋事
        // 纵向：衅孽深重、起死回生
        grid: 6,
        layout: [
            ['衅', '起', '萧', '墙', null, null],
            ['孽', '死', null, null, null, null],
            ['深', '回', null, null, null, null],
            ['重', '生', null, null, null, null],
            [null, null, null, '挑', '衅', '滋'],
            [null, null, null, null, null, '事']
        ],
        answers: [
            ['衅', '起', '萧', '墙', null, null],
            ['孽', '死', null, null, null, null],
            ['深', '回', null, null, null, null],
            ['重', '生', null, null, null, null],
            [null, null, null, '挑', '衅', '滋'],
            [null, null, null, null, null, '事']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第96关
        // 横向：瞋目切齿、愤恨难平
        // 纵向：瞋怒发威、目瞪口呆
        grid: 6,
        layout: [
            ['瞋', '目', '切', '齿', null, null],
            ['怒', '瞪', null, null, null, null],
            ['发', '口', null, null, null, null],
            ['威', '呆', null, null, null, null],
            [null, null, null, '愤', '恨', '难'],
            [null, null, null, null, null, '平']
        ],
        answers: [
            ['瞋', '目', '切', '齿', null, null],
            ['怒', '瞪', null, null, null, null],
            ['发', '口', null, null, null, null],
            ['威', '呆', null, null, null, null],
            [null, null, null, '愤', '恨', '难'],
            [null, null, null, null, null, '平']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第97关
        // 横向：睥睨众生、睨视天下
        // 纵向：睥睨蔑视、睨而不见
        grid: 6,
        layout: [
            ['睥', '睨', '众', '生', null, null],
            ['睨', '而', null, null, null, null],
            ['蔑', '不', null, null, null, null],
            ['视', '见', null, null, null, null],
            [null, '睨', '视', '天', '下', null],
            [null, null, null, null, null, null]
        ],
        answers: [
            ['睥', '睨', '众', '生', null, null],
            ['睨', '而', null, null, null, null],
            ['蔑', '不', null, null, null, null],
            ['视', '见', null, null, null, null],
            [null, '睨', '视', '天', '下', null],
            [null, null, null, null, null, null]
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, false, false, true, true, null],
            [null, null, null, null, null, null]
        ]
    },
    {
        // 第98关
        // 横向：念念不忘、喋喋不休
        // 纵向：念兹在兹、念念有词
        grid: 6,
        layout: [
            ['念', '念', '不', '忘', null, null],
            ['兹', '念', null, null, null, null],
            ['在', '有', null, null, null, null],
            ['兹', '词', null, null, null, null],
            [null, null, null, '喋', '喋', '不'],
            [null, null, null, null, null, '休']
        ],
        answers: [
            ['念', '念', '不', '忘', null, null],
            ['兹', '念', null, null, null, null],
            ['在', '有', null, null, null, null],
            ['兹', '词', null, null, null, null],
            [null, null, null, '喋', '喋', '不'],
            [null, null, null, null, null, '休']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第99关
        // 横向：披头散发、垂头丧气
        // 纵向：披星戴月、头头是道
        grid: 6,
        layout: [
            ['披', '头', '散', '发', null, null],
            ['星', '头', null, null, null, null],
            ['戴', '是', null, null, null, null],
            ['月', '道', null, null, null, null],
            [null, null, null, '垂', '头', '丧'],
            [null, null, null, null, null, '气']
        ],
        answers: [
            ['披', '头', '散', '发', null, null],
            ['星', '头', null, null, null, null],
            ['戴', '是', null, null, null, null],
            ['月', '道', null, null, null, null],
            [null, null, null, '垂', '头', '丧'],
            [null, null, null, null, null, '气']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    },
    {
        // 第100关 - 终极挑战
        // 横向：鳏寡孤独、茕茕孑立
        // 纵向：鳏夫寡妇、寡廉鲜耻
        grid: 6,
        layout: [
            ['鳏', '寡', '孤', '独', null, null],
            ['夫', '廉', null, null, null, null],
            ['寡', '鲜', null, null, null, null],
            ['妇', '耻', null, null, null, null],
            [null, null, null, '茕', '茕', '孑'],
            [null, null, null, null, null, '立']
        ],
        answers: [
            ['鳏', '寡', '孤', '独', null, null],
            ['夫', '廉', null, null, null, null],
            ['寡', '鲜', null, null, null, null],
            ['妇', '耻', null, null, null, null],
            [null, null, null, '茕', '茕', '孑'],
            [null, null, null, null, null, '立']
        ],
        editable: [
            [false, false, false, true, null, null],
            [false, false, null, null, null, null],
            [true, false, null, null, null, null],
            [true, true, null, null, null, null],
            [null, null, null, true, true, true],
            [null, null, null, null, null, true]
        ]
    }
];

// 游戏状态
let currentLevel = 0;
let selectedCell = null;
let gameState = [];

// 初始化游戏
function initGame() {
    currentLevel = 0;
    loadLevel(currentLevel);
}

// 加载关卡
function loadLevel(levelIndex) {
    if (levelIndex >= levels.length) {
        showVictory('恭喜通关！');
        return;
    }

    const level = levels[levelIndex];
    gameState = JSON.parse(JSON.stringify(level.layout));
    
    // 清空可编辑位置的字
    for (let i = 0; i < level.grid; i++) {
        for (let j = 0; j < level.grid; j++) {
            if (level.editable[i] && level.editable[i][j]) {
                gameState[i][j] = '';
            }
        }
    }

    document.getElementById('currentLevel').textContent = levelIndex + 1;
    document.getElementById('nextBtn').style.display = 'none';
    selectedCell = null;
    
    renderBoard();
    renderCandidates();
}

// 渲染棋盘
function renderBoard() {
    const level = levels[currentLevel];
    const board = document.getElementById('gameBoard');
    board.innerHTML = '';
    board.style.gridTemplateColumns = `repeat(${level.grid}, 1fr)`;

    for (let i = 0; i < level.grid; i++) {
        for (let j = 0; j < level.grid; j++) {
            const cell = document.createElement('div');
            
            if (level.layout[i][j] === null) {
                cell.className = 'cell empty';
            } else {
                cell.className = 'cell';
                
                if (level.editable[i] && level.editable[i][j]) {
                    cell.classList.add('editable');
                    cell.textContent = gameState[i][j] || '';
                    cell.onclick = () => selectCell(i, j);
                } else {
                    cell.classList.add('filled');
                    cell.textContent = level.layout[i][j];
                }
            }
            
            cell.dataset.row = i;
            cell.dataset.col = j;
            board.appendChild(cell);
        }
    }
}

// 选择单元格
function selectCell(row, col) {
    // 移除之前的选中状态
    document.querySelectorAll('.cell.selected').forEach(cell => {
        cell.classList.remove('selected');
    });

    selectedCell = { row, col };
    const cells = document.getElementById('gameBoard').children;
    const index = row * levels[currentLevel].grid + col;
    cells[index].classList.add('selected');
}

// 渲染候选字
function renderCandidates() {
    const level = levels[currentLevel];
    const candidatesList = document.getElementById('candidatesList');
    candidatesList.innerHTML = '';

    // 收集所有需要填写的字
    const candidateChars = new Set();
    for (let i = 0; i < level.grid; i++) {
        for (let j = 0; j < level.grid; j++) {
            if (level.editable[i] && level.editable[i][j]) {
                candidateChars.add(level.answers[i][j]);
            }
        }
    }

    // 转换为数组并打乱顺序
    const chars = Array.from(candidateChars).sort(() => Math.random() - 0.5);

    chars.forEach(char => {
        const candidate = document.createElement('div');
        candidate.className = 'candidate';
        candidate.textContent = char;
        candidate.onclick = () => fillCell(char);
        candidatesList.appendChild(candidate);
    });
}

// 填写单元格
function fillCell(char) {
    if (!selectedCell) {
        alert('请先选择一个空格！');
        return;
    }

    const { row, col } = selectedCell;
    gameState[row][col] = char;
    
    renderBoard();
    updateCandidateUsage();
    checkAnswer(row, col, char);
}

// 更新候选字使用状态
function updateCandidateUsage() {
    const usedChars = new Set();
    gameState.forEach(row => {
        row.forEach(cell => {
            if (cell && cell !== '') {
                usedChars.add(cell);
            }
        });
    });

    document.querySelectorAll('.candidate').forEach(candidate => {
        const char = candidate.textContent;
        const count = Array.from(gameState.flat()).filter(c => c === char).length;
        const totalCount = Array.from(levels[currentLevel].answers.flat()).filter(c => c === char).length;
        
        if (count >= totalCount) {
            candidate.classList.add('used');
        } else {
            candidate.classList.remove('used');
        }
    });
}

// 检查答案
function checkAnswer(row, col, char) {
    const level = levels[currentLevel];
    const cells = document.getElementById('gameBoard').children;
    const index = row * level.grid + col;
    
    if (char === level.answers[row][col]) {
        cells[index].classList.add('correct');
        setTimeout(() => {
            cells[index].classList.remove('correct');
            checkLevelComplete();
        }, 500);
    } else {
        cells[index].classList.add('wrong');
        setTimeout(() => {
            cells[index].classList.remove('wrong');
            gameState[row][col] = '';
            renderBoard();
            updateCandidateUsage();
        }, 500);
    }
}

// 检查关卡是否完成
function checkLevelComplete() {
    const level = levels[currentLevel];
    let complete = true;

    for (let i = 0; i < level.grid; i++) {
        for (let j = 0; j < level.grid; j++) {
            if (level.editable[i] && level.editable[i][j]) {
                if (gameState[i][j] !== level.answers[i][j]) {
                    complete = false;
                    break;
                }
            }
        }
        if (!complete) break;
    }

    if (complete) {
        setTimeout(() => {
            showVictory('恭喜过关！');
            document.getElementById('nextBtn').style.display = 'block';
        }, 300);
    }
}

// 显示胜利消息
function showVictory(message) {
    const overlay = document.createElement('div');
    overlay.className = 'victory-overlay';
    overlay.innerHTML = `
        <div class="victory-message">
            <h2>🎉 ${message}</h2>
            <p>${currentLevel + 1 < levels.length ? '准备挑战下一关吧！' : '你已完成所有关卡！'}</p>
        </div>
    `;
    document.body.appendChild(overlay);

    setTimeout(() => {
        overlay.remove();
    }, 2000);
}

// 提示功能
function showHint() {
    const level = levels[currentLevel];
    
    // 找到第一个未填写的可编辑单元格
    for (let i = 0; i < level.grid; i++) {
        for (let j = 0; j < level.grid; j++) {
            if (level.editable[i] && level.editable[i][j] && gameState[i][j] === '') {
                gameState[i][j] = level.answers[i][j];
                renderBoard();
                updateCandidateUsage();
                checkLevelComplete();
                return;
            }
        }
    }
}

// 重置关卡
function resetLevel() {
    loadLevel(currentLevel);
}

// 下一关
function nextLevel() {
    currentLevel++;
    loadLevel(currentLevel);
}

// 事件监听
document.getElementById('hintBtn').addEventListener('click', showHint);
document.getElementById('resetBtn').addEventListener('click', resetLevel);
document.getElementById('nextBtn').addEventListener('click', nextLevel);

// 初始化游戏
initGame(); 