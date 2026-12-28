const GRAMMAR_CARDS = [
{image:"G000.jpg",sentence:"오늘은 좀 피곤해서 집에서 쉬려고 해요.",meaning:"I’m a little tired today, so I’m planning to rest at home.",breakdown:[["오늘은","오늘 + 은","today + topic"],["좀 피곤해서","피곤하다 + -아서/어서","because I’m a little tired / so"],["집에서","집 + 에서","at home"],["쉬려고 해요","쉬다 + -려고 해요","am planning to rest"]],grammarNote:"-아서/어서 links a reason or cause to its result. -려고 해요 expresses an intention or plan."},
{image:"G001.jpg",sentence:"지금 친구를 만나러 가는데 같이 갈래요?",meaning:"I’m going to meet a friend now; do you want to come with me?",breakdown:[["지금","now","now"],["친구를 만나러 가는데","만나다 + -러 가다 + -는데","I’m going to meet a friend, and / as context"],["같이","together","together / with me"],["갈래요?","가다 + -(으)ㄹ래요?","do you want to go?"]],grammarNote:"-러 가요 expresses going somewhere in order to do something. -는데 supplies background/context. -(으)ㄹ래요? asks about willingness or preference."},
{image:"G002.jpg",sentence:"어제 산 옷이 생각보다 좀 커요.",meaning:"The clothes I bought yesterday are a little bigger than I expected.",breakdown:[["어제 산 옷이","사다 → 산 + 옷 + 이","the clothes bought yesterday + subject"],["생각보다","생각 + 보다","than expected / compared with what I thought"],["좀 커요","크다 → 커요","are a little big"]],grammarNote:"-(으)ㄴ modifies a noun with a completed/past action. 생각보다 means ‘than expected’ or ‘compared with what I thought.’"},
{image:"G003.jpg",sentence:"일이 끝나고 나서 친구랑 저녁을 먹었어요.",meaning:"After work finished, I had dinner with a friend.",breakdown:[["일이 끝나고 나서","끝나다 + -고 나서","after work finished"],["친구랑","친구 + 랑","with a friend"],["저녁을 먹었어요","먹다 → 먹었어요","ate dinner"]],grammarNote:"-고 나서 means ‘after doing’ and emphasizes that one action follows another."},
{image:"G004.jpg",sentence:"내일 비가 올 것 같아서 집에 있을 거예요.",meaning:"I think it’s going to rain tomorrow, so I’ll probably stay home.",breakdown:[["내일 비가","tomorrow + rain + subject","tomorrow, rain"],["올 것 같아서","오다 + -(으)ㄹ 것 같다 + -아서","because it looks like it will come / rain"],["집에","집 + 에","at home"],["있을 거예요","있다 + -(으)ㄹ 거예요","will / am going to stay"]],grammarNote:"-(으)ㄹ 것 같아요 expresses a prediction or impression. -(으)ㄹ 거예요 expresses a future plan or expectation."},
{image:"G005.jpg",sentence:"요즘 제가 자주 가는 가게가 있어요.",meaning:"There’s a store I’ve been going to often lately.",breakdown:[["요즘","these days","lately"],["제가 자주 가는","가다 + -는","that I often go to"],["가게가","가게 + 가","store + subject"],["있어요","있다 → 있어요","there is"]],grammarNote:"-는 modifies a noun with a present or habitual action. 이/가 있어요 expresses existence."},
{image:"G006.jpg",sentence:"시간 있을 때 보통 뭐 해요?",meaning:"What do you usually do when you have free time?",breakdown:[["시간 있을 때","있다 + -(으)ㄹ 때","when you have time"],["보통","usually","usually"],["뭐 해요?","뭐 + 하다","what do you do?"]],grammarNote:"-(으)ㄹ 때 means ‘when’ or ‘at the time when.’ This is a common conversational pattern for asking about routines."},
{image:"G007.jpg",sentence:"저는 커피보다 차를 더 자주 마셔요.",meaning:"I drink tea more often than coffee.",breakdown:[["저는","저 + 는","I + topic"],["커피보다","커피 + 보다","than coffee"],["차를","차 + 를","tea + object"],["더 자주 마셔요","더 + 자주 + 마시다","drink more often"]],grammarNote:"A보다 B를 더… compares two things: B is done or has a quality more than A."},
{image:"G008.jpg",sentence:"아직 안 먹었는데 조금 있다가 먹으려고 해요.",meaning:"I haven’t eaten yet, but I’m planning to eat in a little while.",breakdown:[["아직 안 먹었는데","안 + 먹다 + -었는데","I haven’t eaten yet, but / as background"],["조금 있다가","a little later","in a little while"],["먹으려고 해요","먹다 + -(으)려고 해요","am planning to eat"]],grammarNote:"안 negates the verb. -었는데 provides background or contrast. 조금 있다가 means ‘in a little while,’ and -(으)려고 해요 expresses intention."},
{image:"G009.jpg",sentence:"집에 가기 전에 필요한 것 좀 사야 해요.",meaning:"Before going home, I need to buy a few things I need.",breakdown:[["집에 가기 전에","가다 + -기 전에","before going home"],["필요한 것","필요하다 + -(으)ㄴ 것","things that are needed"],["좀","a few / some","softener; some"],["사야 해요","사다 + -아/어야 해요","have to / need to buy"]],grammarNote:"-기 전에 means ‘before doing.’ 것 turns a modifier into ‘thing(s).’ -아/어야 해요 expresses necessity or obligation."}
,
{image:"G010.jpg",sentence:"오늘 날씨가 생각보다 훨씬 좋네요.",meaning:"Oh, the weather is much nicer than I expected.",breakdown:[["오늘 날씨가", "오늘 + 날씨 + 가", "today’s weather (subject)"], ["생각보다", "생각 + 보다", "than expected"], ["훨씬 좋네요", "훨씬 + 좋다 + -네요", "much nicer; noticing with surprise"]],grammarNote:"-네요 conveys a fresh observation or realization. -보다 marks the standard of comparison; 훨씬 strengthens the difference."},
{image:"G011.jpg",sentence:"내일 시간 있으면 같이 점심 먹을까요?",meaning:"If you have time tomorrow, shall we have lunch together?",breakdown:[["내일", "tomorrow", "tomorrow"], ["시간 있으면", "있다 + -(으)면", "if you have time"], ["같이 점심", "together + lunch", "lunch together"], ["먹을까요?", "먹다 + -(으)ㄹ까요?", "shall we eat?"]],grammarNote:"-(으)면 introduces a condition. -(으)ㄹ까요? proposes an activity or seeks the listener’s opinion."},
{image:"G012.jpg",sentence:"지금 가는 중인데 조금 늦을 것 같아요.",meaning:"I’m on my way now, but I think I’ll be a little late.",breakdown:[["지금 가는 중인데", "가다 + -는 중이다 + -인데", "I am on my way now, but / as context"], ["조금", "a little", "a little"], ["늦을 것 같아요", "늦다 + -(으)ㄹ 것 같다", "I think I will be late"]],grammarNote:"-는 중이다 describes an action in progress. -인데 adds context or contrast. -(으)ㄹ 것 같아요 expresses a tentative prediction."},
{image:"G013.jpg",sentence:"어제 친구랑 갔던 식당이 정말 맛있더라고요.",meaning:"The restaurant I went to with my friend yesterday turned out to be really good.",breakdown:[["어제 친구랑", "yesterday + with a friend", "with my friend yesterday"], ["갔던 식당이", "가다 + -았/었던 + 식당 + 이", "the restaurant I had visited (subject)"], ["정말 맛있더라고요", "정말 + 맛있다 + -더라고요", "I discovered it was really good"]],grammarNote:"-았/었던 recalls a past experience modifying a noun. -더라고요 reports something the speaker personally noticed or experienced. Here 갔던 recalls the restaurant visit."},
{image:"G014.jpg",sentence:"집에 도착하면 바로 연락할게요.",meaning:"I’ll contact you as soon as I get home.",breakdown:[["집에 도착하면", "도착하다 + -(으)면", "when I arrive home"], ["바로", "right away", "immediately"], ["연락할게요", "연락하다 + -(으)ㄹ게요", "I’ll contact you (promise)"]],grammarNote:"-(으)면 can mean when for an expected event. -(으)ㄹ게요 expresses a speaker’s commitment, often considering the listener."},
{image:"G015.jpg",sentence:"요즘 일이 많아서 좀 정신없거든요.",meaning:"I’ve had a lot of work lately, so things have been a little hectic, you see.",breakdown:[["요즘", "these days", "lately"], ["일이 많아서", "많다 + -아서/어서", "because there is a lot of work"], ["좀 정신없거든요", "정신없다 + -거든요", "things are a bit hectic, you see"]],grammarNote:"-아서/어서 introduces a cause. -거든요 provides an explanation or background information, often clarifying the speaker’s situation."},
{image:"G016.jpg",sentence:"이거 한번 먹어 보세요. 생각보다 맛있어요.",meaning:"Please try this. It’s tastier than you might expect.",breakdown:[["이거 한번", "this + once", "this, just once / give it a try"], ["먹어 보세요", "먹다 + -어 보다 + -(으)세요", "please try eating it"], ["생각보다", "생각 + 보다", "than expected"], ["맛있어요", "맛있다", "it is delicious"]],grammarNote:"-아/어 보다 means to try doing something. -(으)세요 makes a polite request or suggestion. 생각보다 expresses comparison with expectations."},
{image:"G017.jpg",sentence:"지난주에 만난 사람 기억나죠?",meaning:"You remember the person we met last week, right?",breakdown:[["지난주에", "last week", "last week"], ["만난 사람", "만나다 + -(으)ㄴ + 사람", "the person (we) met"], ["기억나죠?", "기억나다 + -죠?", "you remember, right?"]],grammarNote:"-(으)ㄴ modifies a noun with a completed action. -죠? asks for confirmation of something the speaker expects the listener to know."},
{image:"G018.jpg",sentence:"아까 전화했는데 안 받으시던데요.",meaning:"I called earlier, but I noticed you weren’t answering.",breakdown:[["아까 전화했는데", "전화하다 + -았/었는데", "I called earlier, but"], ["안 받으시던데요", "안 + 받다 + -(으)시- + -던데요", "I noticed you weren’t answering (honorific)"]],grammarNote:"-았/었는데 sets up past context or contrast. 안 negates the verb; -(으)시- is honorific. -던데요 conveys a speaker’s recollected observation, often with a contrasting or explanatory nuance."},
{image:"G019.jpg",sentence:"아직 준비가 안 됐으면 천천히 하세요.",meaning:"If you’re not ready yet, take your time.",breakdown:[["아직", "yet", "yet / still"], ["준비가 안 됐으면", "준비가 되다 + 안 + -았/었으면", "if you are not ready"], ["천천히 하세요", "천천히 + 하다 + -(으)세요", "please take your time"]],grammarNote:"-(으)면 marks a condition. 준비가 안 되다 means not to be ready. -(으)세요 makes a polite suggestion or request."},
{"image": "G020.jpg", "sentence": "오늘은 생각보다 일이 일찍 끝났네요.", "meaning": "Oh, work finished earlier than I expected today.", "breakdown": [["오늘은", "오늘 + 은", "today (topic)"], ["생각보다", "생각 + 보다", "earlier than expected"], ["일이 일찍 끝났네요", "일 + 이 / 일찍 / 끝나다 + -았/었네요", "work finished early, I just realized"]], "grammarNote": "-보다 marks a comparison. -았/었네요 conveys a realization about a completed past event."},
{"image": "G021.jpg", "sentence": "주말에 특별한 계획 없으면 같이 놀러 갈래요?", "meaning": "If you don’t have any special plans this weekend, do you want to go hang out together?", "breakdown": [["주말에", "주말 + 에", "on the weekend"], ["특별한 계획 없으면", "특별하다 + -(으)ㄴ / 없다 + -(으)면", "if you have no special plans"], ["같이 놀러 갈래요?", "놀다 + -러 가다 / -(으)ㄹ래요?", "would you like to go hang out together?"]], "grammarNote": "-(으)면 introduces a condition. -러 가다 expresses going to do something, and -(으)ㄹ래요? makes an invitation."},
{"image": "G022.jpg", "sentence": "요즘 운동을 좀 하려고 하는데 시간이 없어요.", "meaning": "I’m trying to exercise a little these days, but I don’t have time.", "breakdown": [["요즘", "these days", "lately"], ["운동을 좀 하려고 하는데", "운동하다 + -(으)려고 하다 + -는데", "I am trying/planning to exercise a little, but"], ["시간이 없어요", "시간 + 이 / 없다", "I have no time"]], "grammarNote": "-(으)려고 하다 expresses intention. -는데 provides contrasting background or context."},
{"image": "G023.jpg", "sentence": "어제 너무 피곤해서 집에 오자마자 잤어요.", "meaning": "I was so tired yesterday that I fell asleep as soon as I got home.", "breakdown": [["어제 너무 피곤해서", "피곤하다 + -아서/어서", "because I was so tired yesterday"], ["집에 오자마자", "오다 + -자마자", "as soon as I got home"], ["잤어요", "자다 + -았/었어요", "I slept / fell asleep"]], "grammarNote": "-아서/어서 expresses cause. -자마자 means immediately after an action occurs."},
{"image": "G024.jpg", "sentence": "그 영화 재미있다고 하던데 벌써 봤어요?", "meaning": "I heard that movie is good. Have you seen it already?", "breakdown": [["그 영화", "that movie", "that movie"], ["재미있다고 하던데", "재미있다 + -다고 하다 + -던데", "I heard it is interesting, and / apparently"], ["벌써 봤어요?", "벌써 + 보다 + -았/었어요?", "have you already seen it?"]], "grammarNote": "-다고 하다 reports what someone said. -던데 recalls information previously heard or observed and sets up the follow-up question."},
{"image": "G025.jpg", "sentence": "제가 아까 보낸 사진 확인해 봤어요?", "meaning": "Did you check the photo I sent earlier?", "breakdown": [["제가 아까 보낸 사진", "보내다 + -(으)ㄴ + 사진", "the photo I sent earlier"], ["확인해 봤어요?", "확인하다 + -아/어 보다 + -았/었어요?", "did you try checking / have you checked?"]], "grammarNote": "-(으)ㄴ modifies a noun with a completed action. -아/어 보다 indicates trying or checking by doing an action."},
{"image": "G026.jpg", "sentence": "내일 비가 와도 약속대로 만날 거죠?", "meaning": "Even if it rains tomorrow, we’re still meeting as planned, right?", "breakdown": [["내일 비가 와도", "오다 + -아/어도", "even if it rains tomorrow"], ["약속대로", "약속 + 대로", "as agreed / as planned"], ["만날 거죠?", "만나다 + -(으)ㄹ 거죠?", "we will meet, right?"]], "grammarNote": "-아/어도 expresses concession: even if. -(으)ㄹ 거죠? seeks confirmation of an expected plan."},
{"image": "G027.jpg", "sentence": "이 근처에 괜찮은 식당이 있는지 알아요?", "meaning": "Do you know if there’s a decent restaurant nearby?", "breakdown": [["이 근처에", "이 + 근처 + 에", "near here"], ["괜찮은 식당이", "괜찮다 + -(으)ㄴ + 식당 + 이", "a decent restaurant (subject)"], ["있는지 알아요?", "있다 + -는지 + 알다", "do you know whether there is one?"]], "grammarNote": "-는지 embeds an indirect yes/no question with 있다. 괜찮은 is an adjective modifying 식당 using -(으)ㄴ, not -는."},
{"image": "G028.jpg", "sentence": "오늘은 밖에 나가기 싫어서 그냥 집에 있으려고요.", "meaning": "I don’t feel like going out today, so I’m just planning to stay home.", "breakdown": [["오늘은 밖에 나가기 싫어서", "나가다 + -기 싫다 + -아서/어서", "because I do not want to go out today"], ["그냥 집에", "그냥 + 집 + 에", "just at home"], ["있으려고요", "있다 + -(으)려고요", "I plan to stay"]], "grammarNote": "-기 싫다 means not wanting to do something. -아서/어서 gives the reason. -(으)려고요 is a conversational way to express intention."},
{"image": "G029.jpg", "sentence": "여기 자주 오시는 것 같은데 근처에 사세요?", "meaning": "It seems like you come here often. Do you live nearby?", "breakdown": [["여기 자주 오시는 것 같은데", "오다 + -(으)시- + -는 것 같다 + -는데", "it seems you come here often"], ["근처에", "근처 + 에", "nearby"], ["사세요?", "살다 + -(으)시- + -아요/어요?", "do you live here? (honorific)"]], "grammarNote": "-는 것 같다 conveys an impression. -(으)시- shows respect for the subject, and -세요? is a polite honorific question."},
{"image": "G030.jpg", "sentence": "오늘은 평소보다 좀 늦게 일어났어요.", "meaning": "I woke up a little later than usual today.", "breakdown": [["오늘은", "오늘 + 은", "today (topic)"], ["평소보다", "평소 + 보다", "than usual"], ["좀 늦게", "좀 + 늦다 + -게", "a little later"], ["일어났어요", "일어나다 + -았/었어요", "woke up (past tense)"]], "grammarNote": "-보다 marks a comparison; -았/었어요 describes a completed past event."},
{"image": "G031.jpg", "sentence": "지금 뭐 하고 있는지 궁금해서 연락했어요.", "meaning": "I was wondering what you’re doing right now, so I contacted you.", "breakdown": [["지금 뭐 하고 있는지", "뭐 + 하다 + -고 있다 + -는지", "what you are doing now (embedded question)"], ["궁금해서", "궁금하다 + -아서/어서", "because I was curious"], ["연락했어요", "연락하다 + -았/었어요", "I contacted you"]], "grammarNote": "-고 있는지 combines ongoing action with an embedded question. -아서/어서 connects the reason to the action."},
{"image": "G032.jpg", "sentence": "만약에 내일 시간이 없으면 주말에 만날까요?", "meaning": "If you don’t have time tomorrow, shall we meet this weekend?", "breakdown": [["만약에", "만약에", "if / supposing"], ["내일 시간이 없으면", "없다 + -(으)면", "if you have no time tomorrow"], ["주말에", "주말 + 에", "on the weekend"], ["만날까요?", "만나다 + -(으)ㄹ까요?", "shall we meet?"]], "grammarNote": "만약에 reinforces a hypothetical condition with -(으)면. -(으)ㄹ까요? offers a suggestion."},
{"image": "G033.jpg", "sentence": "친구가 추천해 준 식당에 가 봤는데 정말 맛있었어요.", "meaning": "I tried the restaurant my friend recommended, and the food was really good.", "breakdown": [["친구가 추천해 준 식당에", "추천하다 + -아/어 주다 + -(으)ㄴ + 식당", "to the restaurant a friend recommended (for me)"], ["가 봤는데", "가다 + -아/어 보다 + -았/었는데", "I tried going there, and"], ["정말 맛있었어요", "맛있다 + -았/었어요", "it was really delicious"]], "grammarNote": "-아/어 주다 indicates doing something for someone; -아/어 보다 means trying an action; -는데 supplies background or a transition."},
{"image": "G034.jpg", "sentence": "요즘 운동을 시작했는데 생각보다 재미있어요.", "meaning": "I started exercising recently, and it’s more fun than I expected.", "breakdown": [["요즘 운동을 시작했는데", "시작하다 + -았/었는데", "I started exercising recently, and"], ["생각보다", "생각 + 보다", "than I expected"], ["재미있어요", "재미있다 + -어요", "it is fun"]], "grammarNote": "-았/었는데 gives past background; -보다 expresses comparison."},
{"image": "G035.jpg", "sentence": "집에 가는 길에 커피 좀 사 갈게요.", "meaning": "I’ll pick up some coffee on my way home.", "breakdown": [["집에 가는 길에", "가다 + -는 길에", "on the way home"], ["커피 좀", "커피 + 좀", "some coffee"], ["사 갈게요", "사다 + -아/어 가다 + -(으)ㄹ게요", "I’ll buy it and take it along"]], "grammarNote": "-는 길에 means on the way. 사 가다 means buy and take along; -(으)ㄹ게요 expresses the speaker’s intention."},
{"image": "G036.jpg", "sentence": "오늘 해야 할 일이 아직 많이 남아 있어요.", "meaning": "I still have a lot of things left to do today.", "breakdown": [["오늘 해야 할 일", "하다 + -아/어야 하다 + -(으)ㄹ + 일", "work that needs to be done today"], ["아직 많이", "아직 + 많이", "still a lot"], ["남아 있어요", "남다 + -아/어 있다", "remains / is left"]], "grammarNote": "-아/어야 할 modifies a noun with an obligation. -아/어 있다 expresses a continuing resultant state."},
{"image": "G037.jpg", "sentence": "그 사람 어디서 본 적 있는 것 같아요.", "meaning": "I think I’ve seen that person somewhere before.", "breakdown": [["그 사람", "그 + 사람", "that person"], ["어디서", "어디 + 에서", "somewhere"], ["본 적 있는", "보다 + -(으)ㄴ 적이 있다", "have seen before (experience)"], ["것 같아요", "-(으)ㄴ 것 같다", "I think / it seems"]], "grammarNote": "- (으)ㄴ 적이 있다 describes past experience. 있는 것 같아요 expresses an uncertain impression about that experience."},
{"image": "G038.jpg", "sentence": "날씨가 추워졌으니까 따뜻하게 입으세요.", "meaning": "Since it’s gotten cold, please dress warmly.", "breakdown": [["날씨가 추워졌으니까", "춥다 + -아/어지다 + -(으)니까", "since the weather has gotten cold"], ["따뜻하게", "따뜻하다 + -게", "warmly"], ["입으세요", "입다 + -(으)세요", "please dress / put on clothes"]], "grammarNote": "-아/어지다 marks a change of state; -(으)니까 gives a reason; -게 makes an adverb; -(으)세요 is a polite request."},
{"image": "G039.jpg", "sentence": "벌써 시간이 이렇게 됐네요. 이제 가야겠어요.", "meaning": "Oh, it’s already gotten this late. I should get going now.", "breakdown": [["벌써 시간이 이렇게 됐네요", "되다 + -았/었네요", "oh, it has already gotten this late (realization)"], ["이제", "이제", "now"], ["가야겠어요", "가다 + -아/어야겠다", "I should go / I had better leave"]], "grammarNote": "-네요 expresses a new realization. -아/어야겠어요 expresses deciding that an action is necessary."},
{"image": "G040.jpg", "sentence": "보통 아침을 먹으면서 뉴스를 봐요.", "meaning": "I usually watch the news while eating breakfast.", "breakdown": [["보통", "보통", "usually"], ["아침을 먹으면서", "아침을 먹다 + -(으)면서", "while eating breakfast"], ["뉴스를 봐요", "뉴스 + 를 / 보다", "watch the news"]], "grammarNote": "-(으)면서 connects two actions happening at the same time, usually performed by the same subject."},
{"image": "G041.jpg", "sentence": "어제 집에 가는 동안 친구랑 통화했어요.", "meaning": "Yesterday, I talked on the phone with a friend while going home.", "breakdown": [["어제", "어제", "yesterday"], ["집에 가는 동안", "집에 가다 + -는 동안", "while going home"], ["친구랑", "친구 + 랑", "with a friend"], ["통화했어요", "통화하다 + -았/었어요", "talked on the phone (past)"]], "grammarNote": "-는 동안 indicates a period during which another action happens. -았/었어요 marks the past tense."},
{"image": "G042.jpg", "sentence": "시간 있을 때 같이 커피 마시러 갈까요?", "meaning": "Shall we go get coffee together when you have time?", "breakdown": [["시간 있을 때", "있다 + -(으)ㄹ 때", "when you have time"], ["같이", "같이", "together"], ["커피 마시러", "마시다 + -(으)러", "in order to drink coffee"], ["갈까요?", "가다 + -(으)ㄹ까요?", "shall we go?"]], "grammarNote": "-(으)ㄹ 때 means when. -(으)러 가다 expresses going somewhere to do something; -(으)ㄹ까요? suggests a shared activity."},
{"image": "G043.jpg", "sentence": "요즘 바빠서 친구들을 자주 못 만나고 있어요.", "meaning": "I've been busy lately, so I haven't been able to see my friends often.", "breakdown": [["요즘 바빠서", "바쁘다 + -아서/어서", "because I have been busy lately"], ["친구들을 자주", "친구들 + 을 / 자주", "friends / often"], ["못 만나고 있어요", "못 + 만나다 + -고 있다", "have not been able to meet (ongoing)"]], "grammarNote": "-아서/어서 explains the reason. 못 before a verb expresses inability. -고 있다 describes an ongoing situation."},
{"image": "G044.jpg", "sentence": "어제 산 옷을 입어 봤는데 생각보다 편하더라고요.", "meaning": "I tried on the clothes I bought yesterday, and they were more comfortable than I expected.", "breakdown": [["어제 산 옷을", "사다 → 산 + 옷 + 을", "the clothes bought yesterday (object)"], ["입어 봤는데", "입다 + -어 보다 + -았/었는데", "I tried wearing them, and"], ["생각보다", "생각 + 보다", "than expected"], ["편하더라고요", "편하다 + -더라고요", "I found they were comfortable"]], "grammarNote": "-(으)ㄴ modifies a noun with a completed action. -아/어 보다 means try doing. -더라고요 reports a firsthand discovery."},
{"image": "G045.jpg", "sentence": "주말에는 집에서 쉬거나 친구를 만날 거예요.", "meaning": "This weekend, I'll either relax at home or meet a friend.", "breakdown": [["주말에는", "주말 + 에 + 는", "on the weekend (topic)"], ["집에서 쉬거나", "집 + 에서 / 쉬다 + -거나", "relax at home or"], ["친구를 만날 거예요", "친구 + 를 / 만나다 + -(으)ㄹ 거예요", "will meet a friend"]], "grammarNote": "-거나 links alternative actions, meaning or. -(으)ㄹ 거예요 expresses a future plan or prediction."},
{"image": "G046.jpg", "sentence": "일이 끝날 때까지 여기서 기다려 주세요.", "meaning": "Please wait here until the work is finished.", "breakdown": [["일이 끝날 때까지", "끝나다 + -(으)ㄹ 때까지", "until the work is finished"], ["여기서", "여기 + 서", "here"], ["기다려 주세요", "기다리다 + -어 주세요", "please wait"]], "grammarNote": "-(으)ㄹ 때까지 marks the endpoint of an action or situation. -아/어 주세요 is a polite request."},
{"image": "G047.jpg", "sentence": "요리하는 동안 음악을 듣는 걸 좋아해요.", "meaning": "I like listening to music while cooking.", "breakdown": [["요리하는 동안", "요리하다 + -는 동안", "while cooking"], ["음악을 듣는 걸", "듣다 + -는 것 + 을 (걸)", "listening to music (nominalized object)"], ["좋아해요", "좋아하다", "like"]], "grammarNote": "-는 동안 describes an overlapping period. -는 것 nominalizes an action; -는 걸 좋아해요 means to like doing something (걸 is the contracted form of 것을)."},
{"image": "G048.jpg", "sentence": "오늘은 비 때문에 밖에 나가기 싫어요.", "meaning": "I don't want to go outside today because of the rain.", "breakdown": [["오늘은", "오늘 + 은", "today (topic)"], ["비 때문에", "비 + 때문에", "because of the rain"], ["밖에 나가기 싫어요", "나가다 + -기 싫다", "do not want to go outside"]], "grammarNote": "Noun + 때문에 means because of. Verb + -기 싫다 means not wanting to do an action."},
{"image": "G049.jpg", "sentence": "내일 날씨가 좋으면 같이 산책할래요?", "meaning": "If the weather is nice tomorrow, would you like to go for a walk together?", "breakdown": [["내일 날씨가 좋으면", "좋다 + -(으)면", "if the weather is nice tomorrow"], ["같이", "같이", "together"], ["산책할래요?", "산책하다 + -(으)ㄹ래요?", "would you like to take a walk?"]], "grammarNote": "-(으)면 introduces a condition. -(으)ㄹ래요? asks about willingness or makes an invitation."},
{"image": "G050.jpg", "sentence": "요즘 퇴근하고 나서 보통 뭐 해요?", "meaning": "What do you usually do after work these days?", "breakdown": [["요즘", "요즘", "these days"], ["퇴근하고 나서", "퇴근하다 + -고 나서", "after getting off work"], ["보통", "보통", "usually"], ["뭐 해요?", "뭐 + 하다 → 해요?", "what do you do?"]], "grammarNote": "-고 나서 indicates that the first action is completed before the next one. 뭐 해요? asks what someone does; 요즘 and 보통 establish a habitual meaning here."},
{"image": "G051.jpg", "sentence": "시간이 나면 새로운 카페에 가 보고 싶어요.", "meaning": "If I have some free time, I’d like to try visiting a new café.", "breakdown": [["시간이 나면", "시간이 나다 + -(으)면", "if I have free time"], ["새로운 카페에", "새롭다 → 새로운 / 카페 + 에", "to a new café"], ["가 보고 싶어요", "가다 + -아 보다 + -고 싶어요", "want to try going"]], "grammarNote": "-(으)면 introduces a condition. -아/어 보다 expresses trying or experiencing an action; -고 싶어요 expresses desire."},
{"image": "G052.jpg", "sentence": "친구를 기다리면서 근처 가게들을 구경했어요.", "meaning": "I looked around the nearby shops while waiting for my friend.", "breakdown": [["친구를 기다리면서", "친구 + 를 / 기다리다 + -(으)면서", "while waiting for a friend"], ["근처 가게들을", "근처 + 가게 + 들 + 을", "the nearby shops (object)"], ["구경했어요", "구경하다 + -았/었어요", "looked around / browsed (past)"]], "grammarNote": "-(으)면서 connects simultaneous actions, typically by the same subject. -았/었어요 marks the past."},
{"image": "G053.jpg", "sentence": "오늘은 할 일이 많아서 밖에 못 나갈 것 같아요.", "meaning": "I have a lot to do today, so I don’t think I’ll be able to go out.", "breakdown": [["오늘은", "오늘 + 은", "today (topic)"], ["할 일이 많아서", "하다 + -(으)ㄹ + 일 + 이 / 많다 + -아서", "because there is a lot to do"], ["밖에", "밖 + 에", "outside / to the outside"], ["못 나갈 것 같아요", "못 + 나가다 + -(으)ㄹ 것 같다", "I think I will be unable to go out"]], "grammarNote": "-(으)ㄹ modifies 일 as work to be done. -아서/어서 links a reason to a result. 못 expresses inability; -(으)ㄹ 것 같아요 expresses an uncertain prediction. 밖에 here means outside, not the limiting particle meaning only."},
{"image": "G054.jpg", "sentence": "그 식당은 가격도 괜찮고 음식도 맛있더라고요.", "meaning": "That restaurant had reasonable prices, and the food was delicious, too.", "breakdown": [["그 식당은", "그 + 식당 + 은", "that restaurant (topic)"], ["가격도 괜찮고", "가격 + 도 / 괜찮다 + -고", "the prices were reasonable, and"], ["음식도 맛있더라고요", "음식 + 도 / 맛있다 + -더라고요", "I found the food was delicious too"]], "grammarNote": "Repeated 도 adds both qualities. -고 links descriptions. -더라고요 reports something the speaker personally observed or discovered."},
{"image": "G055.jpg", "sentence": "주말에 시간이 되면 같이 영화 보러 갈래요?", "meaning": "If you have time this weekend, would you like to go see a movie together?", "breakdown": [["주말에", "주말 + 에", "on the weekend"], ["시간이 되면", "시간이 되다 + -(으)면", "if you have time / if your schedule allows"], ["같이 영화 보러", "같이 / 영화 / 보다 + -(으)러", "together, in order to see a movie"], ["갈래요?", "가다 + -(으)ㄹ래요?", "would you like to go?"]], "grammarNote": "-(으)면 introduces a condition. -(으)러 가다 expresses going somewhere for a purpose. -(으)ㄹ래요? asks about willingness and can form an invitation."},
{"image": "G056.jpg", "sentence": "요즘 일찍 자려고 노력하고 있어요.", "meaning": "I’ve been trying to go to bed early these days.", "breakdown": [["요즘", "요즘", "these days"], ["일찍 자려고", "일찍 / 자다 + -(으)려고", "with the intention of going to bed early"], ["노력하고 있어요", "노력하다 + -고 있다", "am making an effort / have been trying"]], "grammarNote": "-(으)려고 expresses intention or purpose. Here it combines with 노력하다 (to make an effort), rather than 하다 alone. -고 있다 describes an ongoing effort."},
{"image": "G057.jpg", "sentence": "비가 그치면 바로 나갈게요.", "meaning": "I’ll go out as soon as the rain stops.", "breakdown": [["비가 그치면", "비 + 가 / 그치다 + -(으)면", "when the rain stops"], ["바로", "바로", "right away"], ["나갈게요", "나가다 + -(으)ㄹ게요", "I will go out"]], "grammarNote": "-(으)면 introduces a condition or when-clause. 바로 conveys immediacy. -(으)ㄹ게요 expresses the speaker’s intention, decision, or promise directed toward the listener."},
{"image": "G058.jpg", "sentence": "한국어를 더 잘하려면 매일 연습해야 해요.", "meaning": "If I want to get better at Korean, I have to practice every day.", "breakdown": [["한국어를", "한국어 + 를", "Korean (object)"], ["더 잘하려면", "더 / 잘하다 + -(으)려면", "if I want to do better"], ["매일", "매일", "every day"], ["연습해야 해요", "연습하다 + -아/어야 하다", "have to practice"]], "grammarNote": "-(으)려면 expresses a condition tied to an intended goal. -아/어야 하다 expresses necessity or obligation."},
{"image": "G059.jpg", "sentence": "처음에는 어려웠는데 하다 보니까 점점 익숙해졌어요.", "meaning": "It was difficult at first, but as I kept doing it, I gradually got used to it.", "breakdown": [["처음에는", "처음 + 에 + 는", "at first (contrastive topic)"], ["어려웠는데", "어렵다 + -았/었는데", "it was difficult, but"], ["하다 보니까", "하다 + -다 보니까", "as I kept doing it"], ["점점 익숙해졌어요", "점점 / 익숙하다 + -아/어지다 + -았/었어요", "gradually became accustomed to it"]], "grammarNote": "-았/었는데 gives past background or contrast. -다 보니까 describes a realization or result arising through continued action. -아/어지다 marks a change of state; 익숙하다 becomes 익숙해졌어요 in the past."},
{"image": "G060.jpg", "sentence": "이번 주에는 일이 많지만 다음 주에는 좀 쉴 수 있을 것 같아요.", "meaning": "I have a lot of work this week, but I think I’ll be able to rest a little next week.", "breakdown": [["이번 주에는", "이번 주 + 에는", "this week"], ["일이 많지만", "일 + 이 + 많다 + -지만", "there is a lot of work, but"], ["다음 주에는", "다음 주 + 에는", "next week"], ["좀 쉴 수 있을 것 같아요", "좀 + 쉬다 + -(으)ㄹ 수 있다 + -(으)ㄹ 것 같다", "I think I’ll be able to rest a little"]], "grammarNote": "-지만 expresses contrast. -(으)ㄹ 수 있다 expresses ability or possibility. -(으)ㄹ 것 같아요 expresses an expectation or prediction."},
{"image": "G061.jpg", "sentence": "어제 부모님이랑 저녁을 먹기로 했는데 못 갔어요.", "meaning": "I had planned to have dinner with my parents yesterday, but I couldn’t go.", "breakdown": [["어제", "yesterday", "yesterday"], ["부모님이랑", "부모님 + 이랑", "with my parents"], ["저녁을 먹기로 했는데", "저녁 + 을 + 먹다 + -기로 하다 + -았/었는데", "had arranged to eat dinner, but"], ["못 갔어요", "못 + 가다 + -았/었어요", "couldn’t go"]], "grammarNote": "-(이)랑 means with. -기로 했다 expresses a decision or arrangement. -았/었는데 gives past context or contrast. 못 before a verb indicates inability."},
{"image": "G062.jpg", "sentence": "여기서 사진을 찍어도 돼요?", "meaning": "Is it okay to take pictures here?", "breakdown": [["여기서", "여기 + 에서", "here / at this place"], ["사진을", "사진 + 을", "pictures + object"], ["찍어도 돼요?", "찍다 + -아/어도 되다", "is it okay to take?"]], "grammarNote": "-아/어도 돼요? asks whether an action is permitted or acceptable."},
{"image": "G063.jpg", "sentence": "오늘은 시간이 한 시간밖에 없어요.", "meaning": "I only have one hour today.", "breakdown": [["오늘은", "오늘 + 은", "today + topic"], ["시간이", "시간 + 이", "time + subject"], ["한 시간밖에", "한 + 시간 + 밖에", "only one hour"], ["없어요", "없다 → 없어요", "there isn’t / I don’t have"]], "grammarNote": "밖에 must be followed by a negative expression, such as 없어요. It means only or no more than. 한 is the native Korean number used before a counter."},
{"image": "G064.jpg", "sentence": "요즘 날씨가 춥잖아요. 그래서 집에 있는 시간이 많아졌어요.", "meaning": "You know how cold it’s been lately. So I’ve been spending more time at home.", "breakdown": [["요즘 날씨가", "요즘 + 날씨 + 가", "the weather these days"], ["춥잖아요", "춥다 + -잖아요", "you know it’s cold"], ["그래서", "so / therefore", "so"], ["집에 있는 시간이", "집에 + 있다 + -는 + 시간 + 이", "the time spent at home"], ["많아졌어요", "많다 + -아/어지다 + -았/었어요", "has increased"]], "grammarNote": "-잖아요 invokes shared knowledge or reminds the listener of something. 그래서 links a result to a cause. -아/어지다 expresses a change of state."},
{"image": "G065.jpg", "sentence": "다음 주부터 새로운 일을 시작하게 됐어요.", "meaning": "I’ll be starting a new job next week.", "breakdown": [["다음 주부터", "다음 주 + 부터", "starting next week"], ["새로운 일을", "새롭다 → 새로운 + 일 + 을", "a new job / new work"], ["시작하게 됐어요", "시작하다 + -게 되다 + -았/었어요", "have come to be starting / it’s been arranged"]], "grammarNote": "부터 marks a starting point. -게 되다 expresses a change or outcome resulting from circumstances. The past form 됐어요 describes an arrangement or outcome already established, even if the action is in the future."},
{"image": "G066.jpg", "sentence": "저녁 먹기 전에 잠깐 장을 보고 올게요.", "meaning": "I’ll quickly go grocery shopping and come back before dinner.", "breakdown": [["저녁 먹기 전에", "저녁 + 먹다 + -기 전에", "before eating dinner"], ["잠깐", "briefly / for a moment", "quickly / for a short while"], ["장을 보고", "장을 보다 + -고", "do the grocery shopping and"], ["올게요", "오다 + -(으)ㄹ게요", "I’ll come back"]], "grammarNote": "-기 전에 means before doing an action. -고 오다 means to do something and come back. -(으)ㄹ게요 expresses the speaker’s intention or promise. 장을 보다 is a common expression for grocery shopping."},
{"image": "G067.jpg", "sentence": "어제는 피곤했는데 푹 자고 나니까 훨씬 괜찮아졌어요.", "meaning": "I was tired yesterday, but after getting a good night’s sleep, I felt much better.", "breakdown": [["어제는 피곤했는데", "어제 + 는 + 피곤하다 + -았/었는데", "I was tired yesterday, but"], ["푹 자고 나니까", "푹 + 자다 + -고 나니까", "after sleeping soundly"], ["훨씬", "much / far", "much"], ["괜찮아졌어요", "괜찮다 + -아/어지다 + -았/었어요", "I felt better / became okay"]], "grammarNote": "-았/었는데 gives past context or contrast. -고 나니까 introduces a result noticed after completing an action. -아/어지다 expresses a change of state."},
{"image": "G068.jpg", "sentence": "내일 만날 장소를 아직 안 정했어요. 어디가 좋을까요?", "meaning": "We haven’t decided where to meet tomorrow yet. Where would be good?", "breakdown": [["내일 만날 장소를", "내일 + 만나다 + -(으)ㄹ + 장소 + 를", "the place to meet tomorrow"], ["아직 안 정했어요", "아직 + 안 + 정하다 + -았/었어요", "haven’t decided yet"], ["어디가", "어디 + 가", "which place"], ["좋을까요?", "좋다 + -(으)ㄹ까요?", "would be good?"]], "grammarNote": "-(으)ㄹ modifies a noun with a future or intended action. 안 negates a verb. -(으)ㄹ까요? can seek the listener’s opinion or suggestion."},
{"image": "G069.jpg", "sentence": "주말에는 아무 데도 안 가고 집에서 쉬기만 했어요.", "meaning": "I didn’t go anywhere over the weekend and just rested at home.", "breakdown": [["주말에는", "주말 + 에는", "over the weekend"], ["아무 데도 안 가고", "아무 데 + 도 + 안 + 가다 + -고", "didn’t go anywhere, and"], ["집에서", "집 + 에서", "at home"], ["쉬기만 했어요", "쉬다 + -기만 하다 + -았/었어요", "only rested"]], "grammarNote": "아무 데도 with a negative verb means nowhere / not anywhere. -고 connects actions or clauses. -기만 하다 means only do an action."},
{"image": "G070.jpg", "sentence": "오늘은 별로 바쁘지 않아서 일찍 집에 갈 수 있어요.", "meaning": "I’m not particularly busy today, so I can go home early.", "breakdown": [["오늘은", "오늘 + 은", "today + topic"], ["별로 바쁘지 않아서", "별로 + 바쁘다 + -지 않다 + -아서/어서", "because I am not particularly busy"], ["일찍 집에", "일찍 + 집 + 에", "home early"], ["갈 수 있어요", "가다 + -(으)ㄹ 수 있다", "can go"]], "grammarNote": "별로 is commonly used with a negative expression and means not particularly / not very. -지 않다 negates a verb or adjective. -아서/어서 links a reason to a result. -(으)ㄹ 수 있다 expresses ability or possibility."},
{"image": "G071.jpg", "sentence": "지난주에 새로 생긴 카페에 가 본 적 있어요?", "meaning": "Have you ever been to the café that opened last week?", "breakdown": [["지난주에", "지난주 + 에", "last week"], ["새로 생긴 카페에", "새로 + 생기다 + -(으)ㄴ + 카페 + 에", "to the café that newly opened"], ["가 본 적 있어요?", "가다 + -아/어 보다 + -(으)ㄴ 적 (이) 있다", "have you ever been there?"]], "grammarNote": "-(으)ㄴ modifies a noun with a past or completed action. -아/어 본 적이 있다 expresses prior experience; the subject particle 이 is commonly omitted in conversation."},
{"image": "G072.jpg", "sentence": "이번 주말에는 가족이랑 시간을 보내려고 해요.", "meaning": "I’m planning to spend time with my family this weekend.", "breakdown": [["이번 주말에는", "이번 + 주말 + 에는", "this weekend"], ["가족이랑", "가족 + 이랑", "with my family"], ["시간을", "시간 + 을", "time + object"], ["보내려고 해요", "보내다 + -(으)려고 하다", "am planning to spend"]], "grammarNote": "-(이)랑 is a conversational particle meaning with. -(으)려고 해요 expresses an intention or plan. 시간을 보내다 means to spend time."},
{"image": "G073.jpg", "sentence": "저는 밖에서 먹는 것보다 집에서 요리하는 게 더 좋아요.", "meaning": "I prefer cooking at home to eating out.", "breakdown": [["저는", "저 + 는", "I + topic"], ["밖에서 먹는 것보다", "밖에서 + 먹다 + -는 것 + 보다", "rather than eating out"], ["집에서 요리하는 게", "집에서 + 요리하다 + -는 것이 → -는 게", "cooking at home"], ["더 좋아요", "더 + 좋다", "is better / I prefer"]], "grammarNote": "-는 것 turns an action into a noun-like expression. A보다 B가 더… compares B with A. -는 게 is the conversational contraction of -는 것이."},
{"image": "G074.jpg", "sentence": "아직 시간이 좀 남았는데 커피 한잔할까요?", "meaning": "We still have some time left. Shall we have a cup of coffee?", "breakdown": [["아직 시간이 좀", "아직 + 시간 + 이 + 좀", "still some time"], ["남았는데", "남다 + -았/었는데", "is left, so / as background"], ["커피 한잔할까요?", "커피 + 한잔하다 + -(으)ㄹ까요?", "shall we have a cup of coffee?"]], "grammarNote": "-았/었는데 presents background or context for the next clause; 남았는데 can refer to the resulting state of time remaining. -(으)ㄹ까요? proposes a shared action."},
{"image": "G075.jpg", "sentence": "무슨 일 있나요? 오늘 좀 피곤해 보여요.", "meaning": "Is something going on? You look a little tired today.", "breakdown": [["무슨 일", "무슨 + 일", "what matter / something going on"], ["있나요?", "있다 + -나요?", "is there something?"], ["오늘 좀", "오늘 + 좀", "a little today"], ["피곤해 보여요", "피곤하다 + -아/어 보이다", "look tired"]], "grammarNote": "-나요? is a softer conversational question ending. -아/어 보이다 describes how someone or something appears based on observation."},
{"image": "G076.jpg", "sentence": "다음 주에 여행을 가기로 해서 요즘 준비하고 있어요.", "meaning": "I’ve decided to go on a trip next week, so I’ve been getting ready lately.", "breakdown": [["다음 주에", "다음 주 + 에", "next week"], ["여행을 가기로 해서", "여행 + 을 + 가다 + -기로 하다 + -아서/어서", "because I decided to go on a trip"], ["요즘", "lately / these days", "lately"], ["준비하고 있어요", "준비하다 + -고 있다", "am getting ready"]], "grammarNote": "-기로 하다 expresses a decision or arrangement. -아서/어서 gives the reason. -고 있다 describes an ongoing action or situation."},
{"image": "G077.jpg", "sentence": "아무리 바빠도 아침은 꼭 먹으려고 해요.", "meaning": "No matter how busy I am, I try to make sure I eat breakfast.", "breakdown": [["아무리 바빠도", "아무리 + 바쁘다 + -아/어도", "no matter how busy"], ["아침은", "아침 + 은", "breakfast + topic"], ["꼭", "definitely / without fail", "make sure"], ["먹으려고 해요", "먹다 + -(으)려고 하다", "try / intend to eat"]], "grammarNote": "아무리 … -아/어도 means no matter how, or however much. 꼭 emphasizes doing something without fail. -(으)려고 하다 expresses an intention or effort."},
{"image": "G078.jpg", "sentence": "어제 친구랑 이야기하다가 시간 가는 줄도 몰랐어요.", "meaning": "Yesterday, I was talking with a friend and didn’t even notice the time passing.", "breakdown": [["어제 친구랑", "어제 + 친구 + 랑", "yesterday with a friend"], ["이야기하다가", "이야기하다 + -다가", "while talking"], ["시간 가는 줄도", "시간 + 가다 + -는 줄 + 도", "even that time was passing"], ["몰랐어요", "모르다 + -았/었어요", "didn’t know / notice"]], "grammarNote": "-다가 links an ongoing action with a subsequent event or situation. -는 줄 모르다 means to be unaware that something is happening. 도 adds the emphasis even."},
{"image": "G079.jpg", "sentence": "무리하지 마세요. 아직 몸이 완전히 회복되지 않았잖아요.", "meaning": "Don’t overexert yourself. You haven’t fully recovered yet, you know.", "breakdown": [["무리하지 마세요", "무리하다 + -지 마세요", "please don’t overexert yourself"], ["아직 몸이", "아직 + 몸 + 이", "your body still"], ["완전히", "completely / fully", "fully"], ["회복되지 않았잖아요", "회복되다 + -지 않다 + -았/었잖아요", "hasn’t recovered, you know"]], "grammarNote": "-지 마세요 politely asks someone not to do something. -지 않다 negates a verb or adjective. -잖아요 reminds the listener of a known or shared fact."}
];

// V12.3.0: six curated listening distractors per Grammar image ID.
// Existing three variants retained, then three additional close contrasts.
const GRAMMAR_LISTENING_DISTRACTORS = {
  "G000.jpg": [
    "오늘따라 좀 피곤해서 집에서 쉬려고 해요.",
    "오늘은 좀 피곤해서 집에서 쉬어야 해요.",
    "오늘따라 좀 피곤해서 집에서 쉬어야 해요.",
    "오늘은 좀 피곤해서 방에서 쉬려고 해요.",
    "오늘따라 좀 피곤해서 방에서 쉬려고 해요.",
    "오늘은 좀 피곤해서 방에서 쉬어야 해요."
  ],
  "G001.jpg": [
    "친구를 만나러 가는데 같이 갈래요?",
    "지금 친구를 만나러 가는데 같이 갈까요?",
    "친구를 만나러 가는데 같이 갈까요?",
    "지금 동생을 만나러 가는데 같이 갈래요?",
    "동생을 만나러 가는데 같이 갈래요?",
    "지금 동생을 만나러 가는데 같이 갈까요?"
  ],
  "G002.jpg": [
    "지난주에 산 옷이 생각보다 좀 커요.",
    "어제 산 옷이 생각보다 많이 커요.",
    "지난주에 산 옷이 생각보다 많이 커요.",
    "어제 산 옷이 생각보다 좀 작아요.",
    "지난주에 산 옷이 생각보다 좀 작아요.",
    "어제 산 옷이 생각보다 많이 작아요."
  ],
  "G003.jpg": [
    "일이 끝나고 나서 동료랑 저녁을 먹었어요.",
    "일이 끝나고 나서 친구랑 저녁을 먹었거든요.",
    "일이 끝나고 나서 동료랑 저녁을 먹었거든요.",
    "일이 끝나고 나서 친구랑 점심을 먹었어요.",
    "일이 끝나고 나서 동료랑 점심을 먹었어요.",
    "일이 끝나고 나서 친구랑 점심을 먹었거든요."
  ],
  "G004.jpg": [
    "오늘은 비가 올 것 같아서 집에 있을 거예요.",
    "내일 비가 올 것 같아서 집에 머물 거예요.",
    "오늘은 비가 올 것 같아서 집에 머물 거예요.",
    "내일 눈이 올 것 같아서 집에 있을 거예요.",
    "오늘은 눈이 올 것 같아서 집에 있을 거예요.",
    "내일 눈이 올 것 같아서 집에 머물 거예요."
  ],
  "G005.jpg": [
    "최근에 제가 자주 가는 가게가 있어요.",
    "요즘 제가 가끔 가는 가게가 있어요.",
    "최근에 제가 가끔 가는 가게가 있어요.",
    "요즘 제가 자주 가는 카페가 있어요.",
    "최근에 제가 자주 가는 카페가 있어요.",
    "요즘 제가 가끔 가는 카페가 있어요."
  ],
  "G006.jpg": [
    "여유 있을 때 보통 뭐 해요?",
    "시간 있을 때 뭐 해요?",
    "여유 있을 때 뭐 해요?",
    "시간 있을 때 보통 뭐 먹어요?",
    "여유 있을 때 보통 뭐 먹어요?",
    "시간 있을 때 뭐 먹어요?"
  ],
  "G007.jpg": [
    "요즘은 커피보다 차를 더 자주 마셔요.",
    "저는 커피보다 차를 훨씬 더 자주 마셔요.",
    "요즘은 커피보다 차를 훨씬 더 자주 마셔요.",
    "저는 커피보다 물을 더 자주 마셔요.",
    "요즘은 커피보다 물을 더 자주 마셔요.",
    "저는 커피보다 물을 훨씬 더 자주 마셔요."
  ],
  "G008.jpg": [
    "점심은 안 먹었는데 조금 있다가 먹으려고 해요.",
    "아직 안 먹었는데 한참 있다가 먹으려고 해요.",
    "점심은 안 먹었는데 한참 있다가 먹으려고 해요.",
    "아직 안 먹었는데 조금 있다가 먹어야 해요.",
    "점심은 안 먹었는데 조금 있다가 먹어야 해요.",
    "아직 안 먹었는데 한참 있다가 먹어야 해요."
  ],
  "G009.jpg": [
    "집에 가기 전에 부족한 것 좀 사야 해요.",
    "집에 가기 전에 필요한 것 미리 사야 해요.",
    "집에 가기 전에 부족한 것 미리 사야 해요.",
    "회사에 가기 전에 필요한 것 좀 사야 해요.",
    "회사에 가기 전에 부족한 것 좀 사야 해요.",
    "회사에 가기 전에 필요한 것 미리 사야 해요."
  ],
  "G010.jpg": [
    "요즘 날씨가 생각보다 훨씬 좋네요.",
    "오늘 날씨가 생각보다 정말 좋네요.",
    "요즘 날씨가 생각보다 정말 좋네요.",
    "오늘 날씨가 생각보다 훨씬 춥네요.",
    "요즘 날씨가 생각보다 훨씬 춥네요.",
    "오늘 날씨가 생각보다 정말 춥네요."
  ],
  "G011.jpg": [
    "내일 시간 있으면 밖에서 점심 먹을까요?",
    "내일 시간 있으면 같이 점심 먹을래요?",
    "내일 시간 있으면 밖에서 점심 먹을래요?",
    "내일 시간 있으면 같이 저녁 먹을까요?",
    "내일 시간 있으면 밖에서 저녁 먹을까요?",
    "내일 시간 있으면 같이 저녁 먹을래요?"
  ],
  "G012.jpg": [
    "아직 가는 중인데 조금 늦을 것 같아요.",
    "지금 가는 중인데 많이 늦을 것 같아요.",
    "아직 가는 중인데 많이 늦을 것 같아요.",
    "지금 가는 중인데 조금 걸릴 것 같아요.",
    "아직 가는 중인데 조금 걸릴 것 같아요.",
    "지금 가는 중인데 많이 걸릴 것 같아요."
  ],
  "G013.jpg": [
    "지난주에 친구랑 갔던 식당이 정말 맛있더라고요.",
    "어제 친구랑 갔던 식당이 맛있더라고요.",
    "지난주에 친구랑 갔던 식당이 맛있더라고요.",
    "어제 가족이랑 갔던 식당이 정말 맛있더라고요.",
    "지난주에 가족이랑 갔던 식당이 정말 맛있더라고요.",
    "어제 가족이랑 갔던 식당이 맛있더라고요."
  ],
  "G014.jpg": [
    "집에 도착하면 다시 연락할게요.",
    "집에 도착하면 바로 전화할게요.",
    "집에 도착하면 다시 전화할게요.",
    "회사에 도착하면 바로 연락할게요.",
    "회사에 도착하면 다시 연락할게요.",
    "회사에 도착하면 바로 전화할게요."
  ],
  "G015.jpg": [
    "최근에 일이 많아서 좀 정신없거든요.",
    "요즘 일이 많아서 너무 정신없거든요.",
    "최근에 일이 많아서 너무 정신없거든요.",
    "요즘 약속이 많아서 좀 정신없거든요.",
    "최근에 약속이 많아서 좀 정신없거든요.",
    "요즘 약속이 많아서 너무 정신없거든요."
  ],
  "G016.jpg": [
    "이거 먼저 먹어 보세요. 생각보다 맛있어요.",
    "이거 한번 먹어 보세요. 생각보다 맛있더라고요.",
    "이거 먼저 먹어 보세요. 생각보다 맛있더라고요.",
    "이거 한번 마셔 보세요. 생각보다 맛있어요.",
    "이거 먼저 마셔 보세요. 생각보다 맛있어요.",
    "이거 한번 마셔 보세요. 생각보다 맛있더라고요."
  ],
  "G017.jpg": [
    "저번에 만난 사람 기억나죠?",
    "지난주에 만난 사람 기억하세요?",
    "저번에 만난 사람 기억하세요?",
    "지난주에 본 사람 기억나죠?",
    "저번에 본 사람 기억나죠?",
    "지난주에 본 사람 기억하세요?"
  ],
  "G018.jpg": [
    "어제 전화했는데 안 받으시던데요.",
    "아까 전화했는데 안 받으셨어요.",
    "어제 전화했는데 안 받으셨어요.",
    "아까 연락했는데 안 받으시던데요.",
    "어제 연락했는데 안 받으시던데요.",
    "아까 연락했는데 안 받으셨어요."
  ],
  "G019.jpg": [
    "지금 준비가 안 됐으면 천천히 하세요.",
    "아직 준비가 안 됐으면 편하게 하세요.",
    "지금 준비가 안 됐으면 편하게 하세요.",
    "아직 정리가 안 됐으면 천천히 하세요.",
    "지금 정리가 안 됐으면 천천히 하세요.",
    "아직 정리가 안 됐으면 편하게 하세요."
  ],
  "G020.jpg": [
    "오늘따라 생각보다 일이 일찍 끝났네요.",
    "오늘은 생각보다 일이 일찍 끝났거든요.",
    "오늘따라 생각보다 일이 일찍 끝났거든요.",
    "오늘은 생각보다 수업이 일찍 끝났네요.",
    "오늘따라 생각보다 수업이 일찍 끝났네요.",
    "오늘은 생각보다 수업이 일찍 끝났거든요."
  ],
  "G021.jpg": [
    "주말에 다른 계획 없으면 같이 놀러 갈래요?",
    "주말에 특별한 계획 없으면 같이 놀러 갈까요?",
    "주말에 다른 계획 없으면 같이 놀러 갈까요?",
    "주말에 특별한 계획 없으면 같이 쇼핑하러 갈래요?",
    "주말에 다른 계획 없으면 같이 쇼핑하러 갈래요?",
    "주말에 특별한 계획 없으면 같이 쇼핑하러 갈까요?"
  ],
  "G022.jpg": [
    "최근에 운동을 좀 하려고 하는데 시간이 없어요.",
    "요즘 운동을 다시 하려고 하는데 시간이 없어요.",
    "최근에 운동을 다시 하려고 하는데 시간이 없어요.",
    "요즘 공부를 좀 하려고 하는데 시간이 없어요.",
    "최근에 공부를 좀 하려고 하는데 시간이 없어요.",
    "요즘 공부를 다시 하려고 하는데 시간이 없어요."
  ],
  "G023.jpg": [
    "지난밤에 너무 피곤해서 집에 오자마자 잤어요.",
    "어제 너무 피곤해서 집에 오자마자 잠들었어요.",
    "지난밤에 너무 피곤해서 집에 오자마자 잠들었어요.",
    "어제 정말 피곤해서 집에 오자마자 잤어요.",
    "지난밤에 정말 피곤해서 집에 오자마자 잤어요.",
    "어제 정말 피곤해서 집에 오자마자 잠들었어요."
  ],
  "G024.jpg": [
    "그 영화 괜찮다고 하던데 벌써 봤어요?",
    "그 영화 재미있다고 하던데 직접 봤어요?",
    "그 영화 괜찮다고 하던데 직접 봤어요?",
    "그 드라마 재미있다고 하던데 벌써 봤어요?",
    "그 드라마 괜찮다고 하던데 벌써 봤어요?",
    "그 드라마 재미있다고 하던데 직접 봤어요?"
  ],
  "G025.jpg": [
    "제가 어제 보낸 사진 확인해 봤어요?",
    "제가 아까 보낸 사진 자세히 확인해 봤어요?",
    "제가 어제 보낸 사진 자세히 확인해 봤어요?",
    "제가 아까 보낸 영상 확인해 봤어요?",
    "제가 어제 보낸 영상 확인해 봤어요?",
    "제가 아까 보낸 영상 자세히 확인해 봤어요?"
  ],
  "G026.jpg": [
    "내일 비가 와도 평소처럼 만날 거죠?",
    "내일 비가 와도 약속대로 만날 거예요?",
    "내일 비가 와도 평소처럼 만날 거예요?",
    "내일 눈이 와도 약속대로 만날 거죠?",
    "내일 눈이 와도 평소처럼 만날 거죠?",
    "내일 눈이 와도 약속대로 만날 거예요?"
  ],
  "G027.jpg": [
    "이 근처에 유명한 식당이 있는지 알아요?",
    "이 근처에 괜찮은 식당이 많은지 알아요?",
    "이 근처에 유명한 식당이 많은지 알아요?",
    "이 근처에 괜찮은 카페가 있는지 알아요?",
    "이 근처에 유명한 카페가 있는지 알아요?",
    "이 근처에 괜찮은 카페가 많은지 알아요?"
  ],
  "G028.jpg": [
    "오늘따라 밖에 나가기 싫어서 그냥 집에 있으려고요.",
    "오늘은 밖에 나가기 싫어서 집에 있으려고요.",
    "오늘따라 밖에 나가기 싫어서 집에 있으려고요.",
    "오늘은 밖에 나가기 싫어서 그냥 숙소에 있으려고요.",
    "오늘따라 밖에 나가기 싫어서 그냥 숙소에 있으려고요.",
    "오늘은 밖에 나가기 싫어서 숙소에 있으려고요."
  ],
  "G029.jpg": [
    "여기 가끔 오시는 것 같은데 근처에 사세요?",
    "여기 자주 오시는 것 같은데 이쪽에 사세요?",
    "여기 가끔 오시는 것 같은데 이쪽에 사세요?",
    "여기 자주 들르시는 것 같은데 근처에 사세요?",
    "여기 가끔 들르시는 것 같은데 근처에 사세요?",
    "여기 자주 들르시는 것 같은데 이쪽에 사세요?"
  ],
  "G030.jpg": [
    "오늘따라 평소보다 좀 늦게 일어났어요.",
    "오늘은 평소보다 많이 늦게 일어났어요.",
    "오늘따라 평소보다 많이 늦게 일어났어요.",
    "오늘은 어제보다 좀 늦게 일어났어요.",
    "오늘따라 어제보다 좀 늦게 일어났어요.",
    "오늘은 어제보다 많이 늦게 일어났어요."
  ],
  "G031.jpg": [
    "요즘 뭐 하고 있는지 궁금해서 연락했어요.",
    "지금 뭐 하고 있는지 궁금해서 전화했어요.",
    "요즘 뭐 하고 있는지 궁금해서 전화했어요.",
    "지금 뭐 하고 있는지 걱정돼서 연락했어요.",
    "요즘 뭐 하고 있는지 걱정돼서 연락했어요.",
    "지금 뭐 하고 있는지 걱정돼서 전화했어요."
  ],
  "G032.jpg": [
    "내일 시간이 없으면 주말에 만날까요?",
    "만약에 내일 시간이 없으면 주말에 만날래요?",
    "내일 시간이 없으면 주말에 만날래요?",
    "만약에 내일 시간이 없으면 모레 만날까요?",
    "내일 시간이 없으면 모레 만날까요?",
    "만약에 내일 시간이 없으면 모레 만날래요?"
  ],
  "G033.jpg": [
    "동료가 추천해 준 식당에 가 봤는데 정말 맛있었어요.",
    "친구가 추천해 준 식당에 가 봤는데 꽤 맛있었어요.",
    "동료가 추천해 준 식당에 가 봤는데 꽤 맛있었어요.",
    "친구가 추천해 준 식당에 가 보니까 정말 맛있었어요.",
    "동료가 추천해 준 식당에 가 보니까 정말 맛있었어요.",
    "친구가 추천해 준 식당에 가 보니까 꽤 맛있었어요."
  ],
  "G034.jpg": [
    "요즘 운동을 다시 시작했는데 생각보다 재미있어요.",
    "요즘 운동을 시작했는데 생각보다 재미있더라고요.",
    "요즘 운동을 다시 시작했는데 생각보다 재미있더라고요.",
    "요즘 수영을 시작했는데 생각보다 재미있어요.",
    "요즘 수영을 다시 시작했는데 생각보다 재미있어요.",
    "요즘 수영을 시작했는데 생각보다 재미있더라고요."
  ],
  "G035.jpg": [
    "집에 돌아가는 길에 커피 좀 사 갈게요.",
    "집에 가는 길에 커피 좀 사 가려고요.",
    "집에 돌아가는 길에 커피 좀 사 가려고요.",
    "집에 가는 길에 간식 좀 사 갈게요.",
    "집에 돌아가는 길에 간식 좀 사 갈게요.",
    "집에 가는 길에 간식 좀 사 가려고요."
  ],
  "G036.jpg": [
    "내일까지 해야 할 일이 아직 많이 남아 있어요.",
    "오늘 해야 할 일이 생각보다 많이 남아 있어요.",
    "내일까지 해야 할 일이 생각보다 많이 남아 있어요.",
    "오늘 해야 할 일이 아직 많이 쌓여 있어요.",
    "내일까지 해야 할 일이 아직 많이 쌓여 있어요.",
    "오늘 해야 할 일이 생각보다 많이 쌓여 있어요."
  ],
  "G037.jpg": [
    "그 사람 본 적 있는 것 같아요.",
    "그 사람 어디서 만난 적 있는 것 같아요.",
    "그 사람 만난 적 있는 것 같아요.",
    "그 사람 어디서 본 적 있는 것 같은데요.",
    "그 사람 본 적 있는 것 같은데요.",
    "그 사람 어디서 만난 적 있는 것 같은데요."
  ],
  "G038.jpg": [
    "날씨가 쌀쌀해졌으니까 따뜻하게 입으세요.",
    "날씨가 추워졌으니까 두껍게 입으세요.",
    "날씨가 쌀쌀해졌으니까 두껍게 입으세요.",
    "날씨가 추워졌으니까 따뜻하게 챙겨 입으세요.",
    "날씨가 쌀쌀해졌으니까 따뜻하게 챙겨 입으세요.",
    "날씨가 추워졌으니까 두껍게 챙겨 입으세요."
  ],
  "G039.jpg": [
    "어느새 시간이 이렇게 됐네요. 이제 가야겠어요.",
    "벌써 시간이 이렇게 됐네요. 곧 가야겠어요.",
    "어느새 시간이 이렇게 됐네요. 곧 가야겠어요.",
    "벌써 시간이 이렇게 됐네요. 이제 출발해야겠어요.",
    "어느새 시간이 이렇게 됐네요. 이제 출발해야겠어요.",
    "벌써 시간이 이렇게 됐네요. 곧 출발해야겠어요."
  ],
  "G040.jpg": [
    "매일 아침을 먹으면서 뉴스를 봐요.",
    "보통 아침을 먹으면서 뉴스를 챙겨 봐요.",
    "매일 아침을 먹으면서 뉴스를 챙겨 봐요.",
    "보통 아침을 먹으면서 드라마를 봐요.",
    "매일 아침을 먹으면서 드라마를 봐요.",
    "보통 아침을 먹으면서 드라마를 챙겨 봐요."
  ],
  "G041.jpg": [
    "지난밤에 집에 가는 동안 친구랑 통화했어요.",
    "어제 집에 가는 동안 동생이랑 통화했어요.",
    "지난밤에 집에 가는 동안 동생이랑 통화했어요.",
    "어제 집에 걸어가는 동안 친구랑 통화했어요.",
    "지난밤에 집에 걸어가는 동안 친구랑 통화했어요.",
    "어제 집에 걸어가는 동안 동생이랑 통화했어요."
  ],
  "G042.jpg": [
    "시간 있을 때 커피 마시러 갈까요?",
    "시간 있을 때 같이 커피 마시러 갈래요?",
    "시간 있을 때 커피 마시러 갈래요?",
    "시간 있을 때 같이 차 마시러 갈까요?",
    "시간 있을 때 차 마시러 갈까요?",
    "시간 있을 때 같이 차 마시러 갈래요?"
  ],
  "G043.jpg": [
    "최근에는 바빠서 친구들을 자주 못 만나고 있어요.",
    "요즘 바빠서 친구들을 거의 못 만나고 있어요.",
    "최근에는 바빠서 친구들을 거의 못 만나고 있어요.",
    "요즘 바빠서 가족을 자주 못 만나고 있어요.",
    "최근에는 바빠서 가족을 자주 못 만나고 있어요.",
    "요즘 바빠서 가족을 거의 못 만나고 있어요."
  ],
  "G044.jpg": [
    "지난주에 산 옷을 입어 봤는데 생각보다 편하더라고요.",
    "어제 산 옷을 입어 봤는데 생각보다 편했어요.",
    "지난주에 산 옷을 입어 봤는데 생각보다 편했어요.",
    "어제 산 옷을 입어 봤는데 예상보다 편하더라고요.",
    "지난주에 산 옷을 입어 봤는데 예상보다 편하더라고요.",
    "어제 산 옷을 입어 봤는데 예상보다 편했어요."
  ],
  "G045.jpg": [
    "주말에는 집에서 좀 쉬거나 친구를 만날 거예요.",
    "주말에는 집에서 쉬거나 친구를 만날 생각이에요.",
    "주말에는 집에서 좀 쉬거나 친구를 만날 생각이에요.",
    "주말에는 집에서 쉬거나 가족을 만날 거예요.",
    "주말에는 집에서 좀 쉬거나 가족을 만날 거예요.",
    "주말에는 집에서 쉬거나 가족을 만날 생각이에요."
  ],
  "G046.jpg": [
    "업무가 끝날 때까지 여기서 기다려 주세요.",
    "일이 끝날 때까지 잠시 기다려 주세요.",
    "업무가 끝날 때까지 잠시 기다려 주세요.",
    "일이 시작할 때까지 여기서 기다려 주세요.",
    "업무가 시작할 때까지 여기서 기다려 주세요.",
    "일이 시작할 때까지 잠시 기다려 주세요."
  ],
  "G047.jpg": [
    "요리하는 동안 신나는 음악을 듣는 걸 좋아해요.",
    "요리하는 동안 음악을 듣는 걸 즐겨요.",
    "요리하는 동안 신나는 음악을 듣는 걸 즐겨요.",
    "청소하는 동안 음악을 듣는 걸 좋아해요.",
    "청소하는 동안 신나는 음악을 듣는 걸 좋아해요.",
    "청소하는 동안 음악을 듣는 걸 즐겨요."
  ],
  "G048.jpg": [
    "오늘따라 비 때문에 밖에 나가기 싫어요.",
    "오늘은 비 때문에 밖에 나가기 정말 싫어요.",
    "오늘따라 비 때문에 밖에 나가기 정말 싫어요.",
    "오늘은 미세먼지 때문에 밖에 나가기 싫어요.",
    "오늘따라 미세먼지 때문에 밖에 나가기 싫어요.",
    "오늘은 미세먼지 때문에 밖에 나가기 정말 싫어요."
  ],
  "G049.jpg": [
    "주말에 날씨가 좋으면 같이 산책할래요?",
    "내일 날씨가 좋으면 잠깐 산책할래요?",
    "주말에 날씨가 좋으면 잠깐 산책할래요?",
    "내일 날씨가 좋으면 같이 운동할래요?",
    "주말에 날씨가 좋으면 같이 운동할래요?",
    "내일 날씨가 좋으면 잠깐 운동할래요?"
  ],
  "G050.jpg": [
    "평일에는 퇴근하고 나서 보통 뭐 해요?",
    "요즘 퇴근하고 나서 먼저 뭐 해요?",
    "평일에는 퇴근하고 나서 먼저 뭐 해요?",
    "요즘 하교하고 나서 보통 뭐 해요?",
    "평일에는 하교하고 나서 보통 뭐 해요?",
    "요즘 하교하고 나서 먼저 뭐 해요?"
  ],
  "G051.jpg": [
    "시간이 조금 나면 새로운 카페에 가 보고 싶어요.",
    "시간이 나면 유명한 카페에 가 보고 싶어요.",
    "시간이 조금 나면 유명한 카페에 가 보고 싶어요.",
    "시간이 나면 새로운 식당에 가 보고 싶어요.",
    "시간이 조금 나면 새로운 식당에 가 보고 싶어요.",
    "시간이 나면 유명한 식당에 가 보고 싶어요."
  ],
  "G052.jpg": [
    "동생을 기다리면서 근처 가게들을 구경했어요.",
    "친구를 기다리면서 여러 가게들을 구경했어요.",
    "동생을 기다리면서 여러 가게들을 구경했어요.",
    "친구를 기다리면서 근처 가게들을 둘러봤어요.",
    "동생을 기다리면서 근처 가게들을 둘러봤어요.",
    "친구를 기다리면서 여러 가게들을 둘러봤어요."
  ],
  "G053.jpg": [
    "내일은 할 일이 많아서 밖에 못 나갈 것 같아요.",
    "오늘은 할 일이 너무 많아서 밖에 못 나갈 것 같아요.",
    "내일은 할 일이 너무 많아서 밖에 못 나갈 것 같아요.",
    "오늘은 할 일이 많아서 멀리 못 나갈 것 같아요.",
    "내일은 할 일이 많아서 멀리 못 나갈 것 같아요.",
    "오늘은 할 일이 너무 많아서 멀리 못 나갈 것 같아요."
  ],
  "G054.jpg": [
    "그 식당은 가격도 저렴하고 음식도 맛있더라고요.",
    "그 식당은 가격도 괜찮고 음식도 정말 맛있더라고요.",
    "그 식당은 가격도 저렴하고 음식도 정말 맛있더라고요.",
    "그 식당은 가격도 괜찮고 음식도 신선하더라고요.",
    "그 식당은 가격도 저렴하고 음식도 신선하더라고요.",
    "그 식당은 가격도 괜찮고 음식도 정말 신선하더라고요."
  ],
  "G055.jpg": [
    "주말에 시간이 되면 영화 보러 갈래요?",
    "주말에 시간이 되면 같이 영화 보러 갈까요?",
    "주말에 시간이 되면 영화 보러 갈까요?",
    "주말에 시간이 되면 같이 공연 보러 갈래요?",
    "주말에 시간이 되면 공연 보러 갈래요?",
    "주말에 시간이 되면 같이 공연 보러 갈까요?"
  ],
  "G056.jpg": [
    "일찍 자려고 노력하고 있어요.",
    "요즘 조금 일찍 자려고 노력하고 있어요.",
    "조금 일찍 자려고 노력하고 있어요.",
    "요즘 일찍 일어나려고 노력하고 있어요.",
    "일찍 일어나려고 노력하고 있어요.",
    "요즘 조금 일찍 일어나려고 노력하고 있어요."
  ],
  "G057.jpg": [
    "비가 그치면 잠깐 나갈게요.",
    "비가 그치면 바로 나가려고요.",
    "비가 그치면 잠깐 나가려고요.",
    "눈이 그치면 바로 나갈게요.",
    "눈이 그치면 잠깐 나갈게요.",
    "눈이 그치면 바로 나가려고요."
  ],
  "G058.jpg": [
    "한국어를 잘하려면 매일 연습해야 해요.",
    "한국어를 더 잘하려면 꾸준히 연습해야 해요.",
    "한국어를 잘하려면 꾸준히 연습해야 해요.",
    "영어를 더 잘하려면 매일 연습해야 해요.",
    "영어를 잘하려면 매일 연습해야 해요.",
    "영어를 더 잘하려면 꾸준히 연습해야 해요."
  ],
  "G059.jpg": [
    "처음에는 힘들었는데 하다 보니까 점점 익숙해졌어요.",
    "처음에는 어려웠는데 하다 보니까 이제는 익숙해졌어요.",
    "처음에는 힘들었는데 하다 보니까 이제는 익숙해졌어요.",
    "처음에는 어려웠는데 하다 보니까 점점 편해졌어요.",
    "처음에는 힘들었는데 하다 보니까 점점 편해졌어요.",
    "처음에는 어려웠는데 하다 보니까 이제는 편해졌어요."
  ],
  "G060.jpg": [
    "이번 주에는 약속이 많지만 다음 주에는 좀 쉴 수 있을 것 같아요.",
    "이번 주에는 일이 많지만 다음 달에는 좀 쉴 수 있을 것 같아요.",
    "이번 주에는 약속이 많지만 다음 달에는 좀 쉴 수 있을 것 같아요.",
    "이번 주에는 일이 많지만 다음 주에는 푹 쉴 수 있을 것 같아요.",
    "이번 주에는 약속이 많지만 다음 주에는 푹 쉴 수 있을 것 같아요.",
    "이번 주에는 일이 많지만 다음 달에는 푹 쉴 수 있을 것 같아요."
  ],
  "G061.jpg": [
    "지난주에 부모님이랑 저녁을 먹기로 했는데 못 갔어요.",
    "어제 친구랑 저녁을 먹기로 했는데 못 갔어요.",
    "지난주에 친구랑 저녁을 먹기로 했는데 못 갔어요.",
    "어제 부모님이랑 저녁을 먹으려고 했는데 못 갔어요.",
    "지난주에 부모님이랑 저녁을 먹으려고 했는데 못 갔어요.",
    "어제 친구랑 저녁을 먹으려고 했는데 못 갔어요."
  ],
  "G062.jpg": [
    "밖에서 사진을 찍어도 돼요?",
    "여기서 동영상을 찍어도 돼요?",
    "밖에서 동영상을 찍어도 돼요?",
    "여기서 사진을 찍어도 될까요?",
    "밖에서 사진을 찍어도 될까요?",
    "여기서 동영상을 찍어도 될까요?"
  ],
  "G063.jpg": [
    "내일은 시간이 한 시간밖에 없어요.",
    "오늘은 시간이 두 시간밖에 없어요.",
    "내일은 시간이 두 시간밖에 없어요.",
    "오늘은 시간이 딱 한 시간밖에 없어요.",
    "내일은 시간이 딱 한 시간밖에 없어요.",
    "오늘은 시간이 딱 두 시간밖에 없어요."
  ],
  "G064.jpg": [
    "최근에 날씨가 춥잖아요. 그래서 집에 있는 시간이 많아졌어요.",
    "요즘 날씨가 쌀쌀하잖아요. 그래서 집에 있는 시간이 많아졌어요.",
    "최근에 날씨가 쌀쌀하잖아요. 그래서 집에 있는 시간이 많아졌어요.",
    "요즘 날씨가 춥잖아요. 그래서 집에 있는 시간이 길어졌어요.",
    "최근에 날씨가 춥잖아요. 그래서 집에 있는 시간이 길어졌어요.",
    "요즘 날씨가 쌀쌀하잖아요. 그래서 집에 있는 시간이 길어졌어요."
  ],
  "G065.jpg": [
    "이번 주부터 새로운 일을 시작하게 됐어요.",
    "다음 주부터 다른 일을 시작하게 됐어요.",
    "이번 주부터 다른 일을 시작하게 됐어요.",
    "다음 주부터 새로운 일을 맡게 됐어요.",
    "이번 주부터 새로운 일을 맡게 됐어요.",
    "다음 주부터 다른 일을 맡게 됐어요."
  ],
  "G066.jpg": [
    "점심 먹기 전에 잠깐 장을 보고 올게요.",
    "저녁 먹기 전에 빨리 장을 보고 올게요.",
    "점심 먹기 전에 빨리 장을 보고 올게요.",
    "저녁 먹기 전에 잠깐 볼일을 보고 올게요.",
    "점심 먹기 전에 잠깐 볼일을 보고 올게요.",
    "저녁 먹기 전에 빨리 볼일을 보고 올게요."
  ],
  "G067.jpg": [
    "지난밤에는 피곤했는데 푹 자고 나니까 훨씬 괜찮아졌어요.",
    "어제는 피곤했는데 일찍 자고 나니까 훨씬 괜찮아졌어요.",
    "지난밤에는 피곤했는데 일찍 자고 나니까 훨씬 괜찮아졌어요.",
    "어제는 피곤했는데 푹 자고 나니까 훨씬 좋아졌어요.",
    "지난밤에는 피곤했는데 푹 자고 나니까 훨씬 좋아졌어요.",
    "어제는 피곤했는데 일찍 자고 나니까 훨씬 좋아졌어요."
  ],
  "G068.jpg": [
    "주말에 만날 장소를 아직 안 정했어요. 어디가 좋을까요?",
    "내일 만날 장소를 아직 못 정했어요. 어디가 좋을까요?",
    "주말에 만날 장소를 아직 못 정했어요. 어디가 좋을까요?",
    "내일 만날 장소를 아직 안 정했어요. 어디가 괜찮을까요?",
    "주말에 만날 장소를 아직 안 정했어요. 어디가 괜찮을까요?",
    "내일 만날 장소를 아직 못 정했어요. 어디가 괜찮을까요?"
  ],
  "G069.jpg": [
    "어제는 아무 데도 안 가고 집에서 쉬기만 했어요.",
    "주말에는 아무 데도 못 가고 집에서 쉬기만 했어요.",
    "어제는 아무 데도 못 가고 집에서 쉬기만 했어요.",
    "주말에는 아무 데도 안 가고 집에서 자기만 했어요.",
    "어제는 아무 데도 안 가고 집에서 자기만 했어요.",
    "주말에는 아무 데도 못 가고 집에서 자기만 했어요."
  ],
  "G070.jpg": [
    "내일은 별로 바쁘지 않아서 일찍 집에 갈 수 있어요.",
    "오늘은 그렇게 바쁘지 않아서 일찍 집에 갈 수 있어요.",
    "내일은 그렇게 바쁘지 않아서 일찍 집에 갈 수 있어요.",
    "오늘은 별로 바쁘지 않아서 바로 집에 갈 수 있어요.",
    "내일은 별로 바쁘지 않아서 바로 집에 갈 수 있어요.",
    "오늘은 그렇게 바쁘지 않아서 바로 집에 갈 수 있어요."
  ],
  "G071.jpg": [
    "지난달에 새로 생긴 카페에 가 본 적 있어요?",
    "지난주에 새로 생긴 식당에 가 본 적 있어요?",
    "지난달에 새로 생긴 식당에 가 본 적 있어요?",
    "지난주에 새로 생긴 카페에 들러 본 적 있어요?",
    "지난달에 새로 생긴 카페에 들러 본 적 있어요?",
    "지난주에 새로 생긴 식당에 들러 본 적 있어요?"
  ],
  "G072.jpg": [
    "다음 주말에는 가족이랑 시간을 보내려고 해요.",
    "이번 주말에는 친구랑 시간을 보내려고 해요.",
    "다음 주말에는 친구랑 시간을 보내려고 해요.",
    "이번 주말에는 가족이랑 시간을 보내야 해요.",
    "다음 주말에는 가족이랑 시간을 보내야 해요.",
    "이번 주말에는 친구랑 시간을 보내야 해요."
  ],
  "G073.jpg": [
    "요즘은 밖에서 먹는 것보다 집에서 요리하는 게 더 좋아요.",
    "저는 식당에서 먹는 것보다 집에서 요리하는 게 더 좋아요.",
    "요즘은 식당에서 먹는 것보다 집에서 요리하는 게 더 좋아요.",
    "저는 밖에서 먹는 것보다 집에서 요리하는 게 더 편해요.",
    "요즘은 밖에서 먹는 것보다 집에서 요리하는 게 더 편해요.",
    "저는 식당에서 먹는 것보다 집에서 요리하는 게 더 편해요."
  ],
  "G074.jpg": [
    "생각보다 시간이 좀 남았는데 커피 한잔할까요?",
    "아직 시간이 많이 남았는데 커피 한잔할까요?",
    "생각보다 시간이 많이 남았는데 커피 한잔할까요?",
    "아직 시간이 좀 남았는데 커피 한잔할래요?",
    "생각보다 시간이 좀 남았는데 커피 한잔할래요?",
    "아직 시간이 많이 남았는데 커피 한잔할래요?"
  ],
  "G075.jpg": [
    "무슨 문제 있나요? 오늘 좀 피곤해 보여요.",
    "무슨 일 있나요? 요즘 좀 피곤해 보여요.",
    "무슨 문제 있나요? 요즘 좀 피곤해 보여요.",
    "무슨 일 있나요? 오늘 좀 힘들어 보여요.",
    "무슨 문제 있나요? 오늘 좀 힘들어 보여요.",
    "무슨 일 있나요? 요즘 좀 힘들어 보여요."
  ],
  "G076.jpg": [
    "이번 주에 여행을 가기로 해서 요즘 준비하고 있어요.",
    "다음 주에 출장을 가기로 해서 요즘 준비하고 있어요.",
    "이번 주에 출장을 가기로 해서 요즘 준비하고 있어요.",
    "다음 주에 여행을 가기로 해서 미리 준비하고 있어요.",
    "이번 주에 여행을 가기로 해서 미리 준비하고 있어요.",
    "다음 주에 출장을 가기로 해서 미리 준비하고 있어요."
  ],
  "G077.jpg": [
    "아무리 피곤해도 아침은 꼭 먹으려고 해요.",
    "아무리 바빠도 점심은 꼭 먹으려고 해요.",
    "아무리 피곤해도 점심은 꼭 먹으려고 해요.",
    "아무리 바빠도 아침은 제대로 먹으려고 해요.",
    "아무리 피곤해도 아침은 제대로 먹으려고 해요.",
    "아무리 바빠도 점심은 제대로 먹으려고 해요."
  ],
  "G078.jpg": [
    "지난밤에 친구랑 이야기하다가 시간 가는 줄도 몰랐어요.",
    "어제 동생이랑 이야기하다가 시간 가는 줄도 몰랐어요.",
    "지난밤에 동생이랑 이야기하다가 시간 가는 줄도 몰랐어요.",
    "어제 친구랑 통화하다가 시간 가는 줄도 몰랐어요.",
    "지난밤에 친구랑 통화하다가 시간 가는 줄도 몰랐어요.",
    "어제 동생이랑 통화하다가 시간 가는 줄도 몰랐어요."
  ],
  "G079.jpg": [
    "운동하지 마세요. 아직 몸이 완전히 회복되지 않았잖아요.",
    "무리하지 마세요. 아직 몸이 충분히 회복되지 않았잖아요.",
    "운동하지 마세요. 아직 몸이 충분히 회복되지 않았잖아요.",
    "무리하지 마세요. 아직 몸이 완전히 회복되지 않았거든요.",
    "운동하지 마세요. 아직 몸이 완전히 회복되지 않았거든요.",
    "무리하지 마세요. 아직 몸이 충분히 회복되지 않았거든요."
  ]
};
