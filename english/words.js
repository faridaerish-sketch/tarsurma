// Сөздік: [ағылшынша, қазақша, сурет коды (img/<код>.webp)]
// Сөйлемдер: [ағылшынша, қазақша, сурет коды, саны, қарындаш түсі]
// Жаңа сөз қосу үшін жол қосып, суретін img/ ішіне салыңыз.
const W = s => s.trim().split('\n').map(l => { const [en, kk, c] = l.split('|').map(x => x.trim()); return { en, kk, c }; });
const TOPICS = [
  { id: 'hello', en: 'Hello', kk: 'Сәлемдесу', c: '1f44b', words: W(`
hello|сәлем|1f44b
yes|иә|1f44d
no|жоқ|1f44e
thanks|рақмет|1f64f
friend|дос|1f46d
happy|көңілді|1f600
sad|көңілсіз|1f622
love|жақсы көру|2764-fe0f`), say: [
    ['I am happy', 'Мен көңілдімін', '1f600'], ['I am sad', 'Мен көңілсізбін', '1f622'],
    ['Hello my friend', 'Сәлем, досым', '1f44b'], ['I love my friend', 'Мен досымды жақсы көремін', '1f46d']] },
  { id: 'letters', en: 'ABC', kk: 'Әріптер', c: '1f524', letters: true, words: W(`
A|алма|1f34e
B|доп|26bd
C|мысық|1f431
D|ит|1f436
E|жұмыртқа|1f95a
F|балық|1f41f
G|ешкі|1f410
H|қалпақ|1f452
I|мұз|1f9ca
J|шырын|1f9c3
K|батпырауық|1fa81
L|арыстан|1f981
M|ай|1f319
N|мұрын|1f443
O|апельсин|1f34a
P|қалам|1f58a-fe0f
Q|патшайым|1f478
R|робот|1f916
S|күн|1f31e
T|пойыз|1f682
U|қолшатыр|2602-fe0f
V|скрипка|1f3bb
W|қасқыр|1f43a
X|түлкі|1f98a
Y|йо-йо|1fa80
Z|зебра|1f993`), ex: 'apple ball cat dog egg fish goat hat ice juice kite lion moon nose orange pen queen robot sun train umbrella violin wolf fox yoyo zebra'.split(' '), say: [] },
  { id: 'colours', en: 'Colours', kk: 'Түстер', c: '1f3a8', words: [
    ['red', 'қызыл', '#e8291c'], ['blue', 'көк', '#1f6fe5'], ['green', 'жасыл', '#2ba84a'], ['yellow', 'сары', '#ffd21f'],
    ['orange', 'қызғылт сары', '#ff8a14'], ['pink', 'қызғылт', '#ff86bd'], ['black', 'қара', '#26262b'], ['white', 'ақ', '#ffffff']]
    .map(([en, kk, col]) => ({ en, kk, col })), say: [
    ['My pencil is red', 'Менің қарындашым қызыл', 0, 1, '#e8291c'], ['My pencil is blue', 'Менің қарындашым көк', 0, 1, '#1f6fe5'],
    ['It is a green pencil', 'Бұл — жасыл қарындаш', 0, 1, '#2ba84a'], ['I have a yellow pencil', 'Менде сары қарындаш бар', 0, 1, '#ffd21f']] },
  { id: 'numbers', en: 'Numbers', kk: 'Сандар', c: '1f522', words:
    'one бір,two екі,three үш,four төрт,five бес,six алты,seven жеті,eight сегіз,nine тоғыз,ten он'.split(',')
    .map((s, i) => ({ en: s.split(' ')[0], kk: s.split(' ')[1], n: i + 1 })), say: [
    ['I see two cats', 'Мен екі мысықты көремін', '1f431', 2], ['I have three apples', 'Менде үш алма бар', '1f34e', 3],
    ['I see five stars', 'Мен бес жұлдызды көремін', '2b50', 5], ['I have four balls', 'Менде төрт доп бар', '26bd', 4]] },
  { id: 'animals', en: 'Animals', kk: 'Жануарлар', c: '1f434', words: W(`
cat|мысық|1f431
dog|ит|1f436
cow|сиыр|1f42e
horse|жылқы|1f434
sheep|қой|1f411
duck|үйрек|1f986
fish|балық|1f41f
bear|аю|1f43b`), say: [
    ['It is a cat', 'Бұл — мысық', '1f431'], ['I have a dog', 'Менің итім бар', '1f436'],
    ['I see a horse', 'Мен жылқыны көремін', '1f434'], ['This is a cow', 'Мынау — сиыр', '1f42e']] },
  { id: 'food', en: 'Food', kk: 'Тағамдар', c: '1f34e', words: W(`
apple|алма|1f34e
banana|банан|1f34c
orange|апельсин|1f34a
bread|нан|1f35e
milk|сүт|1f95b
egg|жұмыртқа|1f95a
cake|торт|1f370
lemon|лимон|1f34b`), say: [
    ['I like apples', 'Мен алманы ұнатамын', '1f34e'], ['I like milk', 'Мен сүтті ұнатамын', '1f95b'],
    ['It is a banana', 'Бұл — банан', '1f34c'], ['This is an egg', 'Мынау — жұмыртқа', '1f95a']] },
  { id: 'family', en: 'Family', kk: 'Отбасы', c: '1f475', words: W(`
mum|ана|1f469
dad|әке|1f468
sister|әпке, сіңлі|1f467
brother|аға, іні|1f466
grandma|әже|1f475
grandpa|ата|1f474
baby|сәби|1f476`), say: [
    ['This is my mum', 'Мынау — менің анам', '1f469'], ['I love my dad', 'Мен әкемді жақсы көремін', '1f468'],
    ['I love my grandma', 'Мен әжемді жақсы көремін', '1f475'], ['He is my brother', 'Ол — менің ағам', '1f466']] },
  { id: 'body', en: 'My body', kk: 'Дене мүшелері', c: '270b', words: W(`
eye|көз|1f441-fe0f
ear|құлақ|1f442
nose|мұрын|1f443
mouth|ауыз|1f444
hand|қол|270b
leg|аяқ|1f9b5
foot|табан|1f9b6
tooth|тіс|1f9b7`), say: [
    ['This is my nose', 'Мынау — менің мұрным', '1f443'], ['I have two eyes', 'Менің екі көзім бар', '1f441-fe0f', 2],
    ['This is my hand', 'Мынау — менің қолым', '270b'], ['I have two ears', 'Менің екі құлағым бар', '1f442', 2]] },
  { id: 'school', en: 'School', kk: 'Мектеп', c: '1f392', words: W(`
book|кітап|1f4d5
pen|қалам|1f58a-fe0f
pencil|қарындаш|270f-fe0f
bag|сөмке|1f392
ruler|сызғыш|1f4cf
school|мектеп|1f3eb
teacher|мұғалім|1f469-200d-1f3eb
computer|компьютер|1f4bb`), say: [
    ['This is my book', 'Мынау — менің кітабым', '1f4d5'], ['I have a pen', 'Менің қаламым бар', '1f58a-fe0f'],
    ['It is my bag', 'Бұл — менің сөмкем', '1f392'], ['I go to school', 'Мен мектепке барамын', '1f3eb']] },
  { id: 'toys', en: 'Toys', kk: 'Ойыншықтар', c: '1f9f8', words: W(`
ball|доп|26bd
doll|қуыршақ|1fa86
teddy|қонжық|1f9f8
kite|батпырауық|1fa81
car|көлік|1f697
train|пойыз|1f682
robot|робот|1f916
balloon|шар|1f388`), say: [
    ['I have a ball', 'Менің добым бар', '26bd'], ['This is a robot', 'Мынау — робот', '1f916'],
    ['I like my teddy', 'Маған қонжығым ұнайды', '1f9f8'], ['It is a car', 'Бұл — көлік', '1f697']] },
  { id: 'clothes', en: 'Clothes', kk: 'Киімдер', c: '1f457', words: W(`
hat|қалпақ|1f452
dress|көйлек|1f457
coat|пальто|1f9e5
scarf|шарф|1f9e3
socks|шұлық|1f9e6
gloves|қолғап|1f9e4
shoes|аяқкиім|1f45f
jeans|джинсы|1f456`), say: [
    ['This is my hat', 'Мынау — менің қалпағым', '1f452'], ['I like my dress', 'Маған көйлегім ұнайды', '1f457'],
    ['I have a coat', 'Менің пальтом бар', '1f9e5'], ['I like my shoes', 'Маған аяқкиімім ұнайды', '1f45f']] },
  { id: 'actions', en: 'I can', kk: 'Қимылдар', c: '1f3c3', words: W(`
run|жүгіру|1f3c3
walk|жүру|1f6b6
swim|жүзу|1f3ca
dance|билеу|1f483
sing|ән айту|1f3a4
read|оқу|1f4d6
write|жазу|270d-fe0f
sleep|ұйықтау|1f634`), say: [
    ['I can run', 'Мен жүгіре аламын', '1f3c3'], ['I can swim', 'Мен жүзе аламын', '1f3ca'],
    ['I can dance', 'Мен билей аламын', '1f483'], ['I can read', 'Мен оқи аламын', '1f4d6']] },
  { id: 'nature', en: 'Nature', kk: 'Табиғат', c: '1f308', words: W(`
sun|күн|1f31e
moon|ай|1f319
star|жұлдыз|2b50
cloud|бұлт|2601-fe0f
rain|жаңбыр|1f327-fe0f
snow|қар|2744-fe0f
tree|ағаш|1f333
rainbow|кемпірқосақ|1f308`), say: [
    ['I see the sun', 'Мен күнді көремін', '1f31e'], ['I see the moon', 'Мен айды көремін', '1f319'],
    ['I like snow', 'Мен қарды ұнатамын', '2744-fe0f'], ['This is a tree', 'Мынау — ағаш', '1f333']] }
];
{ const t = TOPICS.find(t => t.letters); t.words.forEach((w, i) => { w.letter = w.en.toLowerCase(); w.ex = t.ex[i]; }); }
// audio/ ішінде дайын mp3 бар болса, кілттері осында (мысалы 'cat', 'letter-a', 'i-can-run').
// Тізімде жоқ сөзді құрылғының өз ағылшын дауысы оқиды.
const AUDIO = new Set('black blue cow eight five four fox good-job- green horse i-can-dance i-can-read i-can-run i-can-swim i-go-to-school i-have-a-ball i-have-a-coat i-have-a-pen i-have-two-ears i-have-two-eyes i-like-my-dress i-like-my-shoes i-like-my-teddy i-like-snow i-see-the-moon i-see-the-sun it-is-a-car it-is-my-bag nine one pink red seven sheep six ten this-is-a-robot this-is-a-tree this-is-my-book this-is-my-hand this-is-my-hat three train two umbrella violin well-done- white wolf yellow yoyo zebra'.split(' '));
