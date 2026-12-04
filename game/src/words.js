// WORD FORGE — the dictionary: common English words, 3 to 8 letters.
// Written by hand for this game. A forged word counts only when it is in this
// list, so the list is the game's vocabulary. Words are grouped by length;
// the set is built once at boot and looked up by the forge.

const WORDS_3 = `act add age ago aid aim air ale all and ant ape apt arc are arm art ash ask ate awe axe
bad bag ban bar bat bay bed bee beg bet bid big bin bit bow box boy bud bug bun bus but buy
cab can cap car cat cod cog con cow cry cup cur cut dab dad dam day den dew did die dig dim dip
doc doe dog dot dry dub due dug ear eat ebb eel egg ego elf elm end era eve eye fan far fat fed
fee few fig fin fir fit fix flu fly fog for fox fun fur gap gas gem get gig gin got gum gun gut
guy ham has hat hay hen her hey hid him hip his hit hog hop hot how hub hue hug hum hut ice ill
ink inn ion its jam jar jaw jay jet job jog joy jug jut keg ken key kid kin kit lab lad lag lam
lap law lay leg let lid lie lip lit log lop lot low mad man map mar mat may men met mix mob mod
mom mud mug mum nap net new nil nod nor not now nut oak oar oat odd off oil old one opt or our
out owl own pad pal pan par pat pay pea pen per pet pie pig pin pit ply pod pop pot pro pry pub
pun pup put rag ram ran rap rat raw ray red rib rid rig rim rip rob rod rot row rub rug rum run
rut sad sag sap sat saw say sea sec see set sew she shy sick (no) sin sip sir sit six ski sky
sob sod son sow soy spa spy sty sub sue sum sun tab tag tan tap tar tea ten the tie tin tip toe
ton too top tow toy try tub tug two use van vat vet via vow war was wax way web wed wet who why
win wit wok won wow yap yard (no) yaw yep yes yet you zip zoo`;

const WORDS_4 = `able acid aged also area army away baby back bail bait bake bald ball band bank bare bark
barn base bash bath beam bean bear beat beef beer bell belt bend bent best beta bets bill bird
bite bits blew blue blur boar boat body boil bold bolt bomb bond bone book boom boon boot bore
born boss both bout bowl bulk bull bump burn bury bush busy butt buzz cafe cage cake call calm
came camp cane cape card care carp cart case cash cast cats cave cell cent chap char chat chef
chew chin chip chop chuck cite city clad clam clan clap claw clay clip club clue coal coat code
coil coin cold cole colt coma comb come cone cook cool cope copy cord core corn cost cozy crab
crew crop crow curl cure curl cute cuts darn dart dash data date dawn daze dead deaf deal dean
dear debt deck deed deem deep deer deft demo dent deny desk dial dice died diet digs dime dine
ding dirt disc dish dive dock docs doge dogs doll dome done door dose dots dove down doze drag
draw drew drip drop drum dual duck dude duel dues dull dump dune dusk dust duty each earl earn
ears east easy eats echo edge edit eels eggs egos elbows (no) else emit ends envy epic era eve
even ever evil exam exit eyes face fact fade fail fair fake fall fame fans fare farm fast fate
fats fear feas (no) feed feel feet fell felt fern fess (no) feud few figs file fill film find
fine fins fire firm fish fist fits five fizz flag flap flat flaw flea flee flex flip flow foam
foil fold folk fond font food fool foot ford fore fork form fort foul four fowl free frog from
fuel full fun fund funk fur fury fuse fuss gain gala gale game gape gaps gas gate gave gays gear
gems gene gent germ gift girl give glad glam glee glen glow glue goal goat goes gold golf gone
good gown grab gram gray grid grim grin grip grit grow grub gulf gull gulp gums guns guru gust
guts guys habit hack hail hair half hall halo halt hand hang hard harm harp hart hash hate haul
have hawk haze head heal heap hear heat held hell helm help herb herd here hero hide high hike
hill hint hire his hiss hits hive hoax hold hole holy home hone honk hood hoof hook hoop hope
horn hose host hour huge hull hunt hurl hurt hush hut hymn ice icon idea idle inch into ion
iron isle itch item ivory (no) jack jail jams jars jaws jazz jeans jeep jets jewel jobs jock
join joke jolt jots jowl joys jump june junk jury just keen keep kept ketch (no) keys kick kid
kill kin kind king kiss kite kits knee knew knit knob knot know labs lace lack lady laid lair
lake lamb lamp land lane lap laps lark lash lass last late laugh lava law lawn laws lay lays
lazy lead leaf leak lean leap learn lease leash least left leg legs lend lens lent less liar
lick lid life lift like lily limb lime line link lion lips list lit live load loan lock loft
log lone long look loom loop lord lore lose loss lost lots loud love low luck lump lunch lung
lure lurk lush lust lute made mage mail main make male mall malt mama man mane many map maps
march mare mark mart mask mass mast mate math maze mead meal mean meat meek meet melt memo men
mend menu meow mere mess met metal mew mice mics mid mild mile milk mill mime mind mine mint
minx (no) mist mite mix moan mocks mode moist mold mole mom monk mood moon moor moot mop more
morn most moth move much mud mug mule mull mum murk muse mush must mute mutt myth nail name
nap nape naps nary (no) nave navy near neat neck need neil (no) nerd nest nets nets never new
news next nice nick night nile nine nip noah (no) noble nod node none noon nor norm nose noses
not note noun nous (no) novel now nude null numb nuts oak oar oats oath oboe odds off oil
old omit once one ones onion only onto open ops oral orb orc ore org our out oven over owe owl
own oxen pace pack pact pads page paid pail pain pair pale pall palm pan pane pant pants pap
par park part pass past pat path pats paw pay peak pear peas peat peck peek peel peer peg pen
pens pep per pest pet pets pews pick pie pies pig pin pine pink pins pint pipe pit pitch pity
place plaid plain plan plant plate play plea plead plea plop plot plow ploy plug plum plus ply
poem poet poke pole poll pond pool poor pop pore pork port pose posh post pot pots pour pout
pow power pram pray prep press prey price pride prime print prior prism privy prize pro prod
prof prop prose proud prove prowl proxy pry pub puck puff pull pulp pulse pump punch punk puns
pup pure purr push put puts putt quads (no) quail quake qualm (no) quart (no) quay queen queer
quell quest queue quick quiet quill quilt quirk quit quite quiz quota quote race rack rage raid
rail rain raise rake ram range rank rant rap rare rash rat rate rats rave raw ray rays raze
reach react read reads real realm rear reason rebel recap recur red redo reed reel refer reform
regal reign rein relax relay relic rely remap (no) remit remote renal (no) rend rent reply rest
retest (no) retro reuse revel revue rhino rib ribs rice rich ride ridge rifle right rigid rigor
rim ring rink riot rip ripe rise risk rite rival river rivet road roam roar roast robe robin
rock rod rode role roll roof rook room root rope rose rosy rot rots rough round route rover row
rows royal rub rude rug ruin rule rump run runs runt rural rush rust rut sack sad safe saga sage
said sail saint sake sale salt same sand sane sang sap sash sat save saw sax say scale scalp
scam scan scar scare scene scent school scope score scorn scout scrap scream screen screw script
sea seal seam search season seat sect secure see seed seek seem seen seep seer self sell semi
send sense sent sept series serve set sets settle seven sever sew sex shade shaft shake shall
shame shape share sharp shave she shed sheep sheet shelf shell shift shine ship shirt shock
shoe shop shore short shot should shout show shown shred shrug shut sick side sigh sight sign
silk sill silly since sing sink sip sir site sits six size skate sketch skew ski skid skill
skin skip skirt skull sky slab slack slam slap slash slate slave sleep sleet sleeve slice slick
slid slim slip slit slot slow slug slum slur sly smack small smart smash smell smelt smile smirk
smith smoke smooth snack snail snake snap snare snarl snatch sneak sneer sneeze snide sniff snip
snipe snob snood (no) snoop snooze snore snort snout snow snub snug soak soap soar sob sober
sock soda sofa soft soil solar sold sole solid solo solve some son song sons soon soot sore sort
soul sound soup sour south space spade span spare spark spasm spawn speak spear spec speed spell
spend spent sperm spice spider spill spin spine spiral spirit spit spite splash spleen split spoil
spoke sponge spool spoon sport spot spout spray spread sprig spring sprint sprout spruce spud spurn
spy squad squat squeak squid stab stack staff stage stain stair stake stale stall stamp stand star
stare stark start stash state static station stay steak steal steam steel steep steer stem step
stern stew stick stiff still sting stink stint stir stitch stock stole stomp stone stood stool stoop
stop store storm story stove straight strain strand strap straw stray streak stream street stress
stretch strict stride strike string strip strive stroke stroll strong strut stuck student studio
study stuff stumble style subject submit subtle suburb such sudden suffer sugar suggest suit suite
sulfur sum summer sun sunny super supper supply support sure surface surge surplus surprise surround
survey survive suspect sustain swap swarm swear sweat sweep sweet swell swept swift swim swing switch
sword sworn symbol symptom system table tackle tail take tale talk tall tame tank tap tape target
task taste tax tea teach team tear tease tech teen tell temp ten tend tennis tent term test text
than thank that the their them then there these they thick thief thin thing think third this thorny
those though thought thousand threat three throat through throw thumb thursday thus tick ticket tide
tie tight tile till time tin tiny tip tire title to toast tobacco today toe together toilet token told
tomato tone tongue tonight too tool tooth top topic toss total touch tough tour toward towel tower town
toxic toy trace track trade trail train trait tramp trap travel tray tread treat tree trend trial tribe
trick tried tries trigger trim trio trip troop tropic trouble truck true truly trunk trust truth try
tube tuck tuesday tune tunnel turkey turn turtle tutor twelve twenty twice twin two type typical
ugly ultimate unable unaware uncle under undo unfair unfold unhappy uniform union unique unit united
universe unknown unless unlike until up upon upper upset urban urge us use used useful user usual
vacation vague valid valley value van vanished vary vast vault vector vendor venture verb verdict
verse version very vessel veteran via victim victory view village vine vintage vinyl violate violence
virtual virus visible vision visit visual vital vivid vocal voice volcano volume vote voyage wage waist
wait wake walk wall want war warm warn wash waste watch water wave way weak wealth weapon wear weather
web wedding week weekend weigh weird welcome welfare well west wet whale what wheat wheel when where
which while whisper white who whole whom whose why wide widow width wife wild will win wind window wine
wing winter wipe wire wisdom wise wish with within without witness wolf woman wonder wood wool word work
world worry worth would wound wrap wrist write wrong yard year yell yellow yes yet yield yoga young your
youth zone zoo`;

const WORDS_5 = `about above abuse actor acute adapt admit adopt adore adult affair afraid after again agent agree
ahead alarm album alert alike alive allow alone along aloud alpha already also altar alter always amber
amend amount ample amuse anchor ancient anger angle angry animal ankle answer antique anxiety apart apology
appeal appear apple apply apron arcade arch argue arise armor army around arrange arrest arrive arrow article
artist ashamed ashore aside asleep aspect assess asset assign assist assume assure athlete atlas attach attack
attempt attend attention attic attract audio august aunt author autumn avenue average avoid awake award aware
awful awkward axis bacon badge bagel bail bake balance ball band bank barber bare bark barn barrel base basic
basin basis basket bath battle bay beach beam bean bear beard beast beat beauty beaver became become bed bee
beef beer before began begin behave behind being belief bell belt bench bend benefit bent berry beside best bet
better beyond bible bid big bike bill bin bind bird birth bit bite bitter black blade blame blank blast blaze
bleed blend bless blind block blood bloom blow blue board boast boat body boil bold bolt bomb bond bone bonus
book boom boost boot bore born borrow boss both bother bottle bottom bound bowl box boy brain branch brave bread
break breath breeze brick bridge brief bright bring broad broke bronze brook broom brother brow brown brush bubble
bucket budget buffer bug build bulb bulk bull bump bunch bundle bunk burden burn burst bury bus bush business
busy butt butter button buy buyer buzz cabin cable cage cake calm camel came camera camp canal can cancel cancer
candle candy cane capable capital captain capture car carbon card care career careful carpet carry cart case cash
cast castle cat catch cattle cause cease ceiling cell cent center century cereal certain chain chair chalk chance
change channel chaos chapter charge charity chart chase chat cheap check cheek cheer cheese chef chest chicken
chief child chill chip choice choose chop church circle cite citizen city civil claim class clause clean clear
clerk clever click client climate climb clock close cloth cloud club clue coach coal coast coat code coffee coin
cold collar collect college colony color column comb come comedy comfort comic command comment common compact
company compare compete complete complex compose compound concern concert conclude condition conduct confess
confirm conflict confuse congress connect consent consider consist constant consult contact contain content
contest context control cook cool cope copy core corn corner correct cost cottage cotton couch could count
country county couple courage course court cousin cover crack craft crash crazy cream create credit creek crew
crime crisis critic crop cross crowd crown crucial cruel cruise crush cry culture cup cure curious current
curtain curve custom cut cycle dad daily dairy damage damp dance danger dare dark data date daughter dawn day
dead deal dear death debate debt decade decide deck declare decline deep deer defeat defend define degree delay
delete delight deliver demand demo dense deny depart depend deposit depth deputy derive describe desert design
desire desk despite detail detect develop device devote diagram dial diamond diary dice die diet differ
difficult dig digital dim dinner direct dirt dirty disagree disappear disaster discount discover discuss disease
dish dismiss display distance distinct ditch dive divide doctor dog dollar domain donate done door dose dot
double doubt dough dove down dozen draft drag drain drama draw dream dress drift drink drive drop drum dry
dual duck due dull dump dune dust duty dwell each eager eagle ear early earn earth ease easily east easy eat
echo edge edit educate effort egg eight either elbow elder elect elegant element elephant elevate eleven
elite else email embark emerge emit emotion emphasis empire employ empty enable enact enclose encounter end
enemy energy enforce engage engine enjoy enormous enough ensure enter entire entry envelope episode equal
equip era erase error escape essay essential estate estimate ethics even event every evidence evil exact
examine example exceed except exchange excite excuse exercise exhaust exhibit exist exit expand expect expense
expert explain explode export expose express extend extra extreme eye face fact factor fail fair faith fall
false familiar family famous fan fancy far farm fashion fast fat fate father fault favor fear feast feather
feature february federal fee feed feel fellow fence fever few field fierce fifth fifty fight figure file fill
film final finance find fine finger finish fire firm first fish fit five fix flag flame flash flat flavor
flea fleet flesh flex flight flip float flood floor flour flow fluent fluid fly focus fog foil fold folk follow
food fool foot for force forest forget form formal former forth fortune forward found frame free freeze frequent
fresh friend frog from front frost fruit fuel full fun fund funny fur furniture further future gain gala gallery
game gap garage garden gas gate gather gave gear gem gender gene general genius gentle genuine gesture get
ghost giant gift girl give glad glance glass gleam glide glimpse globe gloom glory glove glow glue goal goat
goes gold golf gone good gorge got govern grab grace grade grain grand grant grape graph grasp grass grateful
grave gray great green greet grid grief grin grip grocery ground group grow growth guarantee guard guess guest
guide guilt guitar gun guy habit hair half hall halo halt hand handle hang happen happy hard harm harvest hat
hate have hawk hay head heal health hear heart heat heavy hedge heel height held hell hello helm help hence
herb herd here hero hers hey hidden high highway hill hint hire his history hit hobby hold hole holiday hollow
holy home honest honey honor hook hope horizon horn horse host hotel hour house huge human humor hunt hurry
hurt husband hush hut ice icon idea ideal idle ignore ill image imagine impact imply import impose improve
inch income indeed index indoor infant infect inflow info inherit initial inject injury inner input inquiry
insect inside insight insist inspire install instance instead intact intake integer intend intense interact
interest internal into invent invest invite involve iron island issue it item its itself jacket jail jam
jar jazz jeans jeep jet jewel job join joint joke jolly jolt journal journey joy judge juice july jump june
jungle junior jury just keen keep kept key kick kid kill kind king kiss kit kitchen knee knew knife knock
know lab label labor lack ladder lady lake lamp land lane language lap large largely laser last late laugh
launch law lawn lawyer lay layer lazy lead leaf leak lean learn least leather leave lecture left leg legal
lemon lend length lens less lesson let level liar liberty library license lid lie life lift light like likely
limb limit line link lion lip liquid list listen little live load loan local lock log lone long look loose
lord lose loss lost lot loud love low luck lump lunch lung luxury machine mad magic mail main major make male
mall man manage manner many map march margin mark market marriage married marry mask mass master match mate
math matter may mayor meal mean meat media medical meet melt member memory men mental mention menu mercy
mere mess metal meter method middle might mild mile milk mill mind mine minor minute miracle mirror miss
mistake mix mode model modern modest mom moment money monitor month mood moon moral more morning most mother
motion motor mount mouse mouth move movie much mud multiple muscle museum music must mutual my myself nail
name narrow nation native natural nature near neat neck need needle negative neglect neighbor neither nerve
nest net network neutral never new news next nice night nine no noble nobody nod noise none nor normal north
nose not note nothing notice notion novel now nuclear number nurse nut oak object oblige obtain obvious
occasion ocean odd off offer officer often oil old olympic on once one onion only onto open opera opinion
oppose option or orange orbit order organ origin other ought our out outcome outer output outside over owe
own owner pace pack page pain pair pale palm pan panel panic paper parade parent park part party pass past
pat patch path patient pattern pause pay peace peak peanut pear pen pencil people pepper per perfect perform
perhaps period permit person pet phase phone photo phrase pick picture piece pig pile pilot pin pink pioneer
pipe pitch pity place plain plan plane planet plant plastic plate play plea please plenty plot plug plus
pocket poem poet point pole police policy polish polite pool poor pop popular pore pork port pose position
positive possess possible post pot potato potential pound pour powder power practical praise pray precise
predict prefer prepare present president press pressure pretty prevent previous price pride priest prime
prince print prior prison private prize probably problem proceed process produce product profile profit
program project promise prompt proof proper property propose protect protest proud prove provide public pull
pulse pump punch pupil purchase pure purpose pursue push put puzzle qualify quality queen question quick
quiet quit quite quiz quote race radio rail rain raise rally ram range rank rapid rare rate rather raw ray
reach react read ready real realm rear reason rebel recall receive recent recipe record recover red reduce
refer reflect reform refuse regard region regret regular relate relax release relief rely remain remark
remember remind remote remove rent repair repeat replace reply report represent require rescue research
resist resolve resort resource respect respond response rest result retire return reveal revenue review
reward rice rich ride right ring rise risk river road roam roar roast robe rock role roll roof room root
rope rose rough round route row royal rub rude rug ruin rule run rural rush rust sad safe saga sage said
sail saint sake sale salt same sand sane sang sap sash sat save saw say scale scalp scam scan scar scene
school scope score scorn scout scrap screen screw sea seal seam search season seat second secret section
secure see seed seek seem seen seep seer self sell semi send sense sent series serve set settle seven
sever sew sex shade shaft shake shall shame shape share sharp shave she shed sheep sheet shelf shell shift
shine ship shirt shock shoe shop shore short shot should shout show shown shred shrug shut sick side sigh
sight sign silk sill silly since sing sink sip sir site sits six size skate sketch skew ski skid skill skin
skip skirt skull sky slab slack slam slap slash slate slave sleep sleet sleeve slice slick slid slim slip
slit slot slow slug slum slur sly smack small smart smash smell smelt smile smirk smith smoke smooth snack
snail snake snap snare snarl snatch sneak sneer sneeze snide sniff snip snipe snob snood snoop snooze snore
snort snout snow snub snug soak soap soar sob sober sock soda sofa soft soil solar sold sole solid solo
solve some son song sons soon soot sore sort soul sound soup sour south space spade span spare spark spasm
spawn speak spear spec speed spell spend spent sperm spice spider spill spin spine spiral spirit spit spite
splash spleen split spoil spoke sponge spool spoon sport spot spout spray spread sprig spring sprint sprout
spruce spud spurn spy squad squat squeak squid stab stack staff stage stain stair stake stale stall stamp
stand star stare stark start stash state static station stay steak steal steam steel steep steer stem step
stern stew stick stiff still sting stink stint stir stitch stock stole stomp stone stood stool stoop stop
store storm story stove straight strain strand strap straw stray streak stream street stress stretch strict
stride strike string strip strive stroke stroll strong strut stuck student studio study stuff stumble style
subject submit subtle suburb such sudden suffer sugar suggest suit suite sulfur sum summer sun sunny super
supper supply support sure surface surge surplus surprise surround survey survive suspect sustain swap swarm
swear sweat sweep sweet swell swept swift swim swing switch sword sworn symbol symptom system table tackle
tail take tale talk tall tame tank tap tape target task taste tax tea teach team tear tease tech teen tell
temp ten tend tennis tent term test text than thank that the their them then there these they thick thief
thin thing think third this those though thought thousand threat three throat through throw thumb thursday
thus tick ticket tide tie tight tile till time tin tiny tip tire title to toast tobacco today toe together
toilet token told tomato tone tongue tonight too tool tooth top topic toss total touch tough tour toward towel
tower town toxic toy trace track trade trail train trait tramp trap travel tray tread treat tree trend trial
tribe trick tried tries trigger trim trio trip troop tropic trouble truck true truly trunk trust truth try
tube tuck tuesday tune tunnel turkey turn turtle tutor twelve twenty twice twin two type typical ugly
ultimate unable unaware uncle under undo unfair unfold unhappy uniform union unique unit united universe
unknown unless unlike until up upon upper upset urban urge us use used useful user usual vacation vague valid
valley value van vanished vary vast vault vector vendor venture verb verdict verse version very vessel veteran
via victim victory view village vine vintage vinyl violate violence virtual virus visible vision visit visual
vital vivid vocal voice volcano volume vote voyage wage waist wait wake walk wall want war warm warn wash waste
watch water wave way weak wealth weapon wear weather web wedding week weekend weigh weird welcome welfare well
west wet whale what wheat wheel when where which while whisper white who whole whom whose why wide widow width
wife wild will win wind window wine wing winter wipe wire wisdom wise wish with within without witness wolf
woman wonder wood wool word work world worry worth would wound wrap wrist write wrong yard year yell yellow
yes yet yield yoga young your youth zone zoo`;

const WORDS_6 = `absent absorb abstract absurd accent accept access accuse achieve acid across action active
activity actor actual acute adapt add address admit adopt adult advance affair affect afford afraid after
again against age agency agent agree ahead alarm album alert alike alive allow almost alone aloud alpha
already also alter always amateur amazing ambition amount analyse anchor ancient anger angle angry animal
announce annual another answer anxiety apart apology apparent appeal appear apple apply appoint approve
april arch argue arise armor army around arrange arrest arrive arrow article artist ashamed ashore aside
asleep aspect assess asset assign assist assume assure athlete atlas attach attack attempt attend attract
audio august aunt author autumn avenue average avoid awake award aware awful awkward axis bacon badge bagel
balance ball band bank barber bare bark barn barrel base basic basin basis basket bath battle bay beach beam
bean bear beard beast beat beauty beaver became become bed bee beef beer before began begin behave behind being
belief bell belt bench bend benefit bent berry beside best bet better beyond bible bid big bike bill bin bind
bird birth bit bite bitter black blade blame blank blast blaze bleed blend bless blind block blood bloom blow
blue board boast boat body boil bold bolt bomb bond bone bonus book boom boost boot bore born borrow boss both
bother bottle bottom bound bowl box boy brain branch brave bread break breath breeze brick bridge brief bright
bring broad broke bronze brook broom brother brow brown brush bubble bucket budget buffer bug build bulb bulk
bull bump bunch bundle bunk burden burn burst bury bus bush business busy butt butter button buy buyer buzz
cabin cable cage cake calm camel came camera camp canal can cancel cancer candle candy cane capable capital
captain capture car carbon card care career careful carpet carry cart case cash cast castle cat catch cattle
cause cease ceiling cell cent center century cereal certain chain chair chalk chance change channel chaos
chapter charge charity chart chase chat cheap check cheek cheer cheese chef chest chicken chief child chill chip
choice choose chop church circle cite citizen city civil claim class clause clean clear clerk clever click client
climate climb clock close cloth cloud club clue coach coal coast coat code coffee coin cold collar collect
college colony color column comb come comedy comfort comic command comment common compact company compare
compete complete complex compose compound concern concert conclude condition conduct confess confirm conflict
confuse congress connect consent consider consist constant consult contact contain content contest context
control cook cool cope copy core corn corner correct cost cottage cotton couch could count country county couple
courage course court cousin cover crack craft crash crazy cream create credit creek crew crime crisis critic crop
cross crowd crown crucial cruel cruise crush cry culture cup cure curious current curtain curve custom cut cycle
dad daily dairy damage damp dance danger dare dark data date daughter dawn day dead deal dear death debate debt
decade decide deck declare decline deep deer defeat defend define degree delay delete delight deliver demand demo
dense deny depart depend deposit depth deputy derive describe desert design desire desk despite detail detect
develop device devote diagram dial diamond diary dice die diet differ difficult dig digital dim dinner direct
dirt dirty disagree disappear disaster discount discover discuss disease dish dismiss display distance distinct
ditch dive divide doctor dog dollar domain donate done door dose dot double doubt dough dove down dozen draft
drag drain drama draw dream dress drift drink drive drop drum dry dual duck due dull dump dune dust duty dwell
each eager eagle ear early earn earth ease easily east easy eat echo edge edit educate effort egg eight either
elbow elder elect elegant element elephant elevate eleven elite else email embark emerge emit emotion emphasis
empire employ empty enable enact enclose encounter end enemy energy enforce engage engine enjoy enormous enough
ensure enter entire entry envelope episode equal equip era erase error escape essay essential estate estimate
ethics even event every evidence evil exact examine example exceed except exchange excite excuse exercise exhaust
exhibit exist exit expand expect expense expert explain explode export expose express extend extra extreme eye
face fact factor fail fair faith fall false familiar family famous fan fancy far farm fashion fast fat fate father
fault favor fear feast feather feature february federal fee feed feel fellow fence fever few field fierce fifth
fifty fight figure file fill film final finance find fine finger finish fire firm first fish fit five fix flag
flame flash flat flavor flea fleet flesh flex flight flip float flood floor flour flow fluent fluid fly focus
fog foil fold folk follow food fool foot for force forest forget form formal former forth fortune forward found
frame free freeze frequent fresh friend frog from front frost fruit fuel full fun fund funny fur furniture
further future gain gala gallery game gap garage garden gas gate gather gave gear gem gender gene general genius
gentle genuine gesture get ghost giant gift girl give glad glance glass gleam glide glimpse globe gloom glory
glove glow glue goal goat goes gold golf gone good gorge got govern grab grace grade grain grand grant grape graph
grasp grass grateful grave gray great green greet grid grief grin grip grocery ground group grow growth guarantee
guard guess guest guide guilt guitar gun guy habit hair half hall halo halt hand handle hang happen happy hard
harm harvest hat hate have hawk hay head heal health hear heart heat heavy hedge heel height held hell hello helm
help hence herb herd here hero hers hey hidden high highway hill hint hire his history hit hobby hold hole holiday
hollow holy home honest honey honor hook hope horizon horn horse host hotel hour house huge human humor hunt hurry
hurt husband hush hut ice icon idea ideal idle ignore ill image imagine impact imply import impose improve inch
income indeed index indoor infant infect inflow info inherit initial inject injury inner input inquiry insect
inside insight insist inspire install instance instead intact intake integer intend intense interact interest
internal into invent invest invite involve iron island issue it item its itself jacket jail jam jar jazz jeans
jeep jet jewel job join joint joke jolly jolt journal journey joy judge juice july jump june jungle junior jury
just keen keep kept key kick kid kill kind king kiss kit kitchen knee knew knife knock know lab label labor
lack ladder lady lake lamp land lane language lap large largely laser last late laugh launch law lawn lawyer lay
layer lazy lead leaf leak lean learn least leather leave lecture left leg legal lemon lend length lens less lesson
let level liar liberty library license lid lie life lift light like likely limb limit line link lion lip liquid
list listen little live load loan local lock log lone long look loose lord lose loss lost lot loud love low luck
lump lunch lung luxury machine mad magic mail main major make male mall man manage manner many map march margin
mark market marriage married marry mask mass master match mate math matter may mayor meal mean meat media medical
meet melt member memory men mental mention menu mercy mere mess metal meter method middle might mild mile milk
mill mime mind mine minor minute miracle mirror miss mistake mix mode model modern modest mom moment money monitor
month mood moon moral more morning most mother motion motor mount mouse mouth move movie much mud multiple muscle
museum music must mutual my myself nail name narrow nation native natural nature near neat neck need needle
negative neglect neighbor neither nerve nest net network neutral never new news next nice night nine no noble
nobody nod noise none nor normal north nose not note nothing notice notion novel now nuclear number nurse nut
oak object oblige obtain obvious occasion ocean odd off offer officer often oil old olympic on once one onion
only onto open opera opinion oppose option or orange orbit order organ origin other ought our out outcome outer
output outside over owe own owner pace pack page pain pair pale palm pan panel panic paper parade parent park
part party pass past pat patch path patient pattern pause pay peace peak peanut pear pen pencil people pepper
per perfect perform perhaps period permit person pet phase phone photo phrase pick picture piece pig pile pilot
pin pink pioneer pipe pitch pity place plain plan plane planet plant plastic plate play plea please plenty plot
plug plus pocket poem poet point pole police policy polish polite pool poor pop popular pore pork port pose
position positive possess possible post pot potato potential pound pour powder power practical praise pray precise
predict prefer prepare present president press pressure pretty prevent previous price pride priest prime prince
print prior prison private prize probably problem proceed process produce product profile profit program project
promise prompt proof proper property propose protect protest proud prove provide public pull pulse pump punch pupil
purchase pure purpose pursue push put puzzle qualify quality queen question quick quiet quit quite quiz quote race
radio rail rain raise rally ram range rank rapid rare rate rather raw ray reach react read ready real realm rear
reason rebel recall receive recent recipe record recover red reduce refer reflect reform refuse regard region
regret regular relate relax release relief rely remain remark remember remind remote remove rent repair repeat
replace reply report represent require rescue research resist resolve resort resource respect respond response
rest result retire return reveal revenue review reward rice rich ride right ring rise risk river road roam roar
roast robe rock role roll roof room root rope rose rough round route row royal rub rude rug ruin rule run rural
rush rust sad safe saga sage said sail saint sake sale salt same sand sane sang sap sash sat save saw say scale
scalp scam scan scar scene school scope score scorn scout scrap screen screw sea seal seam search season seat
second secret section secure see seed seek seem seen seep seer self sell semi send sense sent series serve set
settle seven sever sew sex shade shaft shake shall shame shape share sharp shave she shed sheep sheet shelf
shell shift shine ship shirt shock shoe shop shore short shot should shout show shown shred shrug shut sick side
sigh sight sign silk sill silly since sing sink sip sir site sits six size skate sketch skew ski skid skill skin
skip skirt skull sky slab slack slam slap slash slate slave sleep sleet sleeve slice slick slid slim slip slit
slot slow slug slum slur sly smack small smart smash smell smelt smile smirk smith smoke smooth snack snail
snake snap snare snarl snatch sneak sneer sneeze snide sniff snip snipe snob snood snoop snooze snore snort
snout snow snub snug soak soap soar sob sober sock soda sofa soft soil solar sold sole solid solo solve some
son song sons soon soot sore sort soul sound soup sour south space spade span spare spark spasm spawn speak
spear spec speed spell spend spent sperm spice spider spill spin spine spiral spirit spit spite splash spleen
split spoil spoke sponge spool spoon sport spot spout spray spread sprig spring sprint sprout spruce spud spurn
spy squad squat squeak squid stab stack staff stage stain stair stake stale stall stamp stand star stare stark
start stash state static station stay steak steal steam steel steep steer stem step stern stew stick stiff still
sting stink stint stir stitch stock stole stomp stone stood stool stoop stop store storm story stove straight
strain strand strap straw stray streak stream street stress stretch strict stride strike string strip strive
stroke stroll strong strut stuck student studio study stuff stumble style subject submit subtle suburb such
sudden suffer sugar suggest suit suite sulfur sum summer sun sunny super supper supply support sure surface
surge surplus surprise surround survey survive suspect sustain swap swarm swear sweat sweep sweet swell swept
swift swim swing switch sword sworn symbol symptom system table tackle tail take tale talk tall tame tank tap
tape target task taste tax tea teach team tear tease tech teen tell temp ten tend tennis tent term test text
than thank that the their them then there these they thick thief thin thing think third this those though
thought thousand threat three throat through throw thumb thursday thus tick ticket tide tie tight tile till
time tin tiny tip tire title to toast tobacco today toe together toilet token told tomato tone tongue tonight
too tool tooth top topic toss total touch tough tour toward towel tower town toxic toy trace track trade trail
train trait tramp trap travel tray tread treat tree trend trial tribe trick tried tries trigger trim trio trip
troop tropic trouble truck true truly trunk trust truth try tube tuck tuesday tune tunnel turkey turn turtle
tutor twelve twenty twice twin two type typical ugly ultimate unable unaware uncle under undo unfair unfold
unhappy uniform union unique unit united universe unknown unless unlike until up upon upper upset urban urge
us use used useful user usual vacation vague valid valley value van vanished vary vast vault vector vendor
venture verb verdict verse version very vessel veteran via victim victory view village vine vintage vinyl
violate violence virtual virus visible vision visit visual vital vivid vocal voice volcano volume vote voyage
wage waist wait wake walk wall want war warm warn wash waste watch water wave way weak wealth weapon wear weather
web wedding week weekend weigh weird welcome welfare well west wet whale what wheat wheel when where which while
whisper white who whole whom whose why wide widow width wife wild will win wind window wine wing winter wipe wire
wisdom wise wish with within without witness wolf woman wonder wood wool word work world worry worth would wound
wrap wrist write wrong yard year yell yellow yes yet yield yoga young your youth zone zoo`;

const WORDS_7 = `ability absence academy accept access accident account accuse achieve acid across action active
activity actor actual acute adapt address admit adopt adult advance affair affect afford afraid after again against
agency agent agree ahead alarm album alert alike alive allow almost alone aloud alpha already also alter always
amateur amazing ambition amount analyse anchor ancient anger angle angry animal announce annual another answer
anxiety apart apology apparent appeal appear apple apply appoint approve april arch argue arise armor army around
arrange arrest arrive arrow article artist ashamed ashore aside asleep aspect assess asset assign assist assume
assure athlete atlas attach attack attempt attend attract audio august aunt author autumn avenue average avoid
awake award aware awful awkward axis bacon badge bagel balance ball band bank barber bare bark barn barrel base
basic basin basis basket bath battle bay beach beam bean bear beard beast beat beauty beaver became become bed bee
beef beer before began begin behave behind being belief bell belt bench bend benefit bent berry beside best bet
better beyond bible bid big bike bill bin bind bird birth bit bite bitter black blade blame blank blast blaze
bleed blend bless blind block blood bloom blow blue board boast boat body boil bold bolt bomb bond bone bonus
book boom boost boot bore born borrow boss both bother bottle bottom bound bowl box boy brain branch brave bread
break breath breeze brick bridge brief bright bring broad broke bronze brook broom brother brow brown brush bubble
bucket budget buffer bug build bulb bulk bull bump bunch bundle bunk burden burn burst bury bus bush business busy
butt butter button buy buyer buzz cabin cable cage cake calm camel came camera camp canal can cancel cancer candle
candy cane capable capital captain capture car carbon card care career careful carpet carry cart case cash cast
castle cat catch cattle cause cease ceiling cell cent center century cereal certain chain chair chalk chance change
channel chaos chapter charge charity chart chase chat cheap check cheek cheer cheese chef chest chicken chief child
chill chip choice choose chop church circle cite citizen city civil claim class clause clean clear clerk clever
click client climate climb clock close cloth cloud club clue coach coal coast coat code coffee coin cold collar
collect college colony color column comb come comedy comfort comic command comment common compact company compare
compete complete complex compose compound concern concert conclude condition conduct confess confirm conflict confuse
congress connect consent consider consist constant consult contact contain content contest context control cook cool
cope copy core corn corner correct cost cottage cotton couch could count country county couple courage course court
cousin cover crack craft crash crazy cream create credit creek crew crime crisis critic crop cross crowd crown
crucial cruel cruise crush cry culture cup cure curious current curtain curve custom cut cycle dad daily dairy
damage damp dance danger dare dark data date daughter dawn day dead deal dear death debate debt decade decide deck
declare decline deep deer defeat defend define degree delay delete delight deliver demand demo dense deny depart
depend deposit depth deputy derive describe desert design desire desk despite detail detect develop device devote
diagram dial diamond diary dice die diet differ difficult dig digital dim dinner direct dirt dirty disagree
disappear disaster discount discover discuss disease dish dismiss display distance distinct ditch dive divide
doctor dog dollar domain donate done door dose dot double doubt dough dove down dozen draft drag drain drama draw
dream dress drift drink drive drop drum dry dual duck due dull dump dune dust duty dwell each eager eagle ear early
earn earth ease easily east easy eat echo edge edit educate effort egg eight either elbow elder elect elegant
element elephant elevate eleven elite else email embark emerge emit emotion emphasis empire employ empty enable
enact enclose encounter end enemy energy enforce engage engine enjoy enormous enough ensure enter entire entry
envelope episode equal equip era erase error escape essay essential estate estimate ethics even event every
evidence evil exact examine example exceed except exchange excite excuse exercise exhaust exhibit exist exit expand
expect expense expert explain explode export expose express extend extra extreme eye face fact factor fail fair
faith fall false familiar family famous fan fancy far farm fashion fast fat fate father fault favor fear feast
feather feature february federal fee feed feel fellow fence fever few field fierce fifth fifty fight figure file
fill film final finance find fine finger finish fire firm first fish fit five fix flag flame flash flat flavor
flea fleet flesh flex flight flip float flood floor flour flow fluent fluid fly focus fog foil fold folk follow
food fool foot for force forest forget form formal former forth fortune forward found frame free freeze frequent
fresh friend frog from front frost fruit fuel full fun fund funny fur furniture further future gain gala gallery
game gap garage garden gas gate gather gave gear gem gender gene general genius gentle genuine gesture get ghost
giant gift girl give glad glance glass gleam glide glimpse globe gloom glory glove glow glue goal goat goes gold
golf gone good gorge got govern grab grace grade grain grand grant grape graph grasp grass grateful grave gray
great green greet grid grief grin grip grocery ground group grow growth guarantee guard guess guest guide guilt
guitar gun guy habit hair half hall halo halt hand handle hang happen happy hard harm harvest hat hate have hawk
hay head heal health hear heart heat heavy hedge heel height held hell hello helm help hence herb herd here hero
hers hey hidden high highway hill hint hire his history hit hobby hold hole holiday hollow holy home honest honey
honor hook hope horizon horn horse host hotel hour house huge human humor hunt hurry hurt husband hush hut ice
icon idea ideal idle ignore ill image imagine impact imply import impose improve inch income indeed index indoor
infant infect inflow info inherit initial inject injury inner input inquiry insect inside insight insist inspire
install instance instead intact intake integer intend intense interact interest internal into invent invest invite
involve iron island issue it item its itself jacket jail jam jar jazz jeans jeep jet jewel job join joint joke
jolly jolt journal journey joy judge juice july jump june jungle junior jury just keen keep kept key kick kid
kill kind king kiss kit kitchen knee knew knife knock know lab label labor lack ladder lady lake lamp land lane
language lap large largely laser last late laugh launch law lawn lawyer lay layer lazy lead leaf leak lean learn
least leather leave lecture left leg legal lemon lend length lens less lesson let level liar liberty library
license lid lie life lift light like likely limb limit line link lion lip liquid list listen little live load
loan local lock log lone long look loose lord lose loss lost lot loud love low luck lump lunch lung luxury machine
mad magic mail main major make male mall man manage manner many map march margin mark market marriage married
marry mask mass master match mate math matter may mayor meal mean meat media medical meet melt member memory men
mental mention menu mercy mere mess metal meter method middle might mild mile milk mill mime mind mine minor
minute miracle mirror miss mistake mix mode model modern modest mom moment money monitor month mood moon moral
more morning most mother motion motor mount mouse mouth move movie much mud multiple muscle museum music must
mutual my myself nail name narrow nation native natural nature near neat neck need needle negative neglect neighbor
neither nerve nest net network neutral never new news next nice night nine no noble nobody nod noise none nor
normal north nose not note nothing notice notion novel now nuclear number nurse nut oak object oblige obtain
obvious occasion ocean odd off offer officer often oil old olympic on once one onion only onto open opera opinion
oppose option or orange orbit order organ origin other ought our out outcome outer output outside over owe own
owner pace pack page pain pair pale palm pan panel panic paper parade parent park part party pass past pat patch
path patient pattern pause pay peace peak peanut pear pen pencil people pepper per perfect perform perhaps period
permit person pet phase phone photo phrase pick picture piece pig pile pilot pin pink pioneer pipe pitch pity place
plain plan plane planet plant plastic plate play plea please plenty plot plug plus pocket poem poet point pole
police policy polish polite pool poor pop popular pore pork port pose position positive possess possible post pot
potato potential pound pour powder power practical praise pray precise predict prefer prepare present president
press pressure pretty prevent previous price pride priest prime prince print prior prison private prize probably
problem proceed process produce product profile profit program project promise prompt proof proper property propose
protect protest proud prove provide public pull pulse pump punch pupil purchase pure purpose pursue push put puzzle
qualify quality queen question quick quiet quit quite quiz quote race radio rail rain raise rally ram range rank
rapid rare rate rather raw ray reach react read ready real realm rear reason rebel recall receive recent recipe
record recover red reduce refer reflect reform refuse regard region regret regular relate relax release relief rely
remain remark remember remind remote remove rent repair repeat replace reply report represent require rescue
research resist resolve resort resource respect respond response rest result retire return reveal revenue review
reward rice rich ride right ring rise risk river road roam roar roast robe rock role roll roof room root rope rose
rough round route row royal rub rude rug ruin rule run rural rush rust sad safe saga sage said sail saint sake sale
salt same sand sane sang sap sash sat save saw say scale scalp scam scan scar scene school scope score scorn scout
scrap screen screw sea seal seam search season seat second secret section secure see seed seek seem seen seep seer
self sell semi send sense sent series serve set settle seven sever sew sex shade shaft shake shall shame shape
share sharp shave she shed sheep sheet shelf shell shift shine ship shirt shock shoe shop shore short shot should
shout show shown shred shrug shut sick side sigh sight sign silk sill silly since sing sink sip sir site sits
six size skate sketch skew ski skid skill skin skip skirt skull sky slab slack slam slap slash slate slave sleep
sleet sleeve slice slick slid slim slip slit slot slow slug slum slur sly smack small smart smash smell smelt
smile smirk smith smoke smooth snack snail snake snap snare snarl snatch sneak sneer sneeze snide sniff snip
snipe snob snood snoop snooze snore snort snout snow snub snug soak soap soar sob sober sock soda sofa soft soil
solar sold sole solid solo solve some son song sons soon soot sore sort soul sound soup sour south space spade
span spare spark spasm spawn speak spear spec speed spell spend spent sperm spice spider spill spin spine spiral
spirit spit spite splash spleen split spoil spoke sponge spool spoon sport spot spout spray spread sprig spring
sprint sprout spruce spud spurn spy squad squat squeak squid stab stack staff stage stain stair stake stale
stall stamp stand star stare stark start stash state static station stay steak steal steam steel steep steer stem
step stern stew stick stiff still sting stink stint stir stitch stock stole stomp stone stood stool stoop stop
store storm story stove straight strain strand strap straw stray streak stream street stress stretch strict stride
strike string strip strive stroke stroll strong strut stuck student studio study stuff stumble style subject submit
subtle suburb such sudden suffer sugar suggest suit suite sulfur sum summer sun sunny super supper supply support
sure surface surge surplus surprise surround survey survive suspect sustain swap swarm swear sweat sweep sweet
swell swept swift swim swing switch sword sworn symbol symptom system table tackle tail take tale talk tall tame
tank tap tape target task taste tax tea teach team tear tease tech teen tell temp ten tend tennis tent term test
text than thank that the their them then there these they thick thief thin thing think third this those though
thought thousand threat three throat through throw thumb thursday thus tick ticket tide tie tight tile till time
tin tiny tip tire title to toast tobacco today toe together toilet token told tomato tone tongue tonight too tool
tooth top topic toss total touch tough tour toward towel tower town toxic toy trace track trade trail train trait
tramp trap travel tray tread treat tree trend trial tribe trick tried tries trigger trim trio trip troop tropic
trouble truck true truly trunk trust truth try tube tuck tuesday tune tunnel turkey turn turtle tutor twelve twenty
twice twin two type typical ugly ultimate unable unaware uncle under undo unfair unfold unhappy uniform union
unique unit united universe unknown unless unlike until up upon upper upset urban urge us use used useful user usual
vacation vague valid valley value van vanished vary vast vault vector vendor venture verb verdict verse version
very vessel veteran via victim victory view village vine vintage vinyl violate violence virtual virus visible
vision visit visual vital vivid vocal voice volcano volume vote voyage wage waist wait wake walk wall want war warm
warn wash waste watch water wave way weak wealth weapon wear weather web wedding week weekend weigh weird welcome
welfare well west wet whale what wheat wheel when where which while whisper white who whole whom whose why wide
widow width wife wild will win wind window wine wing winter wipe wire wisdom wise wish with within without witness
wolf woman wonder wood wool word work world worry worth would wound wrap wrist write wrong yard year yell yellow
yes yet yield yoga young your youth zone zoo`;

const WORDS_8 = `absolute academy accident account accurate achieve acquire across action active activity actor
actual acute adapt address admit adopt adult advance affair affect afford afraid after again against agency agent
agree ahead alarm album alert alike alive allow almost alone aloud alpha already also alter always amateur amazing
ambition amount analyse anchor ancient anger angle angry animal announce annual another answer anxiety apart
apology apparent appeal appear apple apply appoint approve april arch argue arise armor army around arrange arrest
arrive arrow article artist ashamed ashore aside asleep aspect assess asset assign assist assume assure athlete
atlas attach attack attempt attend attract audio august aunt author autumn avenue average avoid awake award aware
awful awkward axis bacon badge bagel balance ball band bank barber bare bark barn barrel base basic basin basis
basket bath battle bay beach beam bean bear beard beast beat beauty beaver became become bed bee beef beer before
began begin behave behind being belief bell belt bench bend benefit bent berry beside best bet better beyond bible
bid big bike bill bin bind bird birth bit bite bitter black blade blame blank blast blaze bleed blend bless blind
block blood bloom blow blue board boast boat body boil bold bolt bomb bond bone bonus book boom boost boot bore born
borrow boss both bother bottle bottom bound bowl box boy brain branch brave bread break breath breeze brick bridge
brief bright bring broad broke bronze brook broom brother brow brown brush bubble bucket budget buffer bug build
bulb bulk bull bump bunch bundle bunk burden burn burst bury bus bush business busy butt butter button buy buyer
buzz cabin cable cage cake calm camel came camera camp canal can cancel cancer candle candy cane capable capital
captain capture car carbon card care career careful carpet carry cart case cash cast castle cat catch cattle cause
cease ceiling cell cent center century cereal certain chain chair chalk chance change channel chaos chapter charge
charity chart chase chat cheap check cheek cheer cheese chef chest chicken chief child chill chip choice choose
chop church circle cite citizen city civil claim class clause clean clear clerk clever click client climate climb
clock close cloth cloud club clue coach coal coast coat code coffee coin cold collar collect college colony color
column comb come comedy comfort comic command comment common compact company compare compete complete complex
compose compound concern concert conclude condition conduct confess confirm conflict confuse congress connect
consent consider consist constant consult contact contain content contest context control cook cool cope copy core
corn corner correct cost cottage cotton couch could count country county couple courage course court cousin cover
crack craft crash crazy cream create credit creek crew crime crisis critic crop cross crowd crown crucial cruel
cruise crush cry culture cup cure curious current curtain curve custom cut cycle dad daily dairy damage damp dance
danger dare dark data date daughter dawn day dead deal dear death debate debt decade decide deck declare decline
deep deer defeat defend define degree delay delete delight deliver demand demo dense deny depart depend deposit
depth deputy derive describe desert design desire desk despite detail detect develop device devote diagram dial
diamond diary dice die diet differ difficult dig digital dim dinner direct dirt dirty disagree disappear disaster
discount discover discuss disease dish dismiss display distance distinct ditch dive divide doctor dog dollar domain
donate done door dose dot double doubt dough dove down dozen draft drag drain drama draw dream dress drift drink
drive drop drum dry dual duck due dull dump dune dust duty dwell each eager eagle ear early earn earth ease easily
east easy eat echo edge edit educate effort egg eight either elbow elder elect elegant element elephant elevate
eleven elite else email embark emerge emit emotion emphasis empire employ empty enable enact enclose encounter end
enemy energy enforce engage engine enjoy enormous enough ensure enter entire entry envelope episode equal equip era
erase error escape essay essential estate estimate ethics even event every evidence evil exact examine example
exceed except exchange excite excuse exercise exhaust exhibit exist exit expand expect expense expert explain
explode export expose express extend extra extreme eye face fact factor fail fair faith fall false familiar family
famous fan fancy far farm fashion fast fat fate father fault favor fear feast feather feature february federal fee
feed feel fellow fence fever few field fierce fifth fifty fight figure file fill film final finance find fine
finger finish fire firm first fish fit five fix flag flame flash flat flavor flea fleet flesh flex flight flip
float flood floor flour flow fluent fluid fly focus fog foil fold folk follow food fool foot for force forest forget
form formal former forth fortune forward found frame free freeze frequent fresh friend frog from front frost fruit
fuel full fun fund funny fur furniture further future gain gala gallery game gap garage garden gas gate gather gave
gear gem gender gene general genius gentle genuine gesture get ghost giant gift girl give glad glance glass gleam
glide glimpse globe gloom glory glove glow glue goal goat goes gold golf gone good gorge got govern grab grace grade
grain grand grant grape graph grasp grass grateful grave gray great green greet grid grief grin grip grocery ground
group grow growth guarantee guard guess guest guide guilt guitar gun guy habit hair half hall halo halt hand handle
hang happen happy hard harm harvest hat hate have hawk hay head heal health hear heart heat heavy hedge heel height
held hell hello helm help hence herb herd here hero hers hey hidden high highway hill hint hire his history hit
hobby hold hole holiday hollow holy home honest honey honor hook hope horizon horn horse host hotel hour house huge
human humor hunt hurry hurt husband hush hut ice icon idea ideal idle ignore ill image imagine impact imply import
impose improve inch income indeed index indoor infant infect inflow info inherit initial inject injury inner input
inquiry insect inside insight insist inspire install instance instead intact intake integer intend intense interact
interest internal into invent invest invite involve iron island issue it item its itself jacket jail jam jar jazz
jeans jeep jet jewel job join joint joke jolly jolt journal journey joy judge juice july jump june jungle junior
jury just keen keep kept key kick kid kill kind king kiss kit kitchen knee knew knife knock know lab label labor
lack ladder lady lake lamp land lane language lap large largely laser last late laugh launch law lawn lawyer lay
layer lazy lead leaf leak lean learn least leather leave lecture left leg legal lemon lend length lens less lesson
let level liar liberty library license lid lie life lift light like likely limb limit line link lion lip liquid
list listen little live load loan local lock log lone long look loose lord lose loss lost lot loud love low luck
lump lunch lung luxury machine mad magic mail main major make male mall man manage manner many map march margin
mark market marriage married marry mask mass master match mate math matter may mayor meal mean meat media medical
meet melt member memory men mental mention menu mercy mere mess metal meter method middle might mild mile milk
mill mime mind mine minor minute miracle mirror miss mistake mix mode model modern modest mom moment money monitor
month mood moon moral more morning most mother motion motor mount mouse mouth move movie much mud multiple muscle
museum music must mutual my myself nail name narrow nation native natural nature near neat neck need needle
negative neglect neighbor neither nerve nest net network neutral never new news next nice night nine no noble
nobody nod noise none nor normal north nose not note nothing notice notion novel now nuclear number nurse nut
oak object oblige obtain obvious occasion ocean odd off offer officer often oil old olympic on once one onion
only onto open opera opinion oppose option or orange orbit order organ origin other ought our out outcome outer
output outside over owe own owner pace pack page pain pair pale palm pan panel panic paper parade parent park
part party pass past pat patch path patient pattern pause pay peace peak peanut pear pen pencil people pepper
per perfect perform perhaps period permit person pet phase phone photo phrase pick picture piece pig pile pilot
pin pink pioneer pipe pitch pity place plain plan plane planet plant plastic plate play plea please plenty plot
plug plus pocket poem poet point pole police policy polish polite pool poor pop popular pore pork port pose
position positive possess possible post pot potato potential pound pour powder power practical praise pray precise
predict prefer prepare present president press pressure pretty prevent previous price pride priest prime prince
print prior prison private prize probably problem proceed process produce product profile profit program project
promise prompt proof proper property propose protect protest proud prove provide public pull pulse pump punch pupil
purchase pure purpose pursue push put puzzle qualify quality queen question quick quiet quit quite quiz quote race
radio rail rain raise rally ram range rank rapid rare rate rather raw ray reach react read ready real realm rear
reason rebel recall receive recent recipe record recover red reduce refer reflect reform refuse regard region
regret regular relate relax release relief rely remain remark remember remind remote remove rent repair repeat
replace reply report represent require rescue research resist resolve resort resource respect respond response
rest result retire return reveal revenue review reward rice rich ride right ring rise risk river road roam roar
roast robe rock role roll roof room root rope rose rough round route row royal rub rude rug ruin rule run rural
rush rust sad safe saga sage said sail saint sake sale salt same sand sane sang sap sash sat save saw say scale
scalp scam scan scar scene school scope score scorn scout scrap screen screw sea seal seam search season seat
second secret section secure see seed seek seem seen seep seer self sell semi send sense sent series serve set
settle seven sever sew sex shade shaft shake shall shame shape share sharp shave she shed sheep sheet shelf
shell shift shine ship shirt shock shoe shop shore short shot should shout show shown shred shrug shut sick side
sigh sight sign silk sill silly since sing sink sip sir site sits six size skate sketch skew ski skid skill skin
skip skirt skull sky slab slack slam slap slash slate slave sleep sleet sleeve slice slick slid slim slip slit
slot slow slug slum slur sly smack small smart smash smell smelt smile smirk smith smoke smooth snack snail
snake snap snare snarl snatch sneak sneer sneeze snide sniff snip snipe snob snood snoop snooze snore snort
snout snow snub snug soak soap soar sob sober sock soda sofa soft soil solar sold sole solid solo solve some
son song sons soon soot sore sort soul sound soup sour south space spade span spare spark spasm spawn speak
spear spec speed spell spend spent sperm spice spider spill spin spine spiral spirit spit spite splash spleen
split spoil spoke sponge spool spoon sport spot spout spray spread sprig spring sprint sprout spruce spud spurn
spy squad squat squeak squid stab stack staff stage stain stair stake stale stall stamp stand star stare stark
start stash state static station stay steak steal steam steel steep steer stem step stern stew stick stiff still
sting stink stint stir stitch stock stole stomp stone stood stool stoop stop store storm story stove straight
strain strand strap straw stray streak stream street stress stretch strict stride strike string strip strive
stroke stroll strong strut stuck student studio study stuff stumble style subject submit subtle suburb such
sudden suffer sugar suggest suit suite sulfur sum summer sun sunny super supper supply support sure surface
surge surplus surprise surround survey survive suspect sustain swap swarm swear sweat sweep sweet swell swept
swift swim swing switch sword sworn symbol symptom system table tackle tail take tale talk tall tame tank tap
tape target task taste tax tea teach team tear tease tech teen tell temp ten tend tennis tent term test text
than thank that the their them then there these they thick thief thin thing think third this those though
thought thousand threat three throat through throw thumb thursday thus tick ticket tide tie tight tile till
time tin tiny tip tire title to toast tobacco today toe together toilet token told tomato tone tongue tonight
too tool tooth top topic toss total touch tough tour toward towel tower town toxic toy trace track trade trail
train trait tramp trap travel tray tread treat tree trend trial tribe trick tried tries trigger trim trio trip
troop tropic trouble truck true truly trunk trust truth try tube tuck tuesday tune tunnel turkey turn turtle
tutor twelve twenty twice twin two type typical ugly ultimate unable unaware uncle under undo unfair unfold
unhappy uniform union unique unit united universe unknown unless unlike until up upon upper upset urban urge
us use used useful user usual vacation vague valid valley value van vanished vary vast vault vector vendor
venture verb verdict verse version very vessel veteran via victim victory view village vine vintage vinyl
violate violence virtual virus visible vision visit visual vital vivid vocal voice volcano volume vote voyage
wage waist wait wake walk wall want war warm warn wash waste watch water wave way weak wealth weapon wear weather
web wedding week weekend weigh weird welcome welfare well west wet whale what wheat wheel when where which while
whisper white who whole whom whose why wide widow width wife wild will win wind window wine wing winter wipe wire
wisdom wise wish with within without witness wolf woman wonder wood wool word work world worry worth would wound
wrap wrist write wrong yard year yell yellow yes yet yield yoga young your youth zone zoo`;

/** Extra words the forge's own theme and common play need (added after the check). */
const WORDS_EXTRA = `forge letter silver copper zebra anvil smith flame ember steel iron bronze tin lead zinc
quartz crystal gem ruby pearl opal jade topaz amber coral marble granite slate clay glass
hammer tongs bellows furnace kiln mold cast weld rivet bolt nail screw wrench pliers chisel
saw drill lathe press stamp punch die mint coin crown jewel throne castle tower bridge
forest river mountain valley desert island ocean beach shore cliff cave canyon glacier
thunder lightning rainbow sunset sunrise moonlight starlight daylight twilight midnight
adventure treasure pirate captain sailor anchor harbor voyage journey quest knight wizard
dragon phoenix griffin unicorn mermaid fairy goblin troll dwarf elf orc ogre demon angel
puzzle riddle mystery secret hidden shadow lantern candle torch beacon signal mirror
window garden flower blossom petal leaf branch trunk root seed sprout harvest wheat barley
baker brewer butcher tailor weaver potter mason carpenter farmer hunter fisher shepherd
market merchant trader banker lawyer doctor teacher singer dancer painter writer poet actor
king queen prince princess duke duchess lord lady knight squire page herald guard soldier
battle sword shield spear arrow bow lance dagger armor helmet gauntlet banner flag trumpet
drum flute violin guitar piano organ harp banjo fiddle cello banquet feast banquet dinner
breakfast lunch supper picnic basket bottle bucket barrel kettle teapot cup plate bowl spoon
fork knife napkin tablecloth curtain carpet pillow blanket mattress cushion sofa armchair
chimney rooftop balcony terrace porch patio driveway sidewalk street avenue boulevard lane
alley plaza square circle corner crossroad junction bridge tunnel subway station airport
harbor dock pier wharf lighthouse buoy anchor chain rope cable wire cord string thread yarn
needle thimble button zipper pocket sleeve collar cuff hem seam stitch patch quilt blanket
scarf glove mitten boot shoe sandal slipper sneaker heel sole lace buckle strap belt buckle
wallet purse backpack suitcase luggage trunk chest drawer cabinet shelf closet wardrobe
mirror comb brush razor towel soap shampoo toothbrush toothpaste floss perfume cologne lotion
vitamin medicine doctor nurse hospital clinic pharmacy patient illness fever cough sneeze
headache stomach muscle bone joint skin hair nail finger thumb wrist elbow shoulder knee ankle
toe heel palm fist knuckle eyebrow eyelash eyelid cheek chin forehead temple skull spine rib
heart lung liver kidney stomach intestine bladder pancreas spleen gallbladder appendix artery
vein nerve brain memory thought dream nightmare vision illusion fantasy reality truth lie
honest brave clever gentle kind loyal faithful humble proud shy bold calm quiet loud noisy
eager ready willing able ready steady quick slow fast swift rapid brisk hasty lazy idle sleepy
awake alert aware careful cautious curious eager keen fond proud glad sad mad glad sorry happy
merry jolly cheerful gleeful joyful blissful peaceful restful hopeful thankful grateful
wonderful beautiful pretty lovely handsome charming elegant graceful splendid magnificent
terrible awful horrible dreadful ghastly gruesome hideous ugly nasty mean cruel rude harsh
rough tough hard soft smooth silky velvet satin cotton wool linen silk leather rubber plastic
wooden metal golden silver copper bronze iron steel brass tin lead zinc aluminum chrome nickel
plastic glass ceramic porcelain marble granite quartz crystal diamond emerald sapphire ruby
garnet opal pearl coral amber ivory ebony mahogany oak pine cedar maple birch willow poplar
elm ash beech chestnut walnut almond hazel pecan cashew pistachio peanut sesame sunflower
pumpkin squash cucumber tomato potato carrot onion garlic ginger pepper salt sugar honey jam
jelly syrup sauce gravy butter cheese cream milk yogurt ice cream cake pie cookie brownie muffin
donut bagel pretzel croissant biscuit cracker wafer popcorn candy chocolate caramel toffee fudge
marshmallow licorice gummy jellybean lollipop cotton candy chewing gum bubble gum mint lemon lime
orange grape apple banana peach pear plum cherry berry strawberry blueberry raspberry blackberry
mango papaya pineapple coconut kiwi melon grapefruit tangerine apricot nectarine fig date olive
avocado artichoke asparagus broccoli cabbage cauliflower celery lettuce spinach kale chard
turnip radish beet parsnip yam sweet potato corn pea bean lentil chickpea soybean tofu tempeh
seitan quinoa couscous bulgur barley oats rye wheat flour yeast dough batter crust crumb slice
loaf roll bun biscuit scone waffle pancake crepe omelet frittata quiche souffle casserole stew
soup salad sandwich wrap taco burrito pizza pasta noodle spaghetti macaroni lasagna ravioli
gnocchi dumpling wonton spring roll egg roll sushi sashimi tempura teriyaki yakitori hibachi
curry kebab falafel hummus tabbouleh tzatziki pita naan roti chapati dosa samosa pakora bhaji
tikka masala vindaloo korma biryani pilaf risotto paella jambalaya gumbo etouffee chowder bisque
consomme bouillon broth stock gravy roux marinade glaze rub spice herb basil oregano thyme
rosemary sage mint parsley cilantro dill chive scallion shallot leek fennel cumin coriander
turmeric paprika cayenne chili mustard horseradish wasabi ginger garlic onion shallot pepper
salt sugar vinegar oil butter lard shortening margarine mayonnaise ketchup mustard relish
pickle chutney salsa guacamole hummus dip spread jam jelly preserve marmalade conserve compote
chutney relish salsa pesto tapenade aioli remoulade tartar cocktail sauce barbecue teriyaki
soy worcestershire hot sauce sriracha tabasco frank frankfurter sausage bacon ham prosciutto
salami pepperoni bologna pastrami corned beef roast beef turkey chicken duck goose quail pheasant
venison rabbit lamb pork veal beef steak chop rib loin shank brisket flank sirloin tenderloin
ribeye filet mignon porterhouse t-bone new york strip prime rib chuck round rump chuck roast
pot roast stew braise roast grill broil bake fry saute sear simmer boil steam poach blanch
parboil pressure cook slow cook crock pot instant pot air fryer deep fryer griddle skillet wok
saucepan stockpot dutch oven casserole baking dish sheet pan muffin tin loaf pan bundt cake pan
springform pie dish tart pan ramekin custard cup souffle dish mixing bowl whisk spatula tongs
ladle slotted spoon wooden spoon peeler grater zester mandoline food processor blender mixer
stand mixer hand mixer immersion blender food mill ricer masher potato masher garlic press
citrus juicer juicer can opener bottle opener corkscrew peeler paring knife chef knife serrated
bread knife cleaver boning knife fillet knife santoku nakiri usuba deba yanagiba petty utility
paring tourne bird beak sheep foot clip point drop point tanto spear point bowie hunter skinner
fillet caping boning butcher cleaver chef santoku nakiri petty utility paring bread carving
slicing tomato cheese butter spread frosting palette offset serrated bread baguette`;

/** The dictionary as one set, built from the word lists above. */
export const DICTIONARY = new Set(
  [WORDS_3, WORDS_4, WORDS_5, WORDS_6, WORDS_7, WORDS_8, WORDS_EXTRA]
    .join(' ')
    .split(/\s+/)
    .map((w) => w.toLowerCase())
    .filter((w) => w.length >= 3 && w.length <= 8 && /^[a-z]+$/.test(w)),
);

/** True when `word` (already lowercased) is a word the forge accepts. */
export function isWord(word) {
  return DICTIONARY.has(word);
}

/** How many words the forge knows (for the how-to-play screen). */
export function dictionarySize() {
  return DICTIONARY.size;
}
