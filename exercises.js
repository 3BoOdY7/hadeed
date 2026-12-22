// Exercise library. One line each: English name|Arabic name|equipment|kind|secondary muscles
// equipment: B barbell, D dumbbell, M machine, C cable, W bodyweight, S smith, K kettlebell, N band, O other
// kind: w weight x reps, b bodyweight (+ optional kg), a assisted, t time, c distance + time
window.HD_LIB = {
chest: `
Bench Press (Barbell)|بنش برس بالبار|B|w|triceps,shoulders
Incline Bench Press (Barbell)|بنش علوي مائل بالبار|B|w|shoulders,triceps
Decline Bench Press (Barbell)|بنش سفلي بالبار|B|w|triceps
Close Grip Push Up|ضغط أرضي قبضة ضيقة|W|b|triceps
Bench Press (Dumbbell)|بنش برس بالدمبل|D|w|triceps,shoulders
Incline Bench Press (Dumbbell)|بنش علوي مائل بالدمبل|D|w|shoulders,triceps
Decline Bench Press (Dumbbell)|بنش سفلي بالدمبل|D|w|triceps
Floor Press (Dumbbell)|ضغط من الأرض بالدمبل|D|w|triceps
Bench Press (Smith Machine)|بنش برس سميث|S|w|triceps,shoulders
Incline Bench Press (Smith Machine)|بنش علوي سميث|S|w|shoulders,triceps
Chest Press (Machine)|ضغط صدر جهاز|M|w|triceps,shoulders
Incline Chest Press (Machine)|ضغط صدر علوي جهاز|M|w|shoulders,triceps
Decline Chest Press (Machine)|ضغط صدر سفلي جهاز|M|w|triceps
Chest Fly (Machine)|تفتيح صدر جهاز (فراشة)|M|w|
Chest Fly (Dumbbell)|تفتيح صدر بالدمبل|D|w|
Incline Chest Fly (Dumbbell)|تفتيح صدر علوي بالدمبل|D|w|shoulders
Cable Crossover|كروس أوفر كيبل|C|w|
Low To High Cable Fly|تفتيح كيبل من أسفل لأعلى|C|w|shoulders
High To Low Cable Fly|تفتيح كيبل من أعلى لأسفل|C|w|
Push Up|ضغط أرضي|W|b|triceps,shoulders,abs
Incline Push Up|ضغط أرضي مائل|W|b|triceps
Decline Push Up|ضغط أرضي والرجل مرفوعة|W|b|shoulders,triceps
Knee Push Up|ضغط أرضي على الركب|W|b|triceps
Chest Dip|متوازي للصدر|W|b|triceps,shoulders
Chest Dip (Assisted)|متوازي للصدر بمساعدة|M|a|triceps
Pullover (Dumbbell)|بول أوفر بالدمبل|D|w|lats
Svend Press (Plate)|سفيند برس بالطارة|O|w|`,
lats: `
Pull Up|عقلة قبضة واسعة|W|b|biceps,upperback
Chin Up|عقلة قبضة معكوسة|W|b|biceps
Neutral Grip Pull Up|عقلة قبضة متوازية|W|b|biceps
Pull Up (Assisted)|عقلة بمساعدة|M|a|biceps
Lat Pulldown (Cable)|سحب أمامي واسع|C|w|biceps,upperback
Lat Pulldown (Machine)|سحب أمامي جهاز|M|w|biceps
Close Grip Lat Pulldown (Cable)|سحب أمامي ضيق|C|w|biceps
Reverse Grip Lat Pulldown (Cable)|سحب أمامي قبضة معكوسة|C|w|biceps
Single Arm Lat Pulldown|سحب أمامي بيد واحدة|C|w|biceps
Straight Arm Lat Pulldown (Cable)|سحب بذراع مفرودة كيبل|C|w|triceps
Bent Over Row (Dumbbell)|منشار بالدمبل|D|w|upperback,biceps
Single Arm Cable Row|سحب أرضي بيد واحدة|C|w|biceps
Iso-Lateral Row (Machine)|تجديف جهاز لكل جهة|M|w|upperback,biceps`,
upperback: `
Bent Over Row (Barbell)|تجديف بالبار انحناء|B|w|lats,biceps,lowerback
Pendlay Row (Barbell)|بندلي رو|B|w|lats,lowerback
Yates Row (Barbell)|ييتس رو قبضة معكوسة|B|w|lats,biceps
T Bar Row|تي بار رو|B|w|lats,biceps
Seated Cable Row|سحب أرضي كيبل|C|w|lats,biceps
Seated Cable Row (Wide Grip)|سحب أرضي واسع كيبل|C|w|lats,shoulders
Seated Row (Machine)|تجديف جالس جهاز|M|w|lats,biceps
Chest Supported Row (Dumbbell)|تجديف على بنش مائل بالدمبل|D|w|lats,biceps
Chest Supported Row (Machine)|تجديف مسنود جهاز|M|w|lats,biceps
Bent Over Row (Smith Machine)|تجديف سميث|S|w|lats
Inverted Row|تجديف مقلوب بوزن الجسم|W|b|lats,biceps
Face Pull (Cable)|فيس بول كيبل|C|w|shoulders
Meadows Row (Barbell)|ميدوز رو|B|w|lats
Band Pull Apart|فتح الحبل المطاطي|N|w|shoulders
Muscle Up|مسل أب|W|b|lats,chest,triceps`,
traps: `
Shrug (Barbell)|ترابيس بالبار|B|w|forearms
Shrug (Dumbbell)|ترابيس بالدمبل|D|w|forearms
Shrug (Smith Machine)|ترابيس سميث|S|w|
Shrug (Machine)|ترابيس جهاز|M|w|
Shrug (Cable)|ترابيس كيبل|C|w|
Upright Row (Barbell)|سحب عمودي بالبار|B|w|shoulders
Upright Row (Cable)|سحب عمودي كيبل|C|w|shoulders
Farmers Walk|مشي المزارع|D|w|forearms,abs
Rack Pull (Barbell)|راك بول|B|w|lowerback,glutes`,
lowerback: `
Deadlift (Barbell)|ديدلفت|B|w|glutes,hamstrings,traps
Deadlift (Trap Bar)|ديدلفت تراب بار|O|w|glutes,quads
Deficit Deadlift (Barbell)|ديدلفت من ارتفاع|B|w|glutes,hamstrings
Deadlift (Smith Machine)|ديدلفت سميث|S|w|glutes
Back Extension (Hyperextension)|هايبر أسفل الظهر|W|b|glutes,hamstrings
Back Extension (Machine)|أسفل الظهر جهاز|M|w|
Good Morning (Barbell)|قود مورنينق|B|w|hamstrings,glutes
Superman|تمرين سوبرمان|W|b|glutes
Bird Dog|بيرد دوق|W|b|abs`,
shoulders: `
Overhead Press (Barbell)|ضغط أكتاف واقف بالبار|B|w|triceps
Seated Overhead Press (Barbell)|ضغط أكتاف جالس بالبار|B|w|triceps
Shoulder Press (Dumbbell)|ضغط أكتاف بالدمبل|D|w|triceps
Arnold Press (Dumbbell)|أرنولد برس|D|w|triceps
Overhead Press (Smith Machine)|ضغط أكتاف سميث|S|w|triceps
Shoulder Press (Machine)|ضغط أكتاف جهاز|M|w|triceps
Push Press (Barbell)|بوش برس|B|w|triceps,quads
Landmine Press|لاندماين برس|B|w|chest,triceps
Lateral Raise (Dumbbell)|رفرفة جانبي بالدمبل|D|w|traps
Lateral Raise (Cable)|رفرفة جانبي كيبل|C|w|
Lateral Raise (Machine)|رفرفة جانبي جهاز|M|w|
Leaning Lateral Raise (Dumbbell)|رفرفة جانبي مائل|D|w|
Front Raise (Dumbbell)|رفرفة أمامي بالدمبل|D|w|
Front Raise (Cable)|رفرفة أمامي كيبل|C|w|
Front Raise (Plate)|رفرفة أمامي بالطارة|O|w|
Rear Delt Fly (Dumbbell)|رفرفة خلفي بالدمبل|D|w|upperback
Rear Delt Fly (Machine)|كتف خلفي جهاز فراشة|M|w|upperback
Rear Delt Fly (Cable)|كتف خلفي كيبل|C|w|upperback
External Rotation (Cable)|دوران خارجي للكتف كيبل|C|w|
Internal Rotation (Cable)|دوران داخلي للكتف كيبل|C|w|
Pike Push Up|ضغط بايك للأكتاف|W|b|triceps
Handstand Push Up|ضغط وقوف على اليدين|W|b|triceps
Shoulder Press (Kettlebell)|ضغط أكتاف كيتل بل|K|w|triceps`,
biceps: `
Bicep Curl (Barbell)|باي بالبار|B|w|forearms
Bicep Curl (Dumbbell)|باي بالدمبل|D|w|forearms
EZ Bar Curl|باي بالبار المتعرج|B|w|forearms
Hammer Curl (Dumbbell)|هامر بالدمبل|D|w|forearms
Cross Body Hammer Curl|هامر متقاطع|D|w|forearms
Incline Curl (Dumbbell)|باي على بنش مائل|D|w|
Concentration Curl|باي تركيز|D|w|
Preacher Curl (Barbell)|باي ارتكاز بالبار|B|w|
Preacher Curl (Dumbbell)|باي ارتكاز بالدمبل|D|w|
Preacher Curl (Machine)|باي ارتكاز جهاز|M|w|
Bicep Curl (Cable)|باي كيبل|C|w|
Hammer Curl (Cable)|هامر كيبل بالحبل|C|w|forearms
Bayesian Curl (Cable)|باي بايزيان كيبل|C|w|
Overhead Curl (Cable)|باي كيبل علوي|C|w|
Bicep Curl (Machine)|باي جهاز|M|w|
Spider Curl|سبايدر كيرل|D|w|
Zottman Curl|زوتمان كيرل|D|w|forearms
Drag Curl|دراق كيرل|B|w|
Bicep Curl (Band)|باي بالحبل المطاطي|N|w|`,
triceps: `
Triceps Pushdown|تراي كيبل بار|C|w|
Triceps Rope Pushdown|تراي كيبل بالحبل|C|w|
Reverse Grip Pushdown|تراي كيبل قبضة معكوسة|C|w|
Single Arm Triceps Pushdown|تراي كيبل بيد واحدة|C|w|
Overhead Triceps Extension (Cable)|تراي كيبل فوق الرأس|C|w|
Triceps Extension (Dumbbell)|تراي خلف الرأس بالدمبل|D|w|
Skullcrusher (Barbell)|سكل كراشر بالبار|B|w|
Skullcrusher (Dumbbell)|سكل كراشر بالدمبل|D|w|
Bench Press - Close Grip (Barbell)|بنش قبضة ضيقة بالبار|B|w|chest
JM Press (Barbell)|جي إم برس|B|w|chest
Triceps Dip|متوازي للتراي|W|b|chest
Triceps Dip (Assisted)|متوازي للتراي بمساعدة|M|a|chest
Bench Dip|غطس على البنش|W|b|chest
Seated Dip Machine|متوازي جالس جهاز|M|w|chest
Triceps Extension (Machine)|تراي جهاز|M|w|
Triceps Kickback (Dumbbell)|كيك باك بالدمبل|D|w|
Triceps Kickback (Cable)|كيك باك كيبل|C|w|
Diamond Push Up|ضغط أرضي ماسة|W|b|chest`,
forearms: `
Wrist Curl (Barbell)|سواعد بالبار|B|w|
Wrist Curl (Dumbbell)|سواعد بالدمبل|D|w|
Reverse Wrist Curl (Barbell)|سواعد عكسي بالبار|B|w|
Reverse Curl (Barbell)|باي قبضة معكوسة بالبار|B|w|biceps
Reverse Curl (Cable)|باي قبضة معكوسة كيبل|C|w|biceps
Behind The Back Wrist Curl|سواعد من خلف الظهر|B|w|
Wrist Roller|لف الثقل بالحبل|O|w|
Dead Hang|تعليق على العقلة|W|t|lats
Plate Pinch|مسك الطارة بالأصابع|O|t|`,
quads: `
Squat (Barbell)|سكوات بالبار|B|w|glutes,hamstrings,lowerback
Front Squat (Barbell)|سكوات أمامي|B|w|glutes,abs
Pause Squat (Barbell)|سكوات مع توقف|B|w|glutes
Box Squat (Barbell)|سكوات على الصندوق|B|w|glutes
Squat (Smith Machine)|سكوات سميث|S|w|glutes
Hack Squat (Machine)|هاك سكوات|M|w|glutes
Pendulum Squat (Machine)|سكوات بندول|M|w|glutes
Belt Squat (Machine)|سكوات بالحزام|M|w|glutes
Leg Press (Machine)|دفع أرجل جهاز|M|w|glutes,hamstrings
Single Leg Press (Machine)|دفع برجل واحدة|M|w|glutes
Leg Extension (Machine)|رفرفة أمامي أرجل|M|w|
Goblet Squat|سكوات قوبلت|D|w|glutes
Squat (Dumbbell)|سكوات بالدمبل|D|w|glutes
Squat (Bodyweight)|سكوات بوزن الجسم|W|b|glutes
Bulgarian Split Squat|سكوات بلغاري|D|w|glutes,hamstrings
Split Squat (Smith Machine)|سبليت سكوات سميث|S|w|glutes
Lunge (Dumbbell)|طعن بالدمبل|D|w|glutes,hamstrings
Walking Lunge (Dumbbell)|طعن مشي بالدمبل|D|w|glutes,hamstrings
Reverse Lunge (Dumbbell)|طعن خلفي بالدمبل|D|w|glutes
Lunge (Barbell)|طعن بالبار|B|w|glutes
Lunge (Bodyweight)|طعن بوزن الجسم|W|b|glutes
Step Up|صعود على الصندوق|D|w|glutes
Sissy Squat|سيسي سكوات|W|b|
Pistol Squat|سكوات برجل واحدة|W|b|glutes
Jump Squat|سكوات قفز|W|b|glutes,calves
Wall Sit|جلوس على الجدار|W|t|glutes`,
hamstrings: `
Romanian Deadlift (Barbell)|ديدلفت روماني بالبار|B|w|glutes,lowerback
Romanian Deadlift (Dumbbell)|ديدلفت روماني بالدمبل|D|w|glutes,lowerback
Stiff Leg Deadlift (Barbell)|ديدلفت رجل مفرودة|B|w|glutes,lowerback
Single Leg Romanian Deadlift (Dumbbell)|ديدلفت روماني برجل واحدة|D|w|glutes
Lying Leg Curl (Machine)|رفرفة خلفي نائم|M|w|calves
Seated Leg Curl (Machine)|رفرفة خلفي جالس|M|w|calves
Standing Leg Curl (Machine)|رفرفة خلفي واقف|M|w|
Nordic Hamstring Curl|نورديك كيرل|W|b|glutes
Glute Ham Raise|قلوت هام ريز|W|b|glutes
Leg Curl (Dumbbell)|رفرفة خلفي بالدمبل|D|w|
Swiss Ball Leg Curl|رفرفة خلفي بالكرة|O|b|glutes`,
glutes: `
Hip Thrust (Barbell)|هب ثرست بالبار|B|w|hamstrings
Hip Thrust (Machine)|هب ثرست جهاز|M|w|hamstrings
Hip Thrust (Smith Machine)|هب ثرست سميث|S|w|hamstrings
Glute Bridge|جسر المؤخرة|W|b|hamstrings
Single Leg Glute Bridge|جسر برجل واحدة|W|b|hamstrings
Sumo Deadlift (Barbell)|ديدلفت سومو|B|w|adductors,hamstrings,lowerback
Glute Kickback (Cable)|كيك باك مؤخرة كيبل|C|w|hamstrings
Glute Kickback (Machine)|كيك باك مؤخرة جهاز|M|w|hamstrings
Cable Pull Through|سحب كيبل بين الأرجل|C|w|hamstrings
Kettlebell Swing|سوينق كيتل بل|K|w|hamstrings,lowerback
Curtsy Lunge (Dumbbell)|طعن متقاطع بالدمبل|D|w|quads
Donkey Kick|رفسة خلفية|W|b|`,
adductors: `
Hip Adduction (Machine)|ضم أرجل جهاز|M|w|
Hip Adduction (Cable)|ضم رجل كيبل|C|w|
Sumo Squat (Dumbbell)|سكوات سومو بالدمبل|D|w|glutes,quads
Copenhagen Plank|بلانك كوبنهاجن|W|t|abs
Lateral Lunge|طعن جانبي|W|b|quads,glutes`,
abductors: `
Hip Abduction (Machine)|فتح أرجل جهاز|M|w|glutes
Hip Abduction (Cable)|فتح رجل كيبل|C|w|glutes
Lateral Band Walk|مشي جانبي بالمطاط|N|b|glutes
Clamshell|كلام شيل|N|b|glutes
Fire Hydrant|فاير هايدرنت|W|b|glutes`,
calves: `
Standing Calf Raise (Machine)|سمانة واقف جهاز|M|w|
Seated Calf Raise (Machine)|سمانة جالس جهاز|M|w|
Calf Press (Leg Press)|سمانة على جهاز الدفع|M|w|
Standing Calf Raise (Smith Machine)|سمانة سميث|S|w|
Standing Calf Raise (Dumbbell)|سمانة واقف بالدمبل|D|w|
Standing Calf Raise (Barbell)|سمانة واقف بالبار|B|w|
Single Leg Calf Raise|سمانة برجل واحدة|W|b|
Calf Raise (Bodyweight)|سمانة بوزن الجسم|W|b|
Tibialis Raise|رفع مقدمة القدم|W|b|`,
abs: `
Crunch|كرنش|W|b|
Crunch (Machine)|كرنش جهاز|M|w|
Cable Crunch|كرنش كيبل|C|w|
Decline Crunch|كرنش على بنش نازل|W|b|
Sit Up|سيت أب|W|b|
Hanging Leg Raise|رفع أرجل معلق|W|b|forearms
Hanging Knee Raise|رفع ركب معلق|W|b|
Captain's Chair Leg Raise|رفع أرجل كرسي الكابتن|W|b|
Lying Leg Raise|رفع أرجل نائم|W|b|
Reverse Crunch|كرنش عكسي|W|b|
Bicycle Crunch|كرنش دراجة|W|b|
Russian Twist|لف روسي|O|b|
Cable Twist|لف كيبل للخواصر|C|w|
Side Bend (Dumbbell)|ميلان جانبي بالدمبل|D|w|
Ab Wheel|عجلة البطن|O|b|lowerback,shoulders
Plank|بلانك|W|t|shoulders
Side Plank|بلانك جانبي|W|t|
Hollow Body Hold|ثبات هولو|W|t|
Dead Bug|ديد بق|W|b|
V Up|في أب|W|b|
Toes To Bar|أصابع القدم للبار|W|b|lats
Flutter Kicks|رفرفة أرجل بطن|W|t|
Pallof Press (Cable)|بالوف برس|C|w|
Dragon Flag|دراقون فلاق|W|b|
Mountain Climber|متسلق الجبال|W|t|shoulders`,
cardio: `
Treadmill Running|جري على السير|M|c|quads,calves
Running (Outdoor)|جري خارجي|W|c|quads,calves
Walking|مشي|W|c|calves
Incline Walking (Treadmill)|مشي مائل على السير|M|c|glutes,calves
Cycling (Indoor)|دراجة ثابتة|M|c|quads
Cycling (Outdoor)|دراجة خارجية|O|c|quads
Elliptical Trainer|جهاز إلبتكال|M|c|quads,glutes
Rowing Machine|جهاز التجديف|M|c|upperback,lats,quads
Stair Machine|جهاز الدرج|M|t|glutes,quads
Swimming|سباحة|O|c|lats,shoulders
Air Bike|دراجة هوائية|M|c|quads,shoulders
Jump Rope|نط الحبل|O|t|calves
HIIT|تمرين متقطع عالي الشدة|W|t|
Boxing|ملاكمة|O|t|shoulders,abs
Football|كرة قدم|O|t|quads,calves
Basketball|كرة سلة|O|t|quads,calves`,
full: `
Clean And Jerk (Barbell)|كلين آند جيرك|B|w|quads,shoulders,traps
Power Clean (Barbell)|باور كلين|B|w|traps,glutes,quads
Hang Clean (Barbell)|هانق كلين|B|w|traps,glutes
Snatch (Barbell)|خطف|B|w|shoulders,traps,glutes
Thruster (Barbell)|ثرستر بالبار|B|w|quads,shoulders
Thruster (Dumbbell)|ثرستر بالدمبل|D|w|quads,shoulders
Burpee|بيربي|W|b|chest,quads
Turkish Get Up (Kettlebell)|النهوض التركي|K|w|abs,shoulders
Ball Slam|ضرب الكرة بالأرض|O|w|abs,lats
Sled Push|دفع الزلاجة|O|w|quads,glutes,calves
Battle Ropes|حبال المعركة|O|t|shoulders,abs
Box Jump|قفز على الصندوق|W|b|quads,calves
Bear Crawl|زحف الدب|W|t|abs,shoulders
Jumping Jack|قفز مفتوح|W|b|calves`
};
// Ready programs: routine -> [exercise name, sets, reps, rest seconds]
window.HD_PROGRAMS = [
{ar:"دفع / سحب / أرجل",en:"Push / Pull / Legs",dar:"3 إلى 6 أيام، الأشهر لبناء العضل",den:"3 to 6 days, the classic muscle split",r:[
 ["يوم الدفع","Push day",[["Bench Press (Barbell)",4,6,180],["Incline Bench Press (Dumbbell)",3,10,120],["Shoulder Press (Dumbbell)",3,10,120],["Lateral Raise (Dumbbell)",4,15,60],["Triceps Rope Pushdown",3,12,75],["Overhead Triceps Extension (Cable)",3,12,75]]],
 ["يوم السحب","Pull day",[["Lat Pulldown (Cable)",4,10,120],["Bent Over Row (Barbell)",4,8,150],["Seated Cable Row",3,10,120],["Face Pull (Cable)",3,15,60],["Bicep Curl (Barbell)",3,10,75],["Hammer Curl (Dumbbell)",3,12,75]]],
 ["يوم الأرجل","Leg day",[["Squat (Barbell)",4,6,180],["Romanian Deadlift (Barbell)",3,8,150],["Leg Press (Machine)",3,12,120],["Leg Extension (Machine)",3,15,75],["Lying Leg Curl (Machine)",3,12,75],["Standing Calf Raise (Machine)",4,12,60]]]]},
{ar:"علوي / سفلي",en:"Upper / Lower",dar:"4 أيام، توازن بين القوة والحجم",den:"4 days, strength and size balanced",r:[
 ["علوي قوة","Upper strength",[["Bench Press (Barbell)",4,5,180],["Bent Over Row (Barbell)",4,6,150],["Overhead Press (Barbell)",3,6,150],["Pull Up",3,8,120],["Bicep Curl (Barbell)",3,10,75],["Skullcrusher (Barbell)",3,10,75]]],
 ["سفلي قوة","Lower strength",[["Squat (Barbell)",4,5,180],["Romanian Deadlift (Barbell)",3,8,150],["Leg Press (Machine)",3,10,120],["Seated Leg Curl (Machine)",3,12,75],["Standing Calf Raise (Machine)",4,10,60],["Hanging Leg Raise",3,12,60]]],
 ["علوي حجم","Upper volume",[["Incline Bench Press (Dumbbell)",4,10,120],["Lat Pulldown (Cable)",4,12,90],["Chest Fly (Machine)",3,15,75],["Seated Cable Row",3,12,90],["Lateral Raise (Cable)",4,15,60],["Hammer Curl (Dumbbell)",3,12,60],["Triceps Rope Pushdown",3,15,60]]],
 ["سفلي حجم","Lower volume",[["Deadlift (Barbell)",3,5,180],["Hack Squat (Machine)",3,10,120],["Bulgarian Split Squat",3,10,90],["Leg Extension (Machine)",3,15,60],["Lying Leg Curl (Machine)",3,15,60],["Seated Calf Raise (Machine)",4,15,60]]]]},
{ar:"جسم كامل للمبتدئ",en:"Beginner full body",dar:"3 أيام، بدّل بين أ و ب",den:"3 days, alternate A and B",r:[
 ["جسم كامل أ","Full body A",[["Squat (Barbell)",3,8,150],["Bench Press (Barbell)",3,8,120],["Seated Cable Row",3,10,90],["Lateral Raise (Dumbbell)",3,15,60],["Plank",3,45,60]]],
 ["جسم كامل ب","Full body B",[["Romanian Deadlift (Dumbbell)",3,10,120],["Shoulder Press (Dumbbell)",3,10,120],["Lat Pulldown (Cable)",3,10,90],["Leg Press (Machine)",3,12,120],["Bicep Curl (Dumbbell)",3,12,60]]]]},
{ar:"تمرين البيت بدون أجهزة",en:"Home, no equipment",dar:"للسفر أو أيام زحمة النادي",den:"For travel or a packed gym",r:[
 ["بيت كامل","Home full body",[["Push Up",4,12,60],["Squat (Bodyweight)",4,20,60],["Lunge (Bodyweight)",3,12,60],["Pike Push Up",3,8,75],["Glute Bridge",3,15,60],["Plank",3,45,45],["Mountain Climber",3,30,45]]]]}
];
