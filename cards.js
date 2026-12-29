// Card format: rank on the source list | phrase | meaning | example ({...} is the part that gets blanked)
// PHRASES: chosen from the PHRASE List (Martinez & Schmitt, 2012). VERBS: chosen from the PHaVE List (Garnier & Schmitt, 2015).
// Meanings and examples were written for this app; they are not copied from the lists.
const PHRASES = `
556|I mean|You want to explain or correct what you just said|It's a nice flat. {I mean}, it's small, but it gets the sun.
674|a bit of|A small amount of something|Can you give me {a bit of} help with this form?
807|likely to|It will probably happen|It's {likely to} rain, so bring a jacket.
879|at all|You want to make "no" or "any" stronger|I didn't sleep {at all} last night.
888|as if|In a way that makes something seem true|He talks {as if} he knows everyone in town.
934|deal with|Take action to solve a problem or handle a person|I'll {deal with} the emails after lunch.
951|sort of|To some degree; not exactly|I {sort of} understand it, but could you explain it again?
1033|have got to|It is necessary; you must|I{'ve got to} leave by five to catch the bus.
1175|tend to|Usually do something|I {tend to} wake up early, even on weekends.
1487|work on|Spend time improving or making something|I'm {working on} my pronunciation.
1532|you see|You are about to give an explanation|{You see}, the shop closes early on Sundays.
1542|a couple of|Two, or a small number of|I'll be ready in {a couple of} minutes.
1591|look like|Seem probable, or have the appearance of|It {looks like} we're the first ones here.
1647|apart from|Except for|{Apart from} the parking, it was a great day out.
1661|manage to|Succeed in doing something difficult|Did you {manage to} find a park near the beach?
1778|even though|Despite the fact that|I went for a walk {even though} it was raining.
1818|make sure|Check something so there is no mistake|{Make sure} you lock the door when you leave.
1861|as soon as|Immediately after something happens|Text me {as soon as} you get home.
1877|on the other hand|You are giving the opposite side of an argument|The flat is cheap. {On the other hand}, it's a long way from work.
1886|on my own|Without anyone else; alone|I like travelling {on my own}.
1904|after all|You are reminding someone of a reason|Let him rest. He worked all weekend, {after all}.
1910|something to do with|Connected with a topic in some way|I think the noise has {something to do with} the heater.
1929|on the way|During the journey to a place|I'll get some milk {on the way} home.
1931|as long as|Only if; on the condition that|You can borrow my bike {as long as} you bring it back tonight.
1951|so far|Up to now|{So far}, I've only met one of the neighbours.
1959|at the moment|Now; during this period|I'm pretty busy {at the moment}. Can I call you later?
2075|about to|Going to do something very soon|I was just {about to} call you!
2086|supposed to|Expected or arranged to happen|We were {supposed to} meet at ten, but she forgot.
2087|and so on|You want to end a list without saying everything|We need plates, cups, napkins, {and so on}.
2164|look after|Take care of a person, animal or thing|Could you {look after} my plants while I'm away?
2173|at last|Finally, after a long wait|The sun's out {at last}!
2180|at first|In the beginning, before things changed|{At first} I found the accent hard to follow, but now it's fine.
2216|or so|Approximately (said after a number)|It takes twenty minutes {or so} by car.
2384|it takes|You are saying how much time something needs|{It takes} about an hour to walk around the lake.
2408|by the time|Not later than the moment when|{By the time} I got there, everyone had gone home.
2439|all the time|Very often, or continuously|My phone runs out of battery {all the time}.
2445|kind of|A little; in some way|I'm {kind of} tired, so I might stay in tonight.
2446|get into|Become interested in an activity|I've really {got into} baking this year.
2454|rely on|Trust or need someone or something|You can {rely on} her. She's never late.
2483|go for|Choose something|I think I'll {go for} the soup today.
2584|what about|You are suggesting something or asking about another case|Friday's no good for me. {What about} Saturday?
2586|in other words|You are going to say the same thing more simply|He said he'd "think about it". {In other words}, no.
2588|as for|You are moving to a related topic or person|I'm having coffee. {As for} Sam, he only drinks tea.
2599|not even|Something surprising is not true either|Nobody knew the answer, {not even} the teacher.
2622|something like|Approximately (said before a number)|The repair cost {something like} two hundred dollars.
2636|in touch|Still talking or writing to someone|We moved to different cities, but we're still {in touch}.
2637|in the end|Finally, after everything that happened|We looked at five flats and took the first one {in the end}.
2654|in the way|Blocking the path|Sorry, is my bag {in the way}?
2752|get used to|Become comfortable with something new|It took me a while to {get used to} driving on the left.
2776|no doubt|You are almost certain|She'll {no doubt} be late again.
2823|in a way|Partly; from one point of view|{In a way}, losing that job was good for me.
2826|or something|You mean another similar thing|Do you want to get a coffee {or something}?
2831|that's it|There is nothing more; it is finished|Just add salt and {that's it}. Dinner's ready.
2859|in mind|In your thoughts, as a plan or idea|What sort of price did you have {in mind}?
2903|more or less|Almost; approximately|The report is {more or less} finished.
2926|in case|Because something might happen|I'll bring an umbrella {in case} it rains.
2970|have a look|Look at something, usually quickly|Can I {have a look} at the menu?
2983|put it|Say something in a particular way|She was, how can I {put it}, not very happy with us.
2992|these days|Now, compared with the past|I don't watch much TV {these days}.
3000|feel like|Want to have or do something|I don't {feel like} cooking tonight.
3022|heard of|Know that something or someone exists|Have you ever {heard of} this band?
3067|look forward to|Feel happy about something that will happen|I'm really {looking forward to} the long weekend.
3104|bound to|Certain to happen|You're {bound to} make mistakes when you're learning.
3162|get rid of|Throw away or remove something you do not want|I need to {get rid of} this old couch.
3197|in any case|You are adding that something else does not matter|The bus might be late, but we've got time {in any case}.
3199|thanks to|Because of someone or something (usually good)|{Thanks to} you, I got here on time.
3220|oh well|You accept something disappointing|They've sold out? {Oh well}, maybe next time.
3224|I'd say|You are giving an opinion or a careful guess|{I'd say} it's about ten minutes from here.
3240|meant to|Expected to, or planned to|It's {meant to} be sunny tomorrow.
3268|something about|A quality you notice but cannot explain|There's {something about} this place that I love.
3295|by now|Before this moment; already|They should be here {by now}. I'll give them a call.
3308|think so|Believe that the answer is yes|"Is the library open today?" "I {think so}."
3323|had better|It would be wise to do something, or there may be a problem|We{'d better} go, or we'll miss the start.
3331|at times|Sometimes|The job's stressful {at times}, but I enjoy it.
3340|all the way|The complete distance|We walked {all the way} to the top.
3355|can't afford to|Do not have enough money or time for something|I {can't afford to} eat out every night.
3362|in advance|Before the time when something happens|You need to book {in advance}. It gets really full.
3446|come up with|Think of an idea or an answer|We need to {come up with} a better plan.
3450|in the first place|At the beginning, before anything else happened|Why did you say yes {in the first place}?
3457|in common|Shared interests or experiences|We've got a lot {in common}. We both love hiking.
3461|no matter|It makes no difference|{No matter} what I cook, he always wants more.
3534|up to you|The other person can decide|Thai or pizza? It's {up to you}.
3536|or whatever|It does not matter exactly which one|Bring some chips, biscuits, {or whatever}.
3567|that much|To such a large degree|I like coffee, but I don't drink it {that much}.
3650|to death|Extremely (with bored, scared, worried)|That meeting bored me {to death}.
3709|no idea|You do not know at all|I've got {no idea} where I put my keys.
3715|happen to|By chance|Do you {happen to} know what time it closes?
3760|from time to time|Sometimes, but not often|We still catch up {from time to time}.
3762|ever since|All the time from that moment until now|I moved here in June and I've loved it {ever since}.
3763|just about|Almost|Dinner's {just about} ready.
3782|make sense|Be clear or logical|Does that {make sense}, or should I explain it again?
3791|a bit of a|You want to make a noun sound softer (problem, mess, surprise)|We've got {a bit of a} problem. The car won't start.
3803|but then again|You are adding a thought that goes against the last one|It's expensive. {But then again}, it'll last for years.
3847|good at|Able to do something well|She's really {good at} remembering names.
3861|for long|A lot of time (in questions and negatives)|I can't stay {for long}. I've got work in the morning.
3896|get on with|Continue or start doing something you should do|I'd better {get on with} my work.
3902|no good|Useless, or not suitable|It's {no good} calling now. They're closed.
3947|I'm afraid|You are politely giving bad news|{I'm afraid} we don't have any tables left tonight.
3973|right now|At this exact moment|I can't talk {right now}. I'm on the bus.
4052|get to|Have the chance to do something nice|I finally {got to} see the glow-worm caves.
4058|by the way|You are adding something less connected to the topic|{By the way}, did you get my message?
4109|bear in mind|Remember an important fact when you decide|{Bear in mind} that the shops close early on Sunday.
4138|or anything|You mean any similar thing (in negatives and questions)|Do you need a lift {or anything}?
4165|even so|Despite that|It was freezing. {Even so}, we went for a swim.
4167|come across|Find something or meet someone by chance|I {came across} a lovely little cafe near the river.
4182|first of all|You are starting with the first or most important point|{First of all}, thanks for coming.
4195|might as well|There is no reason not to do it|The bus isn't for an hour, so we {might as well} get lunch.
4207|mind you|You are adding something that weakens what you just said|The food was amazing. {Mind you}, it wasn't cheap.
4282|as usual|In the way that normally happens|He was ten minutes late, {as usual}.
4319|up to date|Having the newest information|I'll keep you {up to date} with what's happening.
4333|let alone|And even less likely (after a negative)|I can't boil an egg, {let alone} cook a roast.
4337|quite a lot|A fairly large amount, or fairly often|I walk {quite a lot} in summer.
4374|on the whole|Generally, when you consider everything|{On the whole}, it was a good year.
4461|something like that|You are not sure of the exact detail|Her name's Karen or Carol or {something like that}.
4465|when it comes to|You are talking about one particular subject|I'm hopeless {when it comes to} directions.
4501|in the meantime|During the time before something else happens|The plumber's coming at two. {In the meantime}, don't use the tap.
4523|the odd|One occasionally; not regular|I'm mostly vegetarian, but I have {the odd} burger.
4587|take for granted|Forget to value something because you always have it|It's easy to {take} good health {for granted}.
4639|have a go|Try to do something|Do you want to {have a go}? It's easier than it looks.
4711|the other day|Recently, a few days ago|I saw your sister at the supermarket {the other day}.
4712|in theory|It should be true, but maybe it is not|{In theory}, the bus comes every ten minutes.
4721|for good|Permanently|She's moving to Wellington {for good}.
4749|common sense|The ability to make practical, sensible decisions|You don't need special skills, just {common sense}.
4754|bother to|Make the effort to do something|He didn't even {bother to} reply.
4791|take care of|Look after someone, or handle a task|Don't worry about the bill. I'll {take care of} it.
4834|the whole thing|All of something, or the complete situation|I made a cake and he ate {the whole thing}.
4850|can tell|Notice or know something from signs|I {can tell} you're tired. Let's go home.
4915|what if|You are imagining a possible situation|{What if} we took the train instead?
4919|better off|In a better situation|You'd be {better off} taking the bus. Parking is awful.
4932|stand for|Represent a longer word or name|What does ASAP {stand for}?
4944|to blame|Responsible for something bad|Nobody's {to blame}. It was an accident.
5010|get on|Have a friendly relationship|Do you {get on} with your flatmates?
5060|by far|By a large amount (with best, biggest, worst)|That's {by far} the best coffee in town.
5082|never mind|It is not important; do not worry|"I forgot your book." "{Never mind}, bring it tomorrow."
5348|fond of|Liking someone or something a lot|I'm very {fond of} this old jumper.
5366|get away with|Do something wrong and not be punished|He's always late, and he {gets away with} it.
5384|no wonder|It is not surprising|You skipped lunch? {No wonder} you're hungry!
5447|how about|You are making a friendly suggestion|{How about} a walk before dinner?
5463|to go|Still remaining|Two more days {to go} until the holidays!
5479|straight away|Immediately|I'll send it to you {straight away}.
5502|make up my mind|Decide|I can't {make up my mind}. They both look good.
`;
const VERBS = `
1|go on|Happen; take place|What's {going on} out there? I can hear music.
2|pick up|Collect someone or something from a place|Can you {pick} me {up} from the airport?
4|come up|Be about to happen soon|My exam's {coming up}, so I'm studying a lot.
6|find out|Get information you did not know|I'll {find out} what time it starts.
9|point out|Tell someone a fact they may not have noticed|She {pointed out} that we'd need a bigger car.
10|grow up|Spend your childhood; become an adult|I {grew up} in a really big family.
11|set up|Prepare or arrange something so it is ready|Let's {set up} a time to talk next week.
12|turn out|Have a result, often a surprising one|It {turned out} that we went to the same school.
15|take on|Agree to do extra work or responsibility|I can't {take on} any more work this month.
16|give up|Stop trying or stop doing something|Don't {give up}! You're nearly there.
17|make up for|Do something good to balance something bad|I'll buy you lunch to {make up for} being late.
18|end up|Finally be in a place or situation you did not plan|We missed the bus and {ended up} walking home.
19|get back|Return to a place|What time will you {get back} tonight?
21|figure out|Understand or solve something by thinking|I can't {figure out} how to turn this on.
27|show up|Arrive, especially when people are waiting|Only three people {showed up} to the meeting.
29|work out (exercise)|Exercise to get fit|I {work out} three times a week.
29b|work out (go well)|Finish with a good result|Don't stress. It'll all {work out} in the end.
32|go ahead|Start or continue; you have permission|"Can I open the window?" "Sure, {go ahead}."
37|take over|Start doing a job that someone else was doing|Can you {take over} for a minute? My arms are tired.
38|hold up|Delay someone|Sorry I'm late. I got {held up} at work.
41|take up|Start a new hobby|I'd love to {take up} painting.
41b|take up (space)|Fill space or use time|This table {takes up} half the kitchen.
43|put up with|Accept something annoying without complaining|How do you {put up with} that noise?
45|bring up|Start talking about a subject|I didn't want to {bring} it {up} at dinner.
49|check out|Look at something because it is interesting|You should {check out} the new market on Saturday.
50|move on|Start a new subject, or leave a hard time behind|Okay, let's {move on} to the next question.
53|catch up|Reach the same point as other people|You go ahead. I'll {catch up} in a minute.
55|break down|Stop working (a car or a machine)|My car {broke down} on the way to work.
56|get off|Leave a bus or train|We need to {get off} at the next stop.
57|keep up|Move or work at the same speed as others|He talks so fast that I can't {keep up}.
59|reach out|Contact someone, often to ask for or give help|If you need anything, just {reach out}.
60|go off|Make a sudden loud sound (an alarm)|My alarm didn't {go off} this morning.
61|cut off|Stop someone while they are speaking|Sorry, I didn't mean to {cut} you {off}.
65|clean up|Remove dirt or mess|You cooked, so I'll {clean up}.
68|slow down|Go or speak less fast|Could you {slow down} a bit, please?
69|wind up|Finally be in a situation, often a bad one|If you're not careful, you'll {wind up} paying twice.
70|turn up|Appear or be found, often unexpectedly|Don't worry, your keys will {turn up} somewhere.
72|take back|Return something to where it came from|These shoes are too small. I need to {take} them {back}.
74|go over|Look at something carefully, step by step|Can we {go over} the plan one more time?
75|hang up|End a phone call|I have to {hang up} now. Someone's at the door.
76|go through|Experience something difficult|She's {going through} a hard time at the moment.
77|hold on|Wait for a short time|{Hold on}, I'll just get my wallet.
78|pay off|Bring a good result after hard work|All that practice really {paid off}.
78b|pay off (money)|Finish paying money that you owe|It took me two years to {pay off} the car.
80|break up|End a romantic relationship|They {broke up} last summer, but they're still friends.
83|hang on|Wait a moment (informal)|{Hang on} a second, I'm nearly ready.
86|hang out|Spend relaxed time with people|Do you want to {hang out} this weekend?
87|put on|Start wearing something|{Put} a jumper {on}. It's cold outside.
89|come over|Visit someone at their home|Do you want to {come over} for dinner on Friday?
90|move in|Start living in a new home|When are you {moving in}? I can help carry boxes.
94|turn down|Say no to an offer|They offered me the job, but I {turned} it {down}.
95|back up|Support someone, or show that something is true|Nobody believed me, but Tom {backed} me {up}.
100|carry on|Continue doing something|Sorry I interrupted. Please {carry on}.
101|set off|Start a journey|We should {set off} early to miss the traffic.
103|run out|Use all of something so none is left|We've {run out} of milk again.
104|make out|See, hear or read something with difficulty|I can't {make out} what this sign says.
108|step back|Stop and think about a situation calmly|Let's {step back} and look at the whole problem.
111|stand out|Be very easy to notice, or clearly better|Her red coat really {stands out} in the crowd.
112|come along|Go somewhere with someone|We're going to the beach. Want to {come along}?
117|get through (phone)|Reach someone by phone|I've called three times, but I can't {get through}.
117b|get through|Reach the end of something difficult|Coffee helps me {get through} Mondays.
118|hold back|Stop yourself from showing or saying something|Tell me what you really think. Don't {hold back}.
121|fill out|Complete a form|Could you {fill out} this form, please?
123|rule out|Decide that something is not possible|I haven't {ruled out} moving to another city.
125|pick out|Choose one from a group|Help me {pick out} a present for my mum.
128|give back|Return something to its owner|I need to {give} this book {back} to Anna.
131|move out|Leave the home where you live|My flatmate's {moving out} next month.
133|pass on|Give a message or information to another person|She's not here, but I'll {pass on} the message.
134|take in|Understand and remember new information|It was a lot of information to {take in} at once.
136|sort out|Solve a problem or organise something|Don't worry, we'll {sort} it {out} tomorrow.
137|follow up|Take another step after the first contact|I emailed last week, so I'll {follow up} with a call.
139|settle down|Become calm, or start a quieter, stable life|The kids took ages to {settle down} last night.
140|come around|Change your opinion and agree|He hated the idea at first, but he'll {come around}.
141|fill in|Tell someone what they missed|I missed the meeting. Can you {fill} me {in}?
143|give in|Finally agree or accept after saying no|I said no dessert, but I {gave in}.
144|go along with|Agree with a plan or an idea|I wasn't sure, but I decided to {go along with} it.
146|put off|Delay something until later|I keep {putting off} my dentist appointment.
149|put in|Spend time or effort on something|You can tell she's {put in} a lot of work.
`;
// CHECK: starter cards for everyday life, written for this app.
const CHECK = `
1|can't be bothered|Not have the energy or interest to do something|I {can't be bothered} cooking. Let's get takeaways.
2|slip my mind|Be forgotten by accident|Sorry I didn't call. It completely {slipped my mind}.
3|on the fence|Not able to decide between two choices|I'm still {on the fence} about going to the party.
4|play it by ear|Decide what to do as things happen, without a fixed plan|The weather might change, so let's {play it by ear}.
5|get to me|Slowly annoy or upset me|The noise next door is really starting to {get to me}.
6|think better of it|Decide not to do something after thinking again|I nearly sent an angry reply, but I {thought better of it}.
7|lie on the beach|Rest flat on the sand by the sea (past: lay)|We {lay on the beach} all afternoon.
8|get a tan|Become browner from being in the sun|I wanted to {get a tan}, but I just got burnt.
9|in the shade|Out of direct sunlight|It was so hot that we had to sit {in the shade}.
10|could have done with|Would have been happier with something you did not have|It was lovely, but we {could have done with} an umbrella.
11|full of sand|Having a lot of sand inside|My bag was still {full of sand} a week later.
12|togs|What New Zealanders call swimwear|Don't forget your {togs}. We might go for a swim.
13|rinse off|Remove something quickly with clean water|I {rinsed off} the salt, but the shower was freezing.
14|go smoothly|Happen without any problems|Everything {went smoothly}, apart from the traffic.
`;
// IDIOMS: chosen from three studies of recorded speech. G = Grant 2007 (spoken British National Corpus),
// M = Miller 2019 (British academic speech), R = Rafatbakhsh and Ahmadi 2020 (spoken part of COCA).
const IDIOMS = `
1M|at the end of the day|When you consider everything; what matters most|{At the end of the day}, it's your decision.
2G|keep an eye on|Watch something to make sure it is safe or okay|Could you {keep an eye on} my bag for a minute?
3G|all of a sudden|Quickly and without warning|We were eating outside when, {all of a sudden}, it started to pour.
4G|in the long run|Over a long period, not immediately|Good shoes cost more, but they're cheaper {in the long run}.
5G|off the top of my head|Without checking or thinking carefully|{Off the top of my head}, I'd say about thirty people came.
6G|from scratch|From the very beginning, using nothing already made|I lost the file, so I had to start {from scratch}.
7M|out of the blue|Completely unexpectedly|An old friend called me {out of the blue} last night.
8M|get my head around|Manage to understand something difficult|I can't {get my head around} the new system.
9R|all over the place|Everywhere, or very disorganised|Sorry about the mess. My stuff is {all over the place}.
10R|if anything|You mean that the opposite is probably more true|I'm not angry. {If anything}, I'm relieved.
11R|once in a while|Occasionally|I don't eat meat much, just {once in a while}.
12G|bits and pieces|Small things of different kinds|I just need to get a few {bits and pieces} from the shop.
13G|up in the air|Not decided yet|Our holiday plans are still {up in the air}.
14G|ring a bell|Sound familiar|The name {rings a bell}, but I can't picture his face.
15M|go without saying|Be so obvious that you do not need to say it|It {goes without saying} that you're welcome to stay.
16M|that's another story|You do not want to explain a related topic now|We finally got home, but {that's another story}.
17G|chances are|It is likely that|{Chances are} they've already left.
18G|on and off|Sometimes, but not all the time|It's been raining {on and off} all day.
19G|over the top|Too much; more than is reasonable|Three cakes for four people is a bit {over the top}.
20M|what on earth|You are very surprised or confused|{What on earth} happened to the kitchen?
21M|get carried away|Become so excited that you lose control|I went in for one thing and {got} a bit {carried away}.
22R|big deal|Something important or serious|You were five minutes late. It's no {big deal}.
23G|give me a hand|Help me|Could you {give me a hand} with these boxes?
24G|have a say in|Have the right to influence a decision|Everyone should {have a say in} where we go.
25M|so far so good|Things have gone well until now|"How's the new job?" "{So far, so good}."
26M|boil down to|Have one thing as the main reason|It all {boils down to} money in the end.
27G|get to grips with|Begin to understand and manage something difficult|I'm slowly {getting to grips with} the new phone.
28M|take on board|Listen to an idea or advice and accept it|Thanks for the feedback. I'll {take} it {on board}.
29M|in the same boat|In the same difficult situation|Don't worry, we're all {in the same boat}.
30R|on my mind|In my thoughts, often as a worry|I couldn't sleep. I had too much {on my mind}.
31G|get my act together|Organise myself and start doing things properly|I need to {get my act together} and book those flights.
32M|get a move on|Hurry up|We'd better {get a move on} or we'll miss the ferry.
33M|have a crack at|Try to do something|I've never made bread, but I'll {have a crack at} it.
34G|goes to show|Proves something|He passed with no study. It just {goes to show} you never know.
35G|have a clue|Know anything at all (usually negative)|I don't {have a clue} how this works.
36M|it's early days|It is too soon to know how something will end|I like the new flat, but {it's early days}.
37M|the last resort|The final choice when nothing else works|We could ask for a loan, but only as {the last resort}.
38R|let it go|Stop worrying or being angry about something|He said sorry, so just {let it go}.
39R|speak for yourself|You disagree with an opinion said for both of you|"We're all tired." "{Speak for yourself}, I'm fine!"
40R|the last thing I want|Something you really do not want|{The last thing I want} is another argument.
41M|set in stone|Fixed and impossible to change|Nothing's {set in stone} yet, so tell me what you'd prefer.
42M|put my finger on|Say exactly what is wrong or different|Something's different in here, but I can't {put my finger on} it.
43M|trial and error|Trying different ways until one works|I learned to cook by {trial and error}.
44M|back to square one|At the beginning again after failing|The offer fell through, so we're {back to square one}.
45M|stretch my legs|Go for a short walk after sitting|Let's stop here. I need to {stretch my legs}.
46G|get across|Make an idea clear to other people|I know what I mean, but I can't {get} it {across}.
47G|on top of|In control of a situation or work|I finally feel {on top of} my emails.
48G|down the line|Later, in the future|We might buy a house a few years {down the line}.
49G|take my word for it|Believe me without proof|{Take my word for it}, that place is worth the drive.
50G|on the spot|Immediately, or in a position where you must answer|She put me {on the spot} by asking in front of everyone.
51G|on the right track|Doing something in a way that will succeed|It's not finished, but you're {on the right track}.
52G|get to the bottom of|Find the real cause of a problem|The internet keeps dropping. I need to {get to the bottom of} it.
53G|draw the line|Set a limit on what you will accept|I'll cook and clean, but I {draw the line} at ironing.
54G|on hold|Delayed until later, or waiting on the phone|They left me {on hold} for half an hour.
55G|to the point|Direct, without extra detail|Keep your message short and {to the point}.
56G|in a nutshell|In very few words|{In a nutshell}, we need more time and more money.
57G|a rule of thumb|A simple guide based on experience|As {a rule of thumb}, use one cup of rice for two people.
58G|err on the side of caution|Choose the safer option|I'd {err on the side of caution} and leave early.
59G|play devil's advocate|Argue the opposite side just to test an idea|Let me {play devil's advocate}. What if nobody comes?
60M|spring to mind|Come into your thoughts quickly|I need a gift idea, but nothing {springs to mind}.
61M|a grey area|A situation where the rules are not clear|Working from home on Fridays is a bit of {a grey area}.
62M|get the picture|Understand the situation without all the details|It rained, the car broke down, we got lost. You {get the picture}.
63M|get something straight|Make sure you understand it correctly|Let me {get} this {straight}. You left the keys in the car?
64M|drag my feet|Do something slowly because I do not want to do it|I've been {dragging my feet} on my tax return.
65M|pick and choose|Take only what you like best|You can't {pick and choose} which rules to follow.
66M|in a rut|Stuck in a boring routine|I feel {in a rut}. I need a new hobby.
67M|on the back burner|Not being dealt with now because it is less urgent|I've put the garden {on the back burner} until spring.
68M|fall into place|Start to make sense or go well|Once I found a flat, everything {fell into place}.
69M|out of my hands|No longer under my control|I've sent the application, so it's {out of my hands} now.
70M|in one ear and out the other|Heard but immediately forgotten|I told him twice, but it went {in one ear and out the other}.
71M|the whole story|All of the facts|Don't blame her yet. You don't know {the whole story}.
72M|by and large|Generally; mostly|{By and large}, people here are very friendly.
73R|to say the least|You could have said it much more strongly|The service was slow, {to say the least}.
74R|from day one|Since the very beginning|She's been kind to me {from day one}.
75R|put things in perspective|Help you see how important something really is|Being sick really {puts things in perspective}.
76R|behind the scenes|Where most people cannot see|There's a lot of work going on {behind the scenes}.
77G|make a difference|Have an important effect|A good night's sleep really {makes a difference}.
78G|give me a break|Stop criticising or asking so much of me|{Give me a break}! I only started yesterday.
79G|back and forth|From one place or side to the other, many times|We emailed {back and forth} all week to find a date.
80G|come into play|Start to have an effect|If we go in winter, the weather {comes into play}.
`;
// WORDS: theme | level | word | meaning | example. Levels: CEFR-J Wordlist 1.5 (Yukio Tono, TUFS); C1 from the Octanove profile.
// A dash means the word is on neither list. All were checked for how common they are with the wordfreq data.
const WORDS = `
K|B2|lid|The top cover of a pot, jar or box|I can't get the {lid} off this jar.
H|B2|leak|Let water or gas escape through a small hole|The kitchen tap is {leaking} again.
B|-|itchy|Making you want to scratch your skin|These mosquito bites are so {itchy}.
W|C1|chilly|Cold enough to be a bit uncomfortable|It gets {chilly} here once the sun goes down.
P|B1|stubborn|Refusing to change your mind|He's too {stubborn} to ask for directions.
O|-|errand|A short trip to do a small job, like posting a letter|I've got a few {errands} to run before lunch.
D|B1|grab|Take something quickly|Hang on, I'll just {grab} my jacket.
T|B2|torch|A small light you carry in your hand|Bring a {torch}. There are no lights on the track.
K|B2|chop|Cut food into pieces|Can you {chop} the onions while I make the sauce?
H|B2|stain|A dirty mark that is hard to remove|There's a coffee {stain} on my shirt.
B|B2|bruise|A dark mark on the skin after you hit something|I walked into the table and got a huge {bruise}.
W|-|drizzle|Rain very lightly|It's only {drizzling}. We don't need an umbrella.
P|-|grumpy|In a bad mood and easily annoyed|I'm always {grumpy} before breakfast.
O|-|detour|A longer way, taken to avoid something|The road was closed, so we had to take a {detour}.
D|B2|squeeze|Press something firmly from both sides|{Squeeze} some lemon over the fish.
T|B2|zip|The thing that opens and closes a jacket or bag|The {zip} on my bag is broken.
K|-|leftovers|Food that was not eaten at a meal|Let's have last night's {leftovers} for lunch.
H|B2|wipe|Clean a surface with a cloth|Could you {wipe} the table, please?
B|B2|stiff|Hard to move, often after exercise or sleeping badly|My neck's really {stiff} this morning.
W|-|slippery|Smooth or wet, so it is easy to fall|Careful, the steps are {slippery}.
P|B2|clumsy|Often dropping things or falling over|I'm so {clumsy}. That's the second glass this week.
O|B2|commute|Travel to work and home again|I {commute} by bus most days.
D|B2|lean|Rest your body or an object against something|Don't {lean} on that wall. The paint's still wet.
T|C1|strap|A long thin band that holds or carries something|The {strap} on my backpack snapped.
K|-|stale|No longer fresh (bread or biscuits)|This bread's gone {stale}. Let's make toast.
H|B2|laundry|Clothes that need washing, or have just been washed|I do my {laundry} on Sundays.
B|C1|numb|Unable to feel anything in part of the body|My fingers went {numb} from the cold.
W|B1|humid|Hot and wet, so the air feels sticky|Auckland gets really {humid} in February.
P|-|considerate|Always thinking about what other people need|Thanks for keeping the noise down. That's very {considerate}.
O|B2|packed|Completely full of people|The beach was {packed} on Saturday.
D|B2|shrug|Lift your shoulders to show you do not know or care|I asked him why, and he just {shrugged}.
T|-|glue|Something sticky that joins things together|A bit of {glue} should fix that cup.
K|B1|stir|Move a spoon around in food or a drink|Keep {stirring} or it'll burn.
H|B2|mould|A soft growth that appears on wet walls or old food|There's {mould} on the bathroom ceiling.
B|C1|blister|A painful bubble on the skin, often from new shoes|My new boots gave me a {blister}.
W|-|puddle|A small pool of rainwater on the ground|I stepped in a {puddle} and got my socks wet.
P|B2|relieved|Happy because something bad did not happen|I was so {relieved} when I found my passport.
O|B2|trolley|The thing on wheels you push around a supermarket|Can you get a {trolley}? We need a lot today.
D|B1|glance|Look at something for a moment|I only {glanced} at the email, so I missed the date.
T|B1|sponge|A soft thing you use to wash dishes|We need a new {sponge} for the dishes.
K|B2|soak|Leave something in water for a long time|{Soak} the beans overnight.
H|-|drip|Fall in small drops|The tap was {dripping} all night.
B|B2|yawn|Open your mouth wide because you are tired|Sorry, I keep {yawning}. I didn't sleep well.
W|B1|steep|Going up or down sharply|The last part of the walk is really {steep}.
P|-|outgoing|Friendly and happy to meet new people|My sister's very {outgoing}. She talks to everyone.
O|B1|refund|Money you get back when you return something|It didn't fit, so I asked for a {refund}.
D|-|peek|Look quickly, often secretly|No {peeking}! It's a surprise.
T|-|buckle|The metal part that closes a belt|The {buckle} on my belt is broken.
K|-|bland|With very little taste|The soup's a bit {bland}. It needs salt.
H|B2|sweep|Clean the floor with a brush|I'll {sweep} the floor if you do the dishes.
B|B1|sore|Painful when you touch or use it|My legs are {sore} from yesterday's run.
W|B2|muddy|Covered in wet earth|Take your shoes off. They're all {muddy}.
P|B1|awkward|Making you feel uncomfortable and unsure what to do|There was an {awkward} silence after his joke.
O|-|shortcut|A quicker way to get somewhere|There's a {shortcut} through the park.
D|B2|rip|Tear something by accident|I {ripped} my jeans climbing over the fence.
T|-|shoelace|A thin cord you tie on your footwear|Your {shoelace} is undone.
K|B2|drain|Let the water run off food|{Drain} the pasta and add the sauce.
H|B1|damp|Slightly wet in an unpleasant way|My towel's still {damp} from this morning.
B|B1|swollen|Bigger than normal because of an injury|My ankle's all {swollen}.
W|B1|shallow|Not deep|The kids can swim here. It's quite {shallow}.
P|B2|moody|Often changing from happy to angry or sad|He gets {moody} when he's tired.
O|-|footpath|The part of the street where people walk|Don't park on the {footpath}.
D|-|chuck|Throw something in a relaxed way (informal)|Just {chuck} it in the bin.
T|B1|jumper|A warm piece of clothing you pull over your head|Bring a {jumper}. It'll be cold later.
K|-|greasy|Covered in too much oil or fat|The chips were a bit {greasy}.
H|C1|clutter|Too many things lying around|I need to get rid of all this {clutter}.
B|B2|rash|A lot of small red spots on the skin|That sunscreen gave me a {rash}.
W|-|sunburn|Red, painful skin from too much sun|I got terrible {sunburn} on my shoulders.
P|B2|thoughtful|Kind, and thinking about how others feel|She remembered my birthday. That was so {thoughtful}.
O|-|dent|A place where metal has been pushed in|Someone left a {dent} in my car door.
D|B1|wrap|Cover something with paper or cloth|I still have to {wrap} the presents.
T|-|hanger|You put a shirt on this in the wardrobe|Are there any spare {hangers} in the wardrobe?
K|C1|crumb|A tiny piece of bread or cake|You've got {crumbs} all over your shirt.
H|B2|cosy|Warm and comfortable|It's a tiny place, but it's really {cosy}.
B|-|sprain|Hurt a joint by twisting it suddenly|I {sprained} my ankle playing netball.
W|B1|mild|Not too hot and not too cold|It's been a very {mild} winter.
P|-|overwhelmed|Having so much to deal with that you cannot cope|I felt a bit {overwhelmed} in my first week.
O|-|voucher|A piece of paper or a code you use instead of money|They gave me a {voucher} for my birthday.
D|B2|crawl|Move on your hands and knees|The baby's just started {crawling}.
K|-|crunchy|Making a noise when you bite it|I like my apples really {crunchy}.
H|-|scrub|Rub something hard to clean it|I had to {scrub} the pan for ages.
B|B1|shiver|Shake a little because you are cold|You're {shivering}! Come inside.
W|-|overcast|With a sky full of grey clouds|It was {overcast} all day, but it didn't rain.
P|B2|sensible|Practical and able to make good decisions|Wear {sensible} shoes. It's a long walk.
O|B1|queue|A line of people waiting|There was a huge {queue} at the bank.
D|C1|swap|Give something and get another thing in return|Do you want to {swap} seats?
K|-|sip|Drink a very small amount at a time|{Sip} it slowly. It's really hot.
H|-|socket|The place in the wall where you plug things in|Is there a {socket} near the bed? I need to charge my phone.
B|-|frown|Pull your eyebrows together because you are worried or confused|Why are you {frowning}? Is something wrong?
W|-|gust|A sudden strong movement of wind|A {gust} of wind blew my hat off.
P|B2|bossy|Always telling other people what to do|My older sister was so {bossy} when we were kids.
O|B2|bargain|Something you bought for a very good price|These shoes were only ten dollars. What a {bargain}!
D|B2|nod|Move your head up and down to say yes|She {nodded}, but I don't think she understood.
K|-|simmer|Cook gently, just below boiling|Let it {simmer} for twenty minutes.
H|C1|spacious|With a lot of room inside|The lounge is really {spacious}.
B|-|cramp|A sudden strong pain in a muscle|I got a {cramp} in my leg while I was swimming.
P|-|nosy|Too interested in other people's private lives|I don't want to be {nosy}, but are you two okay?
O|B1|parcel|Something wrapped and sent by post|A {parcel} came for you this morning.
D|B1|nap|A short sleep during the day|I'm going to have a quick {nap}.
K|-|soggy|Unpleasantly wet and soft|The salad went {soggy} in the fridge.
H|C1|appliance|A machine used at home, like a toaster or fridge|All the kitchen {appliances} are new.
B|B1|faint|Suddenly become unconscious for a short time|It was so hot that I nearly {fainted}.
P|B2|picky|Difficult to please, especially about food|He's a {picky} eater. He won't touch vegetables.
D|B1|stumble|Nearly fall while you are walking|I {stumbled} on the step and dropped my coffee.
K|-|grate|Rub food into very small pieces, as you do with cheese|{Grate} some cheese over the top.
H|B2|rug|A small carpet that covers part of the floor|I bought a {rug} for the living room.
B|B2|sneeze|What you do when dust gets in your nose|Cats make me {sneeze}.
P|B2|cheeky|A little rude, but in a funny way|That was a {cheeky} thing to say to your boss!
D|B2|whisper|Speak very quietly|Why are you {whispering}? Nobody can hear us.
K|B1|ripe|Ready to eat (fruit)|These avocados aren't {ripe} yet.
H|-|flush|Make water clean the toilet|The toilet won't {flush} properly.
B|C1|plaster|A small sticky cover for a cut|Have you got a {plaster}? I've cut my finger.
P|-|gutted|Extremely disappointed (informal)|I was {gutted} when they cancelled the concert.
D|B2|mumble|Speak quietly and not clearly|I can't hear you when you {mumble}.
K|B2|tray|A flat thing you use to carry food and drinks|I'll put the cups on a {tray}.
H|-|mop|Clean a hard floor with water|I've just {mopped} the floor, so don't walk on it.
P|B2|witty|Clever and funny with words|His messages are always so {witty}.
D|B2|kneel|Go down onto one or both legs, as if to pray|I had to {kneel} down to look under the bed.
K|B2|tender|Soft and easy to cut (meat)|The lamb was so {tender} that it fell off the bone.
P|-|homesick|Sad because you miss the place you come from|I got a bit {homesick} over the holidays.
D|C1|daydream|Think about pleasant things instead of paying attention|Sorry, I was {daydreaming}. What did you say?
K|-|savoury|Salty rather than sweet|I prefer {savoury} snacks to sweet ones.
P|B2|stingy|Not willing to spend or share money|Don't be so {stingy}. Leave a tip!
D|C1|fiddle|Keep touching or moving something with your fingers|Stop {fiddling} with your phone and listen.
P|C1|talkative|Liking to speak a lot|He's shy at first, but he gets quite {talkative}.
D|B1|giggle|Laugh quietly in a silly way|They couldn't stop {giggling} at the back of the room.
B|B2|snore|Breathe loudly while you are asleep|My flatmate {snores} so loudly that I can hear it next door.
P|-|fussy|Worrying too much about small details|I'm not {fussy}. Either one is fine.
P|-|laid-back|Relaxed and not easily worried|My boss is pretty {laid-back} about working from home.
`;
// NZWORDS: common in New Zealand and often not known elsewhere.
const NZWORDS = `
dairy|A small local shop that sells milk, snacks and lollies|I'm going to the {dairy} for some milk.
jandals|Simple rubber sandals for summer (flip-flops)|Just wear {jandals}. We're only going to the beach.
heaps|A lot|Thanks {heaps} for your help!
bach|A small holiday house (say it like "batch")|They've got a {bach} near Raglan.
tramping|Hiking in the hills or bush|We're going {tramping} over the long weekend.
yeah, nah|A soft way to say no|"Want to come out tonight?" "{Yeah, nah}, I'm pretty tired."
whānau|Family, including the wider family (the wh sounds like f)|We spent Christmas with the {whānau}.
chilly bin|A box that keeps food and drinks cold|Put the drinks in the {chilly bin}.
kai|Food|There'll be {kai} after the meeting.
bring a plate|Bring some food to share (not an empty plate)|It's a shared lunch, so please {bring a plate}.
ute|A small truck with an open back|We borrowed a {ute} to move the couch.
kūmara|Sweet potato|I roasted some {kūmara} with the chicken.
bench|The flat surface in a kitchen where you prepare food|I left your keys on the kitchen {bench}.
sweet as|Great, no problem|"I'll be five minutes late." "{Sweet as}."
mahi|Work|Great {mahi}, everyone. We finished early.
wop-wops|A place far from any town|They live out in the {wop-wops}.
ka pai|Good; well done|You passed? {Ka pai}!
`;
// REGION: cards that are normal in New Zealand but not everywhere. Cards with no entry are general English.
const ALL3 = 'Common in NZ, Australia and the UK.';
const REGION = {
  c1: ALL3 + ' Americans say "I don\'t feel like it".', c10: ALL3, c12: 'Mostly NZ and Australia. Say "swimsuit" in other countries.',
  p4207: ALL3, p4523: ALL3, p5010: ALL3 + ' Americans say "get along".', p5479: ALL3 + ' Americans say "right away".', p3896: ALL3, p4639: ALL3 + ' Americans say "give it a try".',
  i27G: ALL3 + ' Americans say "come to grips with".', i28M: ALL3, i33M: ALL3 + ' Americans say "take a crack at".', i36M: ALL3, v136: ALL3,
  wtorch: ALL3 + ' Americans say "flashlight".', wzip: ALL3 + ' Americans say "zipper".', wtrolley: ALL3 + ' Americans say "shopping cart".', wfootpath: 'NZ and Australia. "Pavement" in the UK, "sidewalk" in the US.',
  wjumper: ALL3 + ' Americans say "sweater".', wplaster: 'NZ and the UK. Americans say "Band-Aid".', wqueue: ALL3 + ' Americans say "line".', wgutted: ALL3, wchuck: ALL3, wcheeky: ALL3, wparcel: ALL3 + ' Americans say "package".',
  wsocket: ALL3 + ' Americans say "outlet".'
};
const THEME = {K: 'kitchen', H: 'home', B: 'body and health', W: 'weather and outdoors', P: 'people and feelings', O: 'out and about', D: 'everyday actions', T: 'things'};
const slug = w => w.normalize('NFD').replace(/[^a-zA-Z]/g, '').toLowerCase();
const words = WORDS.trim().split('\n').map(l => { const [t, lv, p, m, e] = l.split('|'); return {id: 'w' + slug(p), k: 'w', t: THEME[t], lv: lv === '-' ? '' : lv, p, m, e}; });
const nz = NZWORDS.trim().split('\n').map(l => { const [p, m, e] = l.split('|'); return {id: 'n' + slug(p), k: 'n', p, m, e}; });
// Easier cards (about A2 to B1). They stay in the card list but are not taught unless the learner turns them on.
const EASY = new Set(('p556 p674 p807 p879 p888 p934 p951 p1033 p1487 p1532 p1542 p1591 p1661 p1778 p1818 p1861 p1877 p1886 p1929 p1951 p1959 p2075 p2086 p2087 p2164 p2173 p2180 p2384 p2408 p2439 p2445 p2454 p2584 p2586 p2599 p2622 p2636 p2637 p2752 p2831 p2970 p2992 p3000 p3022 p3067 p3199 p3220 p3224 p3295 p3308 p3355 p3709 p3760 p3782 p3847 p3861 p3973 p4058 p4182 p4282 p4319 p4337 p4461 p4791 p5082 p5447 ' +
  'v1 v2 v6 v10 v16 v19 v29 v32 v49 v55 v56 v65 v68 v72 v75 v77 v80 v83 v86 v87 v89 v90 v100 v103 v121 v128 v131').split(' '));
const parse = (text, kind) => text.trim().split('\n').map(l => {
  const [r, p, m, e] = l.split('|');
  return {id: kind + r, k: kind, r: parseInt(r), s: r.slice(-1), p, m, e, easy: EASY.has(kind + r)};
});
const DECK = {c: parse(CHECK, 'c'), i: parse(IDIOMS, 'i'), p: parse(PHRASES, 'p'), v: parse(VERBS, 'v'), w: words, n: nz};
