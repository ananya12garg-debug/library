import React, { useEffect, useMemo, useState } from "react";
import { Search, Mail, Music2, Heart, CalendarDays, PenLine, Sparkles, Lock, ChevronRight, X, Gift, Star, Quote, Check, Feather, Clock, BookOpen, Smile, Send, AudioLines, Bookmark, PartyPopper } from "lucide-react";

type Mode = "someone" | "myself";
type Tab = "Home" | "Letters" | "Write Today" | "Open When" | "25 Reasons" | "Songs & Words" | "Future" | "Birthday";
type SavedEntry = { id: string; value: any };

const RAW = `Dec 1|The First Letter I Never Sent
Dec 2|A Quiet Start To Something Big
Dec 3|The Thought That Stayed All Day
Dec 4|A Small Reason I Smiled
Dec 5|What I Noticed About You Today
Dec 6|If I Could Tell You One Thing Right Now
Dec 7|A Week Begins With You In My Mind
Dec 8|The Calm In My Busy Day
Dec 9|A Little Hope For Us
Dec 10|The Song That Sounded Like You
Dec 11|A Memory I Keep Close
Dec 12|The Way You Make Ordinary Days Soft
Dec 13|A Wish I Did Not Say Out Loud
Dec 14|The Comfort Of Thinking Of You
Dec 15|A Small Promise To Myself
Dec 16|The Light In A Winter Evening
Dec 17|Something I Want You To Know Someday
Dec 18|A Gentle Thought Before Sleep
Dec 19|The Smile I Saved For You
Dec 20|A Day That Felt A Little Warmer
Dec 21|The Longest Night And A Short Wish
Dec 22|A Little Playfulness In A Serious Day
Dec 23|The Thing I Almost Texted You
Dec 24|A Quiet Christmas Eve Thought
Dec 25|A Christmas Wish With Your Name In It
Dec 26|The Calm After The Celebration
Dec 27|A Year Ending With You In My Heart
Dec 28|The Little Things I Miss Already
Dec 29|A Letter Written In My Head
Dec 30|Almost A New Year With You
Dec 31|The Last Night Of This Year With You
Jan 1|A New Year Begins With You
Jan 2|The First Morning Of A New Chapter
Jan 3|A Fresh Page With Your Name
Jan 4|The Dream I Woke Up With
Jan 5|A Small Goal For Us
Jan 6|The Patience Of Waiting For You
Jan 7|A Week Of Quiet Longing
Jan 8|The Strength In Your Focus
Jan 9|A Thought That Made Me Proud Of You
Jan 10|The Way You Inspire Me To Grow
Jan 11|A Little Courage For The Year
Jan 12|The Warmth Of Your Voice In My Mind
Jan 13|A Day I Wanted To Share With You
Jan 14|The Little Victories I Celebrate For You
Jan 15|A Mid Month Pause To Think Of You
Jan 16|The Calm Of Knowing You Are There
Jan 17|A Small Joy I Wish You Felt Today
Jan 18|The Day I Spent Missing You
Jan 19|A Gentle Reminder That I Care
Jan 20|The Distance That Teaches Me Patience
Jan 21|A Wish For Your Hard Work
Jan 22|The Smile I Imagine On Your Face
Jan 23|A Quiet Prayer For Your Dreams
Jan 24|The Story I Want To Tell You Later
Jan 25|A Little Playful Thought Of You
Jan 26|The Reason Today Felt Lighter
Jan 27|A Note Written With Cold Hands And Warm Heart
Jan 28|The Month That Taught Me To Wait
Jan 29|A Thought That Grew Stronger
Jan 30|Almost February And Still You
Jan 31|The Last Day Of January With You In Mind
Feb 1|A February That Begins With You
Feb 2|The Warmth I Carry For You
Feb 3|A Small Kindness I Thought Of
Feb 4|The Way You Make My Heart Calm
Feb 5|A Little Secret I Keep For You
Feb 6|The Colour Of Today Reminds Me Of You
Feb 7|A Week Before Valentines And You
Feb 8|The Thought Of Celebrating You
Feb 9|A Gentle Excitement For Tomorrow
Feb 10|The Little Things That Feel Like Love
Feb 11|A Note For The Boy Who Works So Hard
Feb 12|The Eve Of A Day For Us
Feb 13|A Day Before Love Day With You In Mind
Feb 14|A Valentines Letter Just For You
Feb 15|The Day After Love Day And Still You
Feb 16|A Quiet Love In Ordinary Moments
Feb 17|The Way Your Name Softens My Day
Feb 18|A Small Gift Of Words For You
Feb 19|The Patience That Feels Like Care
Feb 20|A Thought That Made Me Laugh Alone
Feb 21|The Day I Imagined Us Together
Feb 22|A Gentle Hope For Our Future
Feb 23|The Strength I See In You
Feb 24|A Little Dream About August
Feb 25|The Countdown That Has Already Begun
Feb 26|A Calm Evening Thinking Of You
Feb 27|The Month Of Love Ends With You
Feb 28|February Goodbye With You Still Here
Mar 1|A March Morning With New Hope
Mar 2|The Spring In My Thoughts Of You
Mar 3|A Small Change That Feels Big
Mar 4|The Way You Grow Every Day
Mar 5|A Thought That Bloomed Like Spring
Mar 6|The Playful Side Of Missing You
Mar 7|A Day Of Soft Longing
Mar 8|A Day To Celebrate The Women I Admire And You
Mar 9|The Little Details I Remember About You
Mar 10|A Letter Written In Sunlight
Mar 11|The Calm After A Long Day
Mar 12|A Wish For Your Success Today
Mar 13|The Thought That Kept Me Awake
Mar 14|A Small Victory I Wanted To Tell You
Mar 15|The Middle Of March With You
Mar 16|A Gentle Nudge To Keep Going
Mar 17|The Green Of Spring And Your Calm
Mar 18|A Memory That Felt Like Yesterday
Mar 19|The Way Your Hard Work Inspires Me
Mar 20|The First Day Of Spring With You In Mind
Mar 21|A Daydream Of Us Laughing
Mar 22|A Quiet Strength I Learn From You
Mar 23|The Little Hope That Never Leaves
Mar 24|A Thought Written Between Classes And Dreams
Mar 25|The Smile You Give Without Knowing
Mar 26|A Gentle Evening For Two Distant Hearts
Mar 27|The Story That Still Feels Like Ours
Mar 28|A Small Reason To Believe In Us
Mar 29|The Patience Of Spring And Waiting
Mar 30|Almost April And Still Thinking Of You
Mar 31|March Ends But My Feelings Do Not
Apr 1|An April Fool With A Serious Heart
Apr 2|A Playful Thought I Could Not Hide
Apr 3|The Laughter I Miss Hearing
Apr 4|A Day Of Imaginary Conversations
Apr 5|The Softness Of An April Evening
Apr 6|A Small Joke Only You Would Understand
Apr 7|The Way You Make Distance Feel Smaller
Apr 8|A Thought That Felt Like Sunshine
Apr 9|The Little Things That Make You Special
Apr 10|A Day I Wished You Were Here
Apr 11|A Gentle Day With Your Memory
Apr 12|The Courage To Keep Writing To You
Apr 13|A Note For Your Tired Evenings
Apr 14|The Calm You Bring Without Trying
Apr 15|A Mid April Letter Of Patience
Apr 16|The Dream That Felt So Real
Apr 17|A Small Celebration Of Your Efforts
Apr 18|A Day Of Missing And Smiling
Apr 19|The Thought That Made Today Beautiful
Apr 20|A Quiet Hope For Summer
Apr 21|The Way Time Moves Slowly Without You
Apr 22|A Gentle Earth Day Wish For Us
Apr 23|A Story I Want To Read With You
Apr 24|The Little Magic Of Thinking Of You
Apr 25|A Day That Felt Like You
Apr 26|The Strength In Waiting Quietly
Apr 27|A Thought That Grew Into A Smile
Apr 28|The Last Days Of April With You
Apr 29|A Letter For The End Of April
Apr 30|April Goodbye With A Heart Full Of You
May 1|A May Morning Full Of Dreams
May 2|The Warmth Of May And You
May 3|A Day Of Soft Wishes
May 4|The Thought That Follows Me Everywhere
May 5|A Small Hope For Your Future
May 6|The Way You Work So Hard For Your Dreams
May 7|A Gentle Thought For Your Busy Days
May 8|The Little Things I Want To Share With You
May 9|A Day Of Quiet Love
May 10|A Note For The Days You Feel Tired
May 11|The Patience That Grows With Time
May 12|A Small Dream About Your Birthday
May 13|The Thought That Made Me Feel Close To You
May 14|A Letter Written In The Summer Heat
May 15|The Middle Of May With You In My Mind
May 16|A Day Of Imagining Your Smile
May 17|The Calm In My Heart When I Think Of You
May 18|A Small Reason To Keep Believing
May 19|The Way You Inspire Me To Be Better
May 20|A Gentle Wish For Your Peace
May 21|The Thought That Felt Like Home
May 22|A Day Of Missing You Softly
May 23|A Letter For A Busy Man On A Quiet Day
May 24|The Hope That August Will Come Soon
May 25|A Small Celebration Of Us
May 26|The Quiet Strength Of Loving From Afar
May 27|A Thought That Made The Day Lighter
May 28|The Way Your Name Feels Like Comfort
May 29|A Letter For The End Of May
May 30|Almost June And Still You
May 31|May Ends With You In Every Thought
Jun 1|A June Beginning With Summer Dreams
Jun 2|The Summer Light That Reminds Me Of You
Jun 3|A Thought That Felt Like Warm Light
Jun 4|The Warmth Of Missing You In June
Jun 5|A Small Wish For Your Cool Evenings
Jun 6|A Day Of Summer Longing
Jun 7|The Patience Of A Hot Afternoon Without You
Jun 8|A Gentle Thought For Your Hard Work
Jun 9|The Little Joys I Save For You
Jun 10|A Letter Written Under A Summer Sky
Jun 11|The Way You Make Summer Feel Cooler
Jun 12|A Thought That Grew In The Heat
Jun 13|A Day Of Dreams About August
Jun 14|The Calm Of A June Evening
Jun 15|A Mid June Pause For You
Jun 16|The Strength I See In Your Journey
Jun 17|A Small Playful Thought Of Us
Jun 18|The Smile I Imagine In Summer
Jun 19|A Gentle Evening Of Missing You
Jun 20|A Day That Felt Like Waiting
Jun 21|The Longest Day And The Longest Miss
Jun 22|A Thought That Felt Like A Breeze
Jun 23|The Little Things That Keep Us Connected
Jun 24|A Letter For Your Summer Nights
Jun 25|Two Months Left And Counting
Jun 26|A Quiet Hope For Your Birthday
Jun 27|A Day Of Countdown Dreams
Jun 28|The Way June Taught Me Patience
Jun 29|A Small Goodbye To June
Jun 30|June Ends With You Still In My Heart
Jul 1|A July Morning Of Countdown
Jul 2|The Excitement Of Being So Close
Jul 3|A Thought That Feels Like August Is Near
Jul 4|A Day Of Waiting With A Smile
Jul 5|The Little Dreams Getting Bigger
Jul 6|A Gentle Thought For Your Busy July
Jul 7|The Patience That Is Almost Over
Jul 8|A Letter For The Man I Admire
Jul 9|The Way You Make July Feel Special
Jul 10|A Small Celebration Of How Far We Came
Jul 11|A Day Of Imagining Your Birthday
Jul 12|The Thought That Made Me Nervous And Happy
Jul 13|A Quiet Countdown In My Heart
Jul 14|The Strength Of 226 Days Of Writing
Jul 15|A Mid July Letter Of Love And Patience
Jul 16|The Dream That Is Almost Real
Jul 17|A Day Of Happy Nerves
Jul 18|A Day Before The Final Month
Jul 19|The Thought That August Is Almost Here
Jul 20|A Gentle Wish For Your Last Busy Weeks
Jul 21|The Little Things I Want To Tell You On Your Birthday
Jul 22|A Letter Written With Shaky Hands
Jul 23|The Excitement I Cannot Hide Anymore
Jul 24|A Day Of Almost There
Jul 25|One Month Left To Your Birthday
Jul 26|The Thought That Made Me Emotional
Jul 27|A Small Prayer For Your Big Day
Jul 28|The Patience That Turned Into Excitement
Jul 29|A Letter For The Final Days
Jul 30|Almost August And My Heart Is Full
Jul 31|July Goodbye And Hello August
Aug 1|August Has Finally Arrived
Aug 2|The Month Of Your Birthday Begins
Aug 3|A Thought That Feels Like Celebration
Aug 4|The Countdown Feels So Real Now
Aug 5|A Gentle Excitement For Your Day
Aug 6|The Little Details Of Your Birthday Dream
Aug 7|A Day Before Your Special Week
Aug 8|One Week Of Waiting Left
Aug 9|The Thought That This Is Almost Over
Aug 10|A Letter For The Days Before You
Aug 11|The Patience That Became Love
Aug 12|A Small Dream About Your Smile On Your Birthday
Aug 13|The Calm Before Your Celebration
Aug 14|A Thought That Feels Like A Gift
Aug 15|Ten Days Left And My Heart Is Racing
Aug 16|A Day Of Final Wishes
Aug 17|The Week Of Your Birthday Begins
Aug 18|A Letter For The Birthday Boy
Aug 19|The Excitement I Cannot Contain
Aug 20|Five Days Left And So Much Love
Aug 21|Four Days Left And A Heart Full Of You
Aug 22|Three Days Left And A Lifetime Of Feelings
Aug 23|Two Days Left And I Am So Nervous
Aug 24|One Day Left Before I Give You Everything`;

const MONTH_NUMBERS: Record<string, number> = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const LETTERS = RAW.trim().split("\n").map((line,i)=>{
  const [date,title]=line.split("|");
  const month = date.split(" ")[0];
  return {day:i+1,date,title,month,monthNumber: MONTH_NUMBERS[month] ?? 0, milestone:[50,100,150,200,250].includes(i+1), mood:["#5B6B54","#9A5B4B","#8A6A2F","#6B5A7A","#4A6B7A"][i%5]};
});
const MOODS=["Calm","Happy","Missing","Proud","Tired"];
const MISSING_LEVELS=[
{value:1,label:"A little"},
{value:2,label:"Somewhat"},
{value:3,label:"A lot"},
{value:4,label:"Very much"},
{value:5,label:"Can't stop thinking"},
];
const PROMPTS=["What is one small moment from today you want to keep?","What would you say if you had only ten seconds?","What are you proud of him for today?","What ordinary detail made you think of him?"];
const REASONS=[
"You never give up even when you are tired.",
"You make ordinary days feel calm.",
"You listen like the small things matter.",
"You work quietly and let your effort speak.",
"You remember details other people forget.",
"You can make me laugh without trying hard.",
"You stay kind even on a difficult day.",
"You make a long wait feel worth it.",
"You believe in your dream and keep going.",
"You turn a short message into a bright moment.",
"You are patient with people who are still learning.",
"You show up, even when it would be easier not to.",
"You make home feel like a feeling, not a place.",
"You ask thoughtful questions and really listen.",
"You celebrate other people without envy.",
"You stay steady when plans change.",
"You make silence feel comfortable, not empty.",
"You notice when someone needs encouragement.",
"You keep your promises in small, daily ways.",
"You make me want to be more thoughtful.",
"You are brave enough to start again after a hard day.",
"You bring warmth to rooms you did not design.",
"You take responsibility without making it dramatic.",
"You make the future feel possible and gentle.",
"Being yourself is the reason this library exists."];
const OPEN_WHEN=[
{title:"Open when you are tired",emoji:"🌙",text:"Rest first. Nothing here needs an answer tonight. You have done enough today, and you are allowed to be tired without explaining it.",color:"#EAF0E6"},
{title:"Open when you miss me",emoji:"💌",text:"I am probably thinking of you at the same moment. Distance is only the space between two people who still choose each other.",color:"#FDF0E6"},
{title:"Open when you succeed",emoji:"🌟",text:"See? I knew it. Save this feeling. You worked for it, you earned it, and I am quietly cheering in the corner.",color:"#FFF3D6"},
{title:"Open when you feel low",emoji:"🫶",text:"You do not need to be cheerful to be loved. Take your time. I am not going anywhere, and neither is this letter.",color:"#EFEAF6"},
{title:"Open when you want to smile",emoji:"😊",text:"Imagine us laughing at the same small joke, again. That is still my favourite short film. Rewind it whenever you need it.",color:"#EAF0E6"}];
const SONGS=[
{title:"Demo Song 01 — A Soft Evening Tune",line:"I heard this and thought of you."},
{title:"Demo Song 02 — The One On Repeat",line:"It sounded like the calm after a long day."},
{title:"Demo Song 03 — A Drive-With-No-Map Song",line:"I saved it for a day we finally get to share it."},
{title:"Demo Song 04 — A Rainy Window Song",line:"Somehow it made missing you feel gentler."},
{title:"Demo Song 05 — The Birthday Playlist Opener",line:"This is the one I want playing when you open the box."}];
const WORDS=[
{word:"Pocket Sun",meaning:"Our word for a small good moment carried through a hard day."},
{word:"Two-Coffee Quiet",meaning:"Our word for sitting together without needing to fill the silence."},
{word:"Later-Letter",meaning:"Our word for a feeling too big for a text, saved for a letter instead."},
{word:"August Eyes",meaning:"Our word for looking forward to something with happy nerves."}];
const DEMO_TEXT:{[k:number]:string}={
1:"I almost did not write this one. I kept thinking it had to be perfect, then remembered it only had to be honest. So here it is — a beginning, written with shaky hands and a very full heart.",
2:"Today was quiet in the best way. Nothing dramatic happened, and still, you were in the small spaces: a song, a thought, a pause before sleep.",
3:"This thought followed me all day. It was not loud or complicated. It was simply this: I am glad you exist, and I am glad I get to notice it."};
const FUTURE=[
{title:"For your next birthday",text:"By then this library will have grown again. I hope you read it slowly, with cake nearby, and no rush to finish.",tag:"Aug 25, 2028"},
{title:"For the day you achieve your dream",text:"When it happens, come back here. Every tired evening and every quiet hope was leading to this moment. I always believed you would get there.",tag:"A future milestone"},
{title:"For a day we finally meet after this",text:"No more countdown. No more letters across distance. Just us, ordinary and wonderful, finally in the same room.",tag:"The day distance ends"}];

async function api(action:string,args:any){
  const r=await fetch("actions",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action,args})});
  const j=await r.json(); if(!r.ok||j.error) throw new Error(j.error||`Request failed (${r.status})`); return j.data;
}

export default function App(){
  const [mode,setMode]=useState<Mode>("someone");
  const [tab,setTab]=useState<Tab>("Home");
  const [search,setSearch]=useState("");
  const [filter,setFilter]=useState("All");
  const [selected,setSelected]=useState<number|null>(null);
  const [envelopeOpen,setEnvelopeOpen]=useState(false);
  const [openWhen,setOpenWhen]=useState<number|null>(null);
  const [mood,setMood]=useState("Calm");
  const [meter,setMeter]=useState(3);
  const [oneLine,setOneLine]=useState(false);
  const [text,setText]=useState("");
  const [line,setLine]=useState("");
  const [song,setSong]=useState("");
  const [promptIdx,setPromptIdx]=useState(0);
  const [saved,setSaved]=useState<SavedEntry[]>([]);
  const [saving,setSaving]=useState(false);
  const [saveMsg,setSaveMsg]=useState("");
  const [loadError,setLoadError]=useState("");
  const [showAllLetters,setShowAllLetters]=useState(false);
  const [visibleReasons,setVisibleReasons]=useState(12);

  const today=new Date(); today.setHours(0,0,0,0);
  const start=new Date(2026,11,1); const unlock=new Date(2027,7,25); const last=new Date(2027,7,24);
  const daysLeft=Math.max(0,Math.ceil((unlock.getTime()-today.getTime())/86400000));
  const dayNum=Math.min(267,Math.max(1,Math.floor((today.getTime()-start.getTime())/86400000)+1));
  const progress=Math.min(100,Math.max(0.4,(dayNum/267)*100));

  const reloadRecords=async()=>{
    try{ const data=await api("records.list",{collection:"today_entries"});
      setSaved((data?.records||[]).map((r:any)=>({id:r.id,value:r.value}))); setLoadError("");
    }catch(e){ setLoadError("Saved entries could not be loaded yet. Your demo writing stays on this screen until the library connects."); }
  };
  useEffect(()=>{ reloadRecords(); },[]);

  const filtered=useMemo(()=>LETTERS.filter(l=>{
    // Normalize both sides to the first 3 letters, lowercase: "December" -> "dec" matches letter month "Dec" -> "dec".
    // This keeps search + month working together: an empty search never clears the month filter.
    const okFilter=filter==="All" ? true : filter==="Milestones" ? l.milestone : l.month.toLowerCase().slice(0,3)===filter.toLowerCase().slice(0,3);
    const q=search.trim().toLowerCase();
    const okSearch=!q || l.title.toLowerCase().includes(q)||String(l.day).includes(q);
    return okFilter&&okSearch;
  }),[filter,search]);
  const shownLetters=showAllLetters?filtered:filtered.slice(0,60);

  const openLetter=(day:number)=>{ setSelected(day); setEnvelopeOpen(false); setTimeout(()=>setEnvelopeOpen(true),90); };
  const letter=selected?LETTERS[selected-1]:null;

  // TRUE TAB SWITCHING — only one screen at a time, scroll to top, no reload
  const switchTab=(next:Tab)=>{
    setTab(next);
    // Scroll the page to the very top so the new screen starts at its heading
    window.scrollTo({top:0,left:0,behavior:"auto"});
    if(document.documentElement) document.documentElement.scrollTop=0;
    if(document.body) document.body.scrollTop=0;
  };

  async function saveEntry(){
    const content=oneLine?line.trim():text.trim();
    if(!content){ setSaveMsg("Write at least one line first — even a messy one counts."); return; }
    setSaving(true); setSaveMsg("");
    try{
      const key=`today-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
      const value={title:"The First Letter I Never Sent",date:"Dec 1",mode,mood,meter,song: song.trim() || null,oneLine,content,prompt:PROMPTS[promptIdx],savedAt:new Date().toISOString()};
      await api("records.create",{collection:"today_entries",value,idempotency_key:key});
      await reloadRecords();
      setSaveMsg("Saved to your library (demo) ✓ Your entry is stored and will still be here after a reload.");
      setText(""); setLine(""); setSong("");
    }catch(e:any){ setSaveMsg(`Could not save: ${e.message}`); }
    setSaving(false);
  }

  const tabs:Tab[]=["Home","Letters","Write Today","Open When","25 Reasons","Songs & Words","Future","Birthday"];
  const heroTitle=mode==="someone"?"For Him, 267 days of letters":"For Me, 267 days of letters";
  const heroSub=mode==="someone"?"For Him — A place I kept for you":"For Me — A place I kept for myself";

  return <div data-safe-area-inset-root style={{boxSizing:"border-box",paddingTop:"var(--safe-area-inset-top)"}} className="min-h-screen bg-[#FFF8EE] text-[#2B2118] overflow-x-clip">
    {/* TOP BAR — STICKY, stays visible while switching */}
    <header data-safe-area-sticky-top style={{top:"var(--safe-area-inset-top)"}} className="sticky z-40 bg-[#FFF8EE]/95 backdrop-blur border-b border-[#EDE0C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-[#5B6B54] text-white grid place-items-center font-hand text-2xl shadow-sm shrink-0">267</div>
          <div className="min-w-0"><p className="font-hand text-[26px] leading-none font-bold text-[#2B2118]">267 Days</p><p className="text-[11px] tracking-[0.16em] uppercase text-[#7A6A55]">A Digital Library of Letters</p></div>
        </div>
        <div className="ml-auto flex items-center gap-2 flex-wrap">
          <div className="flex bg-white rounded-full p-1 border border-[#EDE0C8] shadow-sm" role="group" aria-label="Library for">
            {(["someone","myself"] as Mode[]).map(m=><button key={m} type="button" onClick={()=>setMode(m)} className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition ${mode===m?"bg-[#5B6B54] text-white shadow":"text-[#2B2118] hover:bg-[#FFF8EE]"}`}>{m==="someone"?"For Someone":"For Myself"}</button>)}
          </div>
          <span className="bg-[#F0E6D2] text-[#4A3F33] border border-[#EDE0C8] text-[11px] font-extrabold px-3 py-2 rounded-full">● SAMPLE DEMO</span>
        </div>
      </div>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 pb-3 flex gap-2 overflow-x-auto no-scrollbar" aria-label="Sections">
        {tabs.map(t=><button key={t} type="button" onClick={()=>switchTab(t)} aria-current={tab===t?"page":undefined} className={`whitespace-nowrap px-3.5 py-2 rounded-full text-sm font-bold border transition ${tab===t?"bg-[#5B6B54] text-white border-[#5B6B54]":"bg-white text-[#2B2118] border-[#EDE0C8] hover:border-[#5B6B54]"}`}>{t}</button>)}
      </nav>
    </header>

    <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
      {/* ============ 1 · HOME — ONLY THIS SCREEN ============ */}
      {tab==="Home" && (
        <section className="pt-7 sm:pt-10" aria-label="Home">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#5B6B54]"><span className="bg-[#EAF0E6] px-3 py-1.5 rounded-full">✦ A SAMPLE YOU CAN REUSE</span><span className="bg-white border border-[#EDE0C8] px-3 py-1.5 rounded-full text-[#4A3F33]">For him · For her · For yourself · For a friend</span></div>
          <div className="grid lg:grid-cols-[1.25fr_.75fr] gap-6 sm:gap-8 items-start mt-5">
            <div>
              <p className="font-hand text-3xl sm:text-4xl text-[#9A5B4B]">{heroSub}</p>
              <h1 className="font-hand leading-[0.9] font-bold text-[#2B2118] text-[clamp(3.4rem,9vw,6.2rem)] mt-2 [overflow-wrap:anywhere]">{heroTitle}</h1>
              <p className="mt-4 text-base sm:text-lg text-[#4A3F33] max-w-xl leading-relaxed">Dec 1, 2026 to Aug 24, 2027. Locked until his birthday, <b className="text-[#2B2118]">Aug 25, 2027</b>.</p>
              <p className="mt-5 bg-white border border-[#EDE0C8] rounded-3xl p-5 leading-relaxed text-[#4A3F33] shadow-sm max-w-xl"><span className="font-hand text-2xl text-[#2B2118]">A digital library for feelings. </span><br/>You don’t have to write perfect. One line is enough. This sample shows how prompts, mood, a photo and a song can turn a lazy habit into a gentle daily ritual.</p>
              <div className="grid grid-cols-3 gap-3 mt-5 max-w-xl">
                {[["267","Letters"],["5","Open When"],["25","Reasons"]].map(([n,l])=><div key={l} className="bg-white border border-[#EDE0C8] rounded-2xl p-3 sm:p-4 text-center shadow-sm"><div className="font-hand text-3xl sm:text-4xl font-bold text-[#2B2118]">{n}</div><div className="text-xs font-bold text-[#7A6A55]">{l}</div></div>)}
              </div>
              <div className="flex flex-wrap gap-2 mt-5">
                <button type="button" onClick={()=>switchTab("Write Today")} className="bg-[#5B6B54] text-white px-5 py-3 rounded-full font-bold shadow-sm hover:bg-[#4A5A44]">✎ Write today’s one line</button>
                <button type="button" onClick={()=>switchTab("Letters")} className="bg-white border border-[#EDE0C8] text-[#2B2118] px-5 py-3 rounded-full font-bold hover:border-[#5B6B54]">Browse all 267 letters →</button>
              </div>
            </div>

            <aside className="bg-white border border-[#EDE0C8] rounded-[28px] p-5 shadow-[0_18px_45px_rgba(80,65,50,0.10)]">
              <div className="flex items-center justify-between"><p className="text-xs font-extrabold tracking-widest text-[#7A6A55]">COUNTDOWN TO AUG 25, 2027</p><span className="text-2xl">🎂</span></div>
              <div className="flex items-end gap-2 mt-3"><span className="font-hand text-7xl leading-none font-bold text-[#2B2118]">{daysLeft}</span><span className="font-bold pb-1 text-[#4A3F33]">days left</span></div>
              <div className="mt-4"><div className="flex justify-between text-xs font-bold text-[#7A6A55]"><span className="text-[#4A3F33]">Day {dayNum} of 267</span><span className="text-[#4A3F33]">{Math.round(progress)}% written</span></div><div className="h-3 bg-[#F0E6D2] rounded-full overflow-hidden mt-2"><div className="h-full bg-[#5B6B54] rounded-full transition-all" style={{width:`${progress}%`}}/></div></div>
              <p className="mt-4 text-sm text-[#4A3F33] leading-relaxed">One small envelope a day. No pressure to be poetic — only to be present.</p>
            </aside>
          </div>

          {/* Library explainer — Home only */}
          <div className="mt-8 bg-white border border-[#EDE0C8] rounded-[26px] p-5 sm:p-6 shadow-sm">
            <p className="text-xs font-extrabold tracking-[0.18em] text-[#5B6B54]">HOW THIS LIBRARY WORKS</p>
            <h2 className="font-hand text-4xl font-bold mt-2 text-[#2B2118]">One envelope a day, kept safe until August</h2>
            <div className="grid sm:grid-cols-3 gap-3 mt-4">
              <div className="bg-[#FFF8EE] border border-[#EDE0C8] rounded-2xl p-4"><p className="font-hand text-3xl text-[#2B2118]">1 · Write</p><p className="text-sm text-[#4A3F33] mt-1 leading-relaxed">Open Write Today, pick a prompt, and leave one line — or a full letter.</p></div>
              <div className="bg-[#FFF8EE] border border-[#EDE0C8] rounded-2xl p-4"><p className="font-hand text-3xl text-[#2B2118]">2 · Keep</p><p className="text-sm text-[#4A3F33] mt-1 leading-relaxed">Each day gets its own envelope in the Letters library, in order from Dec 1 to Aug 24.</p></div>
              <div className="bg-[#FFF8EE] border border-[#EDE0C8] rounded-2xl p-4"><p className="font-hand text-3xl text-[#2B2118]">3 · Gift</p><p className="text-sm text-[#4A3F33] mt-1 leading-relaxed">On Aug 25 everything unlocks — plus Open When envelopes, 25 Reasons, songs, and future letters.</p></div>
            </div>
            <p className="text-sm text-[#4A3F33] mt-4">Use the pills at the top to move between screens. Each pill opens a different screen — nothing else is stacked underneath.</p>
          </div>
        </section>
      )}

      {/* ============ 2 · LETTERS — ONLY THIS SCREEN ============ */}
      {tab==="Letters" && (
        <section className="pt-7 sm:pt-10" aria-label="Letters library">
          <p className="text-xs font-extrabold tracking-[0.18em] text-[#5B6B54]">02 · THE LIBRARY</p>
          <h1 className="font-hand text-5xl sm:text-6xl font-bold mt-1 text-[#2B2118]">All 267 days, in order</h1>
          <p className="text-[#4A3F33] mt-2 max-w-2xl leading-relaxed">Search a title or filter by month. Tap any envelope to peek at its prompt and preview.</p>
          <div className="mt-5 bg-white border border-[#EDE0C8] rounded-[26px] p-4 sm:p-5 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-3">
              <label className="flex items-center gap-2 bg-[#FFF8EE] border border-[#EDE0C8] rounded-full px-4 py-3 flex-1 text-[#2B2118]"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search a title, e.g. birthday, calm, spring…" className="bg-transparent outline-none w-full text-sm text-[#2B2118] placeholder:text-[#7A6A55]" aria-label="Search letter titles"/></label>
              <div className="flex gap-2 overflow-x-auto no-scrollbar">{["All","December","January","February","March","April","May","June","July","August","Milestones"].map(f=><button key={f} type="button" onClick={()=>setFilter(f)} className={`whitespace-nowrap px-3.5 py-2.5 rounded-full text-sm font-bold border ${filter===f?"bg-[#5B6B54] text-white border-[#5B6B54]":"bg-white text-[#2B2118] border-[#EDE0C8]"}`}>{f}</button>)}</div>
            </div>
            <p className="text-xs text-[#7A6A55] mt-3 font-bold">Showing {shownLetters.length} of {filtered.length} matching letters · Gold envelopes mark Days 50, 100, 150, 200 &amp; 250.</p>
            <div className="mt-4 grid md:grid-cols-2 gap-2.5">
              {shownLetters.map(l=><button key={l.day} type="button" onClick={()=>openLetter(l.day)} className={`text-left flex items-center gap-3 p-3 rounded-2xl border transition hover:-translate-y-0.5 hover:shadow-md ${l.milestone?"bg-[#FFF8DC] border-[#EDE0C8]":"bg-[#FFF8EE] border-[#EDE0C8]"}`}>
                <span className="w-9 h-9 shrink-0 rounded-xl bg-white border border-[#EDE0C8] grid place-items-center text-[#5B6B54]"><Mail size={18}/></span>
                <span className="w-11 shrink-0 text-center"><span className="block text-[10px] font-extrabold text-[#7A6A55]">DAY</span><span className="block font-hand text-2xl leading-none font-bold text-[#2B2118]">{l.day}</span></span>
                <span className="min-w-0 flex-1"><span className="block font-bold text-[15px] leading-snug text-[#2B2118] [overflow-wrap:anywhere]">{l.title}</span><span className="block text-xs text-[#7A6A55] mt-0.5">{l.date} · {l.milestone?"Milestone envelope":"Daily letter"}</span></span>
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{background:l.mood}} title={`Mood colour ${l.mood}`}/>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-extrabold text-[#7A6A55]"><Lock size={12}/> LOCKED</span><ChevronRight size={16} className="text-[#7A6A55]"/>
              </button>)}
            </div>
            {!showAllLetters && filtered.length>60 && <button type="button" onClick={()=>setShowAllLetters(true)} className="w-full mt-4 py-3 rounded-full bg-[#5B6B54] text-white font-bold">Show all {filtered.length} matching letters</button>}
            {showAllLetters && <button type="button" onClick={()=>setShowAllLetters(false)} className="w-full mt-4 py-3 rounded-full bg-white border border-[#EDE0C8] text-[#2B2118] font-bold">Show fewer letters</button>}
          </div>
        </section>
      )}

      {/* ============ 3 · WRITE TODAY — ONLY THIS SCREEN ============ */}
      {tab==="Write Today" && (
        <section className="pt-7 sm:pt-10 grid lg:grid-cols-[1.15fr_.85fr] gap-5 items-start" aria-label="Write today">
          <div className="bg-white border border-[#EDE0C8] text-[#2B2118] rounded-[28px] p-5 sm:p-7 shadow-lg relative overflow-hidden">
            <p className="text-xs font-extrabold tracking-[0.18em] text-[#5B6B54]">03 · WRITE TODAY · LAZY WRITING, SOLVED</p>
            <h1 className="font-hand text-5xl sm:text-6xl font-bold leading-none mt-3 text-[#2B2118]">Today — Dec 1</h1>
            <h2 className="text-xl font-bold mt-2 text-[#2B2118]">The First Letter I Never Sent</h2>
            <p className="text-[#4A3F33] mt-2 leading-relaxed">“Write it here, even if it’s messy. No one has to see it.”</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" onClick={()=>setOneLine(false)} className={`px-4 py-2.5 rounded-full text-sm font-bold border ${!oneLine?"bg-[#5B6B54] text-white border-[#5B6B54]":"bg-white text-[#2B2118] border-[#EDE0C8]"}`}>Full Letter</button>
              <button type="button" onClick={()=>setOneLine(true)} className={`px-4 py-2.5 rounded-full text-sm font-bold border ${oneLine?"bg-[#5B6B54] text-white border-[#5B6B54]":"bg-white text-[#2B2118] border-[#EDE0C8]"}`}>Just One Line Today</button>
            </div>
            <div className="mt-4 bg-[#FFF8EE] border border-[#EDE0C8] rounded-2xl p-4 flex gap-3 items-start"><Sparkles className="shrink-0 mt-0.5 text-[#5B6B54]"/><div><p className="font-bold text-sm text-[#2B2118]">Prompt helper</p><p className="text-[#4A3F33] text-sm mt-1 leading-relaxed">{PROMPTS[promptIdx]}</p><button type="button" onClick={()=>setPromptIdx((promptIdx+1)%PROMPTS.length)} className="mt-2 text-xs font-extrabold underline underline-offset-4 text-[#2B2118]">Try another prompt →</button></div></div>
            <div className="mt-5 bg-[#FFF8EE] border border-[#EDE0C8] rounded-2xl p-4 sm:p-5">
              <div className="flex items-center gap-2"><Heart size={18} className="text-[#9A5B4B] shrink-0" fill="#9A5B4B"/><h3 className="font-bold text-base sm:text-lg leading-snug text-[#2B2118]">Missing Meter - How much did you miss him today?</h3></div>
              <p className="text-sm text-[#4A3F33] mt-1">Tap one option. Only one can be selected at a time.</p>
              <div role="radiogroup" aria-label="Missing Meter - How much did you miss him today?" className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-2">
                {MISSING_LEVELS.map(l=>{const isSelected=meter===l.value; return <button key={l.value} type="button" role="radio" aria-checked={isSelected} aria-label={`${l.value} - ${l.label}`} onClick={()=>setMeter(l.value)} className={`relative min-w-0 rounded-2xl border px-1 py-3 flex flex-col items-center gap-1 transition ${isSelected?"bg-[#5B6B54] text-white border-[#5B6B54] scale-[1.04] shadow-md":"bg-white text-[#2B2118] border-[#EDE0C8] hover:border-[#5B6B54]"}`}><span className={`absolute top-1.5 right-1.5 w-4 h-4 rounded-full grid place-items-center ${isSelected?"bg-white text-[#5B6B54]":"bg-transparent text-transparent"}`} aria-hidden="true"><Check size={11} strokeWidth={3}/></span><span className="flex justify-center gap-0.5 flex-wrap min-h-[14px]" aria-hidden="true">{Array.from({length:l.value}).map((_,i)=><Heart key={i} size={12} fill="currentColor" className={isSelected?"text-white":"text-[#9A5B4B]"} style={{opacity:isSelected?1:0.45+0.11*l.value}}/>)}</span><span className="font-hand text-2xl sm:text-3xl leading-none font-bold">{l.value}</span><span className="text-[10px] sm:text-xs font-bold leading-tight text-center [overflow-wrap:anywhere]">{l.label}</span></button>;})}
              </div>
              <p aria-live="polite" className="mt-3 text-sm font-bold text-[#2B2118]">You selected: {meter} - {MISSING_LEVELS[meter-1]?.label}</p>
            </div>
            {oneLine ? <label className="block mt-4"><span className="text-sm font-bold text-[#2B2118]">One line is enough.</span><input value={line} onChange={e=>setLine(e.target.value)} placeholder="Write just one honest line…" className="mt-2 w-full bg-white text-[#2B2118] placeholder:text-[#7A6A55] rounded-2xl p-4 outline-none border border-[#EDE0C8] focus:border-[#5B6B54]"/></label>
            : <label className="block mt-4"><span className="text-sm font-bold text-[#2B2118]">Your letter</span><textarea value={text} onChange={e=>setText(e.target.value)} rows={6} placeholder="Start anywhere. A messy beginning still counts…" className="mt-2 w-full bg-white text-[#2B2118] placeholder:text-[#7A6A55] rounded-2xl p-4 outline-none resize-y border border-[#EDE0C8] focus:border-[#5B6B54] leading-relaxed"/></label>}
            <label className="mt-4 bg-[#FFF8EE] border border-[#EDE0C8] rounded-2xl p-3 block"><span className="text-xs font-bold text-[#2B2118] flex items-center gap-1.5"><Music2 size={14}/> Song slot</span><input value={song} onChange={e=>setSong(e.target.value)} placeholder="Song that sounded like today" className="mt-1.5 w-full bg-white text-[#2B2118] placeholder:text-[#7A6A55] rounded-xl px-3 py-2.5 outline-none text-sm border border-[#EDE0C8]"/></label>
            <div className="mt-4 flex gap-3 flex-wrap"><span className="bg-[#FFF8EE] border border-[#EDE0C8] rounded-xl px-3 py-2 text-sm text-[#2B2118]">♫ A song that sounded like today</span></div>
            <button type="button" onClick={saveEntry} disabled={saving} className="mt-5 w-full bg-[#5B6B54] text-white font-extrabold py-3.5 rounded-full shadow disabled:opacity-60">{saving?"Saving…":"Save to my library →"}</button>
            {saveMsg && <p className="mt-3 text-sm bg-[#EAF0E6] text-[#2B2118] rounded-xl p-3 leading-relaxed" role="status">{saveMsg}</p>}
            {loadError && <p className="mt-3 text-sm bg-[#FFF3D6] text-[#4A3F33] rounded-xl p-3">{loadError}</p>}
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-[#EDE0C8] rounded-[26px] p-5 shadow-sm"><p className="font-bold text-[#2B2118]">How are you feeling?</p><div className="flex flex-wrap gap-2 mt-3">{MOODS.map(m=><button key={m} type="button" onClick={()=>setMood(m)} className={`px-3.5 py-2 rounded-full text-sm font-bold border ${mood===m?"bg-[#5B6B54] text-white border-[#5B6B54]":"border-[#EDE0C8] text-[#2B2118] bg-white"}`}>{m}</button>)}</div><p className="text-xs text-[#7A6A55] mt-3">Selected mood: <b className="text-[#2B2118]">{mood}</b></p></div>
            <div className="bg-white border border-[#EDE0C8] rounded-[26px] p-5 shadow-sm"><div className="flex justify-between items-center"><p className="font-bold text-[#2B2118]">Your Missing Meter</p><span className="font-hand text-3xl text-[#2B2118]">{meter} / 5</span></div><p className="mt-2 text-sm font-bold text-[#2B2118]">You selected: {meter} - {MISSING_LEVELS[meter-1]?.label}</p><p className="text-xs text-[#7A6A55] mt-1">{meter<=2?"A gentle miss today.":meter===3?"Thinking of him often.":"Missing him a lot — and that is okay."} Change it in the Missing Meter above.</p></div>
            <div className="bg-[#FFF8DC] border border-[#EDE0C8] rounded-[26px] p-5"><p className="font-bold flex items-center gap-2 text-[#2B2118]"><Bookmark size={17}/> Saved in this demo <span className="ml-auto bg-white px-2.5 py-1 rounded-full text-xs text-[#2B2118] border border-[#EDE0C8]">{saved.length}</span></p><p className="text-sm text-[#4A3F33] mt-2 leading-relaxed">Entries you save here are stored in the library, so they return after a reload.</p>{saved.length===0?<p className="text-sm mt-3 italic text-[#7A6A55]">No saved entry yet. Try the one-line mode.</p>:<div className="mt-3 space-y-2 max-h-52 overflow-y-auto pr-1">{saved.slice(0,6).map(s=><article key={s.id} className="bg-white rounded-xl p-3 border border-[#EDE0C8]"><p className="font-bold text-sm text-[#2B2118] [overflow-wrap:anywhere]">{s.value?.content}</p><p className="text-[11px] text-[#7A6A55] mt-1">{s.value?.mood} · Missed-you {s.value?.meter}/5 {s.value?.oneLine?"· One line":"· Full letter"}</p></article>)}</div>}</div>
          </div>
        </section>
      )}

      {/* ============ 4 · OPEN WHEN — ONLY THIS SCREEN ============ */}
      {tab==="Open When" && (
        <section className="pt-7 sm:pt-10" aria-label="Open When">
          <p className="text-xs font-extrabold tracking-[0.18em] text-[#5B6B54]">04 · OPEN WHEN</p>
          <h1 className="font-hand text-5xl sm:text-6xl font-bold mt-1 text-[#2B2118]">Five envelopes, for the hard days</h1>
          <p className="text-[#4A3F33] mt-2 max-w-2xl leading-relaxed">Pick the feeling that fits today. Each envelope opens a short note — no rush, no homework.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 mt-5">{OPEN_WHEN.map((o,i)=><button key={o.title} type="button" onClick={()=>setOpenWhen(i)} className="text-left rounded-[24px] p-5 border border-[#EDE0C8] shadow-sm hover:-translate-y-1 hover:shadow-lg transition min-h-[180px] flex flex-col" style={{background:o.color}}><span className="text-4xl">{o.emoji}</span><span className="font-hand text-[28px] leading-tight font-bold mt-3 text-[#2B2118]">{o.title}</span><span className="mt-auto pt-4 text-xs font-extrabold text-[#4A3F33]">TAP TO OPEN →</span></button>)}</div>
        </section>
      )}

      {/* ============ 5 · 25 REASONS — ONLY THIS SCREEN ============ */}
      {tab==="25 Reasons" && (
        <section className="pt-7 sm:pt-10" aria-label="25 Reasons">
          <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-extrabold tracking-[0.18em] text-[#5B6B54]">05 · BECAUSE HE TURNS 25</p><h1 className="font-hand text-5xl sm:text-6xl font-bold mt-1 text-[#2B2118]">25 Reasons</h1></div><p className="text-sm text-[#4A3F33]">One reason for every year. Specific, not generic.</p></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mt-5">{REASONS.slice(0,visibleReasons).map((r,i)=><article key={i} className="bg-white border border-[#EDE0C8] rounded-[22px] p-5 shadow-sm hover:-translate-y-1 hover:shadow-md transition"><div className="flex items-center justify-between"><span className="text-[11px] font-extrabold tracking-widest text-[#7A6A55]">REASON {i+1}</span><Heart size={16} className="text-[#9A5B4B]" fill="#9A5B4B"/></div><p className="font-hand text-[27px] leading-tight font-semibold mt-3 text-[#2B2118] [overflow-wrap:anywhere]">{r}</p></article>)}<button type="button" onClick={()=>setVisibleReasons(25)} className="bg-[#F0E6D2] border border-dashed border-[#D8C9A8] rounded-[22px] p-5 font-hand text-3xl font-bold text-[#5B6B54] hover:bg-[#EDE0C8]">+ Show the rest →<span className="block text-sm font-sans font-bold text-[#4A3F33] mt-1">Tap to reveal all 25 reasons</span></button></div>{visibleReasons===25 && <p className="mt-3 text-sm font-bold text-[#5B6B54]">All 25 reasons are open. In your real library, replace each one with a memory only you two share.</p>}
        </section>
      )}

      {/* ============ 6 · SONGS & WORDS — ONLY THIS SCREEN ============ */}
      {tab==="Songs & Words" && (
        <section className="pt-7 sm:pt-10 grid lg:grid-cols-2 gap-5" aria-label="Songs and Words">
          <div className="bg-white border border-[#EDE0C8] rounded-[28px] p-5 sm:p-6 shadow-sm"><div className="flex items-center gap-2"><Music2 className="text-[#5B6B54]"/><h1 className="font-hand text-4xl font-bold text-[#2B2118]">Song Diary</h1></div><p className="text-sm text-[#4A3F33] mt-1">Five songs that kept showing up while writing.</p><div className="mt-4 space-y-3">{SONGS.map((s,i)=><div key={s.title} className="flex gap-3 p-3 rounded-2xl bg-[#FFF8EE] border border-[#EDE0C8]"><span className="w-10 h-10 rounded-full bg-[#5B6B54] text-white grid place-items-center font-bold shrink-0">{i+1}</span><div><p className="font-bold text-sm text-[#2B2118] [overflow-wrap:anywhere]">{s.title}</p><p className="text-sm text-[#4A3F33] italic">“{s.line}”</p></div></div>)}</div></div>
          <div className="bg-white border border-[#EDE0C8] rounded-[28px] p-5 sm:p-6 shadow-sm"><div className="flex items-center gap-2"><Quote className="text-[#9A5B4B]"/><h2 className="font-hand text-4xl font-bold text-[#2B2118]">Our Words</h2></div><p className="text-sm text-[#4A3F33] mt-1">A tiny dictionary of inside jokes. Only you two understand.</p><div className="mt-4 space-y-3">{WORDS.map(w=><div key={w.word} className="p-4 rounded-2xl border border-[#EDE0C8] bg-[#FFF8EE]"><p className="font-hand text-3xl font-bold text-[#2B2118]">{w.word}</p><p className="text-sm text-[#4A3F33] mt-1 leading-relaxed"><b className="text-[#2B2118]">Meaning:</b> {w.meaning}</p></div>)}</div><p className="text-xs text-[#7A6A55] mt-3">Sample entries — replace them with your own words when you make your real library.</p></div>
        </section>
      )}

      {/* ============ 7 · FUTURE — ONLY THIS SCREEN ============ */}
      {tab==="Future" && (
        <section className="pt-7 sm:pt-10" aria-label="Future letters">
          <p className="text-xs font-extrabold tracking-[0.18em] text-[#5B6B54]">07 · FUTURE LETTERS</p>
          <h1 className="font-hand text-5xl sm:text-6xl font-bold mt-1 text-[#2B2118]">Letters that wait for the future</h1>
          <p className="text-[#4A3F33] mt-2 max-w-2xl leading-relaxed">Sealed now, opened later — when the moment finally arrives.</p>
          <div className="grid md:grid-cols-3 gap-4 mt-5">{FUTURE.map(f=><article key={f.title} className="bg-[#EAF0E6] border border-[#EDE0C8] rounded-[26px] p-6 shadow-sm"><span className="text-xs font-extrabold tracking-widest text-[#5B6B54]">{f.tag.toUpperCase()}</span><h2 className="font-hand text-4xl font-bold leading-none mt-3 text-[#2B2118]">{f.title}</h2><p className="text-[#4A3F33] leading-relaxed mt-3">{f.text}</p><span className="inline-flex items-center gap-1 mt-4 text-sm font-bold text-[#2B2118]"><Clock size={15}/> Sealed for later</span></article>)}</div>
        </section>
      )}

      {/* ============ 8 · BIRTHDAY — ONLY THIS SCREEN ============ */}
      {tab==="Birthday" && (
        <section className="pt-7 sm:pt-10 bg-white text-[#2B2118] border border-[#EDE0C8] rounded-[32px] p-6 sm:p-10 relative overflow-hidden shadow-sm" aria-label="Birthday finale">
          <p className="text-xs font-extrabold tracking-[0.2em] text-[#5B6B54]">08 · BIRTHDAY UNLOCK · THE FINALE</p>
          <h1 className="font-hand text-[clamp(3rem,8vw,5.5rem)] leading-[0.9] font-bold mt-3 max-w-3xl text-[#2B2118]">Aug 25, 2027<br/>The Day You Get Everything</h1>
          <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-6 mt-7 items-start"><div><p className="text-lg leading-relaxed text-[#4A3F33]">On this day, the waiting ends. All <b className="text-[#2B2118]">267 envelopes unlock</b>, soft music plays, and the final letter is waiting at the very end.</p><blockquote className="mt-5 border-l-4 border-[#C49A4A] pl-4 font-hand text-3xl sm:text-4xl leading-tight text-[#2B2118]">“Now you know what I was doing for 267 days.”</blockquote><div className="flex flex-wrap gap-2 mt-6">{["All envelopes unlock","Confetti, gently","A soft music note","One final letter"].map(x=><span key={x} className="bg-[#FFF8EE] border border-[#EDE0C8] text-[#2B2118] px-3 py-2 rounded-full text-sm font-bold">✓ {x}</span>)}</div></div>
          <div className="bg-[#FFF8EE] text-[#2B2118] border border-[#EDE0C8] rounded-[24px] p-5 shadow-md rotate-1"><div className="flex justify-between items-center"><p className="font-extrabold text-sm text-[#2B2118]">GIFT PACKAGING IDEA</p><span className="text-2xl">🎁</span></div><div className="mt-4 bg-white border-2 border-dashed border-[#C49A4A] rounded-2xl p-4 grid place-items-center text-center"><div className="w-24 h-24 bg-[#F0E6D2] text-[#2B2118] grid place-items-center text-3xl rounded-xl border border-[#EDE0C8]">QR</div><p className="font-hand text-2xl mt-2 font-bold text-[#2B2118]">Scan on Aug 25</p><p className="text-xs text-[#7A6A55]">A private link + password</p></div><p className="text-sm leading-relaxed mt-4 text-[#4A3F33]">Give this QR card inside a handmade card. The link opens the library. The password keeps it just for him.</p><button type="button" onClick={()=>openLetter(267)} className="mt-4 w-full bg-[#5B6B54] text-white py-3 rounded-full font-bold">Preview the final letter →</button></div></div>
        </section>
      )}

    </main>

    {/* LETTER MODAL */}
    {selected!==null && letter && <div className="fixed inset-0 overflow-y-auto bg-[#7A6A55]/40 backdrop-blur-sm z-50 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-4" role="dialog" aria-modal="true" aria-label={`Letter ${letter.day}: ${letter.title}`} onClick={()=>setSelected(null)}><div className="min-h-full flex items-center justify-center"><div className="bg-white w-full max-w-2xl rounded-[28px] shadow-2xl overflow-hidden animate-pop border border-[#EDE0C8]" onClick={e=>e.stopPropagation()}><div className="flex justify-between items-start p-5 sm:p-6"><div><p className="text-xs font-extrabold tracking-widest text-[#7A6A55]">DAY {letter.day} · {letter.date}</p><h3 className="font-hand text-4xl sm:text-5xl font-bold leading-none mt-2 text-[#2B2118] [overflow-wrap:anywhere]">{letter.title}</h3></div><button type="button" onClick={()=>setSelected(null)} className="p-2 rounded-full bg-[#FFF8EE] text-[#2B2118] border border-[#EDE0C8]" aria-label="Close letter"><X/></button></div>
      <div className={`mx-5 sm:mx-6 rounded-3xl bg-[#F0E6D2] p-4 relative overflow-hidden ${envelopeOpen?"envelope-open":""}`} style={{perspective:"800px"}}><div className="envelope-flap absolute top-0 left-0 right-0 h-24 bg-[#EDE0C8] z-20" style={{clipPath:"polygon(0 0, 100% 0, 50% 100%)"}}/><div className="letter-paper relative z-10 bg-white rounded-2xl shadow p-4 sm:p-5 min-h-[130px] border border-[#EDE0C8]"><div className="flex justify-center"><span className="w-10 h-10 rounded-full bg-[#9A5B4B] text-white grid place-items-center text-xs font-black shadow" style={{animation:"sealSpin 3s ease-in-out infinite alternate"}}>✦</span></div><p className="text-[11px] font-extrabold tracking-widest text-center text-[#7A6A55] mt-2">PROMPT</p><p className="text-center italic text-[#4A3F33] text-sm">Write it here, even if it’s messy. No one has to see it.</p><p className="mt-4 leading-relaxed text-[#2B2118] [overflow-wrap:anywhere]">{DEMO_TEXT[letter.day]||"Locked — Sample preview. In your real library this will be your own writing."}</p>{letter.day<=3 && <div className="mt-4 flex gap-3 flex-wrap"><span className="bg-[#FFF8EE] border border-[#EDE0C8] rounded-xl px-3 py-2 text-sm text-[#2B2118]">♫ A song that sounded like today</span></div>}</div></div>
      <div className="p-5 sm:p-6"><div className="flex flex-wrap gap-2 items-center"><span className="bg-[#EAF0E6] text-[#2B2118] px-3 py-2 rounded-full text-sm font-bold border border-[#EDE0C8]">Mood: {MOODS[letter.day%5]}</span><span className="ml-auto text-sm font-bold text-[#7A6A55] flex items-center gap-1"><Lock size={14}/> Demo · Locked until Aug 25</span></div><div className="mt-4 bg-[#FFF8EE] border border-[#EDE0C8] rounded-2xl p-3"><p className="text-sm font-bold text-[#2B2118]">Missing Meter</p><div role="radiogroup" aria-label="Missing Meter in letter preview" className="mt-2 flex gap-1.5">{MISSING_LEVELS.map(l=>{const isSelected=meter===l.value; return <button key={l.value} type="button" role="radio" aria-checked={isSelected} aria-label={`${l.value} - ${l.label}`} onClick={()=>setMeter(l.value)} className={`w-9 h-9 rounded-full grid place-items-center text-sm font-bold border transition ${isSelected?"bg-[#5B6B54] text-white border-[#5B6B54] scale-110":"bg-white text-[#2B2118] border-[#EDE0C8] hover:border-[#5B6B54]"}`}><span className="flex items-center gap-0.5"><Heart size={11} fill="currentColor" className={isSelected?"text-white":"text-[#9A5B4B]"}/>{l.value}</span></button>;})}</div><p aria-live="polite" className="mt-2 text-sm font-bold text-[#2B2118]">You selected: {meter} - {MISSING_LEVELS[meter-1]?.label}</p></div></div></div></div></div>}

    {/* OPEN WHEN MODAL */}
    {openWhen!==null && <div className="fixed inset-0 overflow-y-auto bg-[#7A6A55]/40 backdrop-blur-sm z-50 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-4" role="dialog" aria-modal="true" onClick={()=>setOpenWhen(null)}><div className="min-h-full flex items-center justify-center"><div className="bg-white w-full max-w-lg rounded-[28px] p-6 sm:p-8 shadow-2xl animate-pop border border-[#EDE0C8]" onClick={e=>e.stopPropagation()}><div className="flex justify-between"><span className="text-6xl">{OPEN_WHEN[openWhen].emoji}</span><button type="button" onClick={()=>setOpenWhen(null)} className="p-2 rounded-full bg-[#FFF8EE] text-[#2B2118] border border-[#EDE0C8]" aria-label="Close"><X/></button></div><h3 className="font-hand text-5xl font-bold mt-4 leading-none text-[#2B2118]">{OPEN_WHEN[openWhen].title}</h3><p className="text-lg leading-relaxed text-[#4A3F33] mt-4">{OPEN_WHEN[openWhen].text}</p><p className="mt-5 text-sm font-bold text-[#5B6B54]">Sealed with care · Open it as many times as you need.</p></div></div></div>}
  </div>;
}
