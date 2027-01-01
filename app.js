const questions = [
  {area:'词汇', kind:'词汇 · 约1分钟', q:'The new policy is intended to ______ economic growth in the region.', hint:'选择最合适的词填入句子。', options:['stimulate','simulate','specify','stumble'], answer:0},
  {area:'词汇', kind:'词汇 · 约1分钟', q:'“significant” 最接近下面哪个意思？', hint:'看看你对六级常见词义的掌握。', options:['偶然的','显著的；重要的','复杂的','暂时的'], answer:1},
  {area:'阅读', kind:'阅读 · 约2分钟', q:'A growing body of research suggests that short breaks can improve concentration. The key is to step away before fatigue becomes overwhelming.', hint:'What is the main point of the passage?', options:['长时间工作总是效率更高','短暂休息有助于保持专注','研究无法解释疲劳','休息会打断所有工作'], answer:1},
  {area:'阅读', kind:'阅读 · 约1分钟', q:'“before fatigue becomes overwhelming” 暗示休息最好在什么时候？', hint:'根据上下文推断。', options:['感到极度疲惫之前','完成全部任务之后','每天只休息一次','开始工作之前'], answer:0},
  {area:'听力', kind:'听力策略 · 约1分钟', q:'听六级长对话时，哪种做法更有效？', hint:'这道题考查听力策略，不需要播放音频。', options:['逐字翻译每句话','先看选项预测主题，边听边抓信息','只听最后一句','遇到生词就停下来查'], answer:1},
  {area:'听力', kind:'听力策略 · 约1分钟', q:'听力中没听清一个细节时，你更常会？', hint:'按你的真实情况选择。', options:['继续听后面的内容，抓关键词','一直纠结刚才那句话','直接放弃整段','不太确定'], answer:0},
  {area:'写作', kind:'写作 · 约1分钟', q:'写六级作文时，下面哪种开头更适合表达观点？', hint:'选择结构清晰、语气自然的一项。', options:['Nowadays, it is a widely discussed issue whether…','I think this thing is very very good.','First, let me tell you a story…','There have many people think…'], answer:0},
  {area:'翻译', kind:'翻译 · 约1分钟', q:'“中国的传统节日承载着丰富的文化内涵。”更自然的翻译是？', hint:'关注主谓结构和关键词表达。', options:['Chinese traditional festivals carry rich cultural meanings.','China traditional festival carries culture many.','The festivals of China are tradition and meaning.','Chinese festival loaded the culture inside.'], answer:0}
];
const vocabDeck=[
 {word:'stimulate',pron:'/ˈstɪmjuleɪt/',pos:'verb',meaning:'促进；激发；刺激',example:'The new policy is expected to stimulate economic growth.',translation:'这项新政策有望促进经济增长。',usage:'stimulate + 名词，表示“促进 / 激发某事”。常见搭配：stimulate growth / interest / discussion。'},
 {word:'substantial',pron:'/səbˈstænʃəl/',pos:'adjective',meaning:'大量的；可观的；实质性的',example:'The project requires a substantial amount of time and effort.',translation:'这个项目需要投入大量时间和精力。',usage:'常修饰 amount、increase、evidence、change 等名词。'},
 {word:'allocate',pron:'/ˈæləkeɪt/',pos:'verb',meaning:'分配；拨出（时间、金钱、资源）',example:'We should allocate more time to reading practice.',translation:'我们应该分配更多时间进行阅读练习。',usage:'常用结构：allocate something to someone / something。'},
 {word:'persistent',pron:'/pərˈsɪstənt/',pos:'adjective',meaning:'坚持不懈的；持续存在的',example:'Persistent effort is essential for long-term progress.',translation:'持续的努力对长期进步至关重要。',usage:'可形容人坚持不懈，也可形容问题持续存在：a persistent problem。'},
 {word:'compelling',pron:'/kəmˈpelɪŋ/',pos:'adjective',meaning:'令人信服的；引人入胜的',example:'The report provides compelling evidence for the proposal.',translation:'这份报告为该提议提供了令人信服的证据。',usage:'常搭配 evidence、reason、argument、story。'},
 {word:'contribute',pron:'/kənˈtrɪbjuːt/',pos:'verb',meaning:'促成；贡献；捐助',example:'Regular exercise can contribute to better mental health.',translation:'规律锻炼有助于改善心理健康。',usage:'contribute to + 名词 / 动名词；这里的 to 是介词。'},
 {word:'consequence',pron:'/ˈkɑːnsəkwens/',pos:'noun',meaning:'结果；后果；重要性',example:'Every decision may have consequences for the future.',translation:'每个决定都可能对未来产生影响。',usage:'常见搭配：as a consequence（因此）；face the consequences（承担后果）。'},
 {word:'establish',pron:'/ɪˈstæblɪʃ/',pos:'verb',meaning:'建立；确立；证实',example:'The university established a center for language research.',translation:'这所大学建立了一个语言研究中心。',usage:'可接制度、关系、机构，也可表示 establish that...（证实……）。'},
 {word:'justify',pron:'/ˈdʒʌstɪfaɪ/',pos:'verb',meaning:'证明……合理；为……辩护',example:'The benefits do not justify the high cost.',translation:'这些好处不足以证明高昂成本是合理的。',usage:'常见结构：justify doing something；justify a decision。'},
 {word:'decline',pron:'/dɪˈklaɪn/',pos:'verb / noun',meaning:'下降；减少；婉拒',example:'The number of new cases began to decline.',translation:'新增病例的数量开始下降。',usage:'表示婉拒时常用 decline an offer / invitation；也可作名词“衰退”。'},
 {word:'significant',pron:'/sɪɡˈnɪfɪkənt/',pos:'adjective',meaning:'显著的；重要的；有意义的',example:'There has been a significant improvement in air quality.',translation:'空气质量有了显著改善。',usage:'常搭配 change、difference、impact、improvement。'},
 {word:'approach',pron:'/əˈproʊtʃ/',pos:'noun / verb',meaning:'方法；途径；接近；着手处理',example:'We need a different approach to the problem.',translation:'我们需要用不同的方法来处理这个问题。',usage:'approach to + 名词 / 动名词；作“方法”时后面常用 to。'},
 {word:'maintain',pron:'/meɪnˈteɪn/',pos:'verb',meaning:'维持；保持；坚持认为',example:'It is difficult to maintain concentration for hours.',translation:'长时间保持专注很困难。',usage:'常搭配 maintain a balance / relationship / standard。'},
 {word:'relevant',pron:'/ˈreləvənt/',pos:'adjective',meaning:'相关的；切题的',example:'Please include only information relevant to the topic.',translation:'请只写与主题相关的信息。',usage:'be relevant to 表示“与……相关”。'},
 {word:'adapt',pron:'/əˈdæpt/',pos:'verb',meaning:'适应；改编；调整',example:'Students must adapt to new learning environments.',translation:'学生必须适应新的学习环境。',usage:'adapt to + 名词；adapt something for / to...（改编、调整）。'},
 {word:'emerge',pron:'/ɪˈmɜːrdʒ/',pos:'verb',meaning:'出现；显现；脱颖而出',example:'Several important themes emerge from the interviews.',translation:'访谈中显现出几个重要主题。',usage:'常指新事实、趋势或问题逐渐显现：emerge from。'},
 {word:'priority',pron:'/praɪˈɔːrəti/',pos:'noun',meaning:'优先事项；优先权',example:'Improving public health should be a top priority.',translation:'改善公众健康应当是首要任务。',usage:'常见搭配：top priority；give priority to...。'},
 {word:'involve',pron:'/ɪnˈvɑːlv/',pos:'verb',meaning:'包含；需要；使参与',example:'Learning a language involves regular practice.',translation:'学习一门语言需要定期练习。',usage:'involve doing something（需要做某事）；be involved in（参与）。'},
 {word:'potential',pron:'/pəˈtenʃəl/',pos:'noun / adjective',meaning:'潜力；可能性；潜在的',example:'The program has the potential to help many learners.',translation:'这个项目有可能帮助许多学习者。',usage:'the potential to do；potential benefits / risks。'},
 {word:'efficient',pron:'/ɪˈfɪʃənt/',pos:'adjective',meaning:'效率高的；有能力的',example:'A clear schedule can make study time more efficient.',translation:'清晰的安排能让学习时间更有效率。',usage:'形容方法、系统或人高效；名词形式为 efficiency。'},
 {word:'evaluate',pron:'/ɪˈvæljueɪt/',pos:'verb',meaning:'评估；评价',example:'The researchers evaluated the results of the experiment.',translation:'研究人员评估了实验结果。',usage:'evaluate the impact / effectiveness / results。'},
 {word:'interpret',pron:'/ɪnˈtɜːrprət/',pos:'verb',meaning:'解释；理解；口译',example:'People may interpret the same message differently.',translation:'人们可能会对同一信息作出不同理解。',usage:'interpret something as...（把……理解为……）。'},
 {word:'widespread',pron:'/ˈwaɪdspred/',pos:'adjective',meaning:'广泛的；普遍的',example:'The new technology has gained widespread acceptance.',translation:'这项新技术已得到广泛认可。',usage:'常搭配 attention、concern、use、support。'},
 {word:'accurate',pron:'/ˈækjərət/',pos:'adjective',meaning:'准确的；精确的',example:'It is important to provide accurate information.',translation:'提供准确信息很重要。',usage:'accurate information / description / measurement；副词 accurately。'}
];
const extraPron={
 achieve:'/əˈtʃiːv/',acquire:'/əˈkwaɪər/',alternative:'/ɔːlˈtɜːrnətɪv/',analyze:'/ˈænəlaɪz/',apparent:'/əˈpærənt/',assess:'/əˈses/',benefit:'/ˈbenɪfɪt/',capacity:'/kəˈpæsəti/',challenge:'/ˈtʃælɪndʒ/',circumstance:'/ˈsɜːrkəmstæns/',complex:'/kəmˈpleks/',conduct:'/kənˈdʌkt/',consist:'/kənˈsɪst/',consume:'/kənˈsuːm/',demonstrate:'/ˈdemənstreɪt/',derive:'/dɪˈraɪv/',determine:'/dɪˈtɜːrmɪn/',diverse:'/daɪˈvɜːrs/',economic:'/ˌiːkəˈnɑːmɪk/',environment:'/ɪnˈvaɪrənmənt/',factor:'/ˈfæktər/',function:'/ˈfʌŋkʃən/',identify:'/aɪˈdentɪfaɪ/',indicate:'/ˈɪndɪkeɪt/',individual:'/ˌɪndɪˈvɪdʒuəl/',influence:'/ˈɪnfluəns/',issue:'/ˈɪʃuː/',occur:'/əˈkɜːr/',participate:'/pɑːrˈtɪsɪpeɪt/',principle:'/ˈprɪnsəpəl/',process:'/ˈprɑːses/',range:'/reɪndʒ/',require:'/rɪˈkwaɪər/',respond:'/rɪˈspɑːnd/',resource:'/ˈriːsɔːrs/',significant:'/sɪɡˈnɪfɪkənt/',specific:'/spəˈsɪfɪk/',strategy:'/ˈstrætədʒi/',structure:'/ˈstrʌktʃər/',theory:'/ˈθɪəri/',vary:'/ˈveri/',visible:'/ˈvɪzəbəl/',welfare:'/ˈwelfer/',whereas:'/werˈæz/',therefore:'/ˈðerfɔːr/',nevertheless:'/ˌnevərðəˈles/',essential:'/ɪˈsenʃəl/',flexible:'/ˈfleksəbəl/',fundamental:'/ˌfʌndəˈmentəl/',gradual:'/ˈɡrædʒuəl/',negative:'/ˈneɡətɪv/',positive:'/ˈpɑːzətɪv/',reliable:'/rɪˈlaɪəbəl/',sufficient:'/səˈfɪʃənt/',traditional:'/trəˈdɪʃənəl/',unique:'/juːˈniːk/',valuable:'/ˈvæljuəbəl/',variety:'/vəˈraɪəti/',perceive:'/pərˈsiːv/',reveal:'/rɪˈviːl/',shift:'/ʃɪft/',enable:'/ɪˈneɪbəl/',expand:'/ɪkˈspænd/',generate:'/ˈdʒenəreɪt/',obtain:'/əbˈteɪn/',promote:'/prəˈmoʊt/',replace:'/rɪˈpleɪs/',restrict:'/rɪˈstrɪkt/',select:'/sɪˈlekt/',transfer:'/trænsˈfɜːr/',emphasis:'/ˈemfəsɪs/',impact:'/ˈɪmpækt/',method:'/ˈmeθəd/',policy:'/ˈpɑːləsi/',source:'/sɔːrs/',trend:'/trend/',evidence:'/ˈevɪdəns/',available:'/əˈveɪləbəl/',approximately:'/əˈprɑːksɪmətli/'
};
const extraVocab=[
['achieve','verb','实现；达到','The team achieved its goal through careful planning.','团队通过周密计划实现了目标。','achieve a goal / result / success。'],
['acquire','verb','获得；习得','Children acquire language through interaction.','儿童通过交流习得语言。','acquire knowledge / skills / a habit。'],
['alternative','noun / adjective','替代选择；可供替代的','Public transport is a practical alternative to driving.','公共交通是开车之外的实用选择。','an alternative to...；to 后接名词或动名词。'],
['analyze','verb','分析；解析','The study analyzed data from several countries.','这项研究分析了几个国家的数据。','analyze data / a problem / the results。'],
['apparent','adjective','明显的；表面上的','It soon became apparent that more research was needed.','很快就明显看出还需要更多研究。','常用结构：it is apparent that...。'],
['assess','verb','评估；评价','Teachers assess students in a variety of ways.','教师用多种方式评估学生。','assess the impact / value / risk。'],
['benefit','noun / verb','益处；使受益','Regular reading benefits learners in many ways.','定期阅读在许多方面让学习者受益。','benefit from...；the benefits of...。'],
['capacity','noun','能力；容量；职位','The course helps students develop their capacity for critical thinking.','这门课程帮助学生培养批判性思维能力。','capacity for...；have the capacity to do。'],
['challenge','noun / verb','挑战；质疑','Balancing study and work can be a major challenge.','平衡学习和工作可能是一项重大挑战。','a challenge to / for；challenge an idea。'],
['circumstance','noun','情况；环境；境遇','Under these circumstances, delaying the decision may be wise.','在这种情况下，推迟决定可能是明智的。','常用复数 circumstances；under the circumstances。'],
['complex','adjective','复杂的；由多个部分组成的','The issue is more complex than it first appears.','这个问题比最初看起来更复杂。','a complex issue / system / process。'],
['conduct','verb / noun','进行；实施；行为','Researchers conducted interviews with local residents.','研究人员采访了当地居民。','conduct research / a survey / an experiment。'],
['consist','verb','由……组成；在于','The course consists of lectures and group projects.','这门课程由讲座和小组项目组成。','consist of（由……组成）；consist in（在于）。'],
['consume','verb','消费；消耗；吃喝','Digital devices consume a large amount of energy.','数字设备消耗大量能源。','consume energy / time / resources。'],
['demonstrate','verb','证明；展示；演示','The results demonstrate the value of early support.','结果证明了早期支持的价值。','demonstrate that...；demonstrate a skill。'],
['derive','verb','获得；源自','Many English words derive from Latin.','许多英语单词源自拉丁语。','derive from（源自）；derive benefit from。'],
['determine','verb','确定；决定；查明','Several factors determine how quickly a person learns.','多种因素决定一个人学习的速度。','determine whether / what / how。'],
['diverse','adjective','多种多样的；不同的','The city is home to a diverse community.','这座城市居住着多元化的社群。','a diverse range of...；名词 diversity。'],
['economic','adjective','经济的；经济学的','Education can create long-term economic opportunities.','教育能够创造长期的经济机会。','economic growth / development / policy。'],
['environment','noun','环境；周围状况','A supportive environment encourages students to ask questions.','支持性的环境会鼓励学生提问。','natural / learning / working environment。'],
['factor','noun','因素；要素','Motivation is an important factor in language learning.','动机是语言学习中的一个重要因素。','a key / major factor；factor in（把……考虑在内）。'],
['function','noun / verb','功能；起作用','The heart functions as a pump in the human body.','心脏在人体中起泵的作用。','function as...；the function of...。'],
['identify','verb','识别；确定；发现','The first step is to identify the source of the problem.','第一步是找出问题的来源。','identify a need / cause / solution。'],
['indicate','verb','表明；指出；显示','The results indicate a steady rise in participation.','结果表明参与度稳步上升。','indicate that...；indicate a change / direction。'],
['individual','noun / adjective','个人；个体的','The program is designed to meet individual needs.','该项目旨在满足个人需求。','individual differences / rights / cases。'],
['influence','noun / verb','影响；对……起作用','Family habits can influence a child’s attitude toward reading.','家庭习惯会影响孩子对阅读的态度。','influence on（名词）；influence somebody（动词）。'],
['issue','noun / verb','问题；议题；发布','Access to clean water remains a serious issue.','获得清洁用水仍然是一个严峻问题。','a social / central issue；issue a statement。'],
['occur','verb','发生；出现；被想到','The accident occurred shortly after midnight.','事故发生在午夜刚过不久。','occur to somebody（某人突然想到）；occur in。'],
['participate','verb','参加；参与','Students are encouraged to participate in class discussions.','鼓励学生参与课堂讨论。','participate in + 活动；名词 participation。'],
['principle','noun','原则；原理','The design follows the principle of simplicity.','这一设计遵循简洁原则。','a basic / guiding principle；in principle。'],
['process','noun / verb','过程；处理','Language learning is a gradual process.','语言学习是一个循序渐进的过程。','the process of doing；process information。'],
['range','noun / verb','范围；一系列；变化','The library offers a wide range of learning materials.','图书馆提供种类繁多的学习材料。','a range of...；range from A to B。'],
['require','verb','需要；要求','The position requires strong communication skills.','这个职位要求较强的沟通能力。','require somebody to do；be required to do。'],
['respond','verb','回应；作出反应','The company responded quickly to customer feedback.','公司迅速回应了顾客反馈。','respond to a question / need / situation。'],
['resource','noun','资源；资料；有办法的人','The website is a useful resource for exam preparation.','这个网站是备考的实用资源。','natural / educational resources；resource for。'],
['significant','adjective','显著的；重要的；有意义的','There has been a significant improvement in air quality.','空气质量有了显著改善。','常搭配 change、difference、impact、improvement。'],
['specific','adjective','具体的；特定的','Could you give a specific example to support your point?','你能给出一个具体例子来支持你的观点吗？','specific information / purpose / example。'],
['strategy','noun','策略；规划；行动方案','Setting small goals is an effective learning strategy.','设定小目标是一种有效的学习策略。','a strategy for doing；develop / adopt a strategy。'],
['structure','noun / verb','结构；构造；组织','A clear structure makes an essay easier to follow.','清晰的结构会让文章更容易理解。','the structure of...；structure an argument。'],
['theory','noun','理论；学说；推测','The theory has been tested in several experiments.','这一理论已在多项实验中得到检验。','in theory（理论上）；a theory about...。'],
['vary','verb','变化；使不同','Prices vary depending on the season.','价格随季节而变化。','vary from...to...；variety（多样性）。'],
['visible','adjective','看得见的；明显的','The changes were visible within a few weeks.','几周内就能看到变化。','visible to...；make something visible。'],
['welfare','noun','福祉；福利；幸福','The policy aims to improve the welfare of children.','这项政策旨在改善儿童福祉。','public / social welfare；the welfare of...。'],
['whereas','conjunction','然而；但是；鉴于','Some learners prefer videos, whereas others learn best from books.','一些学习者偏爱视频，而另一些人通过书本学得最好。','用于对比两个事实或情况。'],
['therefore','adverb','因此；所以','The evidence is limited; therefore, the conclusion should be cautious.','证据有限，因此结论应当谨慎。','正式语体连接副词；注意标点和句子边界。'],
['nevertheless','adverb','然而；尽管如此','The task was difficult; nevertheless, the team completed it on time.','任务很困难，尽管如此，团队还是按时完成了。','表示让步转折，语气比 but 正式。'],
['essential','adjective','必不可少的；本质的','Sleep is essential for memory and learning.','睡眠对记忆和学习必不可少。','be essential for / to；essential skills。'],
['flexible','adjective','灵活的；可变通的','A flexible schedule makes it easier to study regularly.','灵活的安排让定期学习更容易。','a flexible approach / schedule；名词 flexibility。'],
['fundamental','adjective / noun','基础的；根本的；基本原则','Trust is fundamental to a healthy relationship.','信任是健康关系的基础。','be fundamental to；fundamental principles。'],
['gradual','adjective','逐渐的；渐进的','Language improvement is usually gradual rather than immediate.','语言能力的提升通常是渐进的，而非立竿见影。','a gradual change / increase；副词 gradually。'],
['negative','adjective / noun','消极的；负面的；否定','The report found no negative effect on student performance.','报告发现这对学生表现没有负面影响。','a negative impact / attitude / response。'],
['positive','adjective / noun','积极的；正面的；肯定','Small successes can have a positive effect on confidence.','小小的成功也能对自信产生积极影响。','a positive impact / result / attitude。'],
['range','noun / verb','范围；一系列；变化','The course covers a wide range of social topics.','这门课程涵盖了广泛的社会话题。','a wide range of...；range between A and B。'],
['reliable','adjective','可靠的；可信赖的','Always check whether an online source is reliable.','务必核实网络来源是否可靠。','a reliable source / method / estimate。'],
['sufficient','adjective','足够的；充足的','There is sufficient evidence to support the claim.','有足够证据支持这一说法。','sufficient for / to do；同义词 enough。'],
['traditional','adjective','传统的；惯例的','Traditional methods are sometimes combined with new technology.','传统方法有时会与新技术结合。','traditional values / culture / methods。'],
['unique','adjective','独特的；唯一的','Each person brings a unique perspective to the discussion.','每个人都为讨论带来独特的视角。','unique to...（某地 / 某物特有的）。'],
['valuable','adjective','有价值的；宝贵的','Feedback is valuable because it shows what to improve.','反馈很有价值，因为它能指出改进方向。','valuable experience / information / contribution。'],
['variety','noun','多样性；不同种类','A variety of activities can keep learners engaged.','多种活动能够让学习者保持投入。','a variety of + 名词；variety in...。'],
['indicate','verb','表明；指出；显示','The survey indicates that people want more flexible hours.','调查显示人们希望工作时间更灵活。','indicate a trend / preference；indicate that...。'],
['perceive','verb','认为；感知；理解','People perceive risk differently depending on their experience.','人们会根据自身经历对风险产生不同看法。','perceive something as...；名词 perception。'],
['reveal','verb','揭示；显示；透露','The results reveal a link between sleep and attention.','结果揭示了睡眠与注意力之间的联系。','reveal a connection / fact / information。'],
['shift','noun / verb','转变；改变；转移','There has been a shift toward more online learning.','学习方式已转向更多线上学习。','a shift in / toward；shift attention。'],
['enable','verb','使能够；使成为可能','The app enables learners to study in short sessions.','这款应用让学习者能够进行短时学习。','enable somebody to do something。'],
['expand','verb','扩大；扩展；详述','Reading widely can expand your vocabulary.','广泛阅读能够扩大词汇量。','expand knowledge / business / on an idea。'],
['generate','verb','产生；引起；生成','The discussion generated several useful ideas.','这场讨论产生了几个有用的想法。','generate interest / income / ideas。'],
['obtain','verb','获得；取得','Applicants must obtain permission before collecting data.','申请者在收集数据前必须获得许可。','obtain information / permission / a degree。'],
['promote','verb','促进；推广；晋升','The campaign promotes healthy eating among teenagers.','这项活动在青少年中推广健康饮食。','promote health / awareness / development。'],
['replace','verb','替代；更换','Digital tools cannot completely replace human interaction.','数字工具无法完全取代人与人之间的交流。','replace A with B；replace a person / item。'],
['restrict','verb','限制；约束','The rules restrict access to sensitive information.','这些规定限制了对敏感信息的访问。','restrict access / use / movement。'],
['select','verb','选择；挑选','Participants were selected from different age groups.','参与者从不同年龄组中选出。','select from...；selection（名词）。'],
['transfer','verb / noun','转移；转让；调动','The skills learned in class can transfer to everyday life.','课堂上学到的技能可以迁移到日常生活中。','transfer to / from；transfer data / skills。'],
['emphasis','noun','强调；重点','The course places emphasis on practical communication.','这门课程着重培养实际沟通能力。','place emphasis on；emphasis on...。'],
['impact','noun / verb','影响；冲击','Urban development has a major impact on local wildlife.','城市发展对当地野生动物有重大影响。','impact on（名词）；have an impact on。'],
['method','noun','方法；办法','This method helps students remember new vocabulary.','这种方法有助于学生记住新词汇。','a method for doing / of doing。'],
['policy','noun','政策；方针；保险单','The school introduced a policy to reduce food waste.','学校推出了一项减少食物浪费的政策。','government / education policy；policy on...。'],
['source','noun / verb','来源；源头；查证来源','Always identify the source of a quotation.','务必注明引文来源。','a source of information / energy；source materials。'],
['trend','noun','趋势；倾向','The report describes a growing trend toward remote work.','报告描述了远程办公日益增长的趋势。','a trend toward / in；follow a trend。'],
['evidence','noun','证据；迹象','There is little evidence that the treatment is effective.','几乎没有证据表明这种治疗有效。','evidence of / that；通常作不可数名词。'],
['available','adjective','可获得的；有空的','The full report is available on the university website.','完整报告可在大学网站上获取。','available to / for；make something available。'],
['approximately','adverb','大约；近似地','The journey takes approximately forty minutes.','这段行程大约需要四十分钟。','approximately + 数字；近义词 roughly。'],
['challenge','noun / verb','挑战；质疑','The findings challenge several long-held assumptions.','这些发现对一些长期以来的假设提出了质疑。','challenge an assumption / decision / view。']
].map(([word,pos,meaning,example,translation,usage])=>({word,pos,meaning,example,translation,usage,pron:extraPron[word]||''}));
const knownVocabWords=new Set(vocabDeck.map(w=>w.word));
vocabDeck.push(...extraVocab.filter(w=>{if(knownVocabWords.has(w.word))return false;knownVocabWords.add(w.word);return true}));
for (const [word,pron,pos,meaning,example,exampleId,author] of window.SHIJI_VOCAB || []) {
  if (vocabDeck.length >= 5500) break;
  if (knownVocabWords.has(word)) continue;
  knownVocabWords.add(word);
  vocabDeck.push({word,pron,pos,meaning,example,exampleId,author});
}
const vocabByWord=new Map(vocabDeck.map(w=>[w.word,w]));
const taskData=[
 {icon:'Aa',tone:'green',title:'高频词轻记',desc:`${vocabDeck.length.toLocaleString('zh-CN')} 词 · 新词和复习数量自选`,time:'随时开始',tag:'词汇积累',kind:'vocab'},
 {icon:'◖',tone:'orange',title:'新闻听力',desc:'每日新闻 · 本地练习随时可用',time:'8分钟',tag:'听力理解',kind:'listen',body:'联网获取 VOA、NPR 新闻音频，支持慢速精听。断网时可选择本地原创练习。',markup:'<div id="listeningActivity"></div>'},
 {icon:'▤',tone:'blue',title:'六级阅读',desc:'每日 2–3 篇 · China Daily 实时文章',time:'6分钟',tag:'阅读理解',kind:'read',body:'每天获取 China Daily 英文栏目文章，按篇幅和句子数量筛选为六级泛读或进阶材料。先读文章，再用一句英语概括。',markup:'<div id="readingActivity"></div>'}
];
const state={answers:[],question:0,assessed:false,scores:{},completed:0,streak:0,session:null,seconds:300,timer:null,wordQueue:[],wordCurrent:null,wordKnown:0,wordSeen:0,wordStage:'review',wordStageSeen:0,wordReviewCount:10,wordNewCount:20,studiedWords:[]};
const $=s=>document.querySelector(s); const views=['homeView','planView','testView','sessionView'];
function save(){localStorage.setItem('shiji-state',JSON.stringify({assessed:state.assessed,scores:state.scores,completed:state.completed,streak:state.streak,wordReviewCount:state.wordReviewCount,wordNewCount:state.wordNewCount,studiedWords:state.studiedWords}))}
function load(){try{const x=JSON.parse(localStorage.getItem('shiji-state'));if(x){Object.assign(state,x)}}catch(e){} }
function show(id){if(id!=='sessionView')stopListeningAudio();views.forEach(v=>$('#'+v).classList.toggle('hidden',v!==id));$('#bottomNav').classList.toggle('hidden',id==='testView'||id==='sessionView');document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===id));window.scrollTo(0,0)}
function renderTasks(){ $('#taskList').innerHTML=taskData.map(t=>`<article class="task-card"><div class="task-head"><span class="task-icon ${t.tone}">${t.icon}</span><span class="task-duration">${t.time}</span></div><h3>${t.title}</h3><p>${t.desc}</p><div class="task-bottom"><span class="task-tag">${t.tag}</span><button class="start-link" data-task="${t.kind}">开始 →</button></div></article>`).join('');document.querySelectorAll('[data-task]').forEach(b=>b.onclick=()=>startSession(b.dataset.task))}
function renderHome(){const done=state.assessed;$('#heroEyebrow').textContent=done?'YOUR PLAN IS READY':'先了解你的起点';$('#heroTitle').innerHTML=done?'按你的节奏，<br>把进步装进口袋。':'做一次小测，<br>让计划更适合你。';$('#heroText').textContent=done?'你的计划已经根据测评结果生成。空闲时完成一个小任务，学习进度会持续累积。':'不用一次学很久。先花几分钟看看词汇、听力、阅读和表达的现状。';$('#heroAction').innerHTML=done?'查看我的学习计划 <span>→</span>':'开始初始测评 <span>→</span>';$('#heroAction').onclick=()=>done?show('planView'):beginTest();$('#streakCount').textContent=state.streak;$('#weekProgress').style.width=Math.min(100,state.completed*20)+'%';$('#weekText').textContent=`完成 ${Math.min(5,state.completed)} / 5 次练习` ;$('#weekPercent').textContent=Math.min(100,state.completed*20)+'%';renderTasks()}
function beginTest(){state.answers=[];state.question=0;renderQuestion();show('testView')}
function renderQuestion(){const q=questions[state.question];$('#testCounter').textContent=`${state.question+1} / ${questions.length}`;$('#testProgress').style.width=((state.question+1)/questions.length*100)+'%';$('#testKind').textContent=q.kind;$('#questionText').textContent=q.q;$('#questionHint').textContent=q.hint;$('#options').innerHTML=q.options.map((o,i)=>`<button class="option" data-option="${i}"><span class="option-letter">${String.fromCharCode(65+i)}</span>${o}</button>`).join('');document.querySelectorAll('.option').forEach(b=>b.onclick=()=>{document.querySelectorAll('.option').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');state.answers[state.question]=Number(b.dataset.option);$('#nextQuestion').disabled=false});$('#nextQuestion').disabled=true;$('#nextQuestion').innerHTML=state.question===questions.length-1?'生成我的学习计划 <span>→</span>':'下一题 <span>→</span>'}
function finishTest(){const map={词汇:[0,1],阅读:[2,3],听力:[4,5],写作:[6],翻译:[7]},scores={};Object.entries(map).forEach(([a,ids])=>scores[a]=Math.round(ids.reduce((n,i)=>n+(state.answers[i]===questions[i].answer?1:0),0)/ids.length*100));state.scores=scores;state.assessed=true;save();renderHome();renderPlan();show('planView');toast('测评完成，已为你生成个性计划')}
function renderPlan(){let arr=Object.entries(state.scores).sort((a,b)=>a[1]-b[1]);let weakest=arr.slice(0,2).map(x=>x[0]);$('#planSummary').innerHTML=`<div><h2>从${weakest.join('、')}开始，稳步提升</h2><p>建议每天灵活完成 1–2 个短任务 · 预计 15–25 分钟</p></div><div class="plan-score"><strong>${Math.round(arr.reduce((n,x)=>n+x[1],0)/arr.length)}</strong><small>综合起点分</small></div>`;const colors={词汇:'#6a9b68',听力:'#e9a166',阅读:'#68959a',写作:'#937dba',翻译:'#cb7f79'};$('#focusGrid').innerHTML=arr.map(([a,s])=>`<div class="focus-card"><span class="focus-dot" style="background:${colors[a]}"></span><div><h3>${a}</h3><p>${s<50?'建议优先巩固':s<100?'继续练习巩固':'保持手感，适当拓展'}</p></div><span class="focus-score">${s}%</span></div>`).join('');const week=[['词汇循环复习','用例句巩固高频词，间隔回忆'],['听力关键词练习','预测主题，抓转折与数字信息'],['阅读定位训练','练习同义替换与长句拆解'],['写作表达积累','整理一个主题的观点与表达'],['翻译短句练习','先抓主干，再检查搭配与语序']];$('#weeklyPlan').innerHTML=week.map((x,i)=>`<div class="week-item"><span class="week-num">${String(i+1).padStart(2,'0')}</span><div><h3>${x[0]}</h3><p>${x[1]}</p></div><span class="week-time">${i<2?'5':'8'} 分钟</span></div>`).join('')}
let listeningRevision=0;
let readingRevision=0;
function localReadingMaterial(){return {title:'Small breaks, better focus',source:'拾级原创 · 本地阅读练习',articleUrl:'',text:'A growing body of research suggests that short breaks can improve concentration. The key is to step away before fatigue becomes overwhelming. A five-minute walk, a glass of water, or a few deep breaths can help the mind return to the task with fresh attention.\n\nThese breaks are not a sign of laziness. They are a simple way to manage mental energy. When learners plan brief pauses instead of waiting until they are exhausted, they often remember more and make fewer careless mistakes.',summary:'Short planned breaks can protect attention and improve learning.',level:'六级泛读',wordCount:88,online:false};}
function renderReadingActivity(index=0){
  readingRevision++;
  const remote=window.ShijiReading?.state;
  const online=Boolean(remote?.items?.length);
  const today=online?remote.items:[localReadingMaterial()];
  const archive=online?(remote.archive||[]):[];
  const materials=[...today,...archive,...(online?[localReadingMaterial()]:[])];
  const material=materials[index]||materials[0];
  const paragraphs=String(material.text||'').split(/\n{2,}/).filter(Boolean);
  $('#readingActivity').innerHTML=`<div class="reading-activity">
    <p class="reading-source">${online?'China Daily · 每日阅读推荐':'本地阅读练习'} ${escapeVocab((online?remote.batchDate:'')||'')}</p>
    <p class="session-note" id="readingNotice">${escapeVocab(window.ShijiReading?.notice||'')}</p>
    <button type="button" class="button button-outline" id="readingRefresh">刷新文章</button>
    <label class="listening-picker">选择文章<select id="readingSelect"><optgroup label="${online?'本轮推荐':'本地练习'}">${today.map((item,i)=>`<option value="${i}" ${i===index?'selected':''}>${i+1}. ${escapeVocab(item.title)}</option>`).join('')}</optgroup>${archive.length?`<optgroup label="往期文章">${archive.map((item,i)=>`<option value="${i+today.length}" ${i+today.length===index?'selected':''}>${escapeVocab(item.title)}</option>`).join('')}</optgroup>`:''}${online?`<optgroup label="离线也能练"><option value="${materials.length-1}" ${index===materials.length-1?'selected':''}>本地阅读练习</option></optgroup>`:''}</select></label>
    <div class="reading-meta">${escapeVocab(material.source||'China Daily')} · ${escapeVocab(material.level||'六级泛读参考')} · 约 ${material.wordCount||0} 词${material.estimatedMinutes?` · 建议 ${material.estimatedMinutes} 分钟`:''}${material.publishedAt?` · 原文发布 ${escapeVocab(new Date(material.publishedAt).toLocaleDateString('zh-CN'))}`:''}</div>
    <h3>${escapeVocab(material.title)}</h3>
    ${(material.excerpt||material.summary)?`<p class="reading-summary" lang="en">${escapeVocab(material.excerpt||material.summary)}</p>`:''}
    <div class="reading-text">${paragraphs.map(paragraph=>`<p lang="en">${escapeVocab(paragraph)}</p>`).join('')}</div>
    <div class="reading-question"><b>阅读小任务</b><span>${material.online?'先打开下方原文完成阅读，再回来练习：':'阅读后练习：'}用两句话概括主旨，找出三个关键词，并拆解一个长句的主干。</span></div>
    ${material.articleUrl?`<a class="source-link" href="${escapeVocab(material.articleUrl)}" target="_blank" rel="noopener noreferrer">打开 China Daily 原文 ↗</a>`:''}
    ${online?`<p class="session-note">推荐列表每 30 分钟检查更新，每天优先推荐 3 篇未推荐过的文章；不足时保留近期文章。完整文章在 China Daily 阅读。</p><details class="reading-status"><summary>来源与更新状态</summary><p>最近检查：${remote.lastAttemptAt?escapeVocab(new Date(remote.lastAttemptAt).toLocaleString('zh-CN')):'尚未检查'}${remote.cached?' · 本地缓存':''}</p>${(remote.sourceStatus||[]).map(source=>`<p>${escapeVocab(source.source)}：${source.ok?`可用（${source.count} 篇符合筛选）`:escapeVocab(source.error||'暂不可用')}</p>`).join('')}</details>`:''}
  </div>`;
  $('#readingRefresh').onclick=()=>loadReadingContent(true);
  $('#readingSelect').onchange=event=>{renderReadingActivity(Number(event.target.value));$('#readingSelect').focus()};
}
async function loadReadingContent(force=false){
  const revision=readingRevision;
  const selected=$('#readingSelect')?.value||0;
  const button=$('#readingRefresh');if(button){button.disabled=true;button.textContent='正在获取…'}
  await window.ShijiReading?.load(force);
  if(!$('#readingActivity')||$('#sessionView').classList.contains('hidden')||state.session?.kind!=='read')return;
  if(revision===readingRevision){renderReadingActivity(force?0:Number(selected))}else{const notice=$('#readingNotice');if(notice)notice.textContent=(window.ShijiReading?.notice||'')+' 重新进入阅读页可查看更新。';const refresh=$('#readingRefresh');if(refresh){refresh.disabled=false;refresh.textContent='刷新文章';}}
}
setInterval(()=>{if(state.session?.kind==='read'&&!$('#sessionView').classList.contains('hidden'))loadReadingContent()},30*60*1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state.session?.kind==='read'&&!$('#sessionView').classList.contains('hidden'))loadReadingContent()});
async function loadListeningNews(){
  const revision=listeningRevision;
  const refresh=$('#newsRefresh');
  if(refresh){refresh.disabled=true;refresh.textContent='正在获取…'}
  await window.ShijiNews?.load(true);
  if(!$('#listeningActivity')||$('#sessionView').classList.contains('hidden')||state.session?.kind!=='listen')return;
  if(revision===listeningRevision&&(!$('#listeningAudio')||$('#listeningAudio').paused))renderListeningActivity();
  else{
    const notice=$('#newsNotice');if(notice)notice.textContent=(window.ShijiNews?.notice||'')+' 重新进入听力页可查看更新。';
    const button=$('#newsRefresh');if(button){button.disabled=false;button.textContent='查看新闻更新';button.onclick=()=>renderListeningActivity()}
  }
}
function renderListeningActivity(index=0){
  listeningRevision++;
  window.refreshDailyListening?.();
  const news=window.ShijiNews?.state;
  const online=Boolean(news?.items?.length);
  const localToday=window.SHIJI_LISTENING||[];
  const today=online?[...news.items,...localToday].slice(0,5):localToday;
  const archive=online?[...(news.archive||[]),...(window.SHIJI_LISTENING_CATALOG||[])]:((window.SHIJI_LISTENING_CATALOG||[]).filter(item=>!today.includes(item)));
  const materials=[...today,...archive];
  const material=materials[index];
  if(!material){
    $('#listeningActivity').textContent='听力材料未加载，请刷新页面后重试。';
    return;
  }
  stopListeningAudio();
  $('#listeningActivity').innerHTML=`<div class="listening-activity">
    <p class="listening-source-label">${online?'新闻听力':'本地练习'} · ${escapeVocab((online?news.batchDate:window.SHIJI_LISTENING_DATE)||'')} · ${today.length} 篇</p>
    <p class="session-note" id="newsNotice" role="status">${escapeVocab(window.ShijiNews?.notice||'本地原创短文 · 合成语音')}</p>
    <button type="button" class="button button-outline" id="newsRefresh">刷新新闻</button>
    <label class="listening-picker">选择材料<select id="listeningSelect"><optgroup label="${online?'本期新闻':'今日本地练习'}">${today.map((item,i)=>`<option value="${i}" ${i===index?'selected':''}>${i+1}. ${escapeVocab(item.title)}</option>`).join('')}</optgroup>${archive.length?`<optgroup label="更多新闻与本地练习">${archive.map((item,i)=>`<option value="${i+today.length}" ${i+today.length===index?'selected':''}>${escapeVocab(item.source)} · ${escapeVocab(item.title)}</option>`).join('')}</optgroup>`:''}</select></label>
    <div class="listening-source-label">${escapeVocab(material.source)}${material.publishedAt?` · 发布于 ${escapeVocab(new Date(material.publishedAt).toLocaleString('zh-CN'))}`:' · 原创合成语音'}</div>
    <h3 lang="en">${escapeVocab(material.title)}</h3>
    <audio id="listeningAudio" controls preload="${material.online?'none':'metadata'}" src="${escapeVocab(material.audio)}" aria-label="听力录音"></audio>
    ${material.online?`<p class="session-note">官方新闻音频，需联网播放。<a href="${escapeVocab(material.articleUrl)}" target="_blank" rel="noopener noreferrer">查看来源</a></p>`:''}
    <button type="button" class="button button-outline" id="listenRate" aria-pressed="false">慢速播放 · 0.75×</button>
    <p class="listening-status" id="listenStatus" role="status">先听一遍，不看原文，记下主题和关键词。</p>
    <details class="listening-transcript"><summary>${material.online?'查看来源摘要':'查看原文和译文'}</summary><p lang="en">${escapeVocab(material.text||'该来源未提供文字摘要。')}</p><p>${material.online?'这是订阅源摘要，可能只介绍节目，并非完整逐字稿；完整内容请查看来源。':escapeVocab(material.translation)}</p></details>
    ${material.online?'<p class="session-note">听后练习：记下主题、三个关键词，再用两句英语概括。新闻暂未提供逐句译文和自动理解题。</p>':`<details class="listening-questions"><summary>做理解题</summary>${material.questions.map((q,i)=>`<div class="listening-question" data-question="${i}"><b lang="en">${i+1}. ${escapeVocab(q.q)}</b><div>${q.options.map((o,j)=>`<button type="button" class="listen-option" data-question="${i}" data-option="${j}" lang="en">${String.fromCharCode(65+j)} · ${escapeVocab(o)}</button>`).join('')}</div><small class="listen-feedback" id="listenFeedback${i}" role="status"></small></div>`).join('')}</details>`}
  </div>`;
  const audio=$('#listeningAudio');
  const speed=$('#listenRate');
  $('#newsRefresh').onclick=loadListeningNews;
  $('#listeningSelect').onchange=event=>{renderListeningActivity(Number(event.target.value));$('#listeningSelect').focus()};
  speed.onclick=()=>{
    const slowed=speed.getAttribute('aria-pressed')!=='true';
    audio.defaultPlaybackRate=audio.playbackRate=slowed ? .75 : 1;
    speed.setAttribute('aria-pressed',String(slowed));
    speed.textContent=slowed?'恢复正常语速 · 1×':'慢速播放 · 0.75×';
  };
  audio.onerror=()=>{$('#listenStatus').textContent=material.online?'官方音频暂不可达（可能受网络或地区限制），请切换材料或选择本地练习。':'未能载入录音，请刷新或换一段试试。也可以先查看原文。'};
  document.querySelectorAll('.listen-option').forEach(button=>button.onclick=()=>{const question=material.questions[Number(button.dataset.question)];const correct=Number(button.dataset.option)===question.answer;const feedback=$('#listenFeedback'+button.dataset.question);document.querySelectorAll(`[data-question="${button.dataset.question}"] .listen-option`).forEach(option=>option.classList.remove('selected','correct','wrong'));button.classList.add('selected',correct?'correct':'wrong');feedback.textContent=correct?'答对了。':`再听一遍或查看原文，正确答案是 ${String.fromCharCode(65+question.answer)}。`;feedback.className='listen-feedback '+(correct?'is-correct':'is-wrong')});
}
function stopListeningAudio(){ $('#listeningAudio')?.pause(); }
function startSession(kind){let t=taskData.find(x=>x.kind===kind);stopWordSpeech();if(kind==='vocab'){startVocab();return}state.session=t;state.seconds=300;$('#sessionSymbol').textContent=t.icon;$('#sessionCategory').textContent=t.tag;$('#sessionTitle').textContent=t.title;$('#sessionPrompt').textContent=t.desc;$('#sessionBody').innerHTML=`<p class="session-note">${t.body}</p>${t.markup||''}`;$('#sessionDone').classList.remove('hidden');$('.timer-wrap').classList.remove('hidden');updateTimer();show('sessionView');if(kind==='listen'){renderListeningActivity();loadListeningNews()}if(kind==='read'){renderReadingActivity();loadReadingContent()}clearInterval(state.timer);state.timer=setInterval(()=>{if(state.seconds>0){state.seconds--;updateTimer()}},1000)}
function startVocab(){state.session=taskData.find(x=>x.kind==='vocab');$('#sessionSymbol').textContent='Aa';$('#sessionCategory').textContent='词汇积累 · 本轮设置';$('#sessionTitle').textContent='';$('#sessionPrompt').textContent='';$('#sessionDone').classList.add('hidden');$('.timer-wrap').classList.add('hidden');show('sessionView');renderVocabSetup()}
function escapeVocab(value='') {
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function speakerButton(id) {
  return `<button class="speak-button" id="${id}" type="button" aria-label="再听一遍单词" title="再听一遍单词"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5ZM15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></svg></button>`;
}
let activeWordSpeech = null;
function stopWordSpeech() {
  if (!activeWordSpeech) return;
  activeWordSpeech = null;
  window.speechSynthesis.cancel();
}
function speakWord(word, manual=false) {
  const synth = window.speechSynthesis;
  const Utterance = window.SpeechSynthesisUtterance;
  if (!synth || typeof Utterance !== 'function') {
    if (manual) toast('当前浏览器不支持单词朗读');
    return;
  }
  stopWordSpeech();
  const utterance = new Utterance(word);
  const voices = synth.getVoices();
  const voice = voices.find(v => v.lang.toLowerCase() === 'en-us')
    || voices.find(v => /^en(?:-|$)/i.test(v.lang));
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang || 'en-US';
  utterance.rate = .82;
  activeWordSpeech = utterance;
  utterance.onend = () => { if (activeWordSpeech === utterance) activeWordSpeech = null; };
  utterance.onerror = event => {
    if (activeWordSpeech !== utterance) return;
    activeWordSpeech = null;
    if (manual && !['canceled','interrupted'].includes(event.error)) {
      toast('暂时无法朗读，请检查浏览器或设备的英语语音设置');
    }
  };
  try {
    synth.speak(utterance);
  } catch {
    activeWordSpeech = null;
    if (manual) toast('暂时无法朗读，请检查浏览器或设备的英语语音设置');
  }
}
function wordExample(w) {
  const citation = w.exampleId
    ? `<a class="vocab-credit" href="https://tatoeba.org/en/sentences/show/${Number(w.exampleId)}" target="_blank" rel="noopener">例句来源：${w.author ? escapeVocab(w.author) + ' · ' : ''}Tatoeba</a>`
    : '';
  if (!w.example) {
    return `<div class="explain-example"><small>查看更多用例</small><p><a class="vocab-credit" href="https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(w.word)}" target="_blank" rel="noopener">查阅该词的例句和用法 ↗</a></p></div>`;
  }
  return `<div class="explain-example"><small>例句 · 用法</small><p lang="en">${escapeVocab(w.example)}</p>${w.translation ? `<p class="example-translation">${escapeVocab(w.translation)}</p>` : ''}${w.usage ? `<div class="usage-note">${escapeVocab(w.usage)}</div>` : ''}${citation}</div>`;
}
function renderVocabSetup(){const learned=state.studiedWords.length;$('#sessionBody').innerHTML=`<div class="vocab-setup"><div class="setup-intro"><span class="setup-kicker">YOUR WORD ROUTINE</span><h3>安排这一轮的节奏</h3><p>先从以前学过的词里复习，再遇见新的单词。每轮设置都可以调整。</p></div><label class="count-setting"><span><b>复习旧词</b><small>从已训练过的 ${learned} 个词中抽取</small></span><div class="count-control"><button type="button" data-count="review" data-delta="-5">−</button><input id="reviewCountInput" type="number" min="0" max="200" value="${state.wordReviewCount}"><button type="button" data-count="review" data-delta="5">+</button></div></label><label class="count-setting"><span><b>学习新词</b><small>从未训练过的词库中抽取</small></span><div class="count-control"><button type="button" data-count="new" data-delta="-5">−</button><input id="newCountInput" type="number" min="0" max="200" value="${state.wordNewCount}"><button type="button" data-count="new" data-delta="5">+</button></div></label><div class="deck-meta"><span>当前可学新词</span><b>${vocabDeck.length-learned}</b></div><button class="button button-dark full-button" id="beginWordRound">开始本轮 <span>→</span></button><p class="setup-tip">“不认识”的词会在当前阶段随机插到后面再次出现。</p></div>`;document.querySelectorAll('[data-count]').forEach(b=>b.onclick=()=>{const key=b.dataset.count==='review'?'reviewCountInput':'newCountInput',input=$('#'+key);input.value=Math.max(0,Math.min(200,(Number(input.value)||0)+Number(b.dataset.delta)))});$('#beginWordRound').onclick=beginVocabRound}
function beginVocabRound(){const reviewCount=Math.max(0,Math.min(200,Number($('#reviewCountInput').value)||0));const newCount=Math.max(0,Math.min(200,Number($('#newCountInput').value)||0));if(reviewCount+newCount===0){toast('复习词数和新词数至少设置一个');return}state.wordReviewCount=reviewCount;state.wordNewCount=newCount;save();const studied=new Set(state.studiedWords);const reviewPool=state.studiedWords.map(word=>vocabByWord.get(word)).filter(Boolean).sort(()=>Math.random()-.5);const newPool=vocabDeck.filter(w=>!studied.has(w.word)).sort(()=>Math.random()-.5);state.wordReviewTotal=Math.min(reviewCount,reviewPool.length);state.wordNewTotal=Math.min(newCount,newPool.length);state.wordReviewQueue=reviewPool.slice(0,state.wordReviewTotal);state.wordNewQueue=newPool.slice(0,state.wordNewTotal);state.wordStage=state.wordReviewQueue.length?'review':'new';state.wordQueue=state.wordStage==='review'?state.wordReviewQueue:state.wordNewQueue;state.wordKnown=0;state.wordSeen=0;state.wordStageSeen=0;showWord()}
function showWord(){if(!state.wordQueue.length)stopWordSpeech();if(!state.wordQueue.length&&state.wordStage==='review'){state.wordStage='new';state.wordQueue=state.wordNewQueue;state.wordStageSeen=0;if(state.wordQueue.length){$('#sessionBody').innerHTML=`<div class="stage-transition"><span>复习阶段完成</span><h3>接下来学习新词</h3><p>旧词复习完成，现在开始本轮的新词。</p><button class="button button-dark full-button" id="startNewStage">开始新词 <span>→</span></button></div>`;$('#sessionCategory').textContent='词汇积累 · 新词阶段';$('#startNewStage').onclick=showWord;return}}if(!state.wordQueue.length){$('#sessionCategory').textContent='本轮完成';$('#sessionTitle').textContent='很棒，今天的单词练习完成了';$('#sessionBody').innerHTML=`<div class="word-finish"><div class="word-finish-mark">✓</div><h3>本轮学习完成</h3><p>复习 <b>${state.wordReviewTotal||0}</b> 个旧词 · 学习 <b>${state.wordNewTotal||0}</b> 个新词<br>本轮确认认识 <b>${state.wordKnown}</b> 次；需要再记一记的词也已安排到后面。</p><small>下次开始会从本轮训练过的词中加入复习。</small></div><button class="button button-dark full-button" id="wordFinishBtn">完成本次练习 <span>✓</span></button>`;$('#wordFinishBtn').onclick=finishSession;return}
  const word=state.wordQueue.shift();
  state.wordCurrent=word;
  if(state.wordStage==='new'&&!state.studiedWords.includes(word.word)){state.studiedWords.push(word.word);save()}
  state.wordSeen++;
  state.wordStageSeen++;
  const isReview=state.wordStage==='review';
  $('#sessionCategory').textContent=`${isReview?'旧词复习':'新词学习'} · 已看 ${state.wordStageSeen} 次`;
  $('#sessionTitle').textContent='';
  $('#sessionPrompt').textContent='';
  $('#sessionBody').innerHTML=`<div class="flashcard">
    <div class="flashcard-overline">${isReview?'REVIEW':'NEW WORD'} ${String(state.wordStageSeen).padStart(2,'0')} <span>${state.wordQueue.length+1} 个待完成</span></div>
    <div class="flashcard-word" lang="en">${escapeVocab(word.word)}</div>
    <div class="flashcard-pron">${escapeVocab(word.pron||'')} ${speakerButton('speakFlashcard')} ${word.pos?`<span>${escapeVocab(word.pos)}</span>`:''}</div>
    <p class="flashcard-prompt">想一想它的意思，再选择你的记忆情况</p>
    <div class="word-choice"><button class="know-btn" id="knowBtn">认识</button><button class="unknown-btn" id="unknownBtn">不认识</button></div>
  </div>`;
  $('#speakFlashcard').onclick=()=>speakWord(word.word,true);
  $('#knowBtn').onclick=()=>revealWord(true);
  $('#unknownBtn').onclick=()=>revealWord(false);
  speakWord(word.word);
}
function revealWord(knew){
  const w=state.wordCurrent;
  function requeue(){
    const length=state.wordQueue.length;
    state.wordQueue.splice(length ? 1+Math.floor(Math.random()*length) : 0,0,w);
  }
  if(knew) state.wordKnown++; else requeue();
  const stageLabel=state.wordStage==='review'?'旧词复习':'新词学习';
  $('#sessionCategory').textContent=`${stageLabel} · 已看 ${state.wordStageSeen} 次`;
  $('#sessionBody').innerHTML=`<div class="word-explanation">
    <div class="explain-word"><span class="explain-headword" lang="en">${escapeVocab(w.word)}</span><div class="explain-pron"><span>${escapeVocab(w.pron)}</span>${speakerButton('speakExplanation')}</div></div>
    <div class="explain-meaning"><small>${w.pos ? escapeVocab(w.pos) + ' · ' : ''}释义</small><p>${escapeVocab(w.meaning)}</p></div>
    ${wordExample(w)}
    ${knew?'<button class="button button-outline full-button" id="markUnknown">不认识，放回本轮复习</button>':''}
    <button class="button button-dark full-button" id="nextWord"><span id="nextWordLabel"></span> →</button>
  </div>`;
  $('#speakExplanation').onclick=()=>speakWord(w.word,true);
  function updateNextWordLabel(){
    $('#nextWordLabel').textContent=state.wordQueue.length?'继续下一个':state.wordStage==='review'&&state.wordNewQueue.length?'进入新词阶段':'查看本轮结果';
  }
  updateNextWordLabel();
  if(knew) $('#markUnknown').onclick=()=>{
    state.wordKnown--;
    requeue();
    $('#markUnknown').classList.add('hidden');
    updateNextWordLabel();
    toast('已放回后续复习');
  };
  $('#nextWord').onclick=showWord;
}
function updateTimer(){const m=String(Math.floor(state.seconds/60)).padStart(2,'0'),s=String(state.seconds%60).padStart(2,'0');$('#timerValue').textContent=`${m}:${s}`}
function finishSession(){stopWordSpeech();clearInterval(state.timer);state.completed++;state.streak=Math.max(1,state.streak);save();renderHome();show('homeView');toast('这次练习已完成，做得不错！')}
let toastTimer;function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2200)}
document.querySelectorAll('.nav-item').forEach(b=>b.onclick=()=>show(b.dataset.view));$('#nextQuestion').onclick=()=>{if(state.question<questions.length-1){state.question++;renderQuestion()}else finishTest()};$('#exitTest').onclick=()=>show('homeView');$('#closeSession').onclick=()=>{stopWordSpeech();clearInterval(state.timer);show('homeView')};$('#sessionDone').onclick=finishSession;$('#retakeBtn').onclick=beginTest;
let deferredInstall;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;$('#installBtn').hidden=false});$('#installBtn').onclick=async()=>{if(deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$('#installBtn').hidden=true}else toast('请使用浏览器菜单中的“添加到主屏幕”')};
const now=new Date();$('#todayLabel').textContent=new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',weekday:'long'}).format(now)+' · 今天也向前一点';load();renderHome();if(state.assessed)renderPlan();if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
