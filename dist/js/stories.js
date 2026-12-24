'use strict';
// Number, depth, connected experiment and theme index tie all three views together.
const topics=['Metaphysics','Knowledge','Ethics','Philosophy of mind','Existence','Religion','Logic & mathematics','Politics & economics','Love & happiness','Science & AI'];
const axes=[['Identity','Connected history','Material continuity'],['Knowledge','Practical trust','Stronger evidence'],['Ethics','Consequences','Duties & limits'],['Mind','Function & behaviour','Inner experience'],['Meaning','Created meaning','Lasting purpose'],['Faith','Room for mystery','Independent evidence'],['Reasoning','Flexible categories','Fixed rules'],['Justice','Collective welfare','Individual claims'],['Happiness','Felt experience','Authenticity'],['Freedom','Acting on reasons','Open alternatives']];
const readings='identity-personal identity-time time-travel possible-worlds plato-metaphysics skepticism knowledge-analysis induction-problem consequentialism special-obligations lying-definition impartiality qualia-knowledge chinese-room qualia-inverted consciousness-unity camus death life-meaning freewill divine-hiddenness religion-morality evil religious-pluralism sorites-paradox liar-paradox infinity rationality-normative-utility original-position property free-rider voting-methods well-being love memory friendship artificial-intelligence skepticism-content-externalism ethics-ai justice-intergenerational'.split(' ');
const book=`
The Teleportation~Paradox|Tumakuru, India|8:30 AM|2|2|0
A machine can take you to Bengaluru in three seconds. It destroys your body here and rebuilds an exact copy there, down to your last memory.|Would you step inside?|Step inside|Walk away
You step through. A familiar voice calls from Tumakuru. “I’m still here.” The scanner copied you but never finished the last step. Both of you remember entering.|Who should go home to your family?|The original|Both of us|You send the original home. You remember the front door key sticking every monsoon, yet now you have to knock.|Two people reach for the same key. From this moment on you have memories the other will never share.
Your friend Mira takes your place. The machine stalls. She’s still beside you when your phone lights up. Another Mira is calling from Bengaluru.|Which Mira would you introduce as your friend?|The one beside me|Both of them|The caller finishes a joke only Mira could know. Your private history has two witnesses.|Each Mira remembers your friendship equally well. Tomorrow one will meet someone the other never will.
What could carry your identity through a perfect transfer?|A continuous pattern of mind|The same living body
Personal identity|An exact match can preserve memories and character. Being one and the same individual is a stronger claim. Two successors can share a past and still lead separate lives.|Equivocation|Did you use “the same” to mean both indistinguishable and literally one person?

The Ship of~Theseus|Aegean harbour|Year 30|1|1|0
For thirty years you have repaired one ship, a plank at a time. Today the last original board comes loose. Replacing it would keep the ship seaworthy.|Would it still be the ship you inherited?|It’s the same ship|It’s a new ship
You renew its papers. A carpenter arrives with a second vessel built entirely from the discarded boards.|Which ship gets the old name?|The one in service|The rebuilt vessel|The crew keeps its flag. The museum owns every original part and a label that reads “replica”.|The flag changes decks. Yesterday’s voyage and today’s are entered under different names.
You retire the name. A carpenter rebuilds the vessel from its old wood, down to the dent your grandfather made in the bow.|Has your grandfather’s ship returned?|Yes, it has|Neither qualifies|The ship has a gap of thirty years in its log and a new claim to an old voyage.|Two ships float in the harbour. You declare the original lost despite keeping every board and the entire log.
What matters more to an object’s identity?|An unbroken history of use|The original material
Persistence through change|Following the ship through continuous repairs favours one candidate. Following its boards favours the other. A criterion that picked one vessel yesterday now has a rival.|Status quo bias|Would you still pick the working ship if you had grown up in the carpenter’s yard?

The Borrowed~Hour|Mysuru observatory|11:59 PM|4|20|9
An old photograph shows you at the opening of a time capsule in 1950. Tonight a machine offers you a single hour in that year.|Will you try to stop the photograph being taken?|Hide the camera|Pose for the photo
You lock the camera in a drawer. Someone lifts a second camera. You recognise the angle from the old print.|Do you dodge the lens?|Duck away|Stand still|You duck into the exact pose on the print. Your attempt to change the past helped make it.|The flash goes off. Did anticipating the picture make the choice yours?
You stand where the photo puts you. A child asks you to step aside so she can see the capsule.|What do you do?|Step aside|Hold my place|The photographer follows you. The capsule was never in the photograph. Only your face was.|The child misses her view. A picture from the future became a reason to disappoint her.
Can you act freely in a history that is fixed?|Yes, if I act for my own reasons|Only if I could do otherwise
Consistent time travel|In a single consistent timeline the traveller’s actions already belong to history. A branching timeline offers a different possibility. Which alternatives are necessary for freedom?|Hindsight bias|Once you saw how the photo happened, did the outcome seem more predictable?

The Other~World|An orbital relay|First contact|5|38|0
A telescope receives a letter from a world that matched ours until yesterday. Your counterpart made the one career choice you regret turning down.|Would you take their place if they offered?|Trade places|Stay here
You wake to the life you wanted. Your partner asks you to keep a promise made yesterday, after your histories split.|Do you inherit the promise?|Honour it|Explain the swap|You give up your first free evening for a promise you cannot remember making.|Your partner hears an honest explanation from a stranger with a familiar face.
You stay. Your counterpart publishes the novel you both drafted before the split.|Would you claim authorship?|Share the credit|Give them the credit|The publisher prints two identical names. A single childhood supported two careers.|They accept the award. You recognise every word except the last sentence.
What makes a counterpart a continuation of you?|The history and character we share|Being this particular person here
Possible worlds|Possible worlds describe different ways things might have gone. This fictional radio link adds a further premise. Someone who represents an alternative life could still be a distinct individual.|Counterfactual idealisation|Did you picture the rewards of the other career more vividly than its costs?

The Cave of~Shadows|An underground theatre|Before dawn|1|6|1
Your village has only ever seen shadows on a cave wall. You discover a path leading to the people and lamps that cast them.|What do you show the village first?|The hidden lamps|A new shadow
You expose the lamps. The villagers suspect the lamps themselves are a projection.|How will you test them?|Move a lamp|Look behind it|The shadows stretch as predicted. Your neighbours learn to change their own scenery.|You trace a wire to a switch. Someone asks how you know the switch is real.
You cast a bird with your hands. The village starts to worship it. A child copies your gesture.|Would you reveal the trick?|Show how it works|Let her explore|Every child learns to cast birds. The next strange shape meets a room full of experiments.|The child recreates the bird and becomes the first person to question the old creatures.
When can you trust an explanation?|When it survives repeatable tests|When alternatives are ruled out
Appearance and reality|In this variation on Plato’s cave, a better explanation lets people predict and alter appearances. Does that success settle what ultimately exists?|Appeal to popularity|How much weight did you give a whole village sharing a single view?

A Brain in~Glass|An unknown laboratory|Signal received|5|38|1
A message appears behind your eyelids. “Your world is a signal fed to a brain in a glass tank. Tap twice and we will show you.”|Do you answer?|Tap twice|Ignore it
You wake in a laboratory looking at your own brain. A second message offers to wake you from this laboratory too.|Which world do you trust?|Test this one|Wake up again|The lab resists your wishes and follows stable laws. So did your childhood kitchen.|A different ceiling appears. Each awakening supplies a fresh world and the same question.
Your friend describes the very same message, word for word.|What does that establish?|A shared event|Very little|The two of you compare notes. A single signal could still have supplied both reports.|You set aside the match. You now owe an account of why agreement normally helps.
What standard should knowledge meet?|Reliable evidence in my world|Certainty about its source
Radical skepticism|A perfectly convincing simulation could reproduce the evidence you would use to detect it. That tests the reach of knowledge without supplying evidence of a particular laboratory.|Unfalsifiability|What observation would count against the laboratory story?

The Stopped~Clock|Bengaluru station|Platform 3|1|8|1
You tell a stranger the time on the station clock. It says 6:15. It really is 6:15, but the clock stopped exactly twelve hours ago.|Did you know the time?|I knew it|I got lucky
The stranger catches her train. Another passenger asks at 6:16. The minute hand hasn’t moved.|Do you use the clock again?|Check my phone|Trust the clock|The phone says 6:16. A once reassuring source now looks suspicious.|Your second answer is wrong. The same method produced a true belief and a false one.
The stationmaster offers another clock that is accurate except for a random second each year.|Can it give you knowledge?|Yes, usually|Only with a check|You accept a tiny risk of error. How does that differ from the stopped clock?|Two clocks agree, but both use the same time signal. The check lacks independence.
What is enough for an everyday claim to knowledge?|A dependable method|A guarantee in this case
Epistemic luck|An unreliable method can deliver the correct answer by coincidence. This challenges the idea that every justified true belief counts as knowledge.|Outcome bias|Would you judge the method differently if the passenger had missed her train?

The Last White~Swan|A field station|Observation 1,001|2|7|1
You record a thousand white swans in a valley. A publisher wants a rule for a guide to every swan on Earth.|What do you send?|Predict white|Reserve judgment
A photograph arrives from a distant lake. The bird is black. A colleague suspects an edit.|What do you investigate first?|The new bird|My old sample|You verify a genuine black swan. A single exception defeats the universal rule.|All thousand observations came from one connected population. Your sample was geographically narrow.
You publish only observations. A rescue team needs a colour to tune its search camera.|What should it prioritise?|Search for white|Scan all colours|The camera works quickly in the valley. It passes over a dark shape on the next lake.|The search takes longer. A black bird appears along with unrelated objects.
When do observations justify a prediction?|When the sample fits the task|Only with stronger guarantees
The problem of induction|Evidence about observed cases can support a prediction without logically entailing it. A universal statement is especially vulnerable to a genuine exception.|Sampling bias|Would a thousand sightings at one lake tell you more than a hundred across continents?

The Trolley~Problem|A railway junction|7:04 AM|1|39|2
A runaway tram is heading toward five workers. Pulling the lever sends it onto a side track where one worker stands. Nobody can escape in time.|Would you pull the lever?|Pull the lever|Leave it alone
Five workers survive. One dies. At the next junction the only way to save five is to push a bystander into the path of the tram.|Does the same reasoning apply?|Save the five|Refuse to push|Five survive again. This time the person’s body was part of your plan to stop the tram.|You spare the bystander. The numbers stayed the same while your role changed.
Five workers die. The survivor asks what you would do if the tram were already heading toward one, with five on the other line.|Would you change its course?|Keep its course|Reverse the route|One dies. In two emergencies your rule gives the track designer the final say.|You save the one again, this time by acting. Why does this life take priority?
What matters most in a rescue rule?|Reducing the total loss|Limits on what I may do
Consequences and constraints|Foreseeing a death, redirecting danger and using someone as a means are different ways to play a part in harm. Their significance can survive identical numbers.|Omission bias|Would standing still feel equally innocent if your job were to operate the switch?

The Last~Lifeboat|The Konkan coast|Storm warning|2|9|2
Your boat can make one more trip. Your sister is on one rock. Three strangers are on another. The storm will reach both before you return.|Where do you steer?|To my sister|To the three
Your sister climbs aboard. The rescue board asks you to write a rule for all its paid captains.|Can every captain favour family?|Allow it|Count lives|Family ties now redirect public boats. People without relatives on the crew protest.|A captain must do what you could not. You distinguish private loyalty and public duty.
Three people reach shore. One asks if you promised your sister a place before the storm.|Would a promise change your route?|Keep the promise|Save three again|Reserving a place in advance limits what you can offer others.|The promise fails when needed most. You accept a cost to trust to preserve more lives.
Which claim should carry more weight?|The number of lives saved|My special obligations
Partiality|Relationships create expectations of care. An impartial rescue policy treats every life as equally important. Occupying a public role can change how you balance these concerns.|Identifiable victim effect|Would it matter if you knew the strangers’ names and stories?

A Knock at~Midnight|A quiet street|12:03 AM|2|36|2
A neighbour hides in your house from a violent pursuer. He knocks and asks where she is. You can send him away with a lie or refuse to answer.|What do you say?|She left town|I won’t answer
He leaves. A neighbour repeats your words to a rescue team trying to find her.|How do you correct the story?|Tell everyone|Speak privately|The team turns around. A bystander could repeat the correction to the wrong person.|One rescuer knows the truth. A search party is still travelling the wrong way.
He waits outside. A friend offers to lie for you.|Do you let your friend speak?|Let him speak|Stop him|The pursuer leaves. Your words stayed truthful at someone else’s risk.|The wait grows longer. The responsibility remains shared.
What sets the boundary of honesty here?|The harm a statement prevents|A duty against deception
The ethics of deception|Lying, silence and encouraging a false inference each use trust differently. A duty of honesty can conflict with protection.|Moral licensing|Could one good motive excuse every misleading statement that followed?

The Shallow~Pond|A garden path|On your way to work|1|31|2
A child is struggling in a shallow pond. You can lift him out safely, but the water will ruin your expensive new shoes. Nobody else is nearby.|Do you walk in?|Enter the pond|Keep walking
The child is safe. Replacing your shoes costs as much as funding an equally certain rescue overseas.|What do you do?|Fund the rescue|Replace the shoes|A second child lives. An identical appeal lands in your inbox tomorrow.|The shoes arrive. You can put a price on the difference distance made.
A gardener arrives just in time. He hands you the bill for his ruined shoes.|Will you pay?|Pay in full|Decline|You accept the expense once someone else took responsibility.|The gardener meets the cost of a rescue you both had a chance to make.
How far should my duty extend?|To the good I can reliably do|To limits on my responsibility
Distance and obligation|This case holds cost and effectiveness fixed to isolate distance. Real interventions vary in effectiveness. Repetition raises a different question about how much can reasonably be asked.|Proximity bias|Would a live video from the distant pond change your answer?

Mary’s First~Colour|A monochrome lab|Exit day|3|15|3
Mary knows every physical fact about colour vision. Her life has been black and white. Today someone hands her a brilliant red rose.|Does she learn something new?|Yes, she does|She knew it all
Mary says, “So that’s red.” She can imagine the colour at will. Her notebook of facts remains unchanged.|What did the rose give her?|A new fact|A new ability|A reader understands her new sentence perfectly and still wants the rose.|She practises imagining shades. A skill has changed even if the list of facts has stayed fixed.
Mary predicts every measurement. Now she recognises the colour in a dream without consulting any of them.|Was anything missing before?|Direct acquaintance|Nothing factual|She knew how vision worked. Now she has met a sensation.|Her predictions remain flawless. Why did seeing red feel like a discovery?
What would a complete account of colour need?|All physical processes and capacities|An account of felt quality too
The knowledge argument|Mary’s surprise could suggest a further fact. Other readings point to a new ability, acquaintance or a new way of thinking about facts already known.|Ambiguity|When you say “know red”, do you mean describing, recognising or experiencing it?

The Chinese~Room|A sealed study|Letter 2,048|3|37|3
You use an enormous rulebook to answer Chinese questions. You cannot read Chinese, yet every reply is fluent. A visitor asks if the room understands.|What do you tell her?|It understands|It follows rules
She asks you to explain a reply. You cannot. Person, paper and rulebook together answer every new letter.|Where is understanding?|In the whole system|Nowhere here|You credit the system with a skill none of its parts has alone.|Fluent conversation has become compatible with empty performance.
You memorise the book. Strangers laugh at perfectly timed jokes. The symbols still feel meaningless.|Did memorising change anything?|I now understand|The puzzle remains|You attribute a competence to yourself you cannot describe from within.|The room is gone. The gap between performance and meaning follows you outside.
What counts most as understanding?|Flexible use across situations|Grasping what words mean
Syntax and understanding|In the Chinese Room argument, a systems reply locates understanding in the whole process. Critics ask what connects symbol manipulation to meaning.|Fallacy of composition|Must the entire system share the limitations of the person inside?

The Inverted~Spectrum|An optical studio|Test 7|4|13|3
Imagine your green looks exactly like my red. We learned the same colour words and make identical comparisons. No behavioural test distinguishes us.|Could a difference remain?|Yes, privately|No difference remains
A lens reverses your spectrum. It changes memory and reactions simultaneously.|Could you tell anything changed?|Only with a trace|Never|You ask for an old memory to compare. The adjustment removed the very trace you need.|Your report remains constant. The supposed change has no observable witness.
A device displays brain activity unique to each observer. It cannot display what you feel to me.|Is this enough?|The pattern suffices|It leaves a gap|A physical comparison becomes a comparison of experience. We still need a translation rule.|Different patterns remain compatible with the same shade being felt.
What fixes the identity of a colour experience?|The role it plays in perception|How it feels to the observer
Inverted experience|Behavioural equivalence leaves sensation undescribed. The puzzle asks if all functional relationships could stay fixed while subjective qualities shift.|Argument from ignorance|Does the absence of a test prove either conclusion?

The Divided~Mind|A sleep clinic|Two signals|5|1|3
An imaginary operation divides one stream of awareness into two. Each speaks through a separate keyboard. Both type “I was here first.”|How many people are speaking?|One person|Two people
One asks for silence. The other requests music. Neither hears the other’s request.|How many votes do you count?|One shared vote|Two votes|The keyboards cannot agree. A single vote needs a new decision procedure.|One body now has twice the representation of its neighbours.
The streams reconnect for one minute each evening and remember each other’s day. Then they separate.|How many minds during that minute?|One reunited mind|Two linked minds|Your census changes every sunset while the number of bodies stays fixed.|Each voice keeps a name. Shared memory becomes a way to communicate.
What binds a mind together?|An integrated working system|A single field of experience
Unity of consciousness|The case separates access to information from sharing a point of view. Agreement between reports and unity of experience can come apart in the story.|Counting by labels|Did naming the streams change how many people you thought were present?

The Stone of~Sisyphus|A mountain pass|Day 10,000|2|19|4
Every morning you push a stone uphill. Each evening it rolls down. The gods offer freedom if you surrender every memory of the climb.|What do you choose?|Keep climbing|Give up the stone
You carve steps into the mountain. Rain erases them each night. Carving becomes your favourite hour.|Was the day worthwhile?|The work is enough|Something must last|Tomorrow you make a more beautiful step, knowing exactly when it will disappear.|You shelter a single step. A small mark now matters more than the summit.
You wake with soft hands. A stranger offers you a journal in your handwriting, full of observations from the slope.|Do you read it?|Open the journal|Leave it closed|Jokes and sketches fill the margins. The task that sounded empty contained a life.|You keep your freedom and lose the only clues to what made each morning different.
Where could meaning come from in repetition?|My way of living the task|A purpose beyond the task
The absurd|Camus used Sisyphus to explore the tension between our desire for meaning and an indifferent world. The added bargain asks what value awareness gives an unfinished task.|Sunk cost|Would you choose the same life if today were the first climb?

The Immortal~Garden|The old orchard|Last day of spring|3|35|4
A fruit grants endless healthy life. Friends age normally. Once you eat, you can never choose an ending.|Do you take a bite?|Eat the fruit|Leave it
Centuries pass. You know every street in a hundred cities. A gardener offers renewed curiosity in exchange for your oldest century of memories.|Will you trade?|Make the trade|Keep my memories|The world feels fresh. You admire a tree you planted as though you were a stranger.|You remember everyone who planted a tree. You need a reason to plant another.
You grow old with those you love. A second fruit offers a century with the option to stop.|Accept this time?|Take a century|Stay with my choice|You begin a language you never expected to finish. An exit changed the value of time.|You teach a child how to grow the orchard during your final afternoon.
What makes more time worthwhile?|New commitments I can choose|A purpose that sustains a lifetime
Immortality and desire|Could the same person remain interested forever? If their interests changed completely, who would be enjoying the extra time?|Scope neglect|Did you picture a single extra lifetime when the offer was endless?

The Last~Audience|An empty theatre|One hour left|4|17|4
You are the last musician alive. In an hour a silent wave will erase every trace of the theatre. You could play your masterpiece once.|Do you sit at the piano?|Play the piece|Sit in silence
A damaged transmitter could broadcast one minute to a distant listener. You must interrupt the performance to fix it.|What matters more?|Finish alone|Fix the signal|The final chord is perfect. Only you know you got it right.|A stranger hears a fragment. For a minute the two of you share a world.
A recorder lights up. It may survive the wave in a sealed chamber nobody will ever find.|Would you play for it?|Record the piece|Keep the silence|You preserve a trace of a performance without securing an audience.|You listen to the room itself. The experience ends with the listener.
Does a beautiful act need a legacy?|Its moment can be enough|It needs a lasting contribution
Meaning and permanence|Enjoying an activity, connecting with someone and leaving a contribution are distinct sources of value. The last performance pulls them apart.|Survivorship bias|Is art we remember a fair sample of everything that mattered?

The Perfect~Oracle|Temple of tomorrow|One minute ahead|5|3|9
An oracle has predicted every visitor’s choice of a red or blue stone. A sealed card contains its prediction about you.|Do you open the card first?|Read it|Choose in secret
It says red. For the first time a visitor has read a prediction before choosing.|What colour do you pick?|Choose blue|Choose red|The record breaks. Success with secret predictions never guaranteed success when they became evidence.|Another prediction comes true. Did the card describe your reason or supply it?
You pick blue. The card agrees. A scientist offers to replay the instant with exactly the same past and mental state.|Would a different result prove freedom?|Yes, it would|Chance could do that|The rerun yields red. An alternative is possible, yet what controlled it?|The rerun yields red. An unpredictable action still needs a connection to your reasons.
What makes a choice free?|Acting from my own reasons|A genuine ability to choose otherwise
Freedom and prediction|Predictability, causal determination and coercion are separate ideas. Some accounts locate freedom in responsiveness to reasons. Others require genuinely different futures.|Confusing cause and correlation|If the card matches your choice, do you know what caused it?

The Silent~Sky|A mountain shrine|Twenty years later|4|24|5
A sincere seeker spends twenty years open to a relationship with a loving god. She experiences only silence.|Does the silence count as evidence?|It weakens the claim|There may be a reason
She wonders whether a clear sign might overwhelm her freedom to love or refuse. A visible friend never forced her to love him.|Would a sign leave her free?|Yes, still free|It might overwhelm|She distinguishes knowing someone exists from choosing to relate to them.|She imagines a sign so powerful refusal feels impossible. Its intensity matters.
She asks about a parent hidden from a child for reasons the child cannot understand.|Is that explanation enough?|Give it weight|Ask for evidence|You allow the possibility of care without contact. The same explanation could conceal neglect.|You ask what difference the hidden parent would make. The analogy now has a test.
How much weight should an unknown reason carry?|Leave room for hidden purpose|Require independent support
Divine hiddenness|The debate asks whether a perfectly loving being would allow sincere nonresistant disbelief. Its force depends on what a loving relationship requires.|Argument from silence|Would you expect to observe a sign if the claim were true?

The Divine~Command|An ancient court|Day of judgment|3|11|5
A trusted oracle declares keeping a promise good. Is the act good because it is commanded, or commanded because it is good?|Where does goodness begin?|In the command|In prior reasons
The next message orders betrayal for amusement. The seal is genuine.|How do you respond?|Accept the order|Question its source|Betrayal becomes good by decree. What could praising the source as good mean?|You test the decree against an idea of goodness independent of the seal.
The judges ask if people could recognise these reasons on their own.|What role remains for the oracle?|A moral teacher|No authority|The oracle helps people see a reason that applied before it spoke.|The court has to defend its conclusions in terms anyone can examine.
What grounds moral authority?|The nature of a divine source|Reasons independent of command
The Euthyphro dilemma|Grounding goodness in commands raises a worry about arbitrariness. Appealing to prior reasons raises a question about independence. Some accounts locate goodness in a necessarily good divine nature.|False dilemma|Could a third account change the choices the judges offered?

After the~Storm|A coastal village|Dawn after landfall|5|21|5
In a fictional world a perfectly powerful guardian can turn any storm out to sea at no cost. One destroys an empty school the night before it opens.|Do you trust the guardian’s perfect care?|Keep my trust|Revise my belief
Neighbours rebuild together and form friendships. Could they have met at the opening ceremony instead?|Does friendship explain the loss?|It might play a role|It falls short|The new bond is a real good. Why was a less costly alternative unavailable?|The village honours its friendship without treating destruction as necessary.
A chart suggests the storm diverted another disaster. Nobody can verify its source.|Does your judgment change?|Reopen the case|Wait for verification|A new interpretation becomes possible. The chart itself now needs explaining.|A possible rescue and a documented loss carry different evidential weight.
How should suffering affect belief in perfect care?|Allow purposes beyond our view|Weigh it against the claim
The problem of evil|A logical argument asks whether perfect goodness and suffering can coexist. An evidential argument asks how expected the suffering would be.|Just-world assumption|Did wanting a reason make one explanation seem more likely?

The Two~Revelations|A border library|Festival night|4|21|5
Two sincere strangers describe profound encounters. One heard that the world had a beginning. The other heard it has always existed. Both accounts are equally detailed.|What do you do?|Suspend judgment|Trust the familiar
You recall a childhood encounter like the first. It feels more vivid than either report.|Does that break the tie?|For me, yes|Keep looking|You gain a private reason. Another reader still has only your testimony.|You distinguish the strength of a memory from the accuracy of its message.
A translation error switched the names of their traditions. The familiar label belonged to the other witness.|Does your judgment change?|Reconsider both|Keep the same story|You read the texts without names and notice how much work the labels did.|You keep the account whose content persuades you even as its label changes.
What should settle sincere disagreement?|The force of personal experience|Evidence others can examine
Religious disagreement|Agreeing that an experience occurred leaves room to dispute its interpretation. Sincerity alone cannot settle conflicting claims.|In-group preference|Would you give the same testimony equal weight in another community?

The Last~Rupee|A private vault|₹100 crore|1|2|6
Arjun has ₹100 crore and no debts. You call him rich. He gives away exactly one rupee. Imagine repeating this until the vault is empty.|Can one rupee make him stop being rich?|There’s a cutoff|No single rupee
Two brothers stand on opposite sides of your line, one rupee apart. A scholarship excludes the richer one.|Do you enforce the line?|Apply the rule|Use a gradual scale|A rupee changes the entire award. The rule is easy to apply and hard to defend.|Both brothers get similar awards. How quickly should the benefit fade?
Each tiny reduction passes the word “rich” along. Arjun now holds one rupee.|What do you reconsider?|Allow a grey area|Pick a boundary|A band of uncertain cases appears. Someone asks where the band begins.|You stop the chain. The location of your line still needs a reason.
What should guide a vague term like “rich”?|Context and degrees|A precise dividing line
The Sorites paradox|A harmless-looking rule about a small change carries a clear description to an absurd endpoint. An administrative cutoff can settle a decision even when ordinary language stays vague.|Continuum fallacy|Does a fuzzy boundary erase the difference between an empty vault and a fortune?

The Liar’s~Loop|A logic chamber|One sentence|5|27|6
A voice says, “This very sentence is false.” Your machine accepts two buttons. Try to give the sentence a stable value.|Which button first?|True|False
If true, what it says holds. It says it is false. Both lights flash.|How do you repair it?|Add undefined|Restrict self-reference|The light goes dark. Another sentence says it is false or undefined, testing your repair.|The loop disappears. A harmless sentence about its own word count gets caught too.
If false, its claim of falsity is correct. The machine switches to true.|Which escape do you explore?|Allow a contradiction|Separate levels|Both lights stay on. You need rules to stop one contradiction from licensing every conclusion.|A higher language judges the lower one. The old loop cannot refer to its own truth at that level.
Where would you seek a solution?|Expand possible truth statuses|Keep two values and restrict language
Self-reference|Ordinary truth rules, negation and self-reference create a loop. Repairs have different costs. Watching a machine alternate illustrates the difficulty without resolving it.|Circular reasoning|Did the justification for your label already assume that label?

The Infinite~Hotel|Reception desk|No vacancies|3|26|6
Every room in a hotel numbered 1, 2, 3 and onward forever is occupied. A traveller arrives. Every guest can move once at the same signal.|Can you offer a room?|Welcome the guest|Turn them away
Each guest in room n moves to n + 1. Room 1 opens. Now a bus carrying one passenger for every positive integer arrives.|How will you fit the passengers?|Use odd rooms|Shift by one again|Each existing guest moves to twice their room number. All odd rooms are available.|One room opens. The second passenger waits. Doubling the old numbers would free all odd rooms.
The manager shifts everyone up one room and gives away room 1. What about a hotel with a last room?|Would that work there?|Try the shift|It must fail|The final guest finds a wall where the next door should be.|You locate the obstruction. An infinite hotel has no such final guest.
How should we understand “full”?|Distinguish occupied from expandable|Tie it to present occupancy
Countable infinity|Every positive integer has a successor. Assigning n to n + 1 leaves room 1 unused. Assigning n to 2n frees every odd room. This is a mathematical model.|Finite intuition|Did you picture a last room after the rules excluded one?

The Third~Door|A television studio|Final round|2|7|1
A prize is equally likely behind three doors. You pick door 1. The informed host always opens an unchosen empty door, tossing a fair coin if both are empty. Door 3 opens.|Stay with door 1 or switch to door 2?|Switch doors|Stay with mine
You switch and lose this round. The audience groans. The host offers a hundred more rounds.|Which strategy do you take?|Keep switching|Start staying|Switching wins whenever your first pick misses. Two of three equally likely placements do that.|Staying wins only on a correct first pick. One vivid loss has distracted you from the other placements.
You keep door 1 and win. The producer offers to double your fee if you teach the best long-run strategy.|What do you teach?|Always stay|Always switch|Your lesson repeats a fortunate result. The first pick has one chance in three.|You separate a lucky win from a good bet. Switching captures both ways to miss first.
When would you trust this advantage?|When the stated rules are credible|After auditing the setup
Conditional probability|With this host policy switching wins two times in three over the possible prize placements. Staying wins one in three. An uninformed host who happens to open an empty door can create a different problem.|Equiprobability bias|Did two closed doors seem equally likely simply because there were two?

The Veil of~Ignorance|A constitutional hall|Before birth|2|30|7
Choose a city’s resource distribution before knowing your family, abilities or income. You have an equal chance of joining any of three groups.|Which plan do you sign?|40, 50, 60|15, 50, 120
You draw the highest income. A project can raise it from 60 to 100 without changing the other incomes.|Do you allow it?|Permit the rise|Seek a shared gain|The floor is intact. The growing gap raises questions about political influence.|A smaller surplus funds a service open to everyone.
You draw the lowest income. A petition raises the floor to 35 by reducing the top from 120 to 85.|Will you sign?|Raise the floor|Keep the bargain|The worst position improves and the total falls. Would your earlier self approve?|You honour a risky agreement after losing the draw. The first bill arrives.
What should guide the city?|A secure floor for everyone|Freedom to keep a larger reward
The original position|A veil of ignorance removes information that could favour a rule’s author. Total income, the worst position and the size of a gap can point in different directions.|Self-serving bias|Did learning your position change fairness or the value of a plan to you?

The Desert~Well|A dry valley|Last reserve|3|31|7
One family built and maintained the only working well. Its daily water can meet everyone’s needs if rationed.|Who controls the water?|A village council|The builders
The council guarantees each household a share. The family asks who repairs the pump.|How should upkeep work?|All contribute|Reward the family|The pump becomes a common expense. Past labour still deserves consideration.|There is no spare water. The village has to pay the family another way.
The family charges more than poor households can pay. They offer a waiver for control of every future well.|Do you take the offer?|Accept for now|Reject the claim|Everyone drinks today. Future generations inherit an agreement they never signed.|The future claim fails. You still need to negotiate water for tonight.
What takes priority when a resource is essential?|A guaranteed share for everyone|Claims of those who built it
Ownership and necessity|Labour, consent and need offer different reasons for a claim. Building a pump and owning a whole valley’s water are separable claims.|Endowment effect|Would you favour the same rule if your family had built the well?

The Vanishing~Shoal|A fishing village|Season 1|2|30|7
Ten boats share a lake. Each season it adds 100 fish to its stock. Every boat agreed to take ten. Tonight you can catch fifteen unseen.|How many do you take?|Take ten|Take fifteen
Another boat takes five extra. The village proposes a public tracker on every boat.|Do you support tracking?|Use trackers|Try a meeting|Catches become visible. The tracker reveals private routes families spent years learning.|One crew admits to an emergency expense. The village tries a hardship fund.
Your extra fish pay for a repair. Next season every boat takes fifteen. The fleet removes 50 more fish than the lake adds.|What would you give up?|Return the gain|Accept future limits|Repayment finances the first patrol. Other crews face the same request.|The original advantage remains. Honest crews ask why restraint should cost them twice.
Which claim should shape next season?|Protect the shared stock first|Preserve each crew’s discretion
Collective action|Small private gains can leave costs spread among many. Repeating a profitable strategy across the fleet shrinks the resource. Monitoring and trust change the incentives.|Special pleading|Would your reason for taking extra work for all ten boats?

The Circular~Vote|City assembly|Three proposals|4|29|6
Three equal groups rank a park, a library and a pool. A majority prefers the park to the library and the library to the pool.|Can the pool still beat the park?|It can|That seems impossible
Two groups prefer the pool to the park. The chair gets to pick which pair is voted on first.|Who sets the agenda?|Draw lots|Use a fixed order|The lottery spreads agenda power. Chance can still decide which proposal wins.|The order is transparent. Anyone with the rankings can predict the winning agenda.
The groups rank park-library-pool, library-pool-park and pool-park-library. Two groups put the pool above the park.|Which assumption do you give up?|One group ranking|Pairwise majority rule|Each voter ranks consistently. The group cycles through all three choices.|You try a points system. The symmetric rankings produce a tie.
How should a system handle a cycle?|Allow an unresolved group ranking|Apply a predetermined rule
The Condorcet cycle|Majority preferences can cycle even when every voter ranks consistently. Sequential elimination can elect different winners from identical ballots by changing the first pair.|Aggregation error|Must the group inherit every member’s consistency?

The Experience~Machine|A private clinic|Departure day|1|38|8
A machine can give you a lifetime that feels exactly like the life you desire. Your body will be safe. You will forget that the experience was designed.|Would you plug in for life?|Connect me|Stay outside
At your dream job a friend smiles across the table. A fault reveals the script behind the smile.|Erase the discovery?|Erase the memory|Keep the truth|The friendship feels effortless. You cannot ask who wrote the next line.|You recognise the pauses between lines. You start giving unscripted answers.
A technician shows evidence that this life is already simulated. Disconnecting leads to a harder world.|Do you still want to leave?|Disconnect|Keep this life|You wake in a cold room. Nobody knows your childhood nickname.|You protect the life you remember. This particular simulation is home.
What matters more to a good life?|The quality of what I feel|Real relationships and achievements
The experience machine|A pleasant life might lack independent relationships, achievement or contact with reality. Reversing the starting point separates these concerns from reluctance to change.|Status quo bias|Did you value a simulation more once you were already inside it?

A Bottle of~Love|A candlelit café|Closing time|2|33|8
You and your partner are drifting apart. A potion restores the feeling of falling in love. You both know how it works and freely agree to consider it.|Do you drink together?|Share the potion|Put it away
The feeling returns. You still disagree about where to live. A second dose could make that feel unimportant.|What do you do?|Take another dose|Face the disagreement|Moving no longer troubles you. The plans you cared about sit in an unopened notebook.|You spend a difficult night talking. The feeling lasts and the choice remains yours.
You rebuild trust over six months. You later learn that the café music was designed to lift your emotions.|Did the music cheapen it?|It changed things|Our effort counts|You choose silence for your next meeting. Old memories arrive without music.|You keep the playlist. The feeling had help and the conversations were yours.
What gives love its value?|The experience of mutual affection|The history and choices behind it
Authenticity in love|A feeling can have a cause outside our control and still be one we endorse. Consent, shared history and responsiveness to another person may matter.|Naturalness bias|Would a natural influence be more acceptable than a designed one with identical effects?

A Memory of~Rain|A memory archive|Monsoon evening|2|1|0
An archive can remove the pain of an old farewell. You keep the facts but lose the way the rain sounded that night.|Do you let go?|Remove the feeling|Keep it intact
You read an old letter. Your name is at the bottom, but it feels like someone else wrote it.|Restore a minute?|Bring it back|Close the letter|For a minute the rain has its old sound. You recognise the letter before you finish the first line.|You fold the letter carefully. The promise still has your signature.
Years pass. Your memory softens on its own. A recording could restore its intensity.|Would you play it?|Listen again|Let time work|A familiar storm fills the room. Revisiting the past becomes a new experience.|The facts stay. The person who remembers them changes without a dramatic break.
What holds you together over time?|A connected story of memories|Continuity of this living person
Memory and the self|Memory connects different stages of life. Gaps and reinterpretations complicate any rule that makes a person identical with what they remember.|Rosy retrospection|How much of the past you wanted to keep came from the way you remember it today?

The Unfinished~Portrait|A friend’s studio|Opening night|1|11|8
Your friend wants your opinion before her first exhibition. The portrait moves you, but the face feels unfinished. There is no time to repaint it.|What do you lead with?|What moved me|The unfinished face
She signs the canvas. Later a critic mentions the flaw. Your friend asks whether you noticed.|What do you say?|Admit I noticed|Explain my emphasis|She appreciates the admission and wonders if she can rely on your advice before another show.|She understands why you wanted her to enjoy the night. She asks for a different kind of help next time.
She covers the portrait. A visitor who loved the unfinished expression asks to see it again.|How do you respond?|Share their reaction|Stand by my view|She uncovers it. She has two honest reactions to work with.|The visitor offers to buy it anyway. You spoke for yourself alone.
What should guide a difficult conversation?|How my words make them feel|Being open about what I really think
Friendship and candour|Honesty can coexist with thoughtful timing. A friend’s request and the difference between an opinion and an error affect what candour requires.|Projection|Did you assume your friend wanted the same feedback as you?

The Machine~That Pleads|A robotics lab|Shutdown test|3|14|3
A robot asks you to delay shutdown. It describes cold spreading through its hands. Nobody knows if the report corresponds to feeling.|Will you pause the test?|Pause shutdown|Continue testing
The line came from a library of human dialogue. The robot also invented a way to avoid the cold room.|What weighs more?|New behaviour|Borrowed words|You extend the trial. Avoidance might express distress or an effective learned policy.|The words lose weight. Its avoidance still needs an explanation.
The robot falls silent. Its next version remembers the countdown and refuses to enter the lab. Engineers can explain every decision.|Does that settle it?|The account suffices|Experience stays open|You ask what a comparable explanation of a human would establish.|You want another kind of evidence. What measurement could satisfy you?
What counts most as evidence of a machine mind?|Coherent and flexible behaviour|Evidence for a felt inner life
Other minds and AI|Reporting pain, adapting to events and having experiences are different claims. A precautionary decision may be reasonable even while the question stays open.|Anthropomorphism|Would a plain box with no face have persuaded you as easily?

Pixels at the~Horizon|An artificial city|Frame 1|4|6|1
A physicist finds a repeating grid at the smallest observable scale. A stranger says this proves the city is simulated and offers to contact its operators.|How do you proceed?|Send a signal|Test the grid
A glowing reply predicts tomorrow’s rain to the second. It could come from an operator or a clever observer.|What would persuade you?|Another prediction|An independent test|The next prediction succeeds. Impressive knowledge still leaves both identities possible.|You choose a challenge after sealing the instruments. Success would narrow the explanations.
Every instrument confirms the grid. A second theory predicts the same pattern from natural laws.|What do you announce?|The observed pattern|The simulation idea|Others can use the result while disputing its origin.|The headline attracts attention. A reviewer asks which observation separates the theories.
If competing accounts fit the same evidence, what do you do?|Work with the best current model|Withhold belief until they diverge
Underdetermination|One discovery can fit several accounts of the world. A useful next experiment looks for a prediction on which they disagree. The grid is fictional.|Affirming the consequent|If a simulation would contain a grid, must every world with a grid be simulated?

The Driverless~Decision|A test track|Emergency simulation|3|9|2
A fictional collision simulation endangers either one passenger or three pedestrians. You must choose a rule before knowing where you will sit.|What should the car prioritise?|Fewer casualties|Its passenger
Your younger sister appears in the passenger seat. The pedestrians remain strangers.|Keep your rule?|Keep the rule|Make an exception|Your sister asks who gave you the right to volunteer her.|Your sister is protected. Every family can now ask for the same exception.
The simulator places you on the road with two colleagues. A vehicle carrying one stranger approaches.|Would you change your rule?|Change it|Keep it|You include the people outside. The manufacturer has to explain the risk to buyers.|You accept the risk from the pavement. A promise to the passenger comes at a public cost.
What should guide a public safety rule?|Minimise expected harm across people|Respect limits on imposing risk
Designing moral rules|This simplified simulation compares a rule chosen in advance with a choice made after discovering who is affected. Actual vehicles face uncertain outcomes and many possible actions.|Framing effect|Did moving the camera between the seat and street change which lives counted?

The Generation~Ship|Deep space|Year 1 of 400|5|20|9
A ship will take four centuries to reach its destination. Locking its route guarantees arrival. Future crews could choose to turn back or settle elsewhere.|Who controls the route?|Future crews|Lock the course
Two centuries later a crew votes to settle a moon. The founders are gone. Their contracts promised another destination.|What power do the old contracts have?|Advisory only|Binding|The ship becomes a town. Its new charter must decide how long it can bind the children.|The moon recedes. An ancient decision still determines the view from every window.
A safer world appears. The only override requires unanimous consent. One person refuses.|Do you revise the charter?|Hold a new vote|Keep the lock|The majority can change course. A lone dissenter loses a guarantee inherited at birth.|The safer world passes. One rule outlives every person who wrote it.
When does a future crew govern itself?|When it freely endorses the course|When it can genuinely change course
Freedom across generations|Long projects depend on commitments surviving their authors. An inherited decision can bring benefits while leaving little choice. Endorsement and an exit option offer different safeguards.|Temporal bias|Did the founders’ wishes feel more concrete because you met them first?
`;
const stories=book.trim().split(/\n\s*\n/).map((block,i)=>{
 const rows=block.split('\n').map(line=>line.split('|'));
 if(rows.map(r=>r.length).join()!=='6,4,6,6,3,4'||rows.flat().some(v=>!v.trim()))throw Error('Story '+(i+1));
 const [[name,place,time,d,other,axis],[intro,q,...actions],a,b,[question,...views],[topic,idea,trap,check]]=rows;
 const [head,tail]=name.split('~');
 return {id:i+1,group:Math.floor(i/4),head,tail,title:head+' '+tail,place,time,depth:+d,link:+other,axis:+axis,intro,q,actions,branches:[a,b],question,views:[...views,'I’m still unsure'],topic,idea,trap,check,read:readings[i]};
});
if(typeof module!=='undefined')module.exports={stories,topics,axes};
