const searchInput = document.getElementById("searchInput");
let myMain = document.querySelector("main");
document.querySelectorAll("th ,td").forEach(el => el.style.width="50%");
document.querySelectorAll("table").forEach(el => el.style.width="100%");


let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function toggleBookmark(word) {
  const index = bookmarks.indexOf(word);
  if (index > -1) {
    bookmarks.splice(index, 1);
  } else {
    bookmarks.push(word);
  }
  
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  
  displayTableData();
  displayCollocationData();
}

function getBookmarkButton(word) {
  const isBookmarked = bookmarks.includes(word);
  const starIcon = isBookmarked ? "★" : "☆"; // ★  ☆ 
  
  return `<button onclick="toggleBookmark('${word}')" style="background:none; border:none; cursor:pointer; font-size:18px;">${starIcon}</button>`;
}


let currentPage=1;
let itemsPerPage=10;
let vocabList = [
  { word: "Acknowledge", meaning: "လက်ခံအသိအမှတ်ပြုသည်" ,
    collocation: "Acknowledge the importance of education",
    dailyPhrase: "I acknowledge the support of my family in achieving my goals."

  },
  { word: "Advocate", meaning: "ထောက်ခံအားပေးသည်" ,
collocation: "Advocate for equal rights and opportunities",
dailyPhrase: "She is a passionate advocate for environmental conservation."
  },
  { word: "Co-found", meaning: "ပူးတွဲတည်ထောင်သည်" 
    ,collocation: "Co-found a tech startup with a partner",
    dailyPhrase: "They co-founded a successful nonprofit organization to address social issues."
  },
  { word: "Acknowledge,Recognize,Admit that", meaning:"လက်ခံရရှိသည်" ,
    collocation: "Acknowledge the contributions of team members",
    dailyPhrase: "I acknowledge the efforts of my colleagues in completing the project."
  },
  { word: "Allocate,Assign,Set Aside",meaning: "ခွဲ ေဝချထားသည်",
    collocation: "Allocate resources for research and development",
    dailyPhrase: "The company allocated funds for research and development."
   },
  { word: "Acquire,Obtain,Gain,Acquisition", meaning: "လက်ခံသည် / ဝယ်ယူသည်",
    collocation: "Acquire new skills through training programs",
    dailyPhrase: "He acquired a vast collection of rare books over the years."
  },
  { word: "Adequate,Sufficient,Enough",meaning:"လုံ ေလာက်သည်" ,
    collocation: "Ensure adequate preparation for the exam",
    dailyPhrase: "The hotel provides adequate facilities for its guests."
   },
{word :   "Adjacent,Next to,Beside",meaning:"ေဘးကပ်လျက်ရှိသည်" ,
    collocation: "The house is adjacent to the school",
    dailyPhrase: "We live in an adjacent neighborhood."
 },
{word :   "Amend,Change,Revise",meaning:"ပြင်ဆင်သည်" ,
    collocation: "Amend the contract to include new terms",
    dailyPhrase: "The company decided to amend its policies to improve employee satisfaction."
 },
{word :  "Analyze,Examine,Study",meaning:"ခွဲခြမ်းစိတ်ဖြာသည်" ,
    collocation: "Analyze the data to identify trends",
    dailyPhrase: "Students are encouraged to analyze texts critically."
 },
{word : "Apparent,Clear,Obvious",meaning:"သိသာထင်ရှားသည်" ,
    collocation: "The solution to the problem was apparent after careful consideration",
    dailyPhrase: "It was apparent that she was upset."},
{word : "Appropriate,Suitable,Proper",meaning:"သင်ံ့ေတာ်သည်" ,
  collocation: "Choose appropriate attire for the event",
  dailyPhrase: "It is important to dress appropriately for the occasion."
 },
{word : "Approxmiate,Rough,Near,About",meaning:"ခန့်မှန်းသည်",
  collocation: "The approximate cost of the project is $10,000",
  dailyPhrase: "The approximate time of arrival is 3 PM."
  },
{word : "Assess,Evaluate,Judge,Appraisal,Assessment",meaning:"အကဲဖြတ်သည်" ,
  collocation: "Assess the effectiveness of the new policy",
  dailyPhrase: "The teacher will assess the students' understanding through a quiz."
 },
{word : "Assign,Help,Aid",meaning:"ကူညီသည်" ,
  collocation: "Assign the task to the team",
  dailyPhrase: "The manager will help the employee with the project."
 },
{word : "Assist,Allocate,Give",meaning:"တာဝန် ေပးအပ်သည်" ,
  collocation: "Assist the team in completing the project",
  dailyPhrase: "The organization will allocate funds to assist those in need."
 },
{word : "Assure,Presume,Promise",meaning:"အာမခံသည်" ,
  collocation: "Assure the client of timely delivery",
  dailyPhrase: "The company will promise to deliver the product on time."
 },
{word : "Attach,Join,Fasten",meaning:"တွဲကပ်ထာသည်" ,
  collocation: "Attach the document to the email",
  dailyPhrase: "Please attach the file to the message."
 },
{word : "Expect,Anticipate,Foresee",meaning:"ကြိုတင် ေမျှာ်လင့်သည်",
  collocation: "Expect a positive outcome from the project",
  dailyPhrase: "We anticipate a large turnout for the event."
  },
{word: "Attain,Achieve,Reach",meaning:"ေအာင်မြင်သည်",
  collocation: "Attain the desired level of proficiency",
  dailyPhrase: "She worked hard to attain her goals."
},
{word: "Attribute,Feature,Quality",meaning:"အရည်အချင်း",
  collocation: "Attribute the success to teamwork",
  dailyPhrase: "The attribute of the product is its durability."
},
{word: "Access,Entry,Reach",meaning:"ဝင်ခွင့်ရရှိသည်",
  collocation: "Access the database",
  dailyPhrase: "You need permission to access this file."

},
{word: "Avaliable,Ready,Free",meaning:"အားလပ်သည်",
  collocation: "The product is available for purchase",
  dailyPhrase: "The store is ready to serve customers."
},
{word: "Automate,Mechanize",meaning:"အလို ေလျာက်အလုပ်လုပ်သည်",
  collocation: "Automate the production process",
  dailyPhrase: "The company plans to automate its operations."
},
{word: "Compatible,Matching",meaning:"တွဲဖက်သုံးနိုင်သည်",
  collocation: "The software is compatible with the operating system",
  dailyPhrase: "Make sure your device is compatible with the new app."
},
{word: "Compile,Gather,Collect",meaning:"စုစည်းသည်",
  collocation: "Compile a list of required items",
  dailyPhrase: "Gather information from various sources."
},
{word: "Complex,Complicated",meaning:"ရူပ် ေထွးသည်",
  collocation: "The project is complex and requires careful planning",
  dailyPhrase: "Don't let the complexity of the task overwhelm you."
},
{word: "Component,Part,Element",meaning:"အစိတ်အပိုင်း",
  collocation: "The engine is a crucial component of the vehicle",
  dailyPhrase: "Each component of the system must function properly."
},
{word: "Compute,Calculate",meaning:"တွက်ချက်သည်",
  collocation: "Compute the total cost of the project",
  dailyPhrase: "Use a calculator to compute the answer."
},
{word: "Commit,Dedicate,promise",meaning:"ကတိပြုသည်",
  collocation: "Commit to the cause",
  dailyPhrase: "I commit to doing my best."
},
{word: "Compensate,Payback,Repayment",meaning:"ေလျာ် ေကြး ေပးသည်",
  collocation: "Compensate the employee for the overtime work",
  dailyPhrase: "The company will compensate you for any damages."
},
{word: "Comprehensive,Full,Thorough",meaning:"ပြည့်စုံကျယ်ပြန့်သည်",
  collocation: "Provide a comprehensive overview of the topic",
  dailyPhrase: "Make sure to consider all aspects of the problem."
},
{word: "Conduct,Carry out",meaning:"လုပ် ေဆာင်သည်",
  collocation: "Conduct a meeting",
  dailyPhrase: "The teacher will conduct the experiment."
},
{word: "Consequence,Result,outcome",meaning:"ရလဒ်",
  collocation: "The consequence of his actions was severe",
  dailyPhrase: "Consider the consequences before making a decision."
},
{word: "Consistent,Steady,Stable",meaning:"တသတ်မတ်တည်းဖြစ်သည်",
  collocation: "Maintain a consistent routine",
  dailyPhrase: "Consistency is key to success."
},
{word: "Consult,Seek advice,Edcuation Counselor,Academic Advisor",meaning:"ပညာ ေရးအကြံ ေပးသည်",
  collocation: "Consult with your academic advisor",
  dailyPhrase: "Don't hesitate to seek advice when you need it."
},
{word: "Convert,Change,Alter",meaning:"အသွင် ေပြာင်းသည်",
  collocation: "Convert the document to PDF format",
  dailyPhrase: "Be prepared to adapt and change your approach."
},
{word: "Contract,Aggreement,Amned the agreement",meaning:"သ ေဘာတူသည်",
  collocation: "Sign the contract before proceeding",
  dailyPhrase: "Make sure you understand all terms of the agreement."
},
{word: "Diverse,Varied,Flactuation,Variation,Changes",meaning:"ေစျးနှုန်းအတတ်အကျ",
  collocation: "The city is known for its diverse culture",
  dailyPhrase: "Embrace diversity and welcome different perspectives."
},
{word: "Distribute,Hand out",meaning:"ဖြန်် ့ ေဝသည်",
  collocation: "Distribute flyers throughout the neighborhood",
  dailyPhrase: "Make sure to distribute copies of the report to all team members."
},
{word: "Eliminate,Remove,Get rid of,Call off",meaning:"ဖယ်ရှားသည်",
  collocation: "Eliminate the unnecessary steps in the process",
  dailyPhrase: "Make sure to eliminate any distractions before starting your work."
},
{word: "Flexible,Adaptable",meaning:"လိုက် ေလျာ်ညီ ေထွ ေအာင် ေနထိုင်သည်",
  collocation: "Be flexible and adaptable to change",
  dailyPhrase: "Being flexible can help you navigate unexpected challenges."
},
{word: "Function,Purpose,Role",meaning:"လုပ် ေဆာင်ချက်",
  collocation: "The function of this tool is to simplify the process",
  dailyPhrase: "Understand the purpose of each task before starting."
},
{word: "Generate,Produce,Creat",meaning:"အ ေကာင်အထည် ေဖာ်သည်",
  collocation: "Generate new ideas for the project",
  dailyPhrase: "Keep generating creative solutions to your problems."
},
{word: "Indentify,Find,Name",meaning:"ညွန်းပြသည်",
  collocation: "Identify the key stakeholders in the project",
  dailyPhrase: "Make sure to identify any potential risks before proceeding."
},
{word: "Investigate,Research,Inspect",meaning:"စုံစမ်းစစ် ေဆးသည်",
  collocation: "Investigate the cause of the problem",
  dailyPhrase: "Regularly investigate your processes to find areas for improvement."
},
{word: "Maintain,Keep,Preserve",meaning:"ထိန်းသိမ်းသည်",
  collocation: "Maintain the equipment regularly",
  dailyPhrase: "Make sure to maintain a healthy work-life balance."
},
{word: "Top priority",meaning:"အ ေရးကြီးဆုံးဦးစားေပး",
  collocation: "Prioritize your tasks based on their importance",
  dailyPhrase: "Focus on the most important tasks first."
},
{word: "Resolve a conflict",meaning:"ပြသာနာကို ေဖြရှင်းသည်",
  collocation: "Resolve a conflict between team members",
dailyPhrase: "Use effective communication to resolve conflicts in the workplace."
},
{word: "Generate revenue",meaning:"ဝင် ေငွရှာေဖွသည်",
  collocation: "Generate revenue through new business strategies",
dailyPhrase: "The company aims to generate revenue by expanding its product line."
},
{word: "Maximize profit",meaning:"အမြတ်အများဆုံးဖြစ် ေအာင်လုပ်သည်",
  collocation: "Maximize profit by reducing costs",
  dailyPhrase: "Focus on strategies that can help you maximize your profits."
},
{word: "Sufficient funds",meaning:"လုံ ေလာက် ေသာရန်ပုံ ေငွ",
  collocation: "Ensure sufficient funds for the project",
  dailyPhrase: "Make sure you have sufficient funds before making a large purchase."
},
{word: "Signficant increase",meaning:"သိသာထင်ရှားသည်တိုးတတ်မှု",
  collocation: "Significant increase in sales",
  dailyPhrase: "The company has seen a significant increase in sales this quarter."
},
{word: "Annual report",meaning:"နှစ်ပတ်လည်အစီစဉ်",
  collocation: "Prepare an annual report for the stakeholders",
  dailyPhrase: "Review the annual report to understand the company's performance."
},
{word: "Terminate a contract",meaning:"စာချူပ်ရပ်စဲသည်",
  collocation: "Terminate the contract due to breach of terms",
  dailyPhrase: "Make sure to follow the proper procedures when terminating a contract."
},
{word: "Legal obligation",meaning:"ဉပ ေဒအရတာဝန်ဝတ္တရား",
  collocation: "Fulfill your legal obligations under the law",
dailyPhrase: "It is important to understand your legal obligations in any business transaction."
},
{word: "Amend the agreement",meaning:"သ ေဘာတူညီချက်ကိုပြင်ဆင်သည်",
  collocation: "Amend the agreement to reflect the new terms",
  dailyPhrase: "Make sure to review and amend the agreement before signing."
},
{word: "Prior notice",meaning:"ကြိုတင်အ ေကြာင်းကြားစာ",
  collocation: "Provide prior notice of any changes",
  dailyPhrase: "Always provide prior notice when making changes that will affect others."
},
{word: "Business prespective",meaning:"စီးပွားေရးအမြင်အရ",
  collocation: "Consider the business perspective when making decisions",
  dailyPhrase: "It's important to look at the situation from a business perspective."
},
{word: "Maximize profit / Maximize efficiency",meaning:"အမြင့်ဆုံး အမြတ် /စွမ်း ေဆာင်ရည်ကို အမြင့်ဆုံးဖြစ် ေအာင်လုပ်သည်",
  collocation: "Maximize profit and efficiency in all business operations",
  dailyPhrase: "Look for ways to maximize profit and efficiency in your daily tasks."
},
{word: "Innovation ideas / solutions /Come up with idea",meaning:"ဆန်းသစ် ေသာ အကြံဉာဏ် / ေဖြရှင်းချက်",
  collocation: "Come up with innovative ideas and solutions",
  dailyPhrase: "Encourage creative thinking to come up with new ideas."
},
{word: "Monitor solution/Monitor progress ",meaning:"တိုးတတ်တဲ့ အ ေခြ ေန",
  collocation: "Monitor the progress of the project",
  dailyPhrase: "Regularly monitor the solution to ensure it is effective."
},
{word: "Negotiate a deal / contract",meaning:"အ ေပးယူ စာချူပ်ညိှနှိုင်းသည်",
  collocation: "Negotiate a deal or contract with the other party",
  dailyPhrase: "Effective negotiation skills are essential for successful business dealings."
},
 {word: "Notify the manager / Staff",meaning:"မန်နေဂျာ / ဝန်ထမ်းကို အသိပေးသည်",
  collocation: "Notify the manager of any issues",
  dailyPhrase: "Make sure to notify the staff of any changes in the schedule."
 },
{word: "Obtain permission / a pemit",meaning:"ခွင့်ပြုချက် / ရယူသည်",
  collocation: "Obtain permission before proceeding with the project",
  dailyPhrase: "Always obtain permission before using someone else's work."
},
{word: "Outcome(of the meeting/the project)",meaning:"ရလဒ်",
  collocation: "Discuss the outcome of the meeting",
  dailyPhrase: "The outcome of the project was positive and exceeded expectations."
},
{word: "Resolve a conflict  issue",meaning:"ပြသာနာကို ေဖြရှင်းသည်",
  collocation: "Resolve a conflict or issue between team members",
  dailyPhrase: "Use effective communication to resolve conflicts in the workplace."
},
{word: "Utilize resources/tools",meaning:" အရင်းအမြစ် / ကိရိယာများကို အသုံးချသည်",
  collocation: "Utilize resources and tools effectively",
  dailyPhrase: "Make sure to utilize all available resources to complete the project."
},
{word: "Incentive,Motivation,Bonus",meaning:"အပိုဆုချသည်",
  collocation: "Provide incentives to motivate employees",
  dailyPhrase: "Offering incentives can boost employee motivation and performance."
},
{word: "Innovation,Creative,New",meaning:"ဆန်းသစ်သည်",
  collocation: "Encourage innovation and creativity in the workplace",
  dailyPhrase: "Innovation is key to staying competitive in the market."
},
{word: "Maximize,Increase,Optimize",meaning:"အများဆုံးဖြစ်သည်",
  collocation: "Maximize efficiency in all processes",
  dailyPhrase: "Look for ways to maximize your productivity."
},
{word: "Modify,Adjust,Change",meaning:"ပြင်ဆင်သည်",
  collocation: "Modify the plan based on feedback",
  dailyPhrase: "Be open to modifying your approach when necessary."
},
{word: "Monitor,Watch,Track",meaning:"တိုးတတ်တဲ့ အ ေခြ ေန",
  collocation: "Monitor the progress of the project",
  dailyPhrase: "Regularly monitor your performance to identify areas for improvement."
},
{word: "Negotiable,Bargain,Discuss",meaning:"ညီှနှိုင်းသည်",
  collocation: "Negotiate a better deal",
  dailyPhrase: "Be prepared to negotiate when discussing terms and conditions."
},
{word: "Notify,Inform,Tell",meaning:"သတိ ေပးသည်",
  collocation: "Notify the team of any updates",
  dailyPhrase: "Make sure to notify your supervisor of any changes in your schedule."
},
{word: "Obligation,Duty,Responsibility",meaning:"တာဝန်ဝတ္တတရား",
  collocation: "It is your obligation to complete the task on time",
  dailyPhrase: "Taking responsibility for your actions is essential for personal growth."
},
{word: "Obtain,Get, Acquire",meaning:"ရယူသည်/ဝယ်ယူသည်",
  collocation: "Obtain the necessary documents for the application",
  dailyPhrase: "You need to obtain approval from your manager before making any changes."
},
{word: "Occupied,Busy,Full",meaning:"အလုပ်ရူပ်သည်",
  collocation: "The office is occupied",
  dailyPhrase: "Make sure to check the availability of the meeting room before scheduling a session."
},
{word: "Outcome,Result,Consequence",meaning:"ရလဒ်",
  collocation: "Discuss the outcome of the project",
  dailyPhrase: "The outcome of the meeting was positive and productive."
},
{word: "Prespective,Viewpoint,Outlook",meaning:"အမြင်အရ",
  collocation: "Consider the perspective of all stakeholders",
  dailyPhrase: "Having a different outlook can lead to new insights."
},
{word: "Precise,Exact,Accurate",meaning:"တိကျသေချာသည်",
  collocation: "Be precise in your calculations",
  dailyPhrase: "Accuracy is crucial in scientific research."
},
{word: "Predict,Forecoast,Foretell",meaning:"ခန့်မှန်းသည်",
  collocation: "Predict the weather for the upcoming week",
  dailyPhrase: "It's difficult to predict the future with complete accuracy."
},
{word: "Prior,Previous,Eealier",meaning:"ယခင်",
  collocation: "Review the prior reports before making a decision",
  dailyPhrase: "Consider the previous experiences when planning for the future."
},
{word: "Priorit,Important",meaning:"အ ေရးကြီးသည်",
  collocation: "Prioritize your tasks based on their importance",
  dailyPhrase: "It's important to prioritize your goals and objectives."
},
{word: "Proceed,Continous,Advance",meaning:"ဆက်လက်ဆောင်ရွက်သည်",
  collocation: "Proceed with the plan as scheduled",
  dailyPhrase: "It's important to proceed with caution when making important decisions."
},
{word: "Promote,Boost,Advance",meaning:"တိုးတတ်သည် / ရာထူးတိုးသည်",
collocation: "Promote the new product through marketing campaigns",
dailyPhrase: "The company aims to promote a positive work culture."
},
{word: "Purchase,Buy,Order",meaning:"ဝယ်ယူသည်",
collocation: "Purchase the necessary equipment for the project",
dailyPhrase: "Make sure to compare prices before making a purchase."
},
{word: "Relevant,Related,Linked",meaning:"သက်ဆိုင်သည်",
  collocation: "The information is relevant to the discussion",
  dailyPhrase: "Make sure to include relevant examples in your presentation."
},
{word: "Require,Need, demand",meaning:"လိုအပ်သည်",
  collocation: "This project requires a lot of resources",
  dailyPhrase: "It's important to understand what you require before making any commitments."
},
{word: "Resolve,Solve,Settle",meaning:"ေ ဖြရှင်းသည်",
  collocation: "Resolve the conflict between the two parties",
  dailyPhrase: "It's important to resolve issues quickly to avoid further complications."
},
{word: "Retain,Keep, Maintain",meaning:"တွေ့ရှိသည်",
  collocation: "Retain the customer's trust and confidence",
  dailyPhrase: "It's important to maintain good relationships with your clients."
},
{word: "Revenue,Income,Earing",meaning:"ဝင်ငွန်း",
  collocation: "The company's revenue has increased significantly",
  dailyPhrase: "The business aims to increase its revenue through new marketing strategies."
},
{word: "Secure,Safe,Obtain",meaning:"လုပ်ဆောင်သည်",
  collocation: "Secure the necessary funding for the project",
  dailyPhrase: "Make sure to secure your personal belongings when traveling."
},
{word: "Scenario,Situation,Case",meaning:"အခြစ်",
  collocation: "Consider different scenarios before making a decision",
  dailyPhrase: "It's important to plan for different scenarios in case of unexpected events."
},
{word: "Significant,Improtant,Noticeable",meaning:"အရေးကြီးသည်",
  collocation: "The new policy has a significant impact on the industry",
  dailyPhrase: "It's important to recognize the significant contributions of your team members."
},
{word: "Specific,Particular,Exact",meaning:"အသစ်သည်",
  collocation: "Be specific about your requirements",
  dailyPhrase: "It's important to be specific when giving instructions."
},
{word: "Stability,Steadliness,Balance",meaning:"တည်ငြိမ်မှု",
  collocation: "Maintain stability in your personal and professional life",
  dailyPhrase: "It's important to find a balance between work and personal life."
},
{word: "Strategy, Plan,Approach",meaning:"နည်းဗျူဟာ",
  collocation: "Develop a comprehensive strategy for the project",
  dailyPhrase: "It's important to have a clear plan before starting any new endeavor."
},
{word: "Submit,Present,Hand in",meaning:"ပေးပို့သည်",
  collocation: "Submit your application before the deadline",
  dailyPhrase: "Make sure to present your ideas clearly in the meeting."
},
{word: "Technical,Specialized",meaning:"နည်းပညာဆိုင်ရာ / အထူးပြု",
  collocation: "The job requires technical skills and specialized knowledge",
  dailyPhrase: "It's important to stay updated with the latest technical developments in your field."
},
{word: "Temporary,Short-Term",meaning:"အချိန်အတန်",
  collocation: "The project is expected to be completed within a temporary timeframe",
  dailyPhrase: "It's important to plan for temporary changes in your schedule."
},
{word: "Terminate,End,Stop",meaning:"ပတ်သက်သည်",
  collocation: "The contract will be terminated if the terms are not met",
  dailyPhrase: "It's important to know when it's time to terminate a relationship that is no longer beneficial."
},
{word: "Transform,Change,Convert",meaning:"ပြင်ဆင်သည်",
  collocation: "The company needs to transform its business model",
  dailyPhrase: "It's important to be open to change and adapt to new circumstances."
},
{word: "Ultimate,Final,Last",meaning:"နောက်ဆုံး",
  collocation: "The ultimate goal is to create a better future",
  dailyPhrase: "It's important to focus on the ultimate objective and not get distracted by minor details."
},
{word: "Undergo,Experience,Face,Go Thorough",meaning:"အတွေ့အကြုံခံရသည်",
  collocation: "The patient underwent a successful surgery",
  dailyPhrase: "It's important to undergo regular health check-ups."
},
{word: "Unique,Distinctive,Special",meaning:"မတူညီသည် / ထူးခြားသည်",
  collocation: "This is a unique opportunity that you shouldn't miss",
  dailyPhrase: "It's important to embrace your unique qualities and let them shine."
},
{word: "Utilize,Use,Employ",meaning:"အသုံးချသည်",
  collocation: "Utilize your skills to their fullest potential",
  dailyPhrase: "It's important to utilize every opportunity that comes your way."
},
{word: "Version,Edition,Variant",meaning:"နောက်ထပ်နှင့် ပြင်ဆင်ထားသည်",
  collocation: "The latest version of the software includes new features",
  dailyPhrase: "Make sure to check for the latest version of the app before downloading."
},
{word: "Visible,Clear,Noticeable",meaning:"မြင်သာသည်",
  collocation: "The sign is visible from a distance",
  dailyPhrase: "It's important to be visible and noticeable in your community."
},
{word: "Volume,Amount,Quantity",meaning:"အရန်",
  collocation: "The volume of water in the tank is sufficient",
  dailyPhrase: "It's important to monitor the volume of your expenses."
},
{word: "Withdraw,Take out,Remove",meaning:"ဖယ်ထုတ်သည်",
  collocation: "Withdraw money from the bank account",
  dailyPhrase: "It's important to withdraw cash before you go shopping."
},
{word: "Yield,Produce,Provide",meaning:"ထုတ်လုပ်သည်",
  collocation: "The farm yields a good harvest",
  dailyPhrase: "It's important to yield positive results from your efforts."
},
{word: "Shift,Change,Duty period",meaning:"ပြောင်းလဲသည်",
  collocation: "The shift in policy has caused confusion",
  dailyPhrase: "It's important to adapt to shifts in your schedule."
},
{word: "Sector,Field,Area",meaning:"ကွင်း / နယ်ပယ်",
  collocation: "The technology sector is growing rapidly",
  dailyPhrase: "It's important to understand the sector you are working in."
},
{word: "goal,aim,target",meaning:"ရည်မှန်းချက်",
  collocation: "Set a clear goal for yourself",
  dailyPhrase: "It's important to have a goal to work towards."
},
{word: "good,excellent",meaning:"အကောင်းဆုံး", 
  collocation: "She is a good student",
   dailyPhrase: "It's important to be good at what you do."},
{word: "great,superb",meaning:"အမေကာင္းဆုံး", 
  collocation: "He is a great teacher",
  dailyPhrase: "It's important to be great at what you do."},
{word: "large,substantial",meaning:"အကြီးအကျယ်",
  collocation: "The large building stands tall",
  dailyPhrase: "It's important to have a large enough space for your needs."
},
{word: "small,minor",meaning:"အနည်းငယ်", 
  collocation: "The small room is cozy", 
  dailyPhrase: "It's important to make the most of small spaces."},
{word: "little,small",meaning:"အနည်းငယ်", 
  collocation: "She has a little dog",
   dailyPhrase: "It's important to appreciate the little things in life."},
{word: "happy,delighted",meaning:"ပျော်ရှုသည်",
  collocation: "She is happy with her new job",
  dailyPhrase: "It's important to be happy with what you have."
},
{word: "sad,unhappy",meaning:"ဝမ်းနည်းသည်", 
  collocation: "He is sad about the loss",
  dailyPhrase: "It's important to acknowledge your feelings when you're sad."
},
{word: "angry,irritable",meaning:"စိတ်ဆိုးသည်",
  collocation: "She is angry with her boss",
  dailyPhrase: "It's important to manage your anger in a healthy way."
},
{word: "calm,peaceful",meaning:"ငြိမ်းချမ်းသည်",
  collocation: "The calm lake reflects the mountains",
  dailyPhrase: "It's important to find moments of calm in your day."
},
{word: "excited,thrilled",meaning:"စိတ်လှုပ်၇ှားသည်",
  collocation: "He is excited about the trip",
  dailyPhrase: "It's important to stay excited about your goals."
},
{word: "bored,uninterested",meaning:"ပျင်းရီသည်",
  collocation: "She is bored with the lecture",
  dailyPhrase: "It's important to find ways to stay engaged."
},
{word: "tired,exhausted",meaning:"ပင်ပန်းသည်",
  collocation: "He is tired after a long day",
  dailyPhrase: "It's important to get enough rest."
},
{word: "hungry,starving",meaning:"ဗိုက်ဆာသည်",
  collocation: "She is hungry after skipping lunch",
  dailyPhrase: "It's important to eat regular meals to stay healthy."
},
{word: "thirsty,dehydrated",meaning:"ေရဆာသည်",
  collocation: "He is thirsty after the workout",
  dailyPhrase: "It's important to drink enough water throughout the day."
},
{word: "cold,freezing",meaning:"ေအးသည်",
  collocation: "The cold weather makes it hard to go outside",
  dailyPhrase: "It's important to dress warmly in cold weather."
},
{word: "hot,scorching",meaning:"ပူသည်",
  collocation: "The hot sun is making the beach uncomfortable",
  dailyPhrase: "It's important to stay hydrated in hot weather."
},
{word: "windy,blustery",meaning:"ေနွးသည်",
  collocation: "The windy day makes it difficult to walk outside",
  dailyPhrase: "It's important to be cautious when it's windy."
},
 
  {
    word: "Aware",
    meaning: "အခြေအနေကို သိရှိနားလည်ထားသော",
    collocation: "Well aware",
    dailyPhrase: "It's essential to be aware of environmental issues."
  },
  {
    word: "Behalf",
    meaning: "ကိုယ်စားပြုသည် (သို့) အကျိုးအတွက် ဆောင်ရွက်သည်",
    collocation: "On behalf of",
    dailyPhrase: "It's an honor to speak on behalf of my entire team."
  },
  {
    word: "Benefit",
    meaning: "အကျိုးကျေးဇူး (သို့) အမြတ်အစွန်း",
    collocation: "Mutual benefit",
    dailyPhrase: "It's useful to focus on projects that offer long-term benefits."
  },
  {
    word: "Bias",
    meaning: "ဘက်လိုက်မှု (သို့) တရားမျှတစွာ ဆုံးဖြတ်မှုကို တားဆီးတတ်သော ဘက်လိုက်လိုစိတ်",
    collocation: "Avoid bias",
    dailyPhrase: "It's crucial to avoid cultural bias when making decisions."
  },
  {
    word: "Bond",
    meaning: "ဆက်သွယ်မှု (သို့) အချိတ်အဆက်",
    collocation: "Strong bond",
    dailyPhrase: "It's important to build a strong bond with your team."
  },
  {
    word: "Brief",
    meaning: "အချိန်တိုသော (သို့) အကျဉ်းချုပ်ဖြစ်သော",
    collocation: "Brief summary",
    dailyPhrase: "It's helpful to give a brief introduction before starting."
  },
  {
    word: "Capable",
    meaning: "တစ်ခုခုလုပ်ဆောင်နိုင်စွမ်းရှိသော",
    collocation: "Capable of doing",
    dailyPhrase: "It's essential to prove that you are capable of handling tasks."
  },
  {
    word: "Capacity",
    meaning: "ဆံ့ဝင်နိုင်သည့် အများဆုံးပမာဏ",
    collocation: "Maximum capacity",
    dailyPhrase: "It's important to know the full capacity of your team."
  },
  {
    word: "Category",
    meaning: "ဆက်စပ်နေသော အုပ်စုခွဲများ",
    collocation: "Main category",
    dailyPhrase: "It's easy to organize items when you divide them into categories."
  },
  {
    word: "Cease",
    meaning: "ရပ်တန့်သည်",
    collocation: "Cease operation",
    dailyPhrase: "It's vital to cease burning fossil fuels to protect the environment."
  },
  {
    word: "Challenge",
    meaning: "ခက်ခဲသောအလုပ် (သို့) အခြေအနေ",
    collocation: "Face a challenge",
    dailyPhrase: "It's important to remain calm when facing a difficult challenge."
  },
  {
    word: "Channel",
    meaning: "ဆက်သွယ်ရေး (သို့) သယ်ယူပို့ဆောင်ရေး လမ်းကြောင်း",
    collocation: "Communication channel",
    dailyPhrase: "It's effective to use a direct channel for urgent messages."
  },
  {
    word: "Chapter",
    meaning: "စာအုပ်တစ်အုပ်၏ အခန်း (သို့) သတ်မှတ်ထားသော အချိန်ကာလ",
    collocation: "New chapter",
    dailyPhrase: "It's exciting to start a new chapter in your career."
  },
  {
    word: "Chart",
    meaning: "အချက်အလက်များကို ပုံဖော်ပြထားခြင်း",
    collocation: "Bar chart",
    dailyPhrase: "It's useful to look at a chart to understand data clearly."
  },
  {
    word: "Chemical",
    meaning: "ဓာတ်ဖြစ်စဉ်များတွင် အသုံးပြုသော (သို့) ဖြစ်ပေါ်လာသော ပစ္စည်း",
    collocation: "Harmful chemical",
    dailyPhrase: "It's important to handle toxic chemicals with care."
  },
  {
    word: "Circumstance",
    meaning: "အခြေအနေတစ်ခုခု (သို့) ၎င်းကို သက်ရောက်စေသည့် အချက်အလက်",
    collocation: "Under any circumstance",
    dailyPhrase: "It's essential to adapt quickly to changing circumstances."
  },

  // --- 101 to 120 ---
  {
    word: "Constitute",
    meaning: "ဖွဲ့စည်းသည် (သို့) ဖြစ်ပေါ်စေသည်",
    collocation: "Constitute a threat",
    dailyPhrase: "It's clear that pollution constitutes a serious health threat."
  },
  {
    word: "Constrain",
    meaning: "ကန့်သတ်ချုပ်ချယ်သည်",
    collocation: "Constrain growth",
    dailyPhrase: "It's difficult to innovate when budget limitations constrain you."
  },
  {
    word: "Construct",
    meaning: "တည်ဆောက်သည် (သို့) ဖန်တီးသည်",
    collocation: "Construct a theory",
    dailyPhrase: "It's necessary to gather strong evidence to construct a solid argument."
  },
  {
    word: "Consult",
    meaning: "အကြံဉာဏ် သို့မဟုတ် အချက်အလက် တောင်းခံသည်",
    collocation: "Consult an expert",
    dailyPhrase: "It's wise to consult a doctor before starting a new medicine."
  },
  {
    word: "Consume",
    meaning: "အရင်းအမြစ် သို့မဟုတ် စွမ်းအင်များကို သုံးစွဲသည်",
    collocation: "Consume energy",
    dailyPhrase: "It's crucial to lower the amount of electricity we consume daily."
  },
  {
    word: "Contact",
    meaning: "ဆက်သွယ်မှု (သို့) ထိတွေ့မှု",
    collocation: "Direct contact",
    dailyPhrase: "It's important to maintain direct contact with your clients."
  },
  {
    word: "Contemporary",
    meaning: "ခေတ်ပေါ် (သို့) လက်ရှိခေတ်ကာလဆိုင်ရာ",
    collocation: "Contemporary society",
    dailyPhrase: "It's fascinating to study contemporary art and culture."
  },
  {
    word: "Context",
    meaning: "အခြေအနေတစ်ရပ် သို့မဟုတ် စာသားတစ်ခု၏ ဝန်းကျင်အခြေအနေ",
    collocation: "Social context",
    dailyPhrase: "It's essential to understand words within their full context."
  },
  {
    word: "Contract",
    meaning: "စာဖြင့်ဖြစ်စေ၊ နှုတ်ဖြင့်ဖြစ်စေ ချုပ်ဆိုထားသော သဘောတူညီချက်",
    collocation: "Sign a contract",
    dailyPhrase: "It's important to read all terms carefully before signing a contract."
  },
  {
    word: "Contrast",
    meaning: "ထင်ရှားသော ကွဲပြားချက်",
    collocation: "Sharp contrast",
    dailyPhrase: "It's interesting to highlight the contrast between two cultures."
  },
  {
    word: "Contribute",
    meaning: "ပံ့ပိုးကူညီသည် (သို့) တစ်စုံတစ်ခုမှာ ထည့်ဝင်သည်",
    collocation: "Contribute to society",
    dailyPhrase: "It's noble to contribute your time to community service."
  },
  {
    word: "Controversy",
    meaning: "လူထုအတွင်း အငြင်းပွားဖွယ်ရာ ဖြစ်ရပ်",
    collocation: "Cause controversy",
    dailyPhrase: "It's common for modern art installations to spark controversy."
  },
  {
    word: "Convene",
    meaning: "စုဝေးသည် (သို့) အစည်းအဝေးထိုင်သည်",
    collocation: "Convene a meeting",
    dailyPhrase: "It's necessary to convene a meeting to discuss urgent matters."
  },
  {
    word: "Converse",
    meaning: "စကားပြောဆိုသည် (သို့) ဆွေးနွေးသည်",
    collocation: "Converse fluently",
    dailyPhrase: "It's rewarding to converse fluently in a foreign language."
  },
  {
    word: "Convert",
    meaning: "ပုံစံ၊ လုပ်ဆောင်ချက် သို့မဟုတ် ယုံကြည်ချက်ကို ပြောင်းလဲသည်",
    collocation: "Convert into energy",
    dailyPhrase: "It's efficient to convert solar power into electrical energy."
  },
  {
    word: "Convince",
    meaning: "တစ်စုံတစ်ခုကို ယုံကြည်လာအောင် ဆွဲဆောင်သည်",
    collocation: "Convince someone",
    dailyPhrase: "It's tough to convince people without solid facts."
  },
  {
    word: "Cooperate",
    meaning: "အတူတကွ ပူးပေါင်းလုပ်ဆောင်သည်",
    collocation: "Cooperate closely",
    dailyPhrase: "It's crucial for teams to cooperate closely to finish projects on time."
  },
  {
    word: "Coordinate",
    meaning: "လှုပ်ရှားမှုများ သို့မဟုတ် ကြိုးပမ်းအားထုတ်မှုများကို ပေါင်းစပ်ညှိနှိုင်းသည်",
    collocation: "Coordinate activities",
    dailyPhrase: "It's essential to coordinate efforts during an emergency."
  },
  {
    word: "Core",
    meaning: "ဗဟိုချက် (သို့) အရေးအကြီးဆုံး အစိတ်အပိုင်း",
    collocation: "Core value",
    dailyPhrase: "It's important to stay true to your core values."
  },
  {
    word: "Corporate",
    meaning: "စီးပွားရေးလုပ်ငန်း သို့မဟုတ် ကုမ္ပဏီနှင့် ဆိုင်သော",
    collocation: "Corporate culture",
    dailyPhrase: "It's healthy to build a positive corporate culture at work."
  },

  // --- 121 to 140 ---
  {
    word: "Correspond",
    meaning: "ကိုက်ညီသည် (သို့) အချင်းချင်း ဆက်သွယ်သည်",
    collocation: "Correspond directly",
    dailyPhrase: "It's important that your actions correspond with your words."
  },
  {
    word: "Criteria",
    meaning: "ဆုံးဖြတ်ရန် သို့မဟုတ် အကဲဖြတ်ရန် စံနှုန်းများ",
    collocation: "Meet the criteria",
    dailyPhrase: "It's necessary to meet all criteria to pass the university entry exam."
  },
  {
    word: "Crucial",
    meaning: "အလွန်အရေးကြီးသော (သို့) မရှိမဖြစ် လိုအပ်သော",
    collocation: "Crucial role",
    dailyPhrase: "It's crucial to get enough sleep before taking an important exam."
  },
  {
    word: "Culture",
    meaning: "လူအုပ်စုတစ်ခု၏ ယဉ်ကျေးမှုဓလေ့ထုံးစံများနှင့် ယုံကြည်ချက်များ",
    collocation: "Local culture",
    dailyPhrase: "It's respectful to learn about local culture when travelling."
  },
  {
    word: "Cycle",
    meaning: "ထပ်တလဲလဲ ဖြစ်ပျက်နေသော အစဉ်လိုက်ဖြစ်စဉ်",
    collocation: "Life cycle",
    dailyPhrase: "It's natural to observe the seasonal cycle every year."
  },
  {
    word: "Debate",
    meaning: "တရားဝင် ဆွေးနွေးငြင်းခုံပွဲ",
    collocation: "Public debate",
    dailyPhrase: "It's healthy to have an open debate about societal issues."
  },
  {
    word: "Decade",
    meaning: "ဆယ်စုနှစ် (၁ဝ နှစ်ကာလ)",
    collocation: "Past decade",
    dailyPhrase: "It's remarkable how technology has advanced over the past decade."
  },
  {
    word: "Decline",
    meaning: "လျော့ကျသွားသည် (သို့) ငြင်းပယ်သည်",
    collocation: "Decline an offer",
    dailyPhrase: "It's polite to give a reason when you decline an invitation."
  },
  {
    word: "Deduce",
    meaning: "အထောက်အထားများမှ နိဂုံးချုပ် ကောက်ချက်ချသည်",
    collocation: "Deduce facts",
    dailyPhrase: "It's possible to deduce facts logically from reliable evidence."
  },
  {
    word: "Defend",
    meaning: "ဘေးအန္တရာယ် သို့မဟုတ် တိုက်ခိုက်မှုမှ ကာကွယ်သည်",
    collocation: "Defend your position",
    dailyPhrase: "It's important to defend your rights with valid points."
  },
  {
    word: "Define",
    meaning: "အဓိပ္ပာယ်ကို ရှင်းလင်းဖော်ပြသည်",
    collocation: "Clearly define",
    dailyPhrase: "It's necessary to clearly define key terms in your research essay."
  },
  {
    word: "Definite",
    meaning: "အတိအကျ သတ်မှတ်ထားသော (သို့) ဆုံးဖြတ်ပြီးသားဖြစ်သော",
    collocation: "Definite answer",
    dailyPhrase: "It's helpful to receive a definite answer before making plans."
  },
  {
    word: "Demonstrate",
    meaning: "ရှင်းလင်းစွာ ပြသသည် (သို့) သက်သေပြသည်",
    collocation: "Demonstrate skill",
    dailyPhrase: "It's essential to demonstrate leadership skills in group work."
  },
  {
    word: "Deny",
    meaning: "ငြင်းဆိုသည် (သို့) ပယ်ချသည်",
    collocation: "Deny access",
    dailyPhrase: "It's wrong to deny equal opportunities to qualified candidates."
  },
    {
    word: "Ambiguous",
    meaning: "သေချာရေရာမှုမရှိသော / အဓိပ္ပာယ်နှစ်ခွဖြစ်သော",
    collocation: "Ambiguous instructions",
    dailyPhrase: "It's frustrating when test questions are ambiguous."
  },
  {
    word: "Allocate",
    meaning: "နေရာချထားပေးသည် / ခွဲဝေပေးသည်",
    collocation: "Allocate resources",
    dailyPhrase: "It's essential to allocate enough time for each section."
  },
  {
    word: "Accelerate",
    meaning: "အရှိန်မြှင့်တင်သည်",
    collocation: "Accelerate economic growth",
    dailyPhrase: "It's necessary to accelerate the research process."
  },
  {
    word: "Alter",
    meaning: "ပြောင်းလဲသည် / တਵေတိမ်းစောင်းသည်",
    collocation: "Alter plans",
    dailyPhrase: "It's sometimes wise to alter your strategy."
  },
  {
    word: "Bias",
    meaning: "ဘက်လိုက်မှု / တဖက်သတ်ယုံကြည်မှု",
    collocation: "Overcome personal bias",
    dailyPhrase: "It's crucial to avoid bias in academic writing."
  },
  {
    word: "Brief",
    meaning: "အတိုချုပ် / ခေတ္တခဏ",
    collocation: "Give a brief overview",
    dailyPhrase: "It's helpful to give a brief introduction first."
  },
  {
    word: "Coincide",
    meaning: "အချိန်ကိုက်တိုက်ဆိုင်သည်",
    collocation: "Coincide with an event",
    dailyPhrase: "It's unfortunate when holidays coincide with busy workdays."
  },
  {
    word: "Compensate",
    meaning: "လျော်ကြေးပေးသည် / ஈடுசெய்கသည် (အစားထိုးသည်)",
    collocation: "Compensate for losses",
    dailyPhrase: "It's hard to compensate for lost time."
  },
  {
    word: "Contribute",
    meaning: "အလှူအတန်းပေးသည် / အထောက်အကူပြုသည်",
    collocation: "Contribute to society",
    dailyPhrase: "It's noble to contribute to community projects."
  },
  {
    word: "Decline",
    meaning: "ကျဆင်းသည် / ငြင်းပယ်သည်",
    collocation: "Decline an offer",
    dailyPhrase: "It's polite to decline an invitation gracefully."
  },
  {
    word: "Detect",
    meaning: "ရှာဖွေတွေ့ရှိသည် / စစ်ဆေးဖော်ထုတ်သည်",
    collocation: "Detect errors",
    dailyPhrase: "It's important to run tests to detect bugs early."
  },
  {
    word: "Diminish",
    meaning: "လျော့နည်းစေသည် / သေးငယ်သွားစေသည်",
    collocation: "Diminish the risk",
    dailyPhrase: "It's vital to take precautions to diminish risks."
  },
  {
    word: "Diverse",
    meaning: "ကွဲပြားစုံလင်သော",
    collocation: "Diverse backgrounds",
    dailyPhrase: "It's enriching to meet people from diverse cultures."
  },
  {
    word: "Enhance",
    meaning: "တိုးတက်ကောင်းမွန်စေသည်",
    collocation: "Enhance performance",
    dailyPhrase: "It's smart to use apps to enhance your vocabulary."
  },
  {
    word: "Exceed",
    meaning: "ကျော်လွန်သည် / ပိုမိုသည်",
    collocation: "Exceed expectations",
    dailyPhrase: "It's amazing when results exceed expectations."
  },
  {
    word: "Expose",
    meaning: "ဖော်ထုတ်ပြသသည် / အလင်းနှင့်ထိတွေ့စေသည်",
    collocation: "Expose to sunlight",
    dailyPhrase: "It's healthy to expose yourself to morning sunlight."
  },
  {
    word: "Fluctuate",
    meaning: "အတက်အကျဖြစ်သည် / မငြိမ်မသက်ဖြစ်သည်",
    collocation: "Prices fluctuate",
    dailyPhrase: "It's common for market prices to fluctuate."
  },
  {
    word: "Generate",
    meaning: "ထုတ်လုပ်ဖန်တီးသည်",
    collocation: "Generate ideas",
    dailyPhrase: "It's useful to brainstorm to generate creative ideas."
  },
  {
    word: "Ignorant",
    meaning: "မသိနားမလည်သော / ဗဟုသုတကင်းမဲ့သော",
    collocation: "Remain ignorant of facts",
    dailyPhrase: "It's dangerous to remain ignorant about global issues."
  },
  {
    word: "Incentive",
    meaning: "အားပေးလှုံ့ဆော်မှု / မက်လုံး",
    collocation: "Provide financial incentive",
    dailyPhrase: "It's helpful to have incentives for hard work."
  },
  {
    word: "Minimize",
    meaning: "အနည်းဆုံးဖြစ်အောင် လျှော့ချသည်",
    collocation: "Minimize mistakes",
    dailyPhrase: "It's wise to double-check your code to minimize errors."
  },
  {
    word: "Monitor",
    meaning: "စောင့်ကြည့်စစ်ဆေးသည်",
    collocation: "Monitor progress",
    dailyPhrase: "It's crucial to monitor your study progress regularly."
  },
  {
    word: "Neutral",
    meaning: " நடுநிலைကျသော / ဘက်မလိုက်သော",
    collocation: "Remain neutral",
    dailyPhrase: "It's wise to remain neutral in arguments."
  },
  {
    word: "Objective",
    meaning: "ရည်မှန်းချက် / ဘက်မလိုက်သော",
    collocation: "Clear objective",
    dailyPhrase: "It's important to set a clear objective for your project."
  },
  {
    word: "Persist",
    meaning: "ဇွဲရှိရှိ ဆက်လက်လုပ်ဆောင်သည်",
    collocation: "Persist in adversity",
    dailyPhrase: "It's necessary to persist even when tasks get difficult."
  },
  {
    word: "Potential",
    meaning: "ဖြစ်နိုင်ခြေ / အရည်အချင်းစွမ်းပကား",
    collocation: "Unlock potential",
    dailyPhrase: "It's exciting to unlock your true potential in coding."
  },
  {
    word: "Precise",
    meaning: "တိကျသေချာသော",
    collocation: "Precise measurements",
    dailyPhrase: "It's vital to give precise details in reports."
  },
  {
    word: "Relevant",
    meaning: "ဆက်စပ်ပတ်သက်သော / သင့်လျော်သော",
    collocation: "Relevant experience",
    dailyPhrase: "It's good to include relevant examples in essays."
  },
  {
    word: "Transform",
    meaning: "ပုံစံအသွင်ပြောင်းလဲပစ်သည်",
    collocation: "Transform society",
    dailyPhrase: "It's technology that helps transform modern education."
  },

  {
    word: "Depict",
    meaning: "ကိုယ်စားပြုဖော်ပြသည် (သို့) ရုပ်ပုံဖော်ပြသည်",
    collocation: "Accurately depict",
    dailyPhrase: "It's common for books to depict historical events realistically."
  },
  {
    word: "Derive",
    meaning: "ရင်းမြစ်တစ်ခုခုမှ ရယူသည်",
    collocation: "Derive pleasure",
    dailyPhrase: "It's natural to derive pleasure from spending time with friends."
  },
  {
    word: "Design",
    meaning: "အစီအစဉ်ဆွဲခြင်း (သို့) ပုံစံထုတ်ခြင်း",
    collocation: "Design a solution",
    dailyPhrase: "It's exciting to design a brand new application from scratch."
  },
  {
    word: "Despite",
    meaning: "...ပင်သော်လည်းကောင်း (သို့) ...ကြားမှ",
    collocation: "Despite difficulties",
    dailyPhrase: "It's inspiring when people succeed despite facing tough obstacles."
  },
  {
    word: "Detect",
    meaning: "ရှာဖွေတွေ့ရှိသည် (သို့) သတိထားမိသည်",
    collocation: "Detect changes",
    dailyPhrase: "It's crucial to detect early warning signs of illness."
  },
  {
    word: "Deviate",
    meaning: "သတ်မှတ်ထားသော စံနှုန်းမှ သေချာဖောက်ထွက်တိမ်းစောင်းသည်",
    collocation: "Deviate from standard",
    dailyPhrase: "It's dangerous to deviate from safety guidelines during experiments."
  },

  // --- 141 to 160 ---
  {
    word: "Device",
    meaning: "စက်ပစ္စည်း (သို့) ကိရိယာ",
    collocation: "Electronic device",
    dailyPhrase: "It's common to use a mobile device for daily tasks."
  },
  {
    word: "Differentiate",
    meaning: "ကွဲပြားချက်များကို ခွဲခြားသိမြင်စေသည်",
    collocation: "Differentiate between",
    dailyPhrase: "It's essential to differentiate between facts and opinions."
  },
  {
    word: "Dimension",
    meaning: "တိုင်းတာနိုင်သော အတိုင်းအတာ (သို့) ထုထည်",
    collocation: "New dimension",
    dailyPhrase: "It's fascinating how virtual reality adds a new dimension to gaming."
  },
  {
    word: "Diminish",
    meaning: "လျော့နည်းသွားသည် (သို့) ငြိမ်သက်ကျဆင်းသွားသည်",
    collocation: "Diminish risk",
    dailyPhrase: "It's important to take steps to diminish health risks."
  },
  {
    word: "Discriminate",
    meaning: "ခွဲခြားဆက်ဆံသည် (သို့) ကွဲပြားချက်ကို ခွဲခြားပြသသည်",
    collocation: "Discriminate against",
    dailyPhrase: "It's unfair to discriminate against individuals based on background."
  },
  {
    word: "Displace",
    meaning: "မူလနေရာမှ ရွှေ့ပြောင်းသည်",
    collocation: "Displace workers",
    dailyPhrase: "It's tragic when natural disasters displace thousands of residents."
  },
  {
    word: "Display",
    meaning: "ပြသသည် (သို့) ခင်းကျင်းပြသသည်",
    collocation: "Display talent",
    dailyPhrase: "It's impressive to display your artistic work in a gallery."
  },
  {
    word: "Dispose",
    meaning: "ဖယ်ရှားရှင်းလင်းသည် (သို့) စွန့်ပစ်သည်",
    collocation: "Dispose of waste",
    dailyPhrase: "It's vital to dispose of plastic waste properly."
  },
  {
    word: "Distinct",
    meaning: "သိသာထင်ရှားစွာ ကွဲပြားသော",
    collocation: "Distinct advantage",
    dailyPhrase: "It's helpful to have a distinct plan before starting a business."
  },
  {
    word: "Distort",
    meaning: "ပုံစံပျက်ယွင်းသွားအောင် လုပ်ဆောင်သည် (သို့) လိမ်လည်ဖော်ပြသည်",
    collocation: "Distort reality",
    dailyPhrase: "It's wrong to distort facts when presenting news."
  },
  {
    word: "Distribute",
    meaning: "ဖြန့်ဝေသည် (သို့) နယ်မြေတစ်ခုအတွင်း ပျံ့နှံ့စေသည်",
    collocation: "Distribute resources",
    dailyPhrase: "It's necessary to distribute resources fairly among team members."
  },
  {
    word: "Diverse",
    meaning: "ကွဲပြားစုံလင်သော",
    collocation: "Diverse range",
    dailyPhrase: "It's enriching to work with a diverse team of professionals."
  },
  {
    word: "Document",
    meaning: "စာဖြင့်ရေးသားထားသော (သို့) ပုံနှိပ်မှတ်တမ်း",
    collocation: "Official document",
    dailyPhrase: "It's important to keep all your official documents safe."
  },
  {
    word: "Domain",
    meaning: "အသိပညာနယ်ပယ် (သို့) ထိန်းချုပ်ရာနယ်မြေ",
    collocation: "Public domain",
    dailyPhrase: "It's free to use information that is available in the public domain."
  },
  {
    word: "Domestic",
    meaning: "အိမ်တွင်း (သို့) ပြည်တွင်းနှင့် ဆိုင်သော",
    collocation: "Domestic market",
    dailyPhrase: "It's strategic to focus on the domestic market before expanding abroad."
  },
  {
    word: "Dominant",
    meaning: "အာဏာအရှိဆုံး (သို့) လွှမ်းမိုးမှုအရှိဆုံး",
    collocation: "Dominant position",
    dailyPhrase: "It's clear that search engines play a dominant role in gathering information."
  },
  {
    word: "Draft",
    meaning: "စာရွက်စာတမ်းတစ်ခု၏ မူကြမ်း",
    collocation: "First draft",
    dailyPhrase: "It's normal for a first draft to need revisions and corrections."
  },
  {
    word: "Duration",
    meaning: "တစ်ခုခု တည်တံ့သည့် အချိန်ကာလအရှည်",
    collocation: "Short duration",
    dailyPhrase: "It's recommended to wear warm clothing for the duration of winter."
  },
  {
    word: "Dynamic",
    meaning: "အမြဲပြောင်းလဲနေသော (သို့) တက်ကြွသော",
    collocation: "Dynamic environment",
    dailyPhrase: "It's exciting to build a career in a dynamic industry like tech."
  },
  {
    word: "Economy",
    meaning: "နိုင်ငံတစ်နိုင်ငံ၏ ကုန်သွယ်ရေးနှင့် စက်မှုလုပ်ငန်း စနစ်",
    collocation: "Global economy",
    dailyPhrase: "It's crucial for small businesses to support the local economy."
  },

  // --- 161 to 180 ---
  {
    word: "Edit",
    meaning: "ပြောင်းလဲမှုများ (သို့) ပြင်ဆင်မှုများ ပြုလုပ်သည်",
    collocation: "Edit text",
    dailyPhrase: "It's necessary to edit your essay carefully before final submission."
  },
  {
    word: "Element",
    meaning: "အခြေခံ အစိတ်အပိုင်း",
    collocation: "Key element",
    dailyPhrase: "It's true that trust is a key element in any relationship."
  },
  {
    word: "Eliminate",
    meaning: "ဖယ်ရှားသည် (သို့) အပြီးတိုင် ဖယ်ထုတ်သည်",
    collocation: "Eliminate errors",
    dailyPhrase: "It's vital to test code thoroughly to eliminate bugs."
  },
  {
    word: "Emphasize",
    meaning: "အထူးအရေးပေး ဖော်ပြသည်",
    collocation: "Emphasize point",
    dailyPhrase: "It's effective to emphasize main ideas during a presentation."
  },
  {
    word: "Enable",
    meaning: "ဖြစ်မြောက်အောင် လုပ်ဆောင်ပေးသည်",
    collocation: "Enable growth",
    dailyPhrase: "It's technology that enables people to work remotely with ease."
  },
  {
    word: "Encounter",
    meaning: "မမျှော်လင့်ဘဲ တွေ့ဆုံသည် (သို့) အခက်အခဲနှင့် ရင်ဆိုင်ရသည်",
    collocation: "Encounter difficulties",
    dailyPhrase: "It's common to encounter unexpected problems when coding."
  },
  {
    word: "Enhance",
    meaning: "အရည်အသွေး တိုးတက်ကောင်းမွန်လာစေသည်",
    collocation: "Enhance quality",
    dailyPhrase: "It's helpful to practice daily to enhance your English skills."
  },
  {
    word: "Enormous",
    meaning: "အရွယ်အစား သို့မဟုတ် ပမာဏ အလွန်ကြီးမားသော",
    collocation: "Enormous impact",
    dailyPhrase: "It's clear that artificial intelligence will have an enormous impact."
  },
  {
    word: "Ensure",
    meaning: "သေချာအောင် လုပ်ဆောင်သည် (သို့) အာမခံသည်",
    collocation: "Ensure safety",
    dailyPhrase: "It's mandatory to wear seatbelts to ensure personal safety."
  },
  {
    word: "Environment",
    meaning: "ပတ်ဝန်းကျင် အခြေအနေများ",
    collocation: "Natural environment",
    dailyPhrase: "It's everyone's duty to protect our natural environment."
  },
  {
    word: "Equip",
    meaning: "လိုအပ်သော ပစ္စည်းကိရိယာများ တပ်ဆင်ပေးသည်",
    collocation: "Fully equip",
    dailyPhrase: "It's important to equip students with practical skills."
  },
  {
    word: "Establish",
    meaning: "တည်ဆောက်သည် (သို့) ဖန်တီးသည်",
    collocation: "Establish goals",
    dailyPhrase: "It's necessary to establish clear goals before launching a project."
  },
  {
    word: "Estimate",
    meaning: "ခန့်မှန်းတွက်ချက်မှု (သို့) ဆုံးဖြတ်ချက်",
    collocation: "Estimate cost",
    dailyPhrase: "It's wise to estimate total costs before starting renovations."
  },
  {
    word: "Evaluate",
    meaning: "အကဲဖြတ်သည် (သို့) စစ်ဆေးဆုံးဖြတ်သည်",
    collocation: "Evaluate progress",
    dailyPhrase: "It's helpful to evaluate your progress at the end of each month."
  },
  {
    word: "Evident",
    meaning: "ရှင်းလင်းစွာ မြင်သာထင်သာရှိသော (သို့) နားလည်လွယ်သော",
    collocation: "Self-evident",
    dailyPhrase: "It's evident that hard work leads to better results."
  },
  {
    word: "Evolve",
    meaning: "အချိန်ကြာလာသည်နှင့်အမျှ တဖြည်းဖြည်း တိုးတက်ပြောင်းလဲလာသည်",
    collocation: "Evolve over time",
    dailyPhrase: "It's natural for programming languages to evolve over time."
  },
  {
    word: "Exceed",
    meaning: "ကန့်သတ်ချက်ထက် ကျော်လွန်သွားသည်",
    collocation: "Exceed expectations",
    dailyPhrase: "It's rewarding when your performance exceeds expectations."
  },
  {
    word: "Exclude",
    meaning: "ချန်လှပ်သည် (သို့) ထည့်သွင်းမထားပါ",
    collocation: "Exclude options",
    dailyPhrase: "It's unfair to exclude qualified candidates without a valid reason."
  },
  {
    word: "Exhibit",
    meaning: "ပြသသည် (သို့) ခင်းကျင်းပြသသည်",
    collocation: "Exhibit symptoms",
    dailyPhrase: "It's important to consult a doctor if you exhibit severe symptoms."
  },
  {
    word: "Expand",
    meaning: "အရွယ်အစား သို့မဟုတ် ပမာဏ တိုးချဲ့သည်",
    collocation: "Expand vocabulary",
    dailyPhrase: "It's effective to read books regularly to expand your vocabulary."
  },

  // --- 181 to 200 ---
  {
    word: "Expert",
    meaning: "အထူးကျွမ်းကျင်သော ဗဟုသုတ သို့မဟုတ် စွမ်းရည်ရှိသူ",
    collocation: "Industry expert",
    dailyPhrase: "It's helpful to seek advice from an industry expert."
  },
  {
    word: "Exploit",
    meaning: "တစ်ခုခုကို အသုံးချသည် (သို့) အခွင့်ကောင်းယူသည်",
    collocation: "Exploit resources",
    dailyPhrase: "It's wrong to exploit natural resources without sustainability plans."
  },
  {
    word: "Export",
    meaning: "ကုန်ပစ္စည်းများကို အခြားနိုင်ငံများသို့ တင်ပို့သည်",
    collocation: "Export goods",
    dailyPhrase: "It's beneficial for countries to export local agricultural products."
  },
  {
    word: "Expose",
    meaning: "ဖော်ထုတ်သည် (သို့) အလင်းပြပေါ်ထွက်စေသည်",
    collocation: "Expose truth",
    dailyPhrase: "It's brave for journalists to expose corruption publicly."
  },
  {
    word: "Extend",
    meaning: "ပိုမိုရှည်လျားလာအောင် (သို့) ကျယ်ဝန်းလာအောင် ပြုလုပ်သည်",
    collocation: "Extend deadline",
    dailyPhrase: "It's helpful when teachers agree to extend a assignment deadline."
  },
  {
    word: "External",
    meaning: "အပြင်ဘက်ပိုင်းဆိုင်ရာ",
    collocation: "External factors",
    dailyPhrase: "It's necessary to consider external factors during risk assessment."
  },
  {
    word: "Extract",
    meaning: "ဖယ်ရှားထုတ်ယူသည်",
    collocation: "Extract information",
    dailyPhrase: "It's easy to extract data using modern web software tools."
  },
  {
    word: "Facilitate",
    meaning: "လုပ်ငန်းစဉ်တစ်ခုကို ပိုမိုလွယ်ကူချောမွေ့စေသည်",
    collocation: "Facilitate growth",
    dailyPhrase: "It's a mentor's duty to facilitate learning and personal growth."
  },
  {
    word: "Factor",
    meaning: "ရလဒ်တစ်ခု ဖြစ်ပေါ်စေရန် အထောက်အကူပြုသည့် အကြောင်းရင်း",
    collocation: "Key factor",
    dailyPhrase: "It's clear that consistency is a key factor in achieving goals."
  },
  {
    word: "Feature",
    meaning: "ထင်ရှားသော ဝိသေသလက္ခဏာ (သို့) ရှုထောင့်",
    collocation: "Main feature",
    dailyPhrase: "It's exciting to introduce new features in software updates."
  },
  {
    word: "Federal",
    meaning: "ဗဟိုအစိုးရနှင့် ဆိုင်သော",
    collocation: "Federal law",
    dailyPhrase: "It's mandatory for all citizens to comply with federal regulations."
  },
  {
    word: "Fee",
    meaning: "ဝန်ဆောင်ခ (သို့) ကျသင့်ငွေ",
    collocation: "Tuition fee",
    dailyPhrase: "It's necessary to pay your tuition fee before registration closes."
  },
  {
    word: "Final",
    meaning: "နောက်ဆုံး (သို့) ပြီးဆုံးခြင်း",
    collocation: "Final decision",
    dailyPhrase: "It's important to think carefully before making a final decision."
  },
  {
    word: "Finance",
    meaning: "ငွေကြေးဆိုင်ရာ စီမံခန့်ခွဲမှု",
    collocation: "Personal finance",
    dailyPhrase: "It's wise to learn basic principles of personal finance early in life."
  },
  {
    word: "Flexible",
    meaning: "လွယ်ကူစွာ ပြောင်းလဲနိုင်သော (သို့) အလိုက်သင့် လုပ်ဆောင်နိုင်သော",
    collocation: "Flexible schedule",
    dailyPhrase: "It's convenient to have flexible working hours."
  },
  {
    word: "Focus",
    meaning: "အဓိက အာရုံစိုက်ရာနေရာ",
    collocation: "Focus attention",
    dailyPhrase: "It's crucial to focus attention on high-priority tasks."
  },
  {
    word: "Format",
    meaning: "စီစဉ်ပုံ (သို့) တည်ဆောက်ပုံ စနစ်",
    collocation: "Standard format",
    dailyPhrase: "It's helpful to structure documents in a clean standard format."
  },
  {
    word: "Formula",
    meaning: "စံသတ်မှတ်ထားသော နည်းလမ်း (သို့) သင်္ချာနည်းဥပဒေ",
    collocation: "Success formula",
    dailyPhrase: "It's true that there is no magic formula for instant success."
  },
  {
    word: "Found",
    meaning: "တည်ထောင်သည် (သို့) စတင်စိုက်ထူသည်",
    collocation: "Found a company",
    dailyPhrase: "It's ambitious to found an independent technology brand."
  },
  {
    word: "Function",
    meaning: "တစ်ခုခု၏ ရည်ရွယ်ချက် (သို့) တာဝန်ဝတ္တရား",
    collocation: "Primary function",
    dailyPhrase: "It's essential to understand the primary function of this program."
  },
  {
    word: "Put up with",
    meaning: "သည်းခံသည်",
    collocation: "Put up with stress",
    dailyPhrase: "It's hard to put up with continuous noise."
  },
  {
    word: "Run after",
    meaning: "လိုက်လံဖမ်းဆီးသည်/လိုက်သည်",
    collocation: "Run after a goal",
    dailyPhrase: "It's important to run after your dreams."
  },
  {
    word: "Run over",
    meaning: "ကားတိုက်မိသည်/ကျော်လွန်သည်",
    collocation: "Run over time",
    dailyPhrase: "It's common for meetings to run over time."
  },
  {
    word: "Run through",
    meaning: "လေ့ကျင့်သည်/အမြန်ဖတ်ရှုသည်",
    collocation: "Run through the draft",
    dailyPhrase: "It's useful to run through your presentation beforehand."
  },
  {
    word: "Set off",
    meaning: "ခရီးစတင်ထွက်ခွာသည်",
    collocation: "Set off early",
    dailyPhrase: "It's smart to set off early to avoid traffic."
  },
  {
    word: "Show off",
    meaning: "ဂုဏ်ပြသည်/ကြွားဝါသည်",
    collocation: "Show off skills",
    dailyPhrase: "It's unnecessary to show off your abilities."
  },
  {
    word: "Slow down",
    meaning: "အရှိန်လျှော့ချသည်",
    collocation: "Slow down pace",
    dailyPhrase: "It's healthy to slow down when you feel exhausted."
  },
  {
    word: "Stand up",
    meaning: "ထရပ်သည်/ရပ်တည်သည်",
    collocation: "Stand up for rights",
    dailyPhrase: "It's vital to stand up for what is right."
  },
  {
    word: "Stand out",
    meaning: "ထူးခြားပေါ်လွင်သည်",
    collocation: "Stand out from the crowd",
    dailyPhrase: "It's helpful to have a unique CV to stand out."
  },
  {
    word: "Take back",
    meaning: "ပြန်ယူသည်/စကားပြန်ရုပ်သိမ်းသည်",
    collocation: "Take back words",
    dailyPhrase: "It's wise to think before speaking so you don't take back words."
  },
  {
    word: "Take down",
    meaning: "ချွတ်ချသည်/မှတ်စုရေးသည်",
    collocation: "Take down notes",
    dailyPhrase: "It's essential to take down key points during lectures."
  },
  {
    word: "Take in",
    meaning: "လိမ်လည်ခံရသည်/နားလည်သဘောပေါက်သည်",
    collocation: "Take in information",
    dailyPhrase: "It's difficult to take in too much information at once."
  },
  {
    word: "Tear up",
    meaning: "စက္ကူစုတ်ပြဲအောင်ဆွဲဖြဲသည်",
    collocation: "Tear up documents",
    dailyPhrase: "It's safe to tear up old confidential papers."
  },
  {
    word: "Throw away",
    meaning: "စွန့်ပစ်သည်",
    collocation: "Throw away rubbish",
    dailyPhrase: "It's important to throw away waste in proper bins."
  },
  {
    word: "Throw up",
    meaning: "အန်သည်",
    collocation: "Feel sick and throw up",
    dailyPhrase: "It's terrible to throw up after eating bad food."
  },
  {
    word: "Turn back",
    meaning: "လှည့်ပြန်သည်",
    collocation: "Turn back home",
    dailyPhrase: "It's necessary to turn back if you forgot your keys."
  },
  {
    word: "Turn into",
    meaning: "ပုံစံတစ်ခုသို့ ပြောင်းလဲသွားသည်",
    collocation: "Turn into reality",
    dailyPhrase: "It's amazing when hard work turns into success."
  },
  {
    word: "Turn off",
    meaning: "စက်/မီး ပိတ်သည်",
    collocation: "Turn off lights",
    dailyPhrase: "It's responsible to turn off lights when leaving a room."
  },
  {
    word: "Wake up",
    meaning: "နိုးထသည်",
    collocation: "Wake up early",
    dailyPhrase: "It's refreshing to wake up early in the morning."
  },
  {
    word: "Watch out",
    meaning: "သတိထားသည်",
    collocation: "Watch out for danger",
    dailyPhrase: "It's crucial to watch out when crossing busy streets."
  },

  // --- Page 2: More Phrasal Verbs ---
  {
    word: "Look forward to",
    meaning: "မျှော်လင့်စောင့်စားသည်",
    collocation: "Look forward to meeting",
    dailyPhrase: "It's exciting to look forward to the weekend."
  },
  {
    word: "Cut down on",
    meaning: "လျှော့ချသည်/ရပ်တန့်အောင်လုပ်သည်",
    collocation: "Cut down on sugar",
    dailyPhrase: "It's healthy to cut down on junk food."
  },
  {
    word: "Put out",
    meaning: "မီးငြှိမ်းသတ်သည်/ထုတ်ဝေသည်",
    collocation: "Put out a fire",
    dailyPhrase: "It's dangerous when you fail to put out a campfire."
  },
  {
    word: "Go over",
    meaning: "ပြန်လည်စစ်ဆေးသည်",
    collocation: "Go over notes",
    dailyPhrase: "It's smart to go over lessons before an exam."
  },
  {
    word: "Back up",
    meaning: "ထောက်ခံသည်/ဒေတာသိမ်းဆည်းသည်",
    collocation: "Back up files",
    dailyPhrase: "It's crucial to back up your computer files regularly."
  },
  {
    word: "Fall apart",
    meaning: "ပြိုကွဲပျက်စီးသည်",
    collocation: "Fall apart easily",
    dailyPhrase: "It's easy for poor quality items to fall apart."
  },
  {
    word: "Set up",
    meaning: "တည်ထောင်သည်/စတင်သည်",
    collocation: "Set up a business",
    dailyPhrase: "It's ambitious to set up a new company."
  },
  {
    word: "Show up",
    meaning: "ပေါ်လာသည်/ရောက်ရှိလာသည်",
    collocation: "Show up on time",
    dailyPhrase: "It's polite to show up on time for appointments."
  },
  {
    word: "Bring about",
    meaning: "ဖြစ်ပေါ်စေသည်",
    collocation: "Bring about change",
    dailyPhrase: "It's innovation that helps bring about positive change."
  },
  {
    word: "Break into",
    meaning: "အတင်းအကျပ်ဝင်ရောက်ဖောက်ထွင်းသည်",
    collocation: "Break into a house",
    dailyPhrase: "It's illegal to break into private property."
  },
  {
    word: "Get away with",
    meaning: "ပြစ်ဒဏ်မှလွတ်မြောက်သည်",
    collocation: "Get away with a crime",
    dailyPhrase: "It's wrong to think you can get away with breaking rules."
  },
  {
    word: "Come up with",
    meaning: "ဉာဏ်ကူကွက်ထုတ်သည်/တီထွင်ကြံဆသည်",
    collocation: "Come up with an idea",
    dailyPhrase: "It's brilliant to come up with creative solutions."
  },
  {
    word: "Work out",
    meaning: "လေ့ကျင့်ခန်းလုပ်သည်/ဖြေရှင်းသည်",
    collocation: "Work out daily",
    dailyPhrase: "It's healthy to work out at the gym."
  },
  {
    word: "Give up",
    meaning: "လက်လျှော့သည်/စွန့်လွှတ်သည်",
    collocation: "Never give up",
    dailyPhrase: "It's important never to give up when things get tough."
  },
  {
    word: "Go through",
    meaning: "ဖြတ်သန်းသည်/စစ်ဆေးသည်",
    collocation: "Go through hardships",
    dailyPhrase: "It's normal to go through challenges in life."
  },
  {
    word: "Fill in",
    meaning: "ဖြည့်စွက်သည်",
    collocation: "Fill in a form",
    dailyPhrase: "It's required to fill in your details correctly."
  },
  {
    word: "Look up",
    meaning: "ရှာဖွေကြည့်ရှုသည်",
    collocation: "Look up a word",
    dailyPhrase: "It's helpful to look up new words in a dictionary."
  },
  {
    word: "Keep up",
    meaning: "အရှိန်အဟုန်ကိုထိန်းထားသည်",
    collocation: "Keep up the good work",
    dailyPhrase: "It's encouraging to keep up consistent practice."
  },
  {
    word: "Put on",
    meaning: "ဝတ်ဆင်သည်/အလေးချိန်တက်လာသည်",
    collocation: "Put on clothes",
    dailyPhrase: "It's warm, so put on a jacket."
  },

  // --- Page 3: Additional Phrasal Verbs ---
  {
    word: "Call up",
    meaning: "ဖုန်းခေါ်ဆိုသည်",
    collocation: "Call up a friend",
    dailyPhrase: "It's nice to call up family members over the weekend."
  },
  {
    word: "Calm down",
    meaning: "စိတ်ကိုငြိမ်အောင်ထားသည်",
    collocation: "Calm down quickly",
    dailyPhrase: "It's important to calm down during stressful moments."
  },
  {
    word: "Cut in",
    meaning: "ကြားဖြတ်ပြောဆိုသည်/ဝင်ရောက်နှောင့်ယှက်သည်",
    collocation: "Cut in on a conversation",
    dailyPhrase: "It's impolite to cut in while others are talking."
  },
  {
    word: "Do over",
    meaning: "ပြန်လည်လုပ်ဆောင်သည်",
    collocation: "Do over the task",
    dailyPhrase: "It's frustrating to do over a failed assignment."
  },
  {
    word: "Figure out",
    meaning: "စဥ်းစားတွေ့ရှိသည်/နားလည်သဘောပေါက်သည်",
    collocation: "Figure out a problem",
    dailyPhrase: "It's satisfying to figure out a difficult bug in code."
  },
  {
    word: "Find out",
    meaning: "ရှာဖွေတွေ့ရှိသည်",
    collocation: "Find out the truth",
    dailyPhrase: "It's crucial to find out accurate information."
  },
  {
    word: "Get by",
    meaning: "အသက်ဆက်သည်/ရပ်တည်နိုင်သည်",
    collocation: "Get by with limited funds",
    dailyPhrase: "It's possible to get by with basic savings."
  },
  {
    word: "Go ahead",
    meaning: "ရှေ့ဆက်လုပ်ဆောင်သည်",
    collocation: "Go ahead with plans",
    dailyPhrase: "It's fine to go ahead with the project."
  },
  {
    word: "Hang out",
    meaning: "အချိန်ဖြုန်းသည်/အပျော်သွားသည်",
    collocation: "Hang out with friends",
    dailyPhrase: "It's relaxing to hang out at a cozy cafe."
  },
  {
    word: "Hold back",
    meaning: "ထိန်းချုပ်သည်/တားဆီးသည်",
    collocation: "Hold back emotions",
    dailyPhrase: "It's sometimes hard to hold back tears."
  },
  {
    word: "Keep away",
    meaning: "ဝေးဝေးနေသည်",
    collocation: "Keep away from danger",
    dailyPhrase: "It's wise to keep away from toxic environments."
  },
  {
    word: "Keep out",
    meaning: "အပြင်မှာနေသည်/မဝင်ရောက်စေရ",
    collocation: "Keep out of trouble",
    dailyPhrase: "It's smart to keep out of unnecessary arguments."
  },
  {
    word: "Keep off",
    meaning: "ဝေးဝေးနေသည်/မထိတွေ့ရ",
    collocation: "Keep off the grass",
    dailyPhrase: "It's a rule to keep off the wet lawn."
  },
  {
    word: "Let down",
    meaning: "စိတ်ပျက်စေသည်",
    collocation: "Let down expectations",
    dailyPhrase: "It's painful to let down people who trust you."
  },
  {
    word: "Look out",
    meaning: "သတိထားသည်",
    collocation: "Look out for cars",
    dailyPhrase: "It's vital to look out when crossing streets."
  },
  {
    word: "Mix up",
    meaning: "ရောထွေးသွားသည်/မှားယွင်းသည်",
    collocation: "Mix up dates",
    dailyPhrase: "It's easy to mix up schedule times if unorganized."
  },
  {
    word: "Pay back",
    meaning: "ငွေပြန်ဆပ်သည်",
    collocation: "Pay back money",
    dailyPhrase: "It's honest to pay back borrowed money on time."
  },
  {
    word: "Point out",
    meaning: "ညွှန်ပြသည်",
    collocation: "Point out mistakes",
    dailyPhrase: "It's helpful when teachers point out grammar errors."
  },
  {
    word: "Work on",
    meaning: "ကြိုးစားလုပ်ဆောင်နေသည်",
    collocation: "Work on a project",
    dailyPhrase: "It's time to work on front-end web development."
  },
  {
    word: "Break away",
    meaning: "ခွဲထွက်သည်/လွတ်မြောက်သွားသည်",
    collocation: "Break away from crowds",
    dailyPhrase: "It's peaceful to break away from busy city life."
  },
  {
    word: "Bring back",
    meaning: "ပြန်လည်ယူဆောင်လာသည်",
    collocation: "Bring back memories",
    dailyPhrase: "It's sweet when old songs bring back childhood memories."
  },
  {
    word: "Call back",
    meaning: "ဖုန်းပြန်ခေါ်သည်",
    collocation: "Call back later",
    dailyPhrase: "It's polite to ask if you can call back later."
  },
  {
    word: "Carry away",
    meaning: "စိတ်လှုပ်ရှားလွန်း၍ သတိလွတ်သွားသည်",
    collocation: "Get carried away",
    dailyPhrase: "It's easy to get carried away when shopping."
  },
  {
    word: "Come along",
    meaning: "လိုက်ပါလာသည်/တိုးတက်လာသည်",
    collocation: "Come along nicely",
    dailyPhrase: "It's wonderful to see your coding skills come along nicely."
  },
  {
    word: "Cut back",
    meaning: "ဖြတ်တောက်လျှော့ချသည်",
    collocation: "Cut back expenses",
    dailyPhrase: "It's necessary to cut back unnecessary costs."
  },
  {
    word: "Drop out",
    meaning: "ကျောင်းထွက်သည်/အသင်းမှထွက်သည်",
    collocation: "Drop out of school",
    dailyPhrase: "It's rare for students to drop out without serious reasons."
  },
  {
    word: "Get across",
    meaning: "ရှင်းလင်းစွာသိစေသည်/ရောက်ရှိအောင်ပို့သည်",
    collocation: "Get across a message",
    dailyPhrase: "It's important to get across your ideas clearly in interviews."
  },
  {
    word: "Go along with",
    meaning: "သဘောတူညီသည်/လိုက်ပါလုပ်ဆောင်သည်",
    collocation: "Go along with the plan",
    dailyPhrase: "It's best to go along with team decisions."
  },
  {
    word: "Hold out",
    meaning: "ခံနိုင်ရည်ရှိသည်/ဆွဲဆန့်သည်",
    collocation: "Hold out hope",
    dailyPhrase: "It's vital to hold out hope during difficult times."
  },
  {
    word: "Let in",
    meaning: "အခွင့်ပေးသည်/အထဲသို့ဝင်ခွင့်ပြုသည်",
    collocation: "Let in fresh air",
    dailyPhrase: "It's refreshing to open windows and let in fresh air."
  },
  {
    word: "Make out",
    meaning: "ခက်ခက်ခဲခဲမြင်ရ/ကြားရသည်",
    collocation: "Make out the words",
    dailyPhrase: "It's hard to make out signs in heavy fog."
  },
  {
    word: "Pass out",
    meaning: "သတိလစ်သွားသည်",
    collocation: "Pass out from heat",
    dailyPhrase: "It's dangerous to stay under the scorching sun and pass out."
  },
  {
    word: "Send back",
    meaning: "ပြန်ပို့သည်",
    collocation: "Send back items",
    dailyPhrase: "It's convenient to send back wrong online orders."
  },
  {
    word: "Stick to",
    meaning: "စွဲမြဲစွာလုပ်ဆောင်သည်/လိုက်နာသည်",
    collocation: "Stick to a routine",
    dailyPhrase: "It's effective to stick to a daily study schedule."
  },
  


  { word: "Expert", 
    meaning: "အထူးကျွမ်းကျင်သော ဗဟုသုတ သို့မဟုတ် စွမ်းရည်ရှိသူ", 
    collocation: "leading expert; industry expert; expert advice; expert knowledge; become an expert", 
    dailyPhrase: "She's an expert in her field. / You should ask an expert for advice. / He has expert knowledge of the subject." },
  { word: "Exploit", 
    meaning: "တစ်စုံတစ်ရာကို အသုံးပြုသည် (သို့) အခွင့်ကောင်းယူသည်", 
    collocation: "exploit resources; exploit an opportunity; exploit a weakness; exploit natural resources; exploit workers",
     dailyPhrase: "We should exploit this opportunity. / Some companies exploit their workers. / The country needs to use its resources wisely." },
  { word: "Export", 
    meaning: "ကုန်ပစ္စည်းများကို အခြားနိုင်ငံများသို့ တင်ပို့သည်", 
    collocation: "export goods; export products; export data; export market; export business",
     dailyPhrase: "The company exports goods to Japan. / You can export the data as a file. / The country exports agricultural products." },
  { word: "Expose", 
    meaning: "ဖော်ထုတ်သည် (သို့) အလင်းပြပေါ်ထွက်စေသည်",
     collocation: "expose the truth; expose a problem; expose someone to risk; expose to sunlight; expose corruption", 
     dailyPhrase: "The report exposed the truth. / Don't expose your skin to too much sunlight. / The investigation exposed serious problems." },
  { word: "Extend", 
    meaning: "ပိုမိုရှည်လျားလာအောင် (သို့) ကျယ်ဝန်းလာအောင် ပြုလုပ်သည်",
     collocation: "extend a deadline; extend an invitation; extend a contract; extend a period; extend support",
      dailyPhrase: "Could you extend the deadline? / They decided to extend the contract. / I'd like to extend my thanks to everyone." },
  { word: "External", 
    meaning: "အပြင်ဘက်ပိုင်းဆိုင်ရာ", 
    collocation: "external factors; external environment; external pressure; external support; external hard drive", 
    dailyPhrase: "External factors can affect the results. / We need external support. / I saved the files on an external hard drive." },
  { word: "Extract",
     meaning: "ဖယ်ရှားထုတ်ယူသည်", collocation: "extract information; extract data; extract a tooth; extract a sample; extract oil", 
     dailyPhrase: "We need to extract useful information from the report. / The dentist had to extract my tooth. / You can extract the files from this folder." },
  { word: "Facilitate", meaning: "လုပ်ငန်းစဉ်တစ်ခုကို ပိုမိုလွယ်ကူချောမွေ့စေသည်",
     collocation: "facilitate communication; facilitate learning; facilitate access; facilitate discussion; facilitate development",
      dailyPhrase: "Technology can facilitate learning. / This app facilitates communication. / The teacher helped facilitate the discussion." },
  { word: "Factor", 
    meaning: "ရလဒ်တစ်ခု ဖြစ်ပေါ်စေရန် အထောက်အကူပြုသည့် အကြောင်းရင်း", 
    collocation: "key factor; major factor; contributing factor; risk factor; take something into account", 
    dailyPhrase: "Cost is a key factor in our decision. / Several factors affect the result. / We need to take all factors into account." },
  { word: "Feature", 
    meaning: "ထင်ရှားသော ဝိသေသလက္ခဏာ (သို့) ရှုထောင့်",
     collocation: "key feature; main feature; special feature; feature prominently; feature a design", 
     dailyPhrase: "This app has a useful search feature. / Safety is a key feature of the product. / The article features several local businesses." },


  { word: "chatty", meaning: "စကားများသော၊ စကားပြောရတာ နှစ်သက်သော", collocation: "chatty person; chatty colleague; chatty friend; chatty conversation; naturally chatty", dailyPhrase: "She's very chatty. / I'm feeling chatty today. / He can be quite chatty with his friends." },
  { word: "friendly", meaning: "ဖော်ရွေသော၊ ခင်မင်ရင်းနှီးလွယ်သော", collocation: "friendly person; friendly smile; friendly atmosphere; friendly conversation; friendly attitude", dailyPhrase: "She's always friendly to everyone. / He gave me a friendly smile. / The staff here are very friendly." },
  { word: "funny", meaning: "ရယ်မောဖွယ်ကောင်းသော၊ ဟာသဉာဏ်ရှိသော", collocation: "funny story; funny joke; funny person; funny situation; genuinely funny", dailyPhrase: "He's a really funny person. / That was such a funny story. / You always make me laugh." },
  { word: "generous", meaning: "ရက်ရောသော၊ ပေးကမ်းစွန့်ကြဲတတ်သော", collocation: "generous person; generous donation; generous offer; generous with money; extremely generous", dailyPhrase: "She's very generous with her time. / That was a generous offer. / He's always willing to help others." },
  { word: "hard-working", meaning: "အလုပ်ကြိုးစားသော", collocation: "hard-working employee; hard-working student; hard-working team; extremely hard-working; hardworking attitude", dailyPhrase: "She's a hard-working student. / He's always willing to work hard. / Hard work pays off in the end." },
  { word: "straightforward", meaning: "ပွင့်လင်းရိုးသားသော၊ ရှင်းလင်းလွယ်ကူသော", collocation: "straightforward person; straightforward answer; straightforward approach; straightforward explanation; honest and straightforward", dailyPhrase: "I'll be straightforward with you. / She gave me a straightforward answer. / He's honest and straightforward." },
  { word: "dynamic", meaning: "တက်ကြွလှုပ်ရှားသော၊ အပြောင်းအလဲများဖြစ်ပေါ်စေနိုင်သော", collocation: "dynamic person; dynamic team; dynamic environment; dynamic leader; dynamic personality", dailyPhrase: "She's a dynamic and energetic leader. / I enjoy working in a dynamic environment. / He's always full of energy." },
  { word: "observant", meaning: "သတိပြုမိတတ်သော၊ အသေးစိတ်ကို သတိထားမိသော", collocation: "highly observant; keenly observant; observant person; observant eye; observant of details", dailyPhrase: "You're very observant. / She notices things other people miss. / You have a keen eye for detail." },
  { word: "practical", meaning: "လက်တွေ့ဆန်သော၊ လက်တွေ့အသုံးဝင်သော", collocation: "practical person; practical solution; practical advice; practical experience; practical approach", dailyPhrase: "Let's find a practical solution. / She's a very practical person. / That's a practical idea." },
  { word: "organized", meaning: "စနစ်တကျ စီစဉ်တတ်သော၊ စနစ်ကျသော", collocation: "well-organized person; organized schedule; organized workspace; highly organized; well-organized plan", dailyPhrase: "I like to keep my desk organized. / She's very organized at work. / Let's make a well-organized plan." },
  { word: "adaptable", meaning: "အခြေအနေနှင့် လိုက်လျောညီထွေဖြစ်အောင် နေနိုင်သော", collocation: "highly adaptable; adaptable person; adaptable to change; adaptable workforce; flexible and adaptable", dailyPhrase: "She's adaptable to new situations. / You need to be adaptable at work. / He's quick to adapt to change." },
  { word: "adventurous", meaning: "စွန့်စားခန်းများကို နှစ်သက်သော၊ စွန့်စားတတ်သော", collocation: "adventurous person; adventurous spirit; adventurous lifestyle; adventurous journey; adventurous nature", dailyPhrase: "I'm feeling adventurous today. / She's always ready for an adventure. / He has an adventurous spirit." },
  { word: "enthusiastic", meaning: "စိတ်အားထက်သန်သော၊ တက်တက်ကြွကြွ ပါဝင်သော", collocation: "enthusiastic about learning; enthusiastic supporter; enthusiastic response; highly enthusiastic; enthusiastic participant", dailyPhrase: "I'm enthusiastic about learning English. / She was enthusiastic about the new project. / He showed great enthusiasm for his work." },
  { word: "ambitious", meaning: "ရည်မှန်းချက်ကြီးသော၊ အောင်မြင်လိုစိတ်ပြင်းပြသော", collocation: "ambitious person; ambitious goal; ambitious plan; highly ambitious; ambitious career", dailyPhrase: "I'm ambitious about my future. / She has ambitious career goals. / He's determined to achieve his dreams." },
  { word: "fearless", meaning: "မကြောက်မရွံ့သော၊ ရဲရင့်သော", collocation: "fearless leader; fearless attitude; fearless approach; fearless adventurer; brave and fearless", dailyPhrase: "She's fearless when facing challenges. / He has a fearless attitude. / Don't be afraid to try something new." },
  { word: "punctual", meaning: "အချိန်မှန်သော၊ သတ်မှတ်ချိန်ကို လိုက်နာသော", collocation: "punctual person; punctual employee; punctual attendance; always punctual; punctual and reliable", dailyPhrase: "I always try to be punctual. / She's very punctual for meetings. / Please be on time tomorrow." },
  { word: "emotional", meaning: "စိတ်ခံစားမှု ပြင်းထန်သော၊ စိတ်ထိခိုက်လွယ်သော", collocation: "emotional person; emotional response; emotional support; emotional moment; emotionally sensitive", dailyPhrase: "I'm feeling emotional today. / She became emotional during the speech. / It's okay to express your feelings." },
  { word: "patriotic", meaning: "မျိုးချစ်စိတ်ရှိသော၊ မိမိနိုင်ငံကို ချစ်မြတ်နိုးသော", collocation: "patriotic person; patriotic spirit; patriotic duty; patriotic song; patriotic feeling", dailyPhrase: "He feels proud of his country. / The song inspired patriotic feelings. / She is deeply patriotic." },
  { word: "responsible", meaning: "တာဝန်ယူတတ်သော၊ တာဝန်ရှိသော", collocation: "responsible person; responsible for a task; socially responsible; financially responsible; take responsibility", dailyPhrase: "I'm responsible for this task. / She's a very responsible employee. / You should take responsibility for your actions." },
  { word: "curious", meaning: "သိချင်စိတ်ပြင်းပြသော၊ စူးစမ်းလေ့လာလိုသော", collocation: "curious person; curious about something; naturally curious; curious mind; curious to know", dailyPhrase: "I'm curious about how it works. / She's always curious to learn new things. / I'm curious to know what happened." }






]

function renderTable(dataArray) {
  let tableHTML = `
    <tr>
      <th>Word</th>
      <th>Meaning</th>
      <th>Collocation</th>
      <th>Daily Phrase</th>
      <th>Bookmark</th>
    </tr>`;

  dataArray.forEach(item => {
    tableHTML += `
      <tr>
        <td>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span>${item.word || ""}</span>
            <button onclick="speakText('${(item.word || "").replace(/'/g, "\\'")}')">🔊</button>
          </div>
        </td>
        <td>${item.meaning || ""}</td>
        <td>${item.collocation || ""}</td>
        <td>${item.dailyPhrase || ""}</td>
       <td>${getBookmarkButton(item.word)}</td>     
        </tr>
    `;
  });


let myTable = document.querySelector("table");
  if (myTable) {
    myTable.innerHTML = tableHTML;
  }
}

let colloCurrentPage=1;
let colloItemsPerPage = 10;
let collocationList =[
  { collocation: "Do homework", meaning: "အိမ်စာလုပ်သည်" },
{collocation:"Do research", meaning:"ရှာဖွေသည်" },
{collocation:"Do project work", meaning:"ပရောဂျက်လုပ်သည်" },
{collocation:"Do a favor", meaning:"အကူအညီပေးသည်" },
{collocation:"Do your job", meaning:"အလုပ်လုပ်သည်" },
{collocation:"Do a task", meaning:"တာဝန်လုပ်ဆောင်သည်" },
{collocation:"Do a survey", meaning:"စစ်တမ်းပြုလုပ်သည်" },
{collocation:"Do business", meaning:"စီးပွားရေးလုပ်ဆောင်သည်" },
{collocation:"Do repairs", meaning:"ပြုပြင်ခြင်းလုပ်ဆောင်သည်" },
{collocation:"Do  maintenance", meaning:"ထိန်းသိမ်းမှုလုပ်ဆောင်သည်" },
{collocation:"Do the cleaning", meaning:"သန့်ရှင်းရေးလုပ်ဆောင်သည်" },
{collocation:"Do decorations", meaning:"အလှဆင်ခြင်းလုပ်ဆောင်သည်" },
{collocation:"Do renovations", meaning:"ပြုပြင်မွမ်းမံခြင်းလုပ်ဆောင်သည်" },
{collocation:"Do construction work", meaning:"ဆောက်လုပ်ခြင်းလုပ်ဆောင်သည်" },
{collocation:"Do demolition work/Carry out demolition", meaning:"ဖျက်ဆီးခြင်းလုပ်ဆောင်သည်" },
{collocation:"Do the landscaping", meaning:"မြေညှိခြင်းလုပ်ဆောင်သည်" },
{collocation:"Do the gardening", meaning:"ဥယျာဉ်စိုက်ပျိုးခြင်းလုပ်ဆောင်သည်" },
{collocation:"Do the cooking", meaning:"ချက်ပြုတ်ခြင်းလုပ်ဆောင်သည်" },
{collocation:"Do some baking", meaning:"မုန့်ဖုတ်ခြင်းလုပ်ဆောင်သည်" },
{collocation:"Make a decision", meaning:"ဆုံးဖြတ်ချက်ချသည်" },
{collocation:"Make a choice", meaning:"ရွေးချယ်မှုလုပ်ဆောင်သည်" },
{collocation:"Make a plan", meaning:"အစီအစဉ်ရေးဆွဲသည်" },
{collocation:"Make a schedule", meaning:"အချိန်ဇယားရေးဆွဲသည်" },
{collocation:"Make a list", meaning:"စာရင်းရေးဆွဲသည်" },
{collocation:"Make a note", meaning:"မှတ်စုရေးဆွဲသည်" },
{collocation:"Make a record", meaning:"မှတ်တမ်းတင်သည်" },
{collocation:"Make a report", meaning:"အစီရင်ခံစာရေးဆွဲသည်" },
{collocation:"Make a presentation", meaning:"တင်ပြချက်ပြုလုပ်သည်" },
{collocation:"Make a speech", meaning:"စကားပြောခြင်းလုပ်ဆောင်သည်" },
{collocation:"Make a toast", meaning:"မဂ်လာစကားေပြာကြားသည်" },
{collocation:"Make a wish", meaning:"ဆုတောင်းခြင်းလုပ်ဆောင်သည်" },
{collocation:"Make a promise", meaning:"ကတိပြုခြင်းလုပ်ဆောင်သည်" },
{collocation:"Make a commitment", meaning:"ကတိပြုခြင်းလုပ်ဆောင်သည်" },
{collocation:"Make a suggestion", meaning:"အကြံပေးခြင်းလုပ်ဆောင်သည်" },
{collocation:"Make a recommendation", meaning:"အကြံပေးခြင်းလုပ်ဆောင်သည်" },
{collocation:"Make a complaint", meaning:"တိုင်ကြားခြင်းလုပ်ဆောင်သည်" },
{collocation:"Make a request", meaning:"တောင်းဆိုခြင်းလုပ်ဆောင်သည်" },
{collocation:"Make a reservation", meaning:"ကြိုတင်ဘိုကင်တင်သည်" },
{collocation:"Make a booking", meaning:"ကြိုတင်ဘိုကင်တင်သည်" },
{collocation:"Make a payment", meaning:"ငွေပေးချေမှုလုပ်ဆောင်သည်" },
{collocation:"Make a transfer", meaning:"ငွေလွှဲပြောင်းမှုလုပ်ဆောင်သည်" },
{collocation:"Make a withdrawal", meaning:"ငွေထုတ်ယူမှုလုပ်ဆောင်သည်" },
{collocation:"Make a deposit", meaning:"ငွေသိုလှောင်မှုလုပ်ဆောင်သည်" },
{collocation:"Make a refund", meaning:"ငွေပြန်အမ်းမှုလုပ်ဆောင်သည်" },
{collocation:"Make a return", meaning:"ပစ္စည်းပြန်လည်ပေးပို့မှုလုပ်ဆောင်သည်" },
{collocation:"Make a transaction",meaning:"ေငွလွဲေပြာင်းမှုပြုလုပ်သည်"},
{collocation:"Make a payment",meaning:"ေငွ ေပးေချမှုပြုလုပ်သည်"},
{collocation:"Make a transfer",meaning:"ေငွလွဲမှုပြုလုပ်သည်"},
{collocation:"Make a withdrawal",meaning:"ေငွထုတ်ယူမှုပြုလုပ်သည်"},
{collocation:"Make a deposit",meaning:"ေငွသွင်းယူမှုပြုလုပ်သည်"},
{collocation:"Have a meeting", meaning:"အစည်းအဝေးကျင်းပသည်" },
{collocation:"Have a discussion", meaning:"ဆွေးနွေးပွဲကျင်းပသည်" },
{collocation:"Have a conversation", meaning:"စကားပြောသည်" },
{collocation:"Have a chat", meaning:"စကားပြောခြင်းလုပ်ဆောင်သည်" },
{collocation:"Have a talk", meaning:"စကားပြောခြင်းလုပ်ဆောင်သည်" },
{collocation:"Have a debate", meaning:"ဆွေးနွေးပွဲကျင်းပသည်" },
{collocation:"Have a negotiation", meaning:"ညှိနှိုင်းဆွေးနွေးပွဲကျင်းပသည်" },
{collocation:"Have a deal", meaning:"အပေါင်းသင်းဆောင်ရွက်သည်" },
{collocation:"Have a contract", meaning:"စာချုပ်လုပ်ဆောင်သည်" },
{collocation:"Have a business", meaning:"စီးပွားရေးလုပ်ဆောင်သည်" },
{collocation:"Have a repair", meaning:"ပြုပြင်ခြင်းလုပ်ဆောင်သည်" },
{collocation:"Get a refund",meaning:"ေငွပြန်အမ်းသည်"},
{collocation:"Get a replacement",meaning:"အစားထိုးပစ္စည်းရရှိသည်"},
{collocation:"Get married", meaning:"လက်ထပ်သည်"},
{collocation:"Get lost",meaning:"ေပျာက်ဆုံးသည်"},
{collocation:"Get angry",meaning:"စိတ်ဆိုးသည်"},
{collocation:"Get a job",meaning:"အလုပ်ရသည်"},
{collocation:"Get a ready",meaning:"အဆင့်သင့်ဖြစ်သည်"},
{collocation:"Get a chance",meaning:"အခွင့်အလမ်းရသည်"},
{collocation:"Get a promotion",meaning:"ရာထူးတိုးသည်"},
{collocation:"Get a raise",meaning:"လစာတိုးသည်"},
{collocation:"Get a bonus",meaning:"အပိုဆုရသည်"},
{collocation:"Get a reward",meaning:"ဆုချီးမြှင့်ခံရသည်"},
{collocation:"Get a certificate",meaning:"လက်မှတ်ရသည်"},
{collocation:"Get a diploma",meaning:"ဒီပလိုမာရသည်"},
{collocation:"Get a degree",meaning:"ဘွဲ့ရသည်"},
{collocation:"Get a license",meaning:"လိုင်စင်ရသည်"},
{collocation:"Get a permit",meaning:"ခွင့်ပြုချက်ရသည်"},
{collocation:"Get a visa",meaning:"ဗီဇာရသည်"},
{collocation:"Get a passport",meaning:"နိုင်ငံကူးလက်မှတ်ရသည်"},
{collocation:"Get a ticket",meaning:"လက်မှတ်ရသည်"},
{collocation:"Get a reservation",meaning:"ကြိုတင်စာရင်းသွင်းခြင်းရသည်"},
{collocation:"Get a booking",meaning:"ကြိုတင်စာရင်းသွင်းခြင်းရသည်"},
{collocation:"Get a confirmation",meaning:"အတည်ပြုချက်ရသည်"},
{collocation:"Get a notification",meaning:"အသိပေးချက်ရသည်"},
{collocation:"Get a message",meaning:"စာရရှိသည်"},
{collocation:"Get a call",meaning:"ဖုန်းခေါ်ဆိုမှုရသည်"},
{collocation:"Get a text",meaning:"စာတိုရသည်"},
{collocation:"Get an email",meaning:"အီးမေးလ်ရသည်"},
{collocation:"Get a letter",meaning:"စာရသည်"},
{collocation:"Get a package",meaning:"ထုပ်ပိုးပစ္စည်းရသည်"},
{collocation:"Get a delivery",meaning:"ပစ္စည်းပို့ဆောင်မှုရသည်"},
{collocation:"Get a shipment",meaning:"ပစ္စည်းပို့ဆောင်မှုရသည်"},
{collocation:"Get a order",meaning:"အမှာစာရသည်"},
{collocation:"Get a request",meaning:"တောင်းဆိုမှုရသည်"},
{collocation:"Pay attention",meaning:"ဂရုစိုက်သည်"},
{collocation:"Pay a visit",meaning:"အလည်အပတ်သွားသည်"},
{collocation:"Pay a compliment",meaning:"ချီးမွမ်းခြင်းပေးသည်"},
{collocation:"Pay a debt",meaning:"ချေးငွေပြန်ဆပ်သည်"},
{collocation:"Pay a fine",meaning:"ဒဏ်ငွေချေသည်"},
{collocation:"Pay a bill",meaning:"ဘီလ်ချေသည်"},
{collocation:"Pay a fee",meaning:"ကြေးချေသည်"},
{collocation:"Pay a tax",meaning:"အခွန်ချေသည်"},
{collocation:"Pay a salary",meaning:"လစာပေးသည်"},
{collocation:"Pay a wage",meaning:"လုပ်အားခပေးသည်"},
{collocation:"Pay a rent",meaning:"ငှားရမ်းခပေးသည်"},
{collocation:"Pay a mortgage",meaning:"အိမ်ခြံမြေငှားရမ်းခပေးသည်"},
{collocation:"Pay a insurance policy",meaning:"အာမခံပေးသည်"},
{collocation:"Pay a premium",meaning:"အာမခံကြေးပေးသည်"},
{collocation:"Pay a contribution",meaning:"ထောက်ပံ့ပေးသည်"},
{collocation:"Pay a donation",meaning:"လှူဒါန်းပေးသည်"},
{collocation:"Pay a subscription",meaning:"စာရင်းသွင်းခပေးသည်"},
{collocation:"Pay a installment",meaning:"အပိုဆပ်ငွေချေသည်"},
{collocation:"Pay a balance",meaning:"ကျန်ငွေချေသည်"},
{collocation:"Pay a settlement",meaning:"သက်သာစေရန်ငွေချေသည်"},
{collocation:"Pay a compensation",meaning:"အစားထိုးငွေချေသည်"},
{collocation:"Pay a reimbursement",meaning:"ပြန်လည်ငွေချေသည်"},
{collocation:"Pay a refund",meaning:"ငွေပြန်အမ်းပေးသည်"},
{collocation:"Pay for a replacement",meaning:"အစားထိုးပစ္စည်းငွေချေသည်"},
{collocation:"Pay for a repair",meaning:"ပြုပြင်ခြင်းငွေချေသည်"},
{collocation:"Pay for a maintenance",meaning:"ထိန်းသိမ်းမှုငွေချေသည်"},
{collocation:"Pay for a cleaning",meaning:"သန့်ရှင်းရေးငွေချေသည်"},
{collocation:"Pay for a decoration",meaning:"အလှဆင်ခြင်းငွေချေသည်"},
{collocation:"Pay for a renovation",meaning:"ပြုပြင်မွမ်းမံခြင်းငွေချေသည်"},
{ collocation: "Go on a trip", meaning: "ခရီးထွက်သည်" },
  { collocation: "Go on holiday", meaning: "အားလပ်ရက်ခရီးထွက်သည်" },
  { collocation: "Go on vacation", meaning: "အားလပ်ရက်ခရီးထွက်သည်" },
  { collocation: "Go on a tour", meaning: "လေ့လာရေးခရီးထွက်သည်" },
  { collocation: "Go for a walk", meaning: "လမ်းလျှောက်ထွက်သည်" },
  { collocation: "Go for a run", meaning: "ပြေးဖို့ထွက်သည်" },
  { collocation: "Go for a drive", meaning: "ကားမောင်းထွက်သည်" },
  { collocation: "Go fishing", meaning: "ငါးမျှားသွားသည်" },
  { collocation: "Go hunting", meaning: "အမဲလိုက်သွားသည်" },
  { collocation: "Go swimming", meaning: "ရေကူးသွားသည်" },
  { collocation: "Go shopping", meaning: "ဈေးဝယ်ထွက်သည်" },
  { collocation: "Go hiking", meaning: "တောင်တက်ခရီးသွားသည်" },
  { collocation: "Go jogging", meaning: "အပြေးလေ့ကျင့်ခန်းသွားသည်" },
  { collocation: "Go camping", meaning: "တဲထိုးစခန်းချသွားသည်" },
  { collocation: "Go skiing", meaning: "နှင်းလျှောစီးသွားသည်" },
  { collocation: "Go blind", meaning: "မျက်စိကွယ်သွားသည်" },
  { collocation: "Go deaf", meaning: "နားမကြားတော့ဖြစ်သွားသည်" },
  { collocation: "Go grey", meaning: "ဆံပင်တွေမီးခိုးရောင်ပြောင်းသွားသည်" },
  { collocation: "Go bald", meaning: "ဆံပင်ကျွတ်၍ထောင်သွားသည်" },
  { collocation: "Go mad", meaning: "ရူးသွပ်သွားသည်" },
  { collocation: "Go crazy", meaning: "စိတ်ဓာတ်ကျ/ရူးသွပ်သွားသည်" },
  { collocation: "Go bad", meaning: "ပုပ်သိုးပျက်စီးသွားသည်" },
  { collocation: "Go online", meaning: "အင်တာနက်ချိတ်ဆက်သည်" },

  { collocation: "Hold a meeting", meaning: "အစည်းအဝေးကျင်းပသည်" },
  { collocation: "Hold a conference", meaning: "ညီလာခံကျင်းပသည်" },
  { collocation: "Hold a seminar", meaning: "ဆွေးနွေးပွဲကျင်းပသည်" },
  { collocation: "Hold an event", meaning: "ပွဲလမ်းသဘင်ကျင်းပသည်" },
  { collocation: "Hold an election", meaning: "ရွေးကောက်ပွဲကျင်းပသည်" },
  { collocation: "Hold a competition", meaning: "ပြိုင်ပွဲကျင်းပသည်" },
  { collocation: "Hold a training", meaning: "သင်တန်း/လေ့ကျင့်ရေးကျင်းပသည်" },
  { collocation: "Hold hands", meaning: "လက်တွဲထားသည်" },
  { collocation: "Hold a grudge", meaning: "အငြိုးအတေးထားသည်" },
  { collocation: "Hold breath", meaning: "အသက်ရှူအောင့်ထားသည်" },
  { collocation: "Hold the line", meaning: "ဖုန်းလိုင်းကိုခဏစောင့်သည်" },
  { collocation: "Hold a position", meaning: "ရာထူး/နေရာတစ်ခုကိုယူထားသည်" },
  { collocation: "Hold a record", meaning: "စံချိန်ထိန်းသိမ်းထားသည်" },
  { collocation: "Hold a conversation", meaning: "စကားပြောဆိုမှုကိုဆက်လက်ထိန်းထားသည်" },
  { collocation: "Take a break", meaning: "ခဏနားသည်" },
  { collocation: "Take a rest", meaning: "အနားယူသည်" },
  { collocation: "Take a shower", meaning: "ရေချိုးသည်" },
  { collocation: "Take a photo", meaning: "ဓာတ်ပုံရိုက်သည်" },
  { collocation: "Take a risk", meaning: "စွန့်စားသည်" },
  { collocation: "Take a chance", meaning: "စွန့်စားကြည့်သည်" },
  { collocation: "Take an exam", meaning: "စာမေးပွဲဖြေသည်" },
  { collocation: "Take a test", meaning: "စမ်းသပ်မှု/စာမေးပွဲဖြေသည်" },
  { collocation: "Take notes", meaning: "မှတ်စုရေးမှတ်သည်" },
  { collocation: "Take medicine", meaning: "ဆေးသောက်သည်" },
  { collocation: "Take time", meaning: "အချိန်ယူသည်" },
  { collocation: "Take a seat", meaning: "ထိုင်သည်/နေရာယူသည်" },
  { collocation: "Take action", meaning: "အရေးယူ/လုပ်ဆောင်သည်" },

  { collocation: "Keep a secret", meaning: "လျှို့ဝှက်ချက်ထိန်းသည်" },
  { collocation: "Keep a promise", meaning: "ကတိတည်သည်" },
  { collocation: "Keep in touch", meaning: "အဆက်အသွယ်မပြတ်ရှိသည်" },
  { collocation: "Keep quiet", meaning: "တိတ်တိတ်နေသည်" },
  { collocation: "Keep calm", meaning: "တည်တည်ငြိမ်ငြိမ်နေသည်" },
  { collocation: "Keep a diary", meaning: "နေ့စဉ်မှတ်တမ်းရေးသည်" },
  { collocation: "Keep an eye on", meaning: "စောင့်ကြည့်ပေးသည်" },

  { collocation: "Catch a cold", meaning: "အအေးမိသည်" },
  { collocation: "Catch a bus", meaning: "ဘတ်စ်ကားမှီအောင်စီးသည်" },
  { collocation: "Catch a train", meaning: "ရထားမှီအောင်စီးသည်" },
  { collocation: "Catch a flight", meaning: "လေယာဉ်မှီသည်" },
  { collocation: "Catch fire", meaning: "မီးစွဲသည်" },
  { collocation: "Catch attention", meaning: "အာရုံဖမ်းစားသည်" },

  { collocation: "Give advice", meaning: "အကြံဉာဏ်ပေးသည်" },
  { collocation: "Give a hand", meaning: "ကူညီပေးသည်" },
  { collocation: "Give a presentation", meaning: "တင်ပြချက်ပြုလုပ်သည်" },
  { collocation: "Give a call", meaning: "ဖုန်းဆက်သည်" },
  { collocation: "Give permission", meaning: "ခွင့်ပြုချက်ပေးသည်" },
  { collocation: "Give a chance", meaning: "အခွင့်အရေးပေးသည်" },

  { collocation: "Break a promise", meaning: "ကတိဖျက်သည်" },
  { collocation: "Break a law", meaning: "ဥပဒေချိုးဖောက်သည်" },
  { collocation: "Break a record", meaning: "စံချိန်ချိုးသည်" },
  { collocation: "Break a habit", meaning: "အကျင့်ဆိုးကိုဖျက်သည်" },
  { collocation: "Break the ice", meaning: "စကားစမြည်စတင်ပြောသည်" },

  { collocation: "Come true", meaning: "အမှန်တကယ်ဖြစ်လာသည်" },
  { collocation: "Come to an end", meaning: "ပြီးဆုံးခြင်းသို့ရောက်သည်" },
  { collocation: "Come to a decision", meaning: "ဆုံးဖြတ်ချက်သို့ရောက်သည်" },
  { collocation: "Come early", meaning: "စောစောလာသည်" },
  { collocation: "Come late", meaning: "နောက်ကျမှလာသည်" },

  { collocation: "Run a business", meaning: "စီးပွားရေးလုပ်ငန်းဦးစီးသည်" },
  { collocation: "Run out of time", meaning: "အချိန်ကုန်သွားသည်" },
  { collocation: "Run a risk", meaning: "စွန့်စားရမှုရှိသည်" },
  { collocation: "Run a test", meaning: "စမ်းသပ်မှုပြုလုပ်သည်" },
  { collocation: "Set an alarm", meaning: "နှိုးစက်ပေးသည်" },
  { collocation: "Set a goal", meaning: "ပန်းတိုင်သတ်မှတ်သည်" },
  { collocation: "Set a date", meaning: "ရက်စွဲသတ်မှတ်သည်" },
  { collocation: "Set a limit", meaning: "ကန့်သတ်ချက်ထားသည်" },
  { collocation: "Set a record", meaning: "စံချိန်သစ်တင်သည်" },
  { collocation: "Set a table", meaning: "ထမင်းစားပွဲပြင်သည်" },
  { collocation: "Set an example", meaning: "စံနမူနာပြသည်" },

  { collocation: "Save time", meaning: "အချိန်သက်သာစေသည်" },
  { collocation: "Save money", meaning: "ငွေစုသည်/ငွေသက်သာသည်" },
  { collocation: "Save space", meaning: "နေရာသက်သာသည်" },
  { collocation: "Save energy", meaning: "စွမ်းအင်ချွေတာသည်" },
  { collocation: "Save a life", meaning: "အသက်ကိုကယ်တင်သည်" },

  { collocation: "Miss a bus", meaning: "ဘတ်စ်ကားလွတ်သွားသည်" },
  { collocation: "Miss a train", meaning: "ရထားလွတ်သွားသည်" },
  { collocation: "Miss a flight", meaning: "လေယာဉ်လွတ်သွားသည်" },
  { collocation: "Miss an opportunity", meaning: "အခွင့်အရေးလွတ်သွားသည်" },
  { collocation: "Miss a deadline", meaning: "သတ်မှတ်ရက်လွန်သွားသည်" },
  { collocation: "Miss a meeting", meaning: "အစည်းအဝေးမတက်လိုက်ရပါ" },

  { collocation: "Put pressure on", meaning: "ဖိအားပေးသည်" },
  { collocation: "Put effort into", meaning: "ကြိုးစားအားထုတ်မှုထည့်သည်" },
  { collocation: "Put an end to", meaning: "အဆုံးသတ်လိုက်သည်" },
  { collocation: "Put a stop to", meaning: "ရပ်တန့်လိုက်သည်" },

  { collocation: "Turn on", meaning: "မီး/စက်ဖွင့်သည်" },
  { collocation: "Turn off", meaning: "မီး/စက်ပိတ်သည်" },
  { collocation: "Turn a corner", meaning: "အကွေ့တစ်ခုသို့ကွေ့သည်/အခြေအနေကောင်းလာသည်" },
  { collocation: "Turn page", meaning: "စာမျက်နှာလှန်သည်" },

  { collocation: "Set an alarm", meaning: "နှိုးစက်ပေးသည်" },
  { collocation: "Set a goal", meaning: "ပန်းတိုင်သတ်မှတ်သည်" },
  { collocation: "Set a date", meaning: "ရက်စွဲသတ်မှတ်သည်" },
  { collocation: "Set a limit", meaning: "ကန့်သတ်ချက်ထားသည်" },
  { collocation: "Set a record", meaning: "စံချိန်သစ်တင်သည်" },
  { collocation: "Set a table", meaning: "ထမင်းစားပွဲပြင်သည်" },
  { collocation: "Set an example", meaning: "စံနမူနာပြသည်" },

  { collocation: "Save time", meaning: "အချိန်သက်သာစေသည်" },
  { collocation: "Save money", meaning: "ငွေစုသည်/ငွေသက်သာသည်" },
  { collocation: "Save space", meaning: "နေရာသက်သာသည်" },
  { collocation: "Save energy", meaning: "စွမ်းအင်ချွေတာသည်" },
  { collocation: "Save a life", meaning: "အသက်ကိုကယ်တင်သည်" },

  { collocation: "Miss a bus", meaning: "ဘတ်စ်ကားလွတ်သွားသည်" },
  { collocation: "Miss a train", meaning: "ရထားလွတ်သွားသည်" },
  { collocation: "Miss a flight", meaning: "လေယာဉ်လွတ်သွားသည်" },
  { collocation: "Miss an opportunity", meaning: "အခွင့်အရေးလွတ်သွားသည်" },
  { collocation: "Miss a deadline", meaning: "သတ်မှတ်ရက်လွန်သွားသည်" },
  { collocation: "Miss a meeting", meaning: "အစည်းအဝေးမတက်လိုက်ရပါ" },

  { collocation: "Put pressure on", meaning: "ဖိအားပေးသည်" },
  { collocation: "Put effort into", meaning: "ကြိုးစားအားထုတ်မှုထည့်သည်" },
  { collocation: "Put an end to", meaning: "အဆုံးသတ်လိုက်သည်" },
  { collocation: "Put a stop to", meaning: "ရပ်တန့်လိုက်သည်" },

  { collocation: "Turn on", meaning: "မီး/စက်ဖွင့်သည်" },
  { collocation: "Turn off", meaning: "မီး/စက်ပိတ်သည်" },
  { collocation: "Turn a corner", meaning: "အကွေ့တစ်ခုသို့ကွေ့သည်/အခြေအနေကောင်းလာသည်" },
  { collocation: "Turn page", meaning: "စာမျက်နှာလှန်သည်" },

  { collocation: "Account for", meaning: "ရာခိုင်နှုန်း/အကြောင်းအရင်းကို တာဝန်ယူ/ဖော်ပြသည်" },
  { collocation: "Bring about", meaning: "ပြောင်းလဲမှု/ရလဒ်ကို ဖြစ်ပေါ်စေသည်" },
  { collocation: "Stem from", meaning: "အကြောင်းအရင်းမှ စတင်ဖြစ်ပွားသည်" },
  { collocation: "Result in", meaning: "ရလဒ်အဖြစ် ဦးတည်စေသည်" },
  { collocation: "Lead to", meaning: "အကျိုးဆက်သို့ ဦးတည်စေသည်" },
  { collocation: "Pave the way for", meaning: "လမ်းခင်းပေးသည်/အခွင့်အလမ်းပွင့်စေသည်" },
  { collocation: "Phase out", meaning: "တဖြည်းဖြည်းချင်း လျှော့ချ/ဖျက်သိမ်းသည်" },
  { collocation: "Rely on / Depend on", meaning: "မှီခို/အားကိုးရသည်" },

  { collocation: "Wipe out", meaning: "အပြီးတိုင် ဖျက်ဆီး/မျိုးသုဉ်းစေသည်" },
  { collocation: "Die out", meaning: "မျိုးသုဉ်းပျောက်ကွယ်သွားသည်" },
  { collocation: "Cut down on", meaning: "သုံးစွဲမှု/ထုတ်လုပ်မှုကို လျှော့ချသည်" },
  { collocation: "Cope with", meaning: "ပြဿနာ/အခက်အခဲကို ရင်ဆိုင်ဖြေရှင်းသည်" },
  { collocation: "Deal with", meaning: "ကိုင်တွယ်ဖြေရှင်းသည်" },
  { collocation: "Keep up with", meaning: "ခေတ်မီအောင်/အမီလိုက်နိုင်အောင် ကြိုးစားသည်" },
  { collocation: "Look into", meaning: "စုံစမ်းစစ်ဆေး/လေ့လာသည်" },

  { collocation: "Ended up", meaning: "နောက်ဆုံးမှာ... ဖြစ်သွားခဲ့သည်" },
  { collocation: "Turn out to be", meaning: "ထင်မှတ်မထားဘဲ... ဖြစ်လာသည်" },
  { collocation: "Take up", meaning: "ဝါသနာ/လေ့ကျင့်ခန်း အသစ်တစ်ခု စတင်လိုက်သည်" },
  { collocation: "Grow up", meaning: "ကြီးပြင်းလာသည်" },
  { collocation: "Look up to", meaning: "လေးစားအားကျသည်" },
  { collocation: "Pass down", meaning: "မျိုးဆက်တစ်ခုမှတစ်ခုသို့ လက်ဆင့်ကမ်းသည်" },
  { collocation: "Stand out", meaning: "ပေါ်လွင်ထင်ရှားသည်" },
{collocation:"Break a habit",meaning:"အ ေလ့ထ ဆိုးကိုဖျက်သည်"},
{collocation:"file a complaint",meaning:"တရားဝင်တိုင်ကြားစာရသည်"},
{collocation:"deliver a speech",meaning:"မိန့်ခွန်းေပြာသည်"},
{ collocation: "Account for", meaning: "အကြောင်းပြချက်ပေးသည် / ရှင်းပြသည်" },
  { collocation: "Act on", meaning: "အကြံပြုချက်အတိုင်း ဆောင်ရွက်သည်" },
  { collocation: "Add on", meaning: "ထပ်ပေါင်းထည့်သည်" },
  { collocation: "Back up", meaning: "ထောက်ခံအားပေးသည် / အရန်ကူးသည်" },
  { collocation: "Bail on", meaning: "ကတိပျက်ပြီး ပစ်ထားခဲ့သည်" },
  { collocation: "Bang on about", meaning: "ငြီးငွေ့စရာကောင်းအောင် တတွတ်တွတ်ပြောနေသည်" },
  { collocation: "Be in on", meaning: "ပါဝင်ပတ်သက်သည်" },
  { collocation: "Bear down on", meaning: "ပြင်းပြင်းထန်ထန် ဖိအားပေးသည်" },
  { collocation: "Black out", meaning: "သတိလစ်သွားသည်" },
  { collocation: "Blow off", meaning: "လျစ်လျူရှုသည် / ပယ်ဖျက်သည်" },
  { collocation: "Blow up", meaning: "ဒေါသပေါက်ကွဲသည် / ပေါက်ကွဲသည်" },
  { collocation: "Bone up on", meaning: "အသည်းအသန်လေ့လာသည်" },
  { collocation: "Break into", meaning: "အတင်းအဓမ္မ ကျူးကျော်ဝင်ရောက်သည်" },
  { collocation: "Brush up on", meaning: "ပြန်လည်လေ့ကျင့်မွမ်းမံသည်" },
  { collocation: "Build up", meaning: "တဖြည်းဖြည်း တိုးပွားလာစေသည်" },
  { collocation: "Burn out", meaning: "ပင်ပန်းနွမ်းနယ်ပြီး အလုပ်မလုပ်နိုင်တော့ပါ" },
  { collocation: "Call back", meaning: "ဖုန်းပြန်ခေါ်သည်" },
  { collocation: "Carry out", meaning: "ပြီးမြောက်အောင် ဆောင်ရွက်သည်" },
  { collocation: "Catch up with", meaning: "အမီလိုက်သည် / တူညီသောအဆင့်သို့ရောက်သည်" },
  { collocation: "Check in with", meaning: "အကြောင်းကြားသည် / အတည်ပြုချက်ယူသည်" },
  { collocation: "Cheer up", meaning: "စိတ်ရွှင်လန်းလာသည်" },
  { collocation: "Clear up", meaning: "ရှင်းလင်းအောင်လုပ်သည် / ဖြေရှင်းသည်" },
  { collocation: "Come about", meaning: "ဖြစ်ပျက်လာသည်" },
  { collocation: "Stick around", meaning: "အနီးအနားမှာ ဆက်ရှိနေသည်" },
  { collocation: "Stick with", meaning: "ဆက်လက်လုပ်ဆောင်သည် / သစ္စာရှိသည်" },
  { collocation: "Take apart", meaning: "အစိတ်အပိုင်းများ ဖြုတ်သည်" },
  { collocation: "Take care of", meaning: "ဂရုစိုက်သည် / စောင့်ရှောက်သည် / တာဝန်ယူသည်" },
  { collocation: "Take off", meaning: "ချွတ်သည် / အောင်မြင်လာသည်" },
  { collocation: "Take on", meaning: "တာဝန်ယူသည် / အလုပ်ခန့်သည်" },
  { collocation: "Take out", meaning: "ဖယ်ရှားသည် / ဖယ်ထုတ်သည် / အပြင်သို့ ဖိတ်ခေါ်သည်" },
  { collocation: "Talk over", meaning: "ဆွေးနွေးသည်" },
  { collocation: "Tear down", meaning: "ဖြိုဖျက်ဆီးသည်" },
  { collocation: "Tear up", meaning: "ဆုတ်ဖြဲပစ်သည်" },
  { collocation: "Tell off", meaning: "ဆူပူကြိမ်းမောင်းသည်" },
  { collocation: "Think over", meaning: "ပြန်လည်စဉ်းစားသည် / သေချာစဉ်းစားသည်" },
  { collocation: "Throw away", meaning: "လွှင့်ပစ်သည်" },
  { collocation: "Throw back", meaning: "အတိတ်ကို ပြန်သတိရစေသည်" },
  { collocation: "Throw in", meaning: "အလကားထည့်ပေးသည်" },
  { collocation: "Throw out", meaning: "လွှင့်ပစ်သည် / နှင်ထုတ်သည်" },
  { collocation: "Try on", meaning: "ဝတ်ကြည့်သည်" },
  { collocation: "Try out", meaning: "စမ်းသပ်ကြည့်သည်" },
  { collocation: "Turn around", meaning: "လှည့်ပြန်သည် / လမ်းကြောင်းပြောင်းသည်" },
  { collocation: "Turn down", meaning: "ငြင်းပယ်သည်" },
  { collocation: "Turn off", meaning: "စိတ်ကုန်စေသည် / ပိတ်သည်" },
  { collocation: "Turn in", meaning: "တင်ပြသည် / အိပ်ရာဝင်သည်" },
  { collocation: "Turn on", meaning: "ဖွင့်သည် / စိတ်လှုပ်ရှားစေသည်" },
  { collocation: "Turn out", meaning: "ရလဒ်ထွက်ပေါ်သည် / တက်ရောက်သည်" },
  { collocation: "Turn up", meaning: "ပေါ်လာသည် / အသံချဲ့သည်" },
  { collocation: "Use up", meaning: "အကုန်အစင်သုံးသည်" },
  { collocation: "Wake up", meaning: "နိုးသည်" },
  { collocation: "Watch out", meaning: "သတိပြုပါ" },
  { collocation: "Wear out", meaning: "နွမ်းလျသွားသည် / ဟောင်းနွမ်းသွားသည်" },
  { collocation: "Work out", meaning: "လေ့ကျင့်ခန်းလုပ်သည် / အဖြေရှာသည်" },
  { collocation: "Write down", meaning: "ချရေးမှတ်သားသည်" },
  { collocation: "Zip up", meaning: "ဇိပ့်ဆွဲပိတ်သည်" },
  { collocation: "Zone out", meaning: "အာရုံလွတ်သွားသည်" },
  { collocation: "Look into", meaning: "စုံစမ်းစစ်ဆေးသည်" },
  { collocation: "Ended up", meaning: "နောက်ဆုံးမှာ... ဖြစ်သွားခဲ့သည်" },
  { collocation: "Turn out to be", meaning: "ထင်မှတ်မထားဘဲ... ဖြစ်လာသည်" },
  { collocation: "Pass down", meaning: "မျိုးဆက်တစ်ခုမှတစ်ခုသို့ လက်ဆင့်ကမ်းသည်" },
  { collocation: "Take up", meaning: "ဝါသနာပါလို့ စတင်လုပ်ကိုင်သည် သို့မဟုတ် အချိန်ယူသည်" },
  { collocation: "Grow up", meaning: "ကြီးပြင်းလာသည်" },
  { collocation: "Look up to", meaning: "လေးစားအားကျသည်" },
  { collocation: "Stand out", meaning: "ပေါ်လွင်ထင်ရှားသည်" },
  { collocation: "Cope with", meaning: "ရင်ဆိုင်ဖြေရှင်းသည်" },
  {collocation:"Deal with",meaning:"ကိုင်တွယ် ေဖြရှင်းသည်"},
  { collocation: "Go into business", meaning: "စီးပွားရေးလုပ်ငန်း စတင်သည်" },
{ collocation: "Set up a business", meaning: "စီးပွားရေးလုပ်ငန်း တည်ထောင်သည်" },
{ collocation: "Make a loss", meaning: "အရှုံးပေါ်သည်" },
{ collocation: "Make a profit", meaning: "အမြတ်ရသည်" },
{ collocation: "Businesses were going under", meaning: "စီးပွားရေးလုပ်ငန်းများ ဒေဝါလီခံရခြင်း / ပြိုလဲခြင်း" },
{ collocation: "Business would fold", meaning: "စီးပွားရေးလုပ်ငန်း ပိတ်သိမ်းရခြင်း" },
{ collocation: "Won a contract", meaning: "စာချုပ် အနိုင်ရရှိသည်" },
{ collocation: "Stiff competition", meaning: "ပြင်းထန်သော ပြိုင်ဆိုင်မှု" },
{ collocation: "Took on staff", meaning: "ဝန်ထမ်းခန့်အပ်သည်" },
{ collocation: "Created jobs", meaning: "အလုပ်အကိုင် အခွင့်အလမ်းများ ဖန်တီးပေးသည်" },
{ collocation: "Sales figures", meaning: "အရောင်းစာရင်း / ကိန်းဂဏန်းများ" },
{ collocation: "Annual turnover", meaning: "နှစ်ပတ်လည် ရောင်းအားပမာဏ" },
{ collocation: "Carry out market research", meaning: "ဈေးကွက် သုတေသနပြုလုပ်သည်" },
{ collocation: "Launching a new product", meaning: "ထုတ်ကုန်အသစ်အသစ်များကို စတင်မိတ်ဆက်သည်" },
{ collocation: "Running a successful business", meaning: "အောင်မြင်သော စီးပွားရေးလုပ်ငန်းကို လုပ်ကိုင်သည်" },
{ collocation: "After-sales service", meaning: "အရောင်းအပြီး ဝန်ဆောင်မှု" },
{ collocation: "Float the company", meaning: "ကုမ္ပဏီစတော့ရှယ်ယာများကို အများပြည်သူသို့ ရောင်းချရန် စတင်သည်" },
{ collocation: "Intention of going public", meaning: "စတော့ရှယ်ယာ စတင်ရောင်းချရန် ရည်ရွယ်ချက်" },
{ collocation: "Firms ceased trading", meaning: "ကုမ္ပဏီ/လုပ်ငန်းများ အရောင်းအဝယ် ရပ်ဆိုင်းလိုက်သည်" },
{ collocation: "Cut-throat competition", meaning: "အပြိုင်အဆိုင် ပြင်းထန်လွန်းသော ဈေးကွက်" },
{ collocation: "Gone out of business", meaning: "စီးပွားရေးလုပ်ငန်း ပိတ်သိမ်းသွားသည်" },
{ collocation: "Business is booming", meaning: "စီးပွားရေး အလွန်ကောင်းမွန် တိုးတက်နေသည်" },
{ collocation: "Rival company", meaning: "ပြိုင်ဘက်ကုမ္ပဏီ" },
{ collocation: "Strike a deal", meaning: "သဘောတူညီချက် ရယူသည်" },
{ collocation: "Balance the budget", meaning: "ဘတ်ဂျက်ကို မျှတအောင် စီမံခန့်ခွဲသည်" },
{ collocation: "Put in a bid", meaning: "တင်ဒါတင်သွင်းသည်" },
{ collocation: "Set out some powerful arguments", meaning: "အင်အားကြီးမားသော ငြင်းခုံချက်များကို တင်ပြသည်" },
{ collocation: "Reviewing the work of academics", meaning: "ပညာရှင်များ၏ လေ့လာမှုကို သုံးသပ်ခြင်း" },
{ collocation: "Groundbreaking research", meaning: "လမ်းသစ်ဖောက်ထွင်သော သုတေသန" },
{ collocation: "Significant contribution", meaning: "အရေးပါသော ပံ့ပိုးကူညီမှု" },
{ collocation: "Provide evidence to support the claim", meaning: "တောင်းဆိုချက်ကို ထောက်ခံရန် သက်သေအထောက်အထား ပေးသည်" },
{ collocation: "Play a central role", meaning: "အဓိကအခန်းကဏ္ဍမှ ပါဝင်သည်" },
{ collocation: "Strenuously defends her theory", meaning: "သူမ၏ သီအိုရီကို ပြင်းပြင်းထန်ထန် ကာကွယ်သည်" },
{ collocation: "Come under attack", meaning: "ဝေဖန်တိုက်ခိုက်ခံရသည်" },
{ collocation: "Absolute proof", meaning: "လုံးဝတိကျသေချာသော သက်သေ" },
{ collocation: "Key factor", meaning: "အဓိကအကြောင်းရင်း" },
{ collocation: "Clear illustration", meaning: "ရှင်းလင်းပြတ်သားသော သက်သေပြချက်" },
{ collocation: "Tentative explanation", meaning: "ယာယီရှင်းလင်းချက် / ေသချာမသိသေးသော ရှင်းလင်းချက်" },
{ collocation: "Broadly support", meaning: "အဘက်ဘက်မှ အားပေးထောက်ခံသည်" },
{ collocation: "Strong tendency", meaning: "ခိုင်မာသော လားရာ/နိမိတ်" },
{ collocation: "Play a part", meaning: "အခန်းကဏ္ဍတစ်ခုမှ ပါဝင်သည်" },
{ collocation: "Supporting evidence", meaning: "ထောက်ခံသည့် အထောက်အထား" },
{ collocation: "Challenges the theory", meaning: "သီအိုရီကို စိန်ခေါ်သည်" },
{ collocation: "Acknowledge your sources", meaning: "ကိုးကားသည့် ရရင်းမြစ်များကို အသိအမှတ်ပြုသည်" },
{ collocation: "Commit plagiarism", meaning: "စာမူခိုးယူမှု ကျူးလွန်သည်" },
{ collocation: "Do research", meaning: "သုတေသန လုပ်သည်" },
{ collocation: "Carry out research", meaning: "သုတေသန ဆောင်ရွက်သည်" },
{ collocation: "Puts forward a theory", meaning: "သီအိုရီတစ်ခုကို တင်ပြသည်" },
{ collocation: "Proposes a theory", meaning: "သီအိုရီတစ်ခုကို အဆိုပြုသည်" },
{ collocation: "Goes into great detail", meaning: "အသေးစိတ်ကျကျ အစအဆုံး အကျယ်တဝင့် ရှင်းပြသည်" },
  { collocation: "Draw a distinction", meaning: "ခြားနားချက်ကို ခွဲခြားပြသည်" },
  { collocation: "Take into consideration", meaning: "ထည့်သွင်း စဉ်းစားသည်" },
  { collocation: "Raises important questions", meaning: "အရေးကြီးသော မေးခွန်းများကို ပေါ်ပေါက်စေသည်" },
  { collocation: "Makes a case for", meaning: "အကြောင်းပြချက် ခိုင်လုံစွာ တင်ပြသည်" },
  { collocation: "Re-examining the evidence", meaning: "အထောက်အထားများကို ပြန်လည် စစ်ဆေးသည်" },
  { collocation: "Touches on issues", meaning: "အကြောင်းအရာများကို တို့ထိ ပြောဆိုသည်" },
  { collocation: "Attempt to assess", meaning: "အကဲဖြတ်ရန် ကြိုးစားသည်" },
  { collocation: "Significance of", meaning: "၏ အရေးပါပုံ" },
  { collocation: "Lays emphasis on", meaning: "အလေးပေး ဖော်ပြသည်" },
  { collocation: "Lend support to the view", meaning: "အမြင်ကို အထောက်အကူ ပြുသည်" },
  { collocation: "Hold firmly to the belief", meaning: "ခိုင်ခိုင်မာမာ ယုံကြည်သည်" },
  { collocation: "Draws an analogy", meaning: "ဥပမာပေး နှိုင်းယှဉ်သည်" },
  { collocation: "Draws parallels", meaning: "ဆင်တူယိုးမှား ဖြစ်မှုကို နှိုင်းယှဉ်ပြသည်" },
  { collocation: "Presents the case for", meaning: "အတွက် အကြောင်းပြချက် တင်ပြသည်" },
  { collocation: "Puts forward the argument", meaning: "အကြောင်းပြချက်ကို တင်ပြသည်" },
  { collocation: "Takes up / adopts the position", meaning: "ရပ်တည်ချက်ကို လက်ခံ ကျင့်သုံးသည်" },
  { collocation: "States his opinion", meaning: "သူ၏ အမြင်ကို ဖော်ပြသည်" },
  { collocation: "Argues convincingly", meaning: "ခိုင်လုံပြတ်သားစွာ ငြင်းခုံ တင်ပြသည်" },
  { collocation: "Draws attention to", meaning: "အာရုံစိုက်စေသည်" },
  { collocation: "Briefly summarises", meaning: "တိုတိုတုတ်တုတ် အနှစ်ချုပ် ဖော်ပြသည်" },
  { collocation: "Disagrees profoundly", meaning: "အပြင်းအထန် သဘောမတူ ကွဲလွဲသည်" },
  { collocation: "Draws the conclusion", meaning: "ကောက်ချက်ချသည်" },
  { collocation: "Obey / Observe the law", meaning: "ဥပဒေကို လိုက်နာသည် / စောင့်ထိန်းသည်" },
  { collocation: "Break the law", meaning: "ဥပဒေကို ချိုးဖောက်သည်" },
  { collocation: "Pass a law", meaning: "ဥပဒေပြဋ္ဌာန်းသည်" },
  { collocation: "Uphold / Enforce the law", meaning: "ဥပဒေကို ထိန်းသိမ်းစောင့်ရှောက်သည် / အာဏာတည်စေသည်" },
  { collocation: "Introduce a law", meaning: "ဥပဒေကို စတင်မိတ်ဆက်သည်" },
  { collocation: "Respect the law", meaning: "ဥပဒေကို ရိုသေလေးစားသည်" },
  { collocation: "Act within the law", meaning: "ဥပဒေဘောင်အတွင်း လုပ်ဆောင်သည်" },
  { collocation: "Follow the rules", meaning: "စည်းမျဉ်းများကို လိုက်နာသည်" },
  { collocation: "Comply with the regulations", meaning: "စည်းကမ်းချက်များကို လိုက်နာဆောင်ရွက်သည်" },
  { collocation: "Bend the rules", meaning: "စည်းကမ်းကို အခြေအနေပေါ်မူတည်၍ လျှော့ပေါ့ဖောက်ဖျက်သည်" },
  { collocation: "Carry out an investigation", meaning: "စုံစမ်းစစ်ဆေးမှု ပြုလုပ်သည်" },
  { collocation: "Appear in court", meaning: "တရားရုံးသို့ လာရောက်ရသည်" },
  { collocation: "Go on trial", meaning: "တရားခွင်ဝင်ရောက်သည်" },
  { collocation: "Reach a verdict", meaning: "အမိန့်ချမှတ်သည် / ဆုံးဖြတ်ချက်ချသည်" },
  { collocation: "A fair trial", meaning: "တရားမျှတသော စစ်ဆေးမှု" },
  { collocation: "Be severely punished", meaning: "ပြင်းပြင်းထန်ထန် အပြစ်ပေးခံရသည်" },
  { collocation: "Pay / Face a heavy fine", meaning: "ငွေဒဏ်ကြီးလေးစွာ ပေးဆောင်ရသည် / ရင်ဆိုင်ရသည်" },
  { collocation: "Face the death penalty", meaning: "သေဒဏ် ရင်ဆိုင်ရသည်" },
  { collocation: "Act as a deterrent", meaning: "တားဆီးနှောင့်ယှက်သည့် အရာဖြစ်လာသည်" },
  { collocation: "Suffer the consequences", meaning: "အကျိုးဆက်များကို ခံစားရသည် / ရင်ဆိုင်ရသည်" },
  { collocation: "A harsh penalty / sentence", meaning: "ပြင်းထန်သော ပြစ်ဒဏ်" },
  { collocation: "A hard legal battle", meaning: "ခက်ခဲပြင်းထန်သော တရားဥပဒေတိုက်ပွဲ" },
  { collocation: "Win a case", meaning: "အမှုနိုင်သည်" },
  { collocation: "A hardened criminal", meaning: "ရာဇဝတ်မှုကျူးလွန်ရာတွင် အတွေ့အကြုံရင့် ကျူးလွန်သူ", collocation: "A hardened criminal", dailyPhrase: "" },
  { collocation: "Committed 12 serious offences", meaning: "ပြင်းထန်သော ရာဇဝတ်မှု ၁၂ ခု ကျူးလွန်ခဲ့သည်", collocation: "Committed 12 serious offences", dailyPhrase: "" },
  { collocation: "Serve a sentence", meaning: "ထောင်ဒဏ် ကျခံသည်", collocation: "Serve a sentence", dailyPhrase: "" },
  { collocation: "Political prisoners", meaning: "နိုင်ငံရေး အကျဉ်းသားများ", collocation: "Political prisoners", dailyPhrase: "" },
  { collocation: "Common criminals", meaning: "သာမန် ရာဇဝတ်သားများ", collocation: "Common criminals", dailyPhrase: "" },
  { collocation: "Acts of terrorism", meaning: "အကြမ်းဖက်မှု လုပ်ရပ်များ", collocation: "Acts of terrorism", dailyPhrase: "" },
  { collocation: "A criminal record", meaning: "ရာဇဝတ်မှု မှတ်တမ်း / ရာဇဝင်", collocation: "A criminal record", dailyPhrase: "" },
  { collocation: "A convicted criminal", meaning: "ပြစ်ဒဏ်ထင်ရှားစီရင်ခံရသော ရာဇဝတ်သား", collocation: "A convicted criminal", dailyPhrase: "" },
  { collocation: "A conviction for robbery", meaning: "ဓားပြတိုက်မှုဖြင့် ပြစ်ဒဏ်ထင်ရှားစီရင်ခံရခြင်း", collocation: "A conviction for robbery", dailyPhrase: "" },
  { collocation: "Fight against crime", meaning: "ရာဇဝတ်မှုကို တိုက်ဖျက်သည်", collocation: "Fight against crime", dailyPhrase: "" },
  { collocation: "Serious crime", meaning: "ပြင်းထန်သော ရာဇဝတ်မှု", collocation: "Serious crime", dailyPhrase: "" },
  { collocation: "Street crime and vehicle crime", meaning: "လမ်းပေါ် ရာဇဝတ်မှုနှင့် မော်တော်ယာဉ်ဆိုင်ရာ ရာဇဝတ်မှုများ", collocation: "Street crime and vehicle crime", dailyPhrase: "" },
  { collocation: "Tackle crime", meaning: "ရာဇဝတ်မှုကို ကိုင်တွယ်ဖြေရှင်းသည်", collocation: "Tackle crime", dailyPhrase: "" },
  { collocation: "Crime rate", meaning: "ရာဇဝတ်မှုနှုန်း", collocation: "Crime rate", dailyPhrase: "" },
  { collocation: "Juvenile crime", meaning: "အရွယ်မရောက်သေးသူများ၏ ရာဇဝတ်မှု", collocation: "Juvenile crime", dailyPhrase: "" },
  { collocation: "Crime wave", meaning: "ရာဇဝတ်မှုများ ရုတ်တရက် တိုးပွားလာခြင်း", collocation: "Crime wave", dailyPhrase: "" },
  { collocation: "Petty crime", meaning: "အသေးစား ရာဇဝတ်မှု", collocation: "Petty crime", dailyPhrase: "" },
  { collocation: "Crime figures", meaning: "ရာဇဝတ်မှု စာရင်းအင်းများ", collocation: "Crime figures", dailyPhrase: "" },
  { collocation: "Staggering increase", meaning: "အံ့ဩစရာကောင်းလောက်အောင် မြင့်တက်လာမှု", collocation: "Staggering increase", dailyPhrase: "" },
  { collocation: "Vehicle theft", meaning: "မော်တော်ယာဉ် ခိုးယူမှု", collocation: "Vehicle theft", dailyPhrase: "" },
  { collocation: "Drug abuse", meaning: "မူးယစ်ဆေးဝါး အလွဲသုံးစားလုပ်မှု", collocation: "Drug abuse", dailyPhrase: "" },
  { collocation: "Mindless vandalism", meaning: "အကြောင်းမဲ့ ဖျက်ဆီးမှုများ", collocation: "Mindless vandalism", dailyPhrase: "" },
  { collocation: "a (news) story breaks", meaning: "သတင်းတစ်ခု ပေါ်ထွက်လာသည်" },
  { collocation: "news comes in", meaning: "သတင်းရောက်ရှိလာသည်" },
  { collocation: "news leaks out", meaning: "သတင်းပေါက်ကြားသွားသည်" },
  { collocation: "hit the headlines", meaning: "သတင်းခေါင်းစီးများတွင် ပါလာသည်" },
  { collocation: "make headlines", meaning: "သတင်းခေါင်းစီးဖန်တီးသည် / ထင်ရှားလာသည်" },
  { collocation: "front-page headline", meaning: "ပထမစာမျက်နှာ ခေါင်းစီးသတင်း" },
  { collocation: "the latest news", meaning: "နောက်ဆုံးရသတင်း" },
  { collocation: "be headline / front-page news", meaning: "သတင်းခေါင်းစီး ဖြစ်လာသည်" },
  { collocation: "item of news", meaning: "သတင်းတစ်ပုဒ်" },
  { collocation: "run a story", meaning: "သတင်းဖော်ပြသည်" },
  { collocation: "flick through the newspaper", meaning: "သတင်းစာကို လှန်လှောဖတ်ရှုသည်" },
  { collocation: "give the go-ahead", meaning: "ခွင့်ပြုချက်ပေးသည်" },
  { collocation: "minister quits", meaning: "ဝန်ကြီး ရာထူးမှနုတ်ထွက်သည်" },
  { collocation: "top job", meaning: "ထိပ်တန်းရာထူး" },
  { collocation: "controversial decision", meaning: "အငြင်းပွားဖွယ် ဆုံးဖြတ်ချက်" },
  { collocation: "peace talks end in failure", meaning: "ငြိမ်းချမ်းရေး ဆွေးနွေးပွဲများ မအောင်မြင်ဘဲ ပြီးဆုံးသွားသည်" },
  { collocation: "break down", meaning: "ပျက်ပြားသွားသည် / အဆင်မပြေဘဲ ရပ်တန့်သွားသည်" },
  { collocation: "anti-smoking campaign", meaning: "ဆေးလိပ်သောက်ခြင်း တိုက်ဖျက်ရေး လှုပ်ရှားမှု" },
  { collocation: "outline plans", meaning: "အစီအစဉ်များကို အကြမ်းဖျင်း ရှင်းပြသည်" },
  { collocation: "launch a campaign", meaning: "လှုပ်ရှားမှုတစ်ခု စတင်သည်" },
  { collocation: "tourist taken captive", meaning: "ခရီးသွားတစ်ဦး ဓားစာခံအဖြစ် ဖမ်းဆီးခံရသည်" },
  { collocation: "seize control of", meaning: "တစ်ခုခုကို ထိန်းချုပ်လိုက်သည်" },
  { collocation: "lose control of", meaning: "တစ်ခုခုအပေါ် ထိန်းချုပ်မှု ဆုံးရှုံးသွားသည်" },
  { collocation: "keep a close watch on", meaning: "အနီးကပ် စောင့်ကြည့်သည်" },
  { collocation: "lightning strikes", meaning: "လျှပ်စီးလက်သည်" },
  { collocation: "no loss of life", meaning: "အသက်ဆုံးရှုံးမှု မရှိခြင်း" },

  { collocation: "war broke out", meaning: "စစ်ပွဲ စတင်ဖြစ်ပွားသည်", dailyPhrase: "" },
  { collocation: "joined the army", meaning: "စစ်တပ်ထဲ ဝင်ရောက်ခဲ့သည်", dailyPhrase: "" },
  { collocation: "war was declared", meaning: "စစ်ကြေညာခဲ့သည်", dailyPhrase: "" },
  { collocation: "go to war", meaning: "စစ်တိုက်ထွက်သည်", dailyPhrase: "" },
  { collocation: "all-out war", meaning: "အလုံးစုံစစ်ပွဲ (အင်အားအပြည့်သုံးစစ်ပွဲ)", dailyPhrase: "" },
  { collocation: "fierce fighting", meaning: "ပြင်းထန်သော တိုက်ပွဲ", dailyPhrase: "" },
  { collocation: "minor incidents", meaning: "အသေးစား ဖြစ်ရပ်များ", dailyPhrase: "" },
  { collocation: "within firing range", meaning: "လက်နက်ဖြင့် ပစ်ခတ်နိုင်သည့် အကွာအဝေးအတွင်း", dailyPhrase: "" },
  { collocation: "opened fire", meaning: "စတင် ပစ်ခတ်သည်", dailyPhrase: "" },
  { collocation: "taken prisoner", meaning: "ဖမ်းဆီးခံရပြီး အကျဉ်းသားဖြစ်သွားသည်", dailyPhrase: "" },
  { collocation: "army went into action", meaning: "စစ်တပ်က စစ်ဆင်ရေး စတင်လုပ်ဆောင်သည်", dailyPhrase: "" },
  { collocation: "decisive battle", meaning: "အဆုံးအဖြတ်ပေးမည့် တိုက်ပွဲ", dailyPhrase: "" },
  { collocation: "battle raged", meaning: "တိုက်ပွဲ ပြင်းထန်စွာ ဖြစ်ပွားနေသည်", dailyPhrase: "" },
  { collocation: "fighting the war", meaning: "စစ်ပွဲတွင် တိုက်ခိုက်နေခြင်း", dailyPhrase: "" },
  { collocation: "peacekeeping forces", meaning: "ငြိမ်းချမ်းရေး ထိန်းသိမ်းရေးတပ်ဖွဲ့များ", dailyPhrase: "" },
  { collocation: "horrors of war", meaning: "စစ်ပွဲ၏ ကြောက်မက်ဖွယ်ကောင်းသော အကျိုးဆက်များ", dailyPhrase: "" },
  { collocation: "avert war", meaning: "စစ်ပွဲမဖြစ်ပွားအောင် တားဆီးသည်", dailyPhrase: "" },
  { collocation: "bring about peace", meaning: "ငြိမ်းချမ်းရေး ဖော်ဆောင်သည်", dailyPhrase: "" },
  { collocation: "negotiate a peace agreement", meaning: "ငြိမ်းချမ်းရေး သဘောတူညီချက်အတွက် ညှိနှိုင်းဆွေးနွေးသည်", dailyPhrase: "" },
  { collocation: "call a truce / ceasefire", meaning: "အပစ်အခတ်ရပ်စဲရန် ကြေညာသည်", dailyPhrase: "" },
  { collocation: "sign a (peace) treaty", meaning: "ငြိမ်းချမ်းရေးစာချုပ် လက်မှတ်ရေးထိုးသည်", dailyPhrase: "" },
  { collocation: "lasting peace", meaning: "ရေရှည်တည်တံ့သော ငြိမ်းချမ်းရေး", dailyPhrase: "" },
  { collocation: "peace activist", meaning: "ငြိမ်းချမ်းရေး လှုပ်ရှားသူ", dailyPhrase: "" },
  { collocation: "keep the peace", meaning: "ငြိမ်းချမ်းရေးကို ထိန်းသိမ်းသည်", dailyPhrase: "" },
  { collocation: "restore order", meaning: "ငြိမ်ဝပ်ပိပြားမှုကို ပြန်လည်ဖော်ဆောင်သည်", dailyPhrase: "" },
  { collocation: "running battle", meaning: "နေရာအနှံ့ ဆက်လက်ဖြစ်ပွားနေသော တိုက်ပွဲ", dailyPhrase: "" },
  { collocation: "put up a heroic fight", meaning: "သူရဲကောင်းဆန်ဆန် ရဲရဲဝံ့ဝံ့ တိုက်ခိုက်ခုခံသည်", dailyPhrase: "" },
  { collocation: "lost the battle", meaning: "တိုက်ပွဲ ရှုံးနိမ့်သွားသည်", dailyPhrase: "" },
  { collocation: "offer resistance", meaning: "ခုခံတွန်းလှန်မှု ပြုလုပ်သည်", dailyPhrase: "" },
  { collocation: "fighting for his life", meaning: "အသက်ရှင်ရေးအတွက် အပြင်းအထန် ရုန်းကန်နေရသည်", dailyPhrase: "" },
  { collocation: "price war", meaning: "ဈေးနှုန်းယှဉ်ပြိုင်မှု", dailyPhrase: "" },
  { collocation: "war on crime", meaning: "ရာဇဝတ်မှု တိုက်ဖျက်ရေး လှုပ်ရှားမှု", dailyPhrase: "" },
  { collocation: "fight crime", meaning: "ရာဇဝတ်မှုကို တိုက်ဖျက်သည်", dailyPhrase: "" },
  { collocation: "fight a war against poverty", meaning: "ဆင်းရဲနွမ်းပါးမှုကို တိုက်ဖျက်သည်", dailyPhrase: "" },
  { collocation: "Climate change", meaning: "ရာသီဥတု ဖောက်ပြန်ပြောင်းလဲမှု" },
{ collocation: "Rising sea levels", meaning: "ပင်လယ်ရေမျက်နှာပြင် မြင့်တက်လာခြင်း" },
{ collocation: "Greenhouse gases", meaning: "ဖန်လုံအိမ်ဓာတ်ငွေ့များ" },
{ collocation: "Ecological balance", meaning: "ဂေဟစနစ် မျှတမှု" },
{ collocation: "Decrease in fish stocks", meaning: "ငါးသယံဇာတ ပမာဏ လျော့နည်းကျဆင်းခြင်း" },
{ collocation: "Tackle pollution", meaning: "လေထု/ပတ်ဝန်းကျင် ညစ်ညမ်းမှုကို ကိုင်တွယ်ဖြေရှင်းသည်" },
{ collocation: "Exhaust fumes", meaning: "မော်တော်ယာဉ် အိတ်ဇောငွေ့များ" },
{ collocation: "Burning of fossil fuels", meaning: "ကျောက်ဖြစ်ရုပ်ကြွင်း လောင်စာများ လောင်ကျွမ်းစေခြင်း" },
{ collocation: "Irreparable damage", meaning: "ပြန်လည်ပြင်ဆင်၍မရနိုင်သော ပျက်စီးဆုံးရှုံးမှု" },
{ collocation: "Seriously depleted", meaning: "အလွန်အမင်း လျော့နည်းခန်းခြောက်သွားသည်" },
{ collocation: "Ozone layer", meaning: "အိုဇုန်းလွှာ" },
{ collocation: "Green politics", meaning: "သဘာဝပတ်ဝန်းကျင် ထိန်းသိမ်းရေး ဦးစားပေး နိုင်ငံရေး/ပေါ်လစီများ" },
{ collocation: "Urgent short-term measures", meaning: "အရေးပေါ် ရေတို လုပ်ဆောင်ချက်များ" },
{ collocation: "Crops fail", meaning: "ကောက်ပဲသီးနှံများ ပျက်စီးဆုံးရှုံးသည်" },
{ collocation: "Devastating famines", meaning: "အလွန်ဆိုးရွားပြင်းထန်သော အငတ်ဘေးကြီးများ" },
{ collocation: "Devastating floods", meaning: "အဖျက်စွမ်းအားကြီးမားသော ရေကြီးရေလျှံမှုများ" },
{ collocation: "Natural disasters", meaning: "သဘာဝဘေးအန္တရာယ်များ" },
{ collocation: "Escaping poverty", meaning: "ဆင်းရဲမွဲတေမှုမှ လွတ်မြောက်ခြင်း" },
{ collocation: "Living below the poverty line", meaning: "ဆင်းရဲမွဲတေမှုမျဉ်းအောက်တွင် နေထိုင်ရခြင်း" },
{ collocation: "Lift them out of poverty", meaning: "သူတို့ကို ဆင်းရဲမွဲတေမှုမှ ကယ်ထုတ်သည်" },
{ collocation: "No simple solution", meaning: "လွယ်ကူရှင်းလင်းသော ဖြေရှင်းချက် မရှိပါ" },
{ collocation: "The widening gulf", meaning: "ပိုမိုကျယ်ပြန့်ကွာဟလာသော ကွာဟချက်" },
{ collocation: "Deprived regions", meaning: "ဖွံ့ဖြိုးတိုးတက်မှု နောက်ကျပြီး ချို့တဲ့နွမ်းပါးသော ဒေသများ" },
{ collocation: "Margins of society", meaning: "လူ့အဖွဲ့အစည်း၏ အစွန်အဖျား ပစ်ပယ်ခံရသူများ" },
{ collocation: "Developing countries", meaning: "ဖွံ့ဖြိုးဆဲနိုင်ငံများ" },
{ collocation: "Sleeping rough", meaning: "အမိုးအကာမရှိဘဲ လမ်းပေါ်တွင် အိပ်စက်ရခြင်း" },
{ collocation: "Street children", meaning: "လမ်းပေါ်နေ ကလေးငယ်များ" },
{ collocation: "Live on the streets", meaning: "လမ်းပေါ်တွင် နေထိုင်စားသောက်ကြသည်" },
{ collocation: "Desperate need", meaning: "အလွန်အမင်း အရေးတကြီး လိုအပ်နေမှု" },
{ collocation: "Breed crime", meaning: "ရာဇဝတ်မှုများ ဖြစ်ပေါ်လာစေရန် ဖန်တီးပေးသည်" },
{ collocation: "Global economy", meaning: "ကမ္ဘာ့စီးပွားရေး" },
{ collocation: "Golden opportunity", meaning: "ရွှေလိုမရှားသော အခွင့်အလမ်းကောင်း" },
{ collocation: "Combat poverty", meaning: "ဆင်းရဲမွဲတေမှုကို တိုက်ဖျက်သည်" },
{ collocation: "Eradicate poverty", meaning: "ဆင်းရဲမွဲတေမှုကို အမြစ်ပြတ် တိုက်ဖျက်သည်" },
{ collocation: "Alleviate poverty", meaning: "ဆင်းရဲမွဲတေမှု/ဒုက္ခကို သက်သာစေရန် လျှော့ချပေးသည်" },
{ collocation: "Seek political asylum", meaning: "နိုင်ငံရေး ခိုလှုံခွင့် တောင်းခံသည်" },
{ collocation: "Asylum seekers", meaning: "နိုင်ငံရေး ခိုလှုံခွင့် တောင်းခံသူများ" },
{ collocation: "Economic migrants", meaning: "စီးပွားရေး အကြောင်းပြချက်ဖြင့် အလုပ်လုပ်ကိုင်ရန် ပြောင်းရွှေ့အခြေချသူများ" },
{ collocation: "Took to the streets", meaning: "လမ်းပေါ်ထွက်၍ ဆန္ဒပြကြသည်" },
{ collocation: "Debt repayments", meaning: "အကြွေး ပြန်လည်ပေးဆပ်မှုများ" },
{ collocation: "Earthquake hit", meaning: "ငလျင်လှုပ်ခတ်ခံရသည်" },
{ collocation: "Death toll", meaning: "သေဆုံးသူ ဦးရေ" },
{ collocation: "Sexual exploitation of children", meaning: "ကလေးသူငယ်များအပေါ် လိင်ပိုင်းဆိုင်ရာ အမြတ်ထုတ် စော်ကားမှု" },
{ collocation: "World-wide problem", meaning: "ကမ္ဘာတစ်ဝန်း ရင်ဆိုင်နေရသော ပြဿနာ" },
{ collocation: "Child labour", meaning: "ကလေးလုပ်သား အသုံးပြုမှု" },
{ collocation: "Tackling marine pollution", meaning: "ပင်လယ်ရေထု ညစ်ညမ်းမှုကို ကိုင်တွယ်ဖြေရှင်းခြင်း" },
  { collocation: "Spend time", meaning: "အချိန်ကုန်ဆုံးသည် / အချိန်ပေးသည်" },
{ collocation: "Waste time", meaning: "အချိန်ဖြုန်းသည်" },
{ collocation: "Save time", meaning: "အချိန်သက်သာစေသည်" },
{ collocation: "Tell someone the time", meaning: "အချိန်ပြောပြသည်" },
{ collocation: "Free / spare time", meaning: "အားလပ်ချိန်" },
{ collocation: "Have time to", meaning: "လုပ်ဖို့ အချိန်ရှိသည်" },
{ collocation: "Make time for", meaning: "အချိန်ရအောင် ဖန်တီးပေးသည်" },
{ collocation: "Kill time", meaning: "အချိန်ဖြုန်းသည် (စောင့်ဆိုင်းနေစဉ်)" },
{ collocation: "Take your time", meaning: "အေးအေးဆေးဆေး လုပ်သည်" },
{ collocation: "Bang / dead / right on time", meaning: "အချိန်ကွက်တိ ရောက်လာသည်" },
{ collocation: "Had a good / great time", meaning: "ပျော်ရွှင်စရာကောင်းသော အချိန်လေး ပိုင်ဆိုင်ခဲ့သည်" },
{ collocation: "Had the time of her life", meaning: "သူ့ဘဝမှာ အပျော်ဆုံး အချိန်ကာလကို ပိုင်ဆိုင်ခဲ့သည်" },
{ collocation: "Time goes by / time passes", meaning: "အချိန်တွေ ကုန်လွန်လာသည်နှင့်အမျှ" },
{ collocation: "Ran out of time", meaning: "အချိန်ကုန်သွားသည်" },
{ collocation: "Big time", meaning: "အကြီးအကျယ် (informal: extremely)" },
{ collocation: "The past few weeks", meaning: "လွန်ခဲ့တဲ့ ရက်သတ္တပတ် အနည်းငယ်" },
{ collocation: "Early 21st century", meaning: "၂၁ ရာစု အစောပိုင်း" },
{ collocation: "Prehistoric times", meaning: "သမိုင်းမတင်မီ ခေတ်ကာလ" },
{ collocation: "Recent past", meaning: "မကြာသေးမီက အတိတ်ကာလ" },
{ collocation: "Last-minute things", meaning: "နောက်ဆုံးအချိန်ရောက်မှ လုပ်ရမည့် အရာများ" },
{ collocation: "Set their alarms", meaning: "နှိုးစက်ပေးထားသည်" },
{ collocation: "Alarm goes off", meaning: "နှိုးစက်မြည်လာသည်" },
{ collocation: "From dawn till dusk", meaning: "မိုးလင်းကနေ မိုးချုပ်တဲ့အထိ" },
{ collocation: "The small hours", meaning: "သန်းခေါင်ကျော် မိုးလင်းခါနီးအချိန် (မနက် ၂ နာရီ၊ ၃ နာရီ ဝန်းကျင်)" },
{ collocation: "Ungodly hours", meaning: "လူသူမအိပ်သေးတဲ့ အချိန် / အလွန်စောလွန်း၊ နောက်ကျလွန်းသော အချိန်" },
{ collocation: "Taking them ages", meaning: "အချိန်အကြာကြီး ယူနေရသည်" },
{ collocation: "Worth their while", meaning: "အချိန်ပေးရကျိုးနပ်သည်" },
{ collocation: "Have a great future ahead of them", meaning: "ကောင်းမွန်တဲ့ အနာဂတ် စောင့်ကြိုနေသည်" },
{ collocation: "In the not too distant future", meaning: "မဝေးတော့တဲ့ အနာဂတ်ကာလမှာ" },
{ collocation: "What the future holds", meaning: "အနာဂတ်မှာ ဘာတွေဖြစ်လာမလဲဆိုတာ" },
  { collocation: "Eerie silence", meaning: "ကျောချမ်းဖွယ် တိတ်ဆိတ်မှု" },
{ collocation: "Rumble of thunder", meaning: "မိုးခြိမ်းသံ" },
{ collocation: "Wind was whistling", meaning: "လေတိုးသံ တဝီဝီ မြည်နေသည်" },
{ collocation: "Waves crashing", meaning: "လှိုင်းရိုက်ခတ်သံ" },
{ collocation: "Babbling stream", meaning: "စမ်းချောင်းလေးက တသွင်သွင် စီးဆင်းသံ" },
{ collocation: "Birds were singing", meaning: "ငှက်ကလေးများ တေးဆိုနေကြသည်" },
{ collocation: "Patter of rain", meaning: "မိုးပေါက်လေးတွေ တဖျောက်ဖျောက် ကျသံ" },
{ collocation: "Broke the silence", meaning: "တိတ်ဆိတ်ငြိမ်သက်မှုကို ဖြိုခွင်းလိုက်သည်" },
{ collocation: "Two shots rang out", meaning: "သေနတ်သံ နှစ်ချက် ထွက်ပေါ်လာသည်" },
{ collocation: "Piercing cry", meaning: "စူးရှကျယ်လောင်သော အော်သံ" },
{ collocation: "Deafening / ear-splitting sound / noise", meaning: "နားကွဲမတတ် ဆူညံသံ" },
{ collocation: "Excessive noise", meaning: "လွန်ကဲလွန်းသော ဆူညံသံ" },
{ collocation: "Background noise", meaning: "ပတ်ဝန်းကျင်မှ နောက်ခံဆူညံသံ" },
{ collocation: "Muffled sound", meaning: "အသံတိုးတိုး မသဲမကွဲ အသံ" },
{ collocation: "Shrill voice", meaning: "စူးရှရှ အသံ" },
{ collocation: "Raucous laughter", meaning: "ကျယ်လောင်ကြမ်းတမ်းသော ရယ်သံ" },
{ collocation: "Dull thud", meaning: "အရာဝတ္ထု ပြုတ်ကျသည့် အသံအုပ်အုပ်" },
{ collocation: "Grating noise", meaning: "နားကလောစရာ ပွတ်တိုက်သံ" },
{ collocation: "Loud / almighty bang", meaning: "ကျယ်လောင်သော ပေါက်ကွဲသံကြီး" },
{ collocation: "Roar of the traffic", meaning: "လမ်းပေါ်က ယာဉ်သွားလာမှု ဆူညံသံ" },
{ collocation: "Music blaring out", meaning: "သီချင်းသံ ကျယ်လောင်စွာ ထွက်ပေါ်နေသည်" },
{ collocation: "Machines hummed / whirred", meaning: "စက်ပစ္စည်းများ တဂျီဂျီ လည်ပတ်နေသည်" },
{ collocation: "Give a sigh", meaning: "သက်ပြင်းချသည်" },
{ collocation: "Give a laugh", meaning: "ရယ်မောသည်" },
{ collocation: "Give a loud cry", meaning: "အကျယ်ကြီး အော်ဟစ်သည်" },
{ collocation: "Give a cry of pain / surprise / alarm", meaning: "နာကျင်/အံ့ဩ/လန့်သွားလို့ အော်သည်" },
{ collocation: "Give a gasp", meaning: "အသက်ရှူသံ ပြင်းပြင်းရှိုက်သည်" },
{ collocation: "Give a groan", meaning: "ညည်းညူသံ ပြုသည်" },
{ collocation: "Make a scratching sound", meaning: "တဂျစ်ဂျစ် ခြစ်သံပြုလုပ်သည်" },
{ collocation: "Make a clicking sound", meaning: "တကလစ် ကလစ် အသံပြုလုပ်သည်" },
{ collocation: "Make a rustling sound", meaning: "သစ်ရွက်/စက္ကူ တရှဲရှဲ မြည်သံပြုလုပ်သည်" },
{ collocation: "Make a crackling sound", meaning: "တဖျောက်ဖျောက် မြည်သံပြုလုပ်သည်" },
  { collocation: "A considerable / long / short distance from", meaning: "မှ အဝေးကြီး/ အတန်အသင့်ဝေးသော/ အနီးလေး" },
{ collocation: "Within commuting / walking distance", meaning: "လမ်းလျှောက်သွားလို့ရသော / ရုံးသွားရုံးပြန် လုပ်လို့ရသော အကွာအဝေး" },
{ collocation: "Cover / travel (a distance of) x kilometres", meaning: "ကီလိုမီတာ (x) ခန့် ခရီးသွားရောက်သည်" },
{ collocation: "Far-off / far-flung places", meaning: "အလွန်ဝေးလံသော နေရာဒေသများ" },
{ collocation: "At close range", meaning: "အနီးကပ်၊ အနီးအနားတွင်" },
{ collocation: "Neighbouring town / country / area", meaning: "အိမ်နီးချင်း မြို့/နိုင်ငံ/နယ်မြေ" },
{ collocation: "Low prices / low wages / low levels", meaning: "ဈေးနှုန်းနိမ့်/ လုပ်ခလစာနိမ့်/ အဆင့်နိမ့်" },
{ collocation: "Small quantities / small numbers / small amounts / small increase", meaning: "ပမာဏအနည်းငယ်/ အရေအတွက်အနည်းငယ်/ တိုးလာမှုအနည်းငယ်" },
{ collocation: "Large quantities / large numbers / large amounts / large increase", meaning: "ပမာဏအများကြီး/ အရေအတွက်အများကြီး/ တိုးလာမှုအများကြီး" },
{ collocation: "On a large scale", meaning: "စကေးကြီးကြီးဖြင့် / အတိုင်းအတာကြီးမားစွာဖြင့်" },
{ collocation: "On a small scale", meaning: "စကေးသေးသေးဖြင့် / အတိုင်းအတာငယ်ငယ်ဖြင့်" },
{ collocation: "Large-scale map", meaning: "အသေးစိတ်အချက်အလက်ပါသော ကြီးမားသည့်မြေပုံ" },
{ collocation: "Little brother", meaning: "ညီငယ် (အသက်ငယ်သော မောင်)" },
{ collocation: "A little problem", meaning: "ပြဿနာငယ်လေး" },
{ collocation: "Little things", meaning: "အရေးမကြီးသော ကိစ္စလေးများ" },
{ collocation: "Make small talk", meaning: "အရေးမကြီးသော အထွေထွေ ပေါ့ပေါ့ပါးပါး စကားစမြည်ပြောသည်" },
{ collocation: "Fat books", meaning: "စာမျက်နှာထူပြီး စာအုပ်ထူကြီးများ" },
{ collocation: "Slim books", meaning: "စာအုပ်ပါးများ" },
{ collocation: "Plump people", meaning: "ကိုယ်လုံးကိုယ်ထည် ဖတောင်းဆန်ဆန် သန့်သန့်လေး ဝေဝေဝါးဝါး ရှိသူများ" },
{ collocation: "Skinny / painfully thin", meaning: "အရိုးပေါ်အရေတင် အလွန်အမင်း ပိန်ပါးလွန်းသူများ" },
{ collocation: "A great deal of time / money / energy / enthusiasm", meaning: "အချိန်/ငွေကြေး/စွမ်းအင်/စိတ်အားထက်သန်မှု အများအပြား" },
{ collocation: "Major / minor difference", meaning: "အဓိကကျသော/ အရေးမကြီးလှသော ကွာခြားချက်" },
{ collocation: "Major / minor change", meaning: "အဓိကကျသော/ အရေးမကြီးလှသော ပြောင်းလဲမှု" },
{ collocation: "Major / minor effect", meaning: "အဓိကကျသော/ အရေးမကြီးလှသော သက်ရောက်မှု" },
{ collocation: "Major / minor difficulty", meaning: "အဓိကကျသော/ အရေးမကြီးလှသော အခက်အခဲ" },
{ collocation: "Major / minor point", meaning: "အဓိကအချက် / အရေးမကြီးသော အချက်" },
{ collocation: "Major / minor issues", meaning: "အဓိကပြဿနာ / အရေးမကြီးသော ပြဿနာများ" },
{ collocation: "Major / minor factor", meaning: "အဓိကအကြောင်းရင်း / အရေးမကြီးသော အကြောင်းရင်း" },
{ collocation: "Tall people / trees / tall buildings", meaning: "အရပ်ရှည်သောလူများ/ သစ်ပင်ရှည်ကြီးများ/ အဆောက်အအုံမြင့်ကြီးများ" },
{ collocation: "High mountains / prices / interest rates / heels / high tide", meaning: "တောင်ထိပ်မြင့်ကြီးများ/ ဈေးနှုန်းကြီးမြင့်မှုများ/ အတိုးနှုန်းမြင့်မားမှုများ/ ဖိနပ်ဒေါက်မြင့်များ/ ဒီရေတက်ခြင်း" },
  { collocation: "Colour goes well with", meaning: "အရောင်နှင့် လိုက်ဖက်သည်" },
{ collocation: "Colours clash", meaning: "အရောင်များ မလိုက်ဖက်ဘဲ ငြိနေသည်" },
{ collocation: "Bright colours", meaning: "တောက်ပသော အရောင်များ" },
{ collocation: "Subdued colours", meaning: "အရောင်မှိန်မှိန် / သိမ်မွေ့ငြိမ်သက်သော အရောင်များ" },
{ collocation: "A touch of colour", meaning: "အရောင်အသွေး အနည်းငယ် ထပ်ထည့်ခြင်း" },
{ collocation: "A ray of sunlight", meaning: "နေရောင်ခြည် တန်း" },
{ collocation: "The glare of the sun", meaning: "ပြင်းထန်လွန်းသော နေရောင်ခြည် အရောင်စူးစူး" },
{ collocation: "Candle flickered", meaning: "ဖယောင်းတိုင်မီး တယိမ်းယိမ်း တုန်ခါနေသည်" },
{ collocation: "Powerful beam of light", meaning: "အားကောင်းသော မီးရောင်တန်း" },
{ collocation: "Pitch dark", meaning: "မှောင်မဲနေသော (ကန်းကန်းစပ်စပ် မှောင်နေခြင်း)" },
{ collocation: "Faint glow of dawn", meaning: "မိုးလင်းခါနီး အားပျော့ပျော့ အလင်းရောင်" },
{ collocation: "Tinged with gold", meaning: "ရွှေရောင်သန်းနေသော" },
{ collocation: "Stars twinkled", meaning: "ကြယ်လေးများ တလက်လက် တောက်ပနေသည်" },
{ collocation: "Pinpoint of light", meaning: "အလင်းစက်ကလေး တစ်စက်" },
{ collocation: "A grey area", meaning: "အတိအကျ မသတ်မှတ်ရသေးသော ဧရိယာ / မရေရာသော အခြေအနေ" },
{ collocation: "Added colour to", meaning: "စိတ်ဝင်စားစရာ/ အသက်ဝင်စေသော အရောင်အသွေး ထည့်သွင်းပေးသည်" },
{ collocation: "Green issues", meaning: "သဘာဝပတ်ဝန်းကျင်ဆိုင်ရာ ကိစ္စရပ်များ" },
{ collocation: "Blacken his name", meaning: "ဂုဏ်သိက္ခာ ညှိုးနွမ်းစေသည် / အမည်ဖျက်သည်" },
{ collocation: "Shed / throw some light on", meaning: "ရှင်းလင်းချက်ပေးသည် / အလင်းပြေစေသည် (IELTS writing 2 အတွက် အသုံးဝင်)" },
{ collocation: "Cast a shadow over", meaning: "ပျော်ရွှင်စရာကောင်းမှုကို မှေးမှိန်သွားစေသည် / မပျော်မရွှင် ဖြစ်စေသည်" },
{ collocation: "Under the shadow of", meaning: "အရိပ်မိုးခံထားရသည် / အာရုံစိုက်မှု နည်းပါးသွားစေသည်" },
{ collocation: "Dry hair", meaning: "ခြောက်သွေ့သော ဆံပင်" },
{ collocation: "Greasy hair", meaning: "အဆီပြန်သော ဆံပင်" },
{ collocation: "Dry skin", meaning: "ခြောက်သွေ့သော အသားအရေ" },
{ collocation: "Oily skin", meaning: "အဆီပြန်သော အသားအရေ" },
{ collocation: "Smooth skin / surface / complexion", meaning: "ချောမွေ့သော အသားအရေ / မျက်နှာပြင်" },
{ collocation: "Rough skin / surface / complexion", meaning: "ကြမ်းတမ်းသော အသားအရေ / မျက်နှာပြင်" },
{ collocation: "Smooth water / sea", meaning: "ငြိမ်သက်သော ပင်လယ်ရေပြင်" },
{ collocation: "Choppy or rough water / sea", meaning: "လှိုင်းထန်သော ပင်လယ်ရေပြင်" },
{ collocation: "Smooth road / flight", meaning: "ချောမွေ့သော လမ်း / လေယာဉ်ခရီးစဉ်" },
{ collocation: "Bumpy road / flight", meaning: "ချိုင့်ခွက်များသော လမ်း / လေယာဉ်ခရီးစဉ်" },
{ collocation: "Soft pillow / bed / ground", meaning: "နူးညံ့အိစက်သော ခေါင်းအုံး / အိပ်ရာ / မြေပြင်" },
{ collocation: "Hard or firm pillow / bed / ground", meaning: "တင်းမာသော ခေါင်းအုံး / အိပ်ရာ / မြေပြင်" },
{ collocation: "Tender meat", meaning: "နူးညံ့အိစက်သော အသား" },
{ collocation: "Tough meat", meaning: "မာကျောပြီး ဝါးရခက်သော အသား" },
{ collocation: "Sharp pencil / knife", meaning: "ချွန်ထက်သော ခဲတံ / ဓား" },
{ collocation: "Blunt pencil / knife", meaning: "တုံးတိတိဖြစ်နေသော ခဲတံ / ဓား" },
{ collocation: "Ice melts", meaning: "ရေခဲ အရည်ပျော်သည်" },
{ collocation: "Snow melts / snow thaws", meaning: "နှင်းများ အရည်ပျော်ကျသည်" },
{ collocation: "Fruit goes soft", meaning: "အသီး ပျော့သွားသည်" },
{ collocation: "Bread goes hard", meaning: "ပေါင်မုန့် ခြောက်ပြီး မာသွားသည်" },
{ collocation: "A voice softens or hardens", meaning: "အသံ ပျော့ပျောင်းလာသည် သို့မဟုတ် မာကျောလာသည်" },
{ collocation: "An attitude softens or hardens", meaning: "သဘောထား ပျော့ပျောင်းလာသည် သို့မဟုတ် တင်းမာလာသည်" },
{ collocation: "Matt finish / matt paint", meaning: "အရောင်မတောက်ဘဲ မှိုင်းသော အပြီးသတ်/သုတ်ဆေး" },
{ collocation: "Gloss finish / gloss paint", meaning: "ပြောင်လက်တောက်ပသော အပြီးသတ်/သုတ်ဆေး" },
{ collocation: "Smooth, creamy texture", meaning: "ချောမွေ့ပြီး ခရင်မ်ကဲ့သို့ နူးညံ့သော အထိအတွေ့" },
{ collocation: "Finely chopped", meaning: "သေးသေးနုပ်နုပ် လှီးဖြတ်ထားသော" },
{ collocation: "Coarsely chopped", meaning: "အတုံးကြီးကြီး တုံးထားသော" },
{ collocation: "Coarse grain sea salt", meaning: "အစေ့အဆန်ကြီးသော ပင်လယ်ဆား" },
{ collocation: "Fine grains", meaning: "သေးငယ်နုညံ့သော အစေ့အဆန်များ" },
{ collocation: "Crushed garlic", meaning: "ကြေညက်အောင် ထောင်းထားသော ကြက်သွန်ဖြူ" },
{ collocation: "Glossy hair", meaning: "ပြောင်လက်တောက်ပသော ဆံပင်" },
{ collocation: "Greasy hands", meaning: "အဆီပေနေသော လက်များ" },
{ collocation: "Sticky fingers", meaning: "စေးကပ်နေသော လက်ချောင်းများ" },
{ collocation: "Things go smoothly", meaning: "အရာရာ အဆင်ပြေချောမွေ့စွာ ပြီးမြောက်သွားသည်" },
{ collocation: "Has a sharp tongue", meaning: "စကားလုံး ရင့်သီးကြမ်းတမ်းစွာ ပြောတတ်သည်" },
{ collocation: "In a sticky situation", meaning: "ခက်ခဲကျပ်တည်းသော အခြေအနေတွင် ရှိနေသည်" },
{ collocation: "Coarse jokes", meaning: "ရိုင်းစိုင်းကြမ်းတမ်းသော ဟာသများ" },
{ collocation: "Velvety sky", meaning: "ကတ္တီပါသားကဲ့သို့ နူးညံ့နက်မှောင်သော ညကောင်းကင်ယံ" },
{ collocation: "Fragrant perfume", meaning: "မွှေးကြိုင်သော ရေမွှေး" },
{ collocation: "Distinctive aroma", meaning: "ထူးခြားကောင်းမွန်သော ရနံ့" },
{ collocation: "Smell of fresh coffee wafting", meaning: "ကော်ဖီရနံ့သင်းပျံ့ လွင့်ပျံ့လာခြင်း" },
{ collocation: "Acrid smoke", meaning: "လည်ချောင်းစပ်စေသော အစပ်ရနံ့ / အခိုးအငွေ့" },
{ collocation: "Octopus is an acquired taste", meaning: "ပင်လယ်စာ (ရေဘဝဲ) စားသုံးမှုကို စားရင်းစားရင်းမှ အကျွမ်းတဝင်ဖြစ်လာခြင်း" },
{ collocation: "Subtle flavour", meaning: "သိမ်မွေ့နုညံ့သော အရသာ" },
{ collocation: "Fresh scent of herbs", meaning: " மூலေး (ឱសថပင်/ဟင်းခတ်အမွှေးအကြိုင်) တို့၏ လတ်ဆတ်သော ရနံ့" },
{ collocation: "Bitter coffee", meaning: "ခါးသောကော်ဖီ" },
{ collocation: "Gone sour", meaning: "ချဉ်သွားသော / ပုပ်သွားသော" },
{ collocation: "Acrid smoke and noxious fumes", meaning: "လည်ချောင်းစပ်စေသော မီးခိုးနှင့် အဆိပ်အတောက်ဖြစ်စေသော အခိုးအငွေ့များ" },
{ collocation: "Foul-smelling chemical factory", meaning: "အနံ့ဆိုးထွက်သော ဓာတုဗေဒစက်ရုံ" },
{ collocation: "Body odour", meaning: "ကိုယ်ချွေးနံ့" },
{ collocation: "Strong smell", meaning: "ပြင်းထန်သော အနံ့" },
{ collocation: "Have a taste", meaning: "အရသာခံစားကြည့်သည်" },
{ collocation: "Smells off", meaning: "အနံ့ဆိုးထွက်နေသည် / ပုပ်စပြုနေသည်" },
{ collocation: "Overpowering stink", meaning: "လှိုင်လှိုင်ထွက်နေသော အနံ့ဆိုးကြီး" },
{ collocation: "Gives off a smell", meaning: "အနံ့ ထွက်ပေါ်လာစေသည်" },
{ collocation: "Revolving stench", meaning: "အလွန်အမင်း ရွံစရာကောင်းသော အနံ့ဆိုး" },
{ collocation: "Detect a whiff of perfume", meaning: "ရေမွှေးရနံ့ သင်းသင်းလေးကို ရလိုက်သည်" },
{ collocation: "Left a bad / unpleasant taste in our mouths", meaning: "ဆိုးရွားသော အမှတ်တရ / အကျိုးဆက်ကို ချန်ရစ်ခဲ့သည်" },
{ collocation: "Tasted freedom", meaning: "လွတ်လပ်မှုကို ခံစားရသည်" },
{ collocation: "Developed a taste for", meaning: "ကြိုက်နှစ်သက်လာသည် / အလေ့အထဖြစ်လာသည်" },
{ collocation: "Smelt danger", meaning: "အန္တရာယ် ရှိမှန်း ရိပ်မိသည်" },
{ collocation: "Got the flavour of", meaning: "အဓိပ္ပာယ်ကို သဘောပေါက် နားလည်လာသည်" },
{ collocation: "Odd / even numbers", meaning: "စုံနံပါတ် / မစုံနံပါတ်များ" },
{ collocation: "A decline / drop in the number of", meaning: "အရေအတွက် ကျဆင်းသွားခြင်း" },
{ collocation: "An increase / rise in the number of", meaning: "အရေအတွက် တိုးလာခြင်း" },
{ collocation: "Come to a total of", meaning: "စုစုပေါင်း ပမာဏသို့ ရောက်ရှိသည်" },
{ collocation: "Birth rate rises / falls", meaning: "မွေးဖွားနှုန်း မြင့်တက်သည် / ကျဆင်းသည်" },
{ collocation: "A unit of currency / measurement", meaning: "ငွေကြေး ယူနစ် / တိုင်းတာခြင်း ယူနစ်" },
{ collocation: "Widespread interest / support / damage / poverty", meaning: "ကျယ်ကျယ်ပြန့်ပြန့် စိတ်ဝင်စားမှု / ထောက်ပံ့မှု / ထိခိုက်ပျက်စီးမှု / ဆင်းရဲမွဲတေမှု" },
{ collocation: "Rare disease / rare species / rare coins", meaning: "ရှားပါးရောဂါ / ရှားပါးမျိုးစိတ်များ / ရှားပါးဒင်္ဂါးပြားများ" },
{ collocation: "Keep asking / interrupting / hitting", meaning: "အဆက်မပြတ် မေးနေ/နှောင့်ယှက်နေ/ရိုက်နေသည်" },
{ collocation: "Constant interruptions", meaning: "အဆက်မပြတ် အနှောင့်အယှက်ဖြစ်မှုများ" },
{ collocation: "Continual complaining", meaning: "ခဏခဏ ငြီးတွားညည်းညူနေခြင်း" },
{ collocation: "Profits rose sharply / steeply", meaning: "အမြတ်အစွန်းများ ရုတ်တရက် မြင့်တက်လာသည်" },
{ collocation: "Fell sharply / steeply", meaning: "ရုတ်တရက် ထိုးဆင်းကျသွားသည်" },
{ collocation: "Increased steadily / gradually", meaning: "တစ်စိုက်မတ်မတ် / တဖြည်းဖြည်း တိုးတက်လာသည်" },
{ collocation: "Remained constant / stable", meaning: "မပြောင်းလဲဘဲ တည်ငြိမ်နေသည်" },
{ collocation: "Fast car / train / lane / computer / pace", meaning: "မြန်ဆန်သော ကား / ရထား / လမ်းကြော / ကွန်ပျူတာ / အရှိန်နှုန်း" },
{ collocation: "Quick look / glance / answer / decision / shower / lunch", meaning: "အမြန်ကြည့်ခြင်း / အဖြေ / ဆုံးဖြတ်ချက် / ရေချိုးခြင်း / နေ့လယ်စာ" },
{ collocation: "Rapid growth / decline / change / progress / increase / movement", meaning: "လျင်မြန်သော တိုးတက်မှု / ကျဆင်းမှု / ပြောင်းလဲမှု / ရွေ့လျားမှု" },
{ collocation: "Speedy recovery / conclusion / response / access", meaning: "မြန်ဆန်သော ပြန်လည်သက်သာလာမှု / နိဂုံးချုပ်မှု / တုံ့ပြန်မှု / ဝင်ရောက်အသုံးပြုနိုင်မှု" },
{ collocation: "Swift action / response / reaction / recovery", meaning: "သွက်လက်မြန်ဆန်သော လုပ်ဆောင်ချက် / တုံ့ပြန်မှု / ပြန်လည်သက်သာမှု" },
{ collocation: "Prompt payment / reply / response", meaning: "အချိန်မီ ငွေပေးချေမှု / အကြောင်းပြန်ကြားမှု" },
{ collocation: "Brisk walk / pace / business / efficiency", meaning: "သွက်လက်မြန်ဆန်သော လမ်းလျှောက်ခြင်း / အရှိန် / လုပ်ငန်းလည်ပတ်မှု / စွမ်းဆောင်ရည်" },
{ collocation: "Hasty decision / exit / conclusion / words", meaning: "အလောတကြီး ဆုံးဖြတ်ချက် / ထွက်ခွာခြင်း / ကောက်ချက်ချခြင်း / စကားလုံးများ" },
{ collocation: "Top speed", meaning: "အမြင့်ဆုံး အမြန်နှုန်း" },
{ collocation: "At breakneck speed", meaning: "အလွန်အမင်း အန္တရာယ်များလောက်အောင် မြန်သောအရှိန်ဖြင့်" },
{ collocation: "In slow motion", meaning: "အနှေးပြကွက်ဖြင့်" },
{ collocation: "Slow-moving traffic", meaning: "တရွေ့ရွေ့နှင့် နှေးကွေးစွာ သွားနေရသော ယာဉ်ကြောပိတ်ဆို့မှု" },
{ collocation: "Slowed to a crawl", meaning: "တရွေ့ရွေ့ နှေးကွေးသွားသည်" },
{ collocation: "Came to a standstill", meaning: "လုံးဝ ရပ်တန့်သွားသည်" },
{ collocation: "In an unhurried manner", meaning: "အေးအေးဆေးဆေး မ慌မလော ပုံစံဖြင့်" },
{ collocation: "Leisurely breakfast", meaning: "အေးအေးဆေးဆေး စားသုံးရသော နံနက်စာ" },
{ collocation: "Painfully slow", meaning: "စိတ်မရှည်ချင်စရာကောင်းလောက်အောင် နှေးကွေးသော" },
{ collocation: "Gathered / picked up speed", meaning: "အရှိန်မြှင့်လာသည် / အရှိန်ရလာသည်" },
{ collocation: "Took a shortcut", meaning: "ဖြတ်လမ်းမှ သွားသည်" },
{ collocation: "Make / take a detour", meaning: "လမ်းလွှဲမှ ကွေ့ပတ်သွားသည်" },
{ collocation: "Lost my balance", meaning: "ဟန်ချက်ပျက်သွားသည်" },
{ collocation: "Lost my footing", meaning: "ခြေချော်သွားသည်" },
{ collocation: "Steer the conversation away from", meaning: "စကားလမ်းကြောင်း လွှဲပြောင်းပစ်သည်" },
{ collocation: "Took a few steps", meaning: "ခြေလှမ်း အနည်းငယ် လှမ်းလိုက်သည်" },
{ collocation: "Turned my bike upside down", meaning: "စက်ဘီးကို ဇောက်ထိုးမှောက်ခုံ လှန်လိုက်သည်" },
{ collocation: "Went astray", meaning: "လမ်းလွဲသွားသည် / ပျောက်ဆုံးသွားသည်" },
{ collocation: "Made a few adjustments to", meaning: "အနည်းငယ် ပြုပြင်ညှိနှိုင်းမှုများ ပြုလုပ်ခဲ့သည်" },
{ collocation: "Make a slight alteration to", meaning: "အနည်းငယ် ပြောင်းလဲပြင်ဆင်မှု ပြုလုပ်သည်" },
{ collocation: "Made a few modifications to", meaning: "ပိုမိုကောင်းမွန်စေရန် အနည်းငယ် ပြုပြင်မွမ်းမံမှုများ ပြုလုပ်ခဲ့သည်" },
{ collocation: "Adopt a new approach", meaning: "ချဉ်းကပ်ပုံ/နည်းလမ်း အသစ်တစ်ခုကို ကျင့်သုံးသည်" },
{ collocation: "Have some of my clothes altered", meaning: "အဝတ်အစားများကို ပြန်လည်ပြင်ဆင် ချုပ်လုပ်ခိုင်းသည်" },
{ collocation: "Break a habit", meaning: "အကျင့်ဆိုးတစ်ခုကို ဖျောက်ဖျက်သည်" },
{ collocation: "Kick the habit", meaning: "စွဲနေသော အကျင့်ဆိုးကို ဖြတ်ပစ်သည် (informal)" },
{ collocation: "Revolutionised the way", meaning: "လုပ်ဆောင်ပုံ နည်းလမ်းကို တစ်ခေတ်ဆန်းသစ် ပြောင်းလဲပစ်ခဲ့သည်" },
{ collocation: "Converted to Christianity", meaning: "ခရစ်ယာန်ဘာသာသို့ ကူးပြောင်းကိုးကွယ်ခဲ့သည်" },
{ collocation: "Transform the way", meaning: "ပုံစံကို လုံးဝ ပြောင်းလဲပစ်သည်" },
{ collocation: "Change places / seats", meaning: "နေရာချင်း လဲလှယ်သည်" },
{ collocation: "Change jobs / schools / doctors", meaning: "အလုပ် / ကျောင်း / ဆရာဝန် ပြောင်းသည်" },
{ collocation: "Move house", meaning: "အိမ်ပြောင်းသည်" },
{ collocation: "Change your mind", meaning: "စိတ်ပြောင်းသွားသည်" },
{ collocation: "Change the subject", meaning: "စကားလမ်းကြောင်း ပြောင်းသည်" },
{ collocation: "Change the beds", meaning: "အိပ်ရာခင်းများ လဲလှယ်သည်" },
{ collocation: "Change the baby", meaning: "ကလေး အနှီးလဲပေးသည်" },
{ collocation: "Change your clothes", meaning: "အဝတ်အစား လဲလှယ်သည်" },
{ collocation: "Exchange money / addresses / ideas", meaning: "ငွေလဲလှယ်သည် / လိပ်စာချင်း ဖလှယ်သည် / အတွေးအမြင်ချင်း ဖလှယ်သည်" },
{ collocation: "Become available", meaning: "ရရှိနိုင်လာသည်" },
{ collocation: "Become successful", meaning: "အောင်မြင်လာသည်" },
{ collocation: "Standard of living is rising steadily / improving", meaning: "လူနေမှု အဆင့်အတန်း တစ်စိုက်မတ်မတ် မြင့်တက်တိုးတက်လာသည်" },
{ collocation: "Big improvement in your performance", meaning: "စွမ်းဆောင်ရည် သိသိသာသာ တိုးတက်ကောင်းမွန်လာခြင်း" },
{ collocation: "Problems arose", meaning: "ပြဿနာများ ပေါ်ပေါက်လာခဲ့သည်" },
{ collocation: "Prices rise / profits rise / the sun rises", meaning: "ဈေးနှုန်းတက်သည် / အမြတ်တက်သည် / နေထွက်သည်" },
{ collocation: "Raise your hand / taxes / a question", meaning: "လက်မြှောက်သည် / အခွန်တိုးကောက်သည် / မေးခွန်းထုတ်သည်" },
{ collocation: "Make a speech", meaning: "မိန့်ခွန်းပြောကြားသည်" },
{ collocation: "Get to the point", meaning: "လိုရင်းတိုရှင်း ပြောသည်" },
{ collocation: "Tell a lot of stories", meaning: "ပုံပြင်/အကြောင်းအရာ များစွာ ပြောပြသည်" },
{ collocation: "Crack any jokes", meaning: "ဟာသပြောသည်" },
{ collocation: "Gave him my word", meaning: "သူ့ကို ကတိပေးခဲ့သည်" },
{ collocation: "Bad at telling jokes", meaning: "ဟာသပြောရာတွင် မကျွမ်းကျင်သော" },
{ collocation: "Wish James and Sophia luck", meaning: "ကံကောင်းပါစေကြောင်း ဆုမွန်ကောင်းတောင်းပေးသည်" },
{ collocation: "Have a brief chat", meaning: "ခဏတာ စကားစမြည် ပြောသည်" },
{ collocation: "Had a quick word with", meaning: "စကားအနည်းငယ် အမြန်ပြောဆိုခဲ့သည်" },
{ collocation: "Delicate subject", meaning: "သတိထားကိုင်တွယ်ရမည့် အကဲဆတ်သော အကြောင်းအရာ" },
{ collocation: "Make a lengthy discussion", meaning: "ရှည်လျားစွာ ဆွေးနွေးငြင်းခုံမှု ပြုလုပ်သည်" },
{ collocation: "Raised the subject", meaning: "အကြောင်းအရာကို စတင်ဆွေးနွေးဖို့ ထုတ်ဖော်ပြောဆိုသည်" },
{ collocation: "Speaking off the record", meaning: "တရားဝင် မှတ်တမ်းမတင်ဘဲ အလွတ်သဘော ပြောဆိုခြင်း" },
{ collocation: "Give her instructions", meaning: "သူမကို ညွှန်ကြားချက်များ ပေးသည်" },
{ collocation: "Challenge her directly", meaning: "သူမကို တိုက်ရိုက် စိန်ခေါ်ပြောဆိုသည် / ထောက်ပြသည်" },
{ collocation: "Pleads ignorance", meaning: "မသိနားမလည်ဟန်ဆောင်သည် / မသိဘူးဟု ငြင်းဆိုသည်" },
{ collocation: "Complaining bitterly", meaning: "မကျေမနပ် ခါးခါးသီးသီး ညည်းညူပြောဆိုနေသည်" },
{ collocation: "Tell by the tone of her voice", meaning: "သူမ၏ လေသံကို နားထောင်ရုံဖြင့် သိနိုင်သည်" },
{ collocation: "Have a word with her", meaning: "သူမနှင့် စကားပြောဆိုဆွေးနွေးမည်" },
{ collocation: "Make it clear", meaning: "ရှင်းရှင်းလင်းလင်း သိအောင်ပြောသည်" },
{ collocation: "Tell you the truth", meaning: "အမှန်အတိုင်း ပြောရရင်" },
{ collocation: "Ask you a favour", meaning: "အကူအညီ တစ်ခုလောက် တောင်းချင်လို့" },
{ collocation: "Get into conversation", meaning: "စကားစမြည် စတင်ပြောဆိုဖြစ်သည်" },
{ collocation: "Join in a conversation", meaning: "သူများစကားဝိုင်းထဲ ဝင်ရောက်ပြောဆိုသည်" },
{ collocation: "Make polite conversation", meaning: "ယဉ်ကျေးမှုအရ အလိုက်အထိုက် စကားပြောဆိုသည်" },
{ collocation: "Made an interesting observation", meaning: "စိတ်ဝင်စားဖွယ် သုံးသပ်ချက်တစ်ခု ပြောပြခဲ့သည်" },
{ collocation: "Address people too politely", meaning: "လူတွေကို ယဉ်ကျေးလွန်းအားကြီးစွာ ခေါ်ဝေါ်ပြောဆိုသည်" },
{ collocation: "Apologise too profusely", meaning: "မလိုအပ်ဘဲ အလွန်အကျွံ တောင်းပန်သည်" },
{ collocation: "Strike up a conversation", meaning: "စကားစတင်ပြောဆိုသည်" },
{ collocation: "A lull in the conversation", meaning: "စကားပြောနေရင်း ခေတ္တ တိတ်ဆိတ်သွားခြင်း" },
{ collocation: "Whisper softly", meaning: "တိုးတိုးလေး ကပ်ပြောသည်" },
{ collocation: "Tell a lie", meaning: "လိမ်ညာပြောဆိုသည်" },
{ collocation: "Speak a (foreign) language", meaning: "နိုင်ငံခြားဘာသာစကား ပြောဆိုသည်" },
  { collocation: "Go places on foot", meaning: "ခြေလျင်လျှောက်သွားသည်" },
{ collocation: "Going for a walk", meaning: "လမ်းလျှောက်ထွက်သည်" },
{ collocation: "Taking a stroll", meaning: "အေးအေးဆေးဆေး လမ်းလျှောက်သည်" },
{ collocation: "Go for a run", meaning: "အပြေးလေ့ကျင့်ခန်း ထွက်လုပ်သည်" },
{ collocation: "Brisk walk", meaning: "ခြေလှမ်းသွက်သွက် လမ်းလျှောက်ခြင်း" },
{ collocation: "Pacing up and down", meaning: "စိတ်လှုပ်ရှားစွာ ခေါက်တုံ့ခေါက်ပြန် လမ်းလျှောက်နေသည်" },
{ collocation: "Taking long steps", meaning: "ခြေလှမ်းကျဲကြီးများ လှမ်းနေသည်" },
{ collocation: "An easy / a gentle walk", meaning: "သက်သောင့်သက်သာ ဖြည်းဖြည်းချင်း လမ်းလျှောက်ခြင်း" },
{ collocation: "Heavy / light steps", meaning: "လေးလံသော / ပေါ့ပါးသော ခြေသံများ" },
{ collocation: "A leisurely / gentle stroll", meaning: "အေးအေးလူလူ လမ်းလျှောက်ထွက်ခြင်း" },
{ collocation: "Walk briskly / swiftly", meaning: "သွက်လက်မြန်ဆန်စွာ လမ်းလျှောက်သည်" },
{ collocation: "Pick your way cautiously", meaning: "သတိထားပြီး ဂရုတစိုက် လမ်းလျှောက်သည်" },
{ collocation: "Wander aimlessly", meaning: "ဦးတည်ရာမဲ့ လျှောက်သွားနေသည်" },
{ collocation: "Stride angrily / confidently / purposefully", meaning: "ဒေါသတကြီး / ယုံကြည်မှုရှိရှိ / ရည်ရွယ်ချက်ရှိရှိ ခြေလှမ်းကျဲကြီးများဖြင့် လျှောက်သည်" },
{ collocation: "Sailed through every exam", meaning: "စာမေးပွဲတိုင်းကို အလွယ်တကူ အောင်မြင်ခဲ့သည် (informal)" },
{ collocation: "Walking encyclopaedia", meaning: "ဗဟုသုတ ပြည့်စုံလွန်းသူ (သက်ရှိစွယ်စုံကျမ်း)" },
{ collocation: "Run into problems", meaning: "ပြဿနာများနှင့် ကြုံတွေ့ရသည်" },
{ collocation: "Different walks of life", meaning: "လူ့အလွှာအသီးသီး / နယ်ပယ်အသီးသီးမှ လူများ" },
{ collocation: "Rush headlong into", meaning: "အကျိုးအပြစ် မစဉ်းစားဘဲ အလျင်စလို ဇွတ်လုပ်သည်" },
{ collocation: "Took his first faltering steps", meaning: "မဝံ့မရဲ ပထမဆုံး ခြေလှမ်းစတင်လှမ်းခဲ့သည်" },
{ collocation: "Made great strides", meaning: "အကြီးအကျယ် တိုးတက်လာသည်" },
{ collocation: "Ran up against some opposition", meaning: "ကန့်ကွက်ဆန့်ကျင်မှုများနှင့် ကြုံတွေ့ခဲ့ရသည်" },
{ collocation: "Get off on the wrong foot", meaning: "အစပိုင်းကတည်းက အဆင်မပြေ ဖြစ်သည် / ဆက်ဆံရေး အဖုအထစ်ဖြစ်သည်" },
  { collocation: "Promising start", meaning: "အလားအလာကောင်းသော အစပျိုးမှု" },
{ collocation: "Absolute beginners", meaning: "လုံးဝ အစပြုသူများ / အခြေခံမရှိသေးသူများ" },
{ collocation: "Early start to holiday", meaning: "အားလပ်ရက် ခရီးထွက်ရန် စောစောစတင်ခြင်း" },
{ collocation: "Get off to a good start", meaning: "အစကောင်းခြင်း ဖြင့် စတင်နိုင်ခဲ့သည်" },
{ collocation: "Close finish", meaning: "အကြိတ်အနယ် ရှိလှသော အဆုံးသတ်" },
{ collocation: "Nail-biting finish", meaning: "ရင်တမမနှင့် ရင်ခုန်စရာကောင်းသော အဆုံးသတ်" },
{ collocation: "Putting the finishing touches", meaning: "နောက်ဆုံးအလှဆင်မှု / အပြီးသတ်လုပ်ငန်းများ လုပ်ဆောင်နေခြင်း" },
{ collocation: "Brought an end to", meaning: "အဆုံးသတ်သွားစေခဲ့သည်" },
{ collocation: "Marked the beginning of the end", meaning: "ပြိုလဲပျက်စီးခြင်း အစပျိုးမှုကို မှတ်တမ်းတင်ပြသနေသည်" },
{ collocation: "End result", meaning: "နောက်ဆုံးထွက်ပေါ်လာသည့် ရလဒ်" },
{ collocation: "Make a start / get started", meaning: "စတင်လုပ်ဆောင်သည်" },
{ collocation: "Drew to a close", meaning: "ပြီးဆုံးခါနီးဖြစ်လာသည် / နိဂုံးချုပ်လာသည်" },
{ collocation: "Abrupt end", meaning: "ရုတ်တရက် ရပ်တန့်သွားသော အဆုံးသတ်" },
  { collocation: "Great success", meaning: "ကြီးမားသော အောင်မြင်မှု" },
{ collocation: "Passing his exams", meaning: "စာမေးပွဲ အောင်မြင်ခြင်း" },
{ collocation: "Made a breakthrough", meaning: "ကြီးမားသော တိုးတက်မှု/ အောင်မြင်မှု အသစ် ရရှိခဲ့သည်" },
{ collocation: "Remarkable achievement", meaning: "မှတ်သားလောက်စရာ အောင်မြင်မှု" },
{ collocation: "Dramatic improvement", meaning: "သိသိသာသာ ထူးထူးခြားခြား တိုးတက်လာမှု" },
{ collocation: "Excellent grasp of", meaning: "ကောင်းမွန်စွာ ကျွမ်းကျင်ပိုင်နိုင်မှု" },
{ collocation: "Take advantage of", meaning: "အခွင့်အရေးကို အသုံးချသည်" },
{ collocation: "Gained good marks", meaning: "ရမှတ်ကောင်းများ ရရှိခဲ့သည်" },
{ collocation: "Brilliant success", meaning: "တောက်ပသော အောင်မြင်မှု" },
{ collocation: "Enjoy the fruits of his hard work", meaning: "ကြိုးစားအားထုတ်မှု၏ အသီးအပွင့်/အကျိုးကျေးဇူးများကို ခံစားရသည်" },
{ collocation: "Won the respect of", meaning: "လေးစားမှု ရရှိခဲ့သည်" },
{ collocation: "Hopes were dashed", meaning: "မျှော်လင့်ချက်များ ရေစုန်မျောသွားသည် / ပျက်ပြားသွားသည်" },
{ collocation: "Spectacular failure", meaning: "မျက်စိလည်စရာကောင်းလောက်အောင် ကြီးမားပြတ်သားသော ရှုံးနိမ့်မှု" },
{ collocation: "Play flopped", meaning: "ပြဇာတ် ပွဲပျက်သွားသည် / အောင်မြင်မှု မရှိခဲ့ပါ" },
{ collocation: "Failing their final exams", meaning: "နောက်ဆုံးနှစ် စစာမေးပွဲ ကျရှုံးခြင်း" },
{ collocation: "Doomed to failure", meaning: "ရှုံးနိမ့်ဖို့ သေချာနေသည် / ပျက်စီးဖို့ ကံပါလာသည်" },
{ collocation: "Dismal failure", meaning: "အလွန်တရာ ဆိုးရွားသော ရှုံးနိမ့်မှု" },
{ collocation: "Went out of business", meaning: "လုပ်ငန်းရပ်စိုက်သွားသည် / ကုမ္ပဏီ ပိတ်သိမ်းလိုက်ရသည်" },
{ collocation: "Recipe for disaster", meaning: "ဘေးဥပဒ်ဆိုးများ ဖြစ်ပွားစေမည့် အကြောင်းရင်း" },
{ collocation: "Missed the point", meaning: "အဓိကအချက်ကို လွဲချော်သွားသည် / နားမလည်လိုက်ပါ" },
  { collocation: "Caused chaos / havoc / a lot of damage", meaning: "ရှုပ်ထွေးမှုများ / ပျက်စီးဆုံးရှုံးမှုများ ဖြစ်ပွားစေသည်" },
{ collocation: "Caused alarm / concern / anxiety / embarrassment", meaning: "စိုးရိမ်ထိတ်လန့်မှု / အရှက်ရစရာ ဖြစ်ရပ်များ ဖြစ်ပေါ်စေသည်" },
{ collocation: "Brought about a revolution / transformation", meaning: "တော်လှန်ပြောင်းလဲမှု / အသွင်ကူးပြောင်းမှုကို ဖြစ်ပေါ်စေသည်" },
{ collocation: "Brought about the downfall / collapse", meaning: "ပြိုလဲကျဆင်းမှုကို ဖြစ်ပေါ်စေသည်" },
{ collocation: "Create awareness", meaning: "အသိပညာပေးမှု ဖန်တီးသည်" },
{ collocation: "Creating problems", meaning: "ပြဿနာများ ဖန်တီးနေသည်" },
{ collocation: "Sparked off riots / demonstrations", meaning: "အဓိကရုဏ်းများ / ဆန္ဒပြမှုများကို မီးမွှေးပေးလိုက်သကဲ့သို့ ဖြစ်စေသည်" },
{ collocation: "Sparked off rumours", meaning: "ကောလာဟလများ ထွက်ပေါ်လာစေသည်" },
{ collocation: "Attracted criticism / interest / support", meaning: "ဝေဖန်မှု / စိတ်ဝင်စားမှု / ထعံ့ပံ့မှုများကို ဆွဲဆောင်နိုင်ခဲ့သည်" },
{ collocation: "Produced the opposite effect", meaning: "ဆန့်ကျင်ဘက် ရလဒ်ကို ဖြစ်ပေါ်စေသည်" },
{ collocation: "Immediate cause", meaning: "ချက်ချင်းလက်ငင်း အကြောင်းရင်း" },
{ collocation: "Underlying cause", meaning: "နောက်ကွယ်က အဓိက အကြောင်းရင်း" },
{ collocation: "Minimise the impact", meaning: "သက်ရောက်မှု အကျိုးဆက်ကို အနည်းဆုံးဖြစ်အောင် လျှော့ချသည်" },
{ collocation: "Strengthened / increased the impact", meaning: "သက်ရောက်မှုကို ပိုမိုအားကောင်းစေသည် / တိုးမြှင့်သည်" },
{ collocation: "Predictable / inevitable outcome", meaning: "ခန့်မှန်းနိုင်သော / မလွဲမသွေ ဖြစ်လာမည့် ရလဒ်" },
{ collocation: "Adverse effects", meaning: "ဆိုးကျိုး သက်ရောက်မှုများ" },
{ collocation: "Indirect / unforeseen result", meaning: "တိုက်ရိုက်မဟုတ်သော / ကြိုတင်မမြင်ထားသော ရလဒ်" },
{ collocation: "Caused an uproar", meaning: "ဆူပူအုန်းအုန်းကျက် အငြင်းပွားမှု ဖြစ်ပွားစေသည်" },
{ collocation: "Suffer the consequences", meaning: "အကျိုးဆက်ဆိုးများကို ခံစားရသည်" },
{ collocation: "Had a huge effect on", meaning: "အပေါ်တွင် ကြီးမားသော သက်ရောက်မှု ရှိသည်" },
{ collocation: "Make / create a bad impression", meaning: "အထင်အမြင် မကြီးစရာ / မကောင်းသော ပုံရိပ်ကို ဖန်တီးသည်" },
{ collocation: "Caused a sensation", meaning: "လူအများအပြား စိတ်လှုပ်ရှား အာရုံစိုက်ခံရမှု ဖြစ်စေသည်" },
{ collocation: "Had a major impact", meaning: "ကြီးမားသော သက်ရောက်မှု ရှိခဲ့သည်" },
  { collocation: "Came flooding back", meaning: "အမှတ်တရဟောင်းများ ရုတ်တရက် အတိတ်ဆီသို့ ပြန်လည်ရောက်ရှိလာသည်" },
{ collocation: "Long-term memory", meaning: "ရေရှည် မှတ်ဉာဏ်" },
{ collocation: "Short-term memory", meaning: "ရေတို မှတ်ဉာဏ်" },
{ collocation: "Lose my memory", meaning: "မှတ်ဉာဏ် ချို့ယွင်းပျောက်ဆုံးသွားသည်" },
{ collocation: "Vaguely remember", meaning: "ရေးတေးတေး မှတ်မိနေသည်" },
{ collocation: "Clean forgotten", meaning: "လုံးဝ မေ့သွားသည်" },
{ collocation: "Mind went blank", meaning: "ဦးနှောက်ထဲ ဘာမှမရှိတော့ဘဲ ဖြူစင်သွားသလို ဖြစ်သွားသည် (စဥ်းစားမရတော့ပါ)" },
{ collocation: "Earliest memory", meaning: "ငယ်ဘဝ အစောဆုံး မှတ်ဉာဏ်" },
{ collocation: "Stirring up memories", meaning: "အတိတ်အမှတ်တရဟောင်းများကို ပြန်လည်နှိုးဆွပေးသည်" },
{ collocation: "Distinctly remember", meaning: "သဲသဲကွဲကွဲ မှတ်မိနေသည်" },
{ collocation: "Blot out that memory", meaning: "ထိုအမှတ်တရဆိုးကို ခေါင်းထဲမှ အပြီးတိုင် ဖျောက်ဖျက်ပစ်သည်" },
{ collocation: "Vividly remember", meaning: "ထင်ထင်ရှားရှား မှတ်မိနေသည်" },
{ collocation: "Remember it rightly", meaning: "မှန်မှန်ကန်ကန် မှတ်မိနေသည်" },
{ collocation: "Painful memories", meaning: "နာကျင်စရာ အမှတ်တရများ" },
{ collocation: "Memories fade", meaning: "အမှတ်တရများ မှေးမှိန်သွားသည်" },
{ collocation: "Unforgettable experience", meaning: "မေ့မရနိုင်သော အတွေ့အကြုံ" },
{ collocation: "Sensed the tension", meaning: "တင်းမာမှု ရှိနေမှန်း ခံစားသိရှိလိုက်သည်" },
{ collocation: "Have a feeling", meaning: "ခံစားချက် တစ်စုံတစ်ရာ ရှိသည်" },
{ collocation: "Trust my intuition", meaning: "ကိုယ့်ရဲ့ အတွင်းစိတ်ခံစားချက် / အသိစိတ်ကို ယုံကြည်သည်" },
{ collocation: "Sensitive to heat / light", meaning: "အပူနှင့် အလင်းရောင်ကို ဒဏ်မခံနိုင်ဘဲ အလွယ်တကူ ထိခိုက်ခံစားလွယ်သည်" },
{ collocation: "Sensitive skin / teeth", meaning: "အသားအရေနှင့် သွားများ အလွယ်တကူ ထိခိုက်အგრဲခံလွယ်သည်" },
{ collocation: "Going numb", meaning: "ထုံကျဉ်သွားသည်" },
{ collocation: "Acute sense of smell", meaning: "အလွန်ထက်မြက်သော အနံ့ခံနိုင်စွမ်း" },
{ collocation: "Acute hearing", meaning: "အလွန်ထက်မြက်သော အကြားအာရုံ" },
  { collocation: "Go along with an idea / a view", meaning: "အကြံဉာဏ် သို့မဟုတ် အမြင်တစ်ခုကို လက်ခံသဘောတူသည်" },
{ collocation: "Be in (complete) agreement", meaning: "လုံးဝ သဘောတူညီကြသည်" },
{ collocation: "Tend to agree / disagree", meaning: "သဘောတူလိုကူ / သဘောမတူလိုကူ ဖြစ်တတ်သည်" },
{ collocation: "Share an opinion / a view", meaning: "အမြင် သို့မဟုတ် သဘောထားချင်း တူညီကြသည်" },
{ collocation: "Appreciate someone's point of view", meaning: "တစ်ဖက်သား၏ အမြင်ကို နားလည်လက်ခံပေးသည်" },
{ collocation: "See someone's point", meaning: "တစ်ဖက်သား ပြောလိုသည့်အချက်ကို နားလည်သဘောပေါက်သည်" },
{ collocation: "Enter into an argument", meaning: "ငြင်းခုန်မှုထဲသို့ ပါဝင်စတင်သည်" },
{ collocation: "Differences exist / arise", meaning: "ကွာခြားချက်များ ရှိနေသည် / ပေါ်ပေါက်လာသည်" },
{ collocation: "Come to / reach a compromise", meaning: "အပေးအယူမျှတသော သဘောတူညီချက်သို့ ရောက်ရှိသည်" },
{ collocation: "Settle a dispute / differences", meaning: "အငြင်းပွားမှု / ကွာခြားချက်များကို ပြေလည်အောင် ဖြေရှင်းသည်" },
{ collocation: "Agree to differ", meaning: "အမြင်မတူသည်ကို လက်ခံပြီး ဆက်လက်မငြင်းတော့ဘဲ နေကြသည်" },
{ collocation: "Entirely / wholeheartedly agree", meaning: "အလုံးစုံ / စိတ်ရင်းမှန်ဖြင့် လုံးဝသဘောတူသည်" },
{ collocation: "Partly / up to a point agree", meaning: "တစ်စိတ်တစ်ပိုင်းအားဖြင့် / အတိုင်းအတာတစ်ခုအထိ သဘောတူသည်" },
{ collocation: "Disagreed fundamentally / totally / strongly", meaning: "အခြေခံအားဖြင့် / လုံးဝ / ပြင်းပြင်းထန်ထန် သဘောမတူပါ" },
{ collocation: "Head-on clash", meaning: "တိုက်ရိုက် ထိပ်တိုက်ရင်ဆိုင် အငြင်းပွားမှု" },
{ collocation: "The bitter dispute", meaning: "ခါးခါးသီးသီး ပြင်းထန်သော အငြင်းပွားမှု" },
{ collocation: "Heated argument", meaning: "စိတ်ပါလက်ပါ အပူတပြင်း ငြင်းခုံမှု" },
{ collocation: "Fundamental disagreement", meaning: "အခြေခံမူအရ သဘောထားကွဲလွဲမှု" },
{ collocation: "Unanimous agreement", meaning: "ဆန္ဒဲတူ / တစ်ညီတစ်ညွတ်တည်း သဘောတူညီချက်" },
{ collocation: "Controversy continues to exist / rage", meaning: "အငြင်းပွားဖွယ်ရာများ ဆက်လက်တည်ရှိနေသည် / ပြင်းထန်နေဆဲဖြစ်သည်" },
{ collocation: "Conflict of opinion", meaning: "အမြင်သဘောထား ကွဲလွဲမှု" },
  { collocation: "Firmly believe", meaning: "ခိုင်ခိုင်မာမာ ယုံကြည်သည်" },
{ collocation: "Share your opinion", meaning: "သင့်ရဲ့ အမြင်သဘောထားကို ထပ်တူလက်ခံသည်" },
{ collocation: "Contrary to popular belief", meaning: "လူအများ ယုံကြည်လက်ခံထားကြသည်နှင့် ဆန့်ကျင်ဘက်အနေဖြင့်" },
{ collocation: "We have reason to believe", meaning: "ကျွန်ုပ်တို့ ယုံကြည်စရာ အကြောင်းရင်း ရှိသည်" },
{ collocation: "Poles apart", meaning: "လုံးဝခြားနား ကွာခြားနေသည်" },
{ collocation: "Matter of opinion", meaning: "အမြင်သဘောထား ကွဲပြားနိုင်သော ကိစ္စ" },
{ collocation: "Difference of opinion", meaning: "အမြင်သဘောထား ကွာခြားချက်" },
{ collocation: "Sneaking suspicion", meaning: "ရင်ထဲမှာ တစ်မျိုးသံသယ ဝင်မိနေခြင်း" },
{ collocation: "Make assumptions", meaning: "ယူဆချက်များ ထုတ်သည်" },
{ collocation: "Unshakeable belief", meaning: "ခိုင်မာလွန်း၍ လုံးဝမလှုပ်ခါနိုင်သော ယုံကြည်ချက်" },
{ collocation: "Coloured her judgement", meaning: "သူမ၏ ဆုံးဖြတ်ချက်ကို လွှမ်းမိုးပြောင်းလဲသွားစေသည်" },
{ collocation: "Conclude that", meaning: "ဟု ကောက်ချက်ချသည်" },
{ collocation: "Based on", meaning: "ကို အခြေခံထားသည်" },
{ collocation: "Cast doubt on", meaning: "အပေါ် သံသယဝင်စရာ ဖြစ်စေသည်" },
{ collocation: "Opinions are divided", meaning: "အမြင်သဘောထားများ ကွဲပြားနေသည်" },
{ collocation: "Serious misgivings about", meaning: "နှင့် ပတ်သက်ပြီး ပြင်းထန်သော စိုးရိမ်ပူပန်မှု/သံသယများ ရှိနေသည်" },
  { collocation: "Made a decision", meaning: "ဆုံးဖြတ်ချက် ချခဲ့သည်" },
{ collocation: "Put off making decisions", meaning: "ဆုံးဖြတ်ချက်ချရမည့်အမှုကို ဆိုင်းငံ့/ရွှေ့ဆိုင်းထားသည်" },
{ collocation: "Having second thoughts", meaning: "နောက်ပိုင်းမှာ စဉ်းစားစရာတွေ ဖြစ်လာသည် / စိတ်ပြောင်းချင်သလို ဖြစ်နေသည်" },
{ collocation: "Taken the decision", meaning: "ဆုံးဖြတ်ချက် ချမှတ်လိုက်သည်" },
{ collocation: "Unanimous decision", meaning: "ဆန္ဒဲတူ တစ်ညီတစ်ညွတ်တည်း ချမှတ်သော ဆုံးဖြတ်ချက်" },
{ collocation: "Degree of uncertainty", meaning: "မရေရာမှု ပမာဏ/အခြေအနေ" },
{ collocation: "Wise decision", meaning: "ဉာဏ်ပညာနှင့်ယှဉ်သော မှန်ကန်သည့် ဆုံးဖြတ်ချက်" },
{ collocation: "Arrived at a decision", meaning: "ဆုံးဖြတ်ချက်တစ်ခုသို့ ရောက်ရှိလာသည်" },
{ collocation: "Sensible decision", meaning: "ကျိုးကြောင်းဆီလျော်သော ဆုံးဖြတ်ချက်" },
{ collocation: "Sound judgement", meaning: "မှန်ကန်ကောင်းမွန်သော ဆုံးဖြတ်ချက်/အမြင်" },
{ collocation: "Defending his decision", meaning: "သူ့ရဲ့ဆုံးဖြတ်ချက်ကို ကာကွယ်ပြောဆိုသည်" },
{ collocation: "Reserving judgement", meaning: "ဆုံးဖြတ်ချက်ကို ခေတ္တဆိုင်းငံ့ထားသည်" },
{ collocation: "Make a choice", meaning: "ရွေးချယ်မှု ပြုလုပ်သည်" },
{ collocation: "Opportunity of a lifetime", meaning: "ဘဝမှာ တစ်ခါမှ မကြုံဖူးလောက်အောင် ရှားပါးသည့် အခွင့်အလမ်းကြီး" },
{ collocation: "Burning desire", meaning: "ပြင်းပြသော ဆန္ဒ" },
{ collocation: "Consider all the options", meaning: "ရွေးချယ်စရာ အားလုံးကို စဉ်းစားသုံးသပ်သည်" },
{ collocation: "Strongly advise", meaning: "ပြင်းပြင်းထန်ထန် အကြံပြုတိုက်တွန်းသည်" },
{ collocation: "Have a choice", meaning: "ရွေးချယ်စရာ ရှိသည်" },
{ collocation: "Tough choice", meaning: "ရွေးချယ်ရ ခက်ခဲသော အခြေအနေ" },
{ collocation: "Pass up the opportunity", meaning: "အခွင့်အလမ်းကောင်းကို လက်လွှတ်ဆုံးရှုံးခံသည်" },
{ collocation: "Difficult choices", meaning: "ခက်ခဲသော ရွေးချယ်မှုများ" },
{ collocation: "Weigh up the options", meaning: "ရွေးချယ်စရာများကို ချိန်ဆဆန်းစစ်သည်" },
{ collocation: "Come to a decision", meaning: "ဆုံးဖြတ်ချက်တစ်ခု ချမှတ်သည်" },
  { collocation: "Facing a number of accusations", meaning: "စွပ်စွဲချက်များစွာနှင့် ရင်ဆိုင်နေရသည်" },
{ collocation: "Deny charges / an accusation", meaning: "စွဲချက်များ / စွပ်စွဲချက်ကို ငြင်းဆိုသည်" },
{ collocation: "Deny a rumour / an allegation", meaning: "ကောလာဟလ / စွပ်စွဲပြောဆိုမှုကို ငြင်းပယ်သည်" },
{ collocation: "Disclaim responsibility", meaning: "တာဝန်ယူမှု မရှိကြောင်း ငြင်းဆိုသည်" },
{ collocation: "Reject an idea / a suggestion", meaning: "အကြံဉာဏ် / အဆိုပြုချက်ကို ပယ်ချသည်" },
{ collocation: "Run contrary to", meaning: "နှင့် ဆန့်ကျင်ဘက် ဖြစ်နေသည်" },
{ collocation: "Contradictory evidence / advice", meaning: "ဆန့်ကျင်ဘက်ဖြစ်နေသော သက်သေအထောက်အထား / အကြံဉာဏ်" },
{ collocation: "Issued a statement", meaning: "ကြေညာချက် တစ်စောင် ထုတ်ပြန်သည်" },
{ collocation: "Putting forward a point of view", meaning: "အမြင်သဘောထား တစ်ရပ်ကို ရှေ့ထုတ်တင်ပြသည်" },
{ collocation: "Proposes a theory", meaning: "သီအိုရီ တစ်ရပ်ကို အဆိုပြုတင်ပြသည်" },
{ collocation: "Strongly deny", meaning: "ပြင်းပြင်းထန်ထန် ငြင်းဆိုသည်" },
{ collocation: "Denies all the rumours", meaning: "ကောလာဟလ အားလုံးကို ငြင်းဆိုသည်" },
{ collocation: "Denies the charges", meaning: "စွဲချက်များကို ငြင်းဆိုသည်" },
{ collocation: "Disclaims all responsibility", meaning: "တာဝန်ယူမှု မှန်သမျှကို လုံးဝမရှိကြောင်း ငြင်းဆိုသည်" },
{ collocation: "Rejects the claims", meaning: "တောင်းဆိုချက်များကို ပယ်ချသည်" },
 { collocation: "Particular liking for", meaning: "အထူးကြိုက်နှစ်သက်မှု ရှိခြင်း" },
{ collocation: "Genuine liking for", meaning: "ရင်းနှီးစစ်မှန်သော ကြိုက်နှစ်သက်မှု ရှိခြင်း" },
{ collocation: "Great love of nature", meaning: "သဘာဝကို အထူးတလည် ချစ်မြတ်နိုးခြင်း" },
{ collocation: "Passionate love of the sea", meaning: "ပင်လယ်ကို ပြင်းပြင်းပြပြ ချစ်မြတ်နိုးခြင်း" },
{ collocation: "Great regard for", meaning: "အထူးလေးစား တန်ဖိုးထားမှု ရှိခြင်း" },
{ collocation: "Highest regard for", meaning: "အမြင့်ဆုံး အဆင့်အထိ လေးစားမှု ရှိခြင်း" },
{ collocation: "Sheer enjoyment", meaning: "စစ်မှန် ပျော်ရွှင်နှစ်ခြိုက်မှု" },
{ collocation: "Great enjoyment", meaning: "ကြီးမားသော ပျော်ရွှင်မှု" },
{ collocation: "A huge pleasure", meaning: "ကြီးမားသော ပျော်ရွှင်ကျေနပ်စရာ" },
{ collocation: "Clear preference", meaning: "ရှင်းလင်းပြတ်သားသော ဦးစားပေးမှု" },
{ collocation: "Strong preference", meaning: "ခိုင်မာအားကောင်းသော ဦးစားပေးမှု" },
{ collocation: "Intense dislike", meaning: "ပြင်းထန်စွာ မနှစ်သက်မှု" },
{ collocation: "Instant dislike", meaning: "ချက်ချင်း မနှစ်သက်ဘဲ ဖြစ်သွားခြင်း" },
{ collocation: "Huge aversion", meaning: "ကြီးမားသော ရွံရှာမုန်းတီးမှု / မလိုလားမှု" },
{ collocation: "Strong aversion", meaning: "ပြင်းထန်သော မလိုလားမှု" },
{ collocation: "Deep hatred", meaning: "နက်ရှိုင်းသော မုန်းတီးမှု" },
{ collocation: "State your preference", meaning: "သင်၏ ဦးစားပေးမှုကို ဖော်ပြသည်" },
{ collocation: "Take pride in", meaning: "ကို ဂုဏ်ယူဝင့်ကြွားသည်" },
{ collocation: "Take pleasure in", meaning: "ကို ပျော်ရွှင်ကျေနပ် အားရသည်" },
{ collocation: "Take offence", meaning: "စליာခွင့်မလွတ်ဘဲ စိတ်နာ/စိတ်ဆိုးသွားသည်" },
{ collocation: "Absolute favourite", meaning: "အကြိုက်ဆုံး အကောင်းဆုံးအရာ" },
{ collocation: "Great lover of", meaning: "ကို အလွန်အမင်း ချစ်မြတ်နိုးသူ" },
{ collocation: "Ardent / dedicated fan", meaning: "အားပေးသည့် စွဲလမ်းနှစ်သက်သော ပရိသတ်" },
{ collocation: "Filled with admiration", meaning: "လေးစားအားကျမှုတွေနဲ့ ပြည့်နှက်နေသည်" },
{ collocation: "Gives me pleasure", meaning: "ငါ့ကို ပျော်ရွှင်မှု ပေးစွမ်းသည်" },
  { collocation: "Simply dazzling production", meaning: "အလွန်တရာ တောက်ပလက်ခတ်ပြီး အထူးကောင်းမွန်သော ထုတ်လုပ်ပြသမှု" },
{ collocation: "Nothing but praise", meaning: "ချီးကျူးစရာမှတပါး အခြားမရှိပါ" },
{ collocation: "Thunderous applause", meaning: "မိုးခြိမ်းသံကဲ့သို့ ကျယ်လောင်အားရသော လက်ခုပ်သံများ" },
{ collocation: "Take full credit for", meaning: "ဂုဏ်ယူဖွယ်ရာ အောင်မြင်မှုအတွက် အပြည့်အဝ တာဝန်ယူ/ခံစားခွင့်ယူသည်" },
{ collocation: "Outstanding performance", meaning: "ထူးချွန်ပြောင်မြောက်သော သရုပ်ဆောင်မှု/စွမ်းဆောင်ရည်" },
{ collocation: "Critical acclaim", meaning: "ဝေဖန်ရေးသမားများ၏ အသိအမှတ်ပြု ချီးကျူးမှုကို ရရှိခြင်း" },
{ collocation: "Warmly congratulate", meaning: "နွေးထွေးစွာ ဂုဏ်ပြုသည်" },
{ collocation: "Justly deserves", meaning: "အထိုက်အလျောက် အပြည့်အဝ ခံထိုက်တန်သည်" },
{ collocation: "All the rage", meaning: "အလွန်ခေတ်စားနေသည် / လူကြိုက်အများဆုံး ဖြစ်နေသည်" },
{ collocation: "Rave reviews", meaning: "အလွန်အမင်း အကောင်းမြင် ချီးကျူးရေးသားထားသော သုံးသပ်ချက်များ" },
{ collocation: "Standing ovation", meaning: "ထရပ်ပြီး လက်ခုပ်တီး ချီးကျူးအားပေးကြခြင်း" },
{ collocation: "Think the world of", meaning: "အလွန်တရာ ချစ်ခင်တန်ဖိုးထားသည်" },
{ collocation: "Sing your praises", meaning: "သင့်ကို အမြဲတမ်း ချီးကျူးပြောဆိုနေသည်" },
{ collocation: "Speak well / highly of", meaning: "ကောင်းကြောင်း ပြောဆိုသည် / အထူးချီးကျူးသည်" },
{ collocation: "Warmly / heartily approves of", meaning: "နွေးနွေးထွေးထွေး သဘောတူ လက်ခံသည်" },
{ collocation: "Give your blessing to", meaning: "ခွင့်ပြုချက် / ကောင်းချီးမင်္ဂလာ ပေးသည်" },
{ collocation: "Big clap / round of applause", meaning: "လက်ခုပ်တီး အားပေးမှုကြီး" },
{ collocation: "Pat on the back", meaning: "အောင်မြင်မှုအတွက် အားပေးချီးကျူးမှု ပြုလုပ်ခြင်း" },
{ collocation: "Counter the criticism", meaning: "ဝေဖန်မှုကို ပြန်လည် တုံ့ပြန်ချေပသည်" },
{ collocation: "Show his / her disapproval", meaning: "မကြိုက်ကြောင်း / သဘောမကျကြောင်း ပြသသည်" },
{ collocation: "Frown of disapproval", meaning: "မျက်မှောင်ကြုံ့ကာ မကြိုက်ကြောင်း ပြသခြင်း" },
{ collocation: "Harsh / strong criticism", meaning: "ပြင်းထန်သော ဝေဖန်မှု" },
{ collocation: "Sharply critical", meaning: "ပြင်းပြင်းထန်ထန် ဝေဖန်တတ်သော" },
{ collocation: "Roundly criticised", meaning: "ပတ်ပတ်လည် ဝေဖန်ခံရသည်" },
{ collocation: "Outspoken critic", meaning: "ရင်ခွင့်မလှည့်ဘဲ ပွင့်ပွင့်လင်းလင်း ဝေဖန်တတ်သူ" },
{ collocation: "Strongly disapprove of", meaning: "ပြင်းပြင်းထန်ထန် သဘောမတူ မကြိုက်ပါ" },
{ collocation: "Severely condemned", meaning: "ပြင်းပြင်းထန်ထန် ရှုတ်ချပြစ်တင်ခံရသည်" },
{ collocation: "Universal condemnation", meaning: "ကမ္ဘာ့တစ်ဝန်းလုံး၏ ရှုတ်ချပြစ်တင်မှု" },
{ collocation: "Strenuously objected to", meaning: "ပြင်းပြင်းထန်ထန် ကန့်ကွက်သည်" }
]


function renderCollocationTable(dataArray) {
let myTable = document.getElementById("collocationTable");
if (!myTable) return;
let tableHTML = `
  <tr>
    <th>Collocation</th>
    <th>Meaning</th>
    <th>Bookmark</th>
  </tr>`;
  
dataArray.forEach(item => {
  tableHTML += `
    <tr>
      <td>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span>${item.collocation || ""}</span>
          <button onclick="speakText('${(item.collocation || "").replace(/'/g, "\\'")}')">🔊</button>
        </div>
      </td>
      <td>${item.meaning || ""}</td>
      <td>${getBookmarkButton(item.collocation)}</td>
    </tr>
  `;
});

const vocabCount = document.getElementById("vocabCount");
const collocationCount =document.getElementById("collocationCpunt");
if(vocabCount){
  vocabCount.innerText=`Total IELTS Words:${vocabList.length}`;
  }

myTable.innerHTML = tableHTML;
}





renderTable(vocabList);
renderCollocationTable(collocationList);

searchInput.addEventListener("input", function () {
  const keyword = searchInput.value.trim().toLowerCase();

  const filteredList = vocabList.filter(item => {
    return (
      (item.word && item.word.toLowerCase().includes(keyword)) ||
      (item.meaning && item.meaning.toLowerCase().includes(keyword)) ||
      (item.collocation && item.collocation.toLowerCase().includes(keyword)) ||
      (item.dailyPhrase && item.dailyPhrase.toLowerCase().includes(keyword))
    );
  });

  renderTable(filteredList);
  if (typeof collocationList !== "undefined") {
    const filteredCollocations = collocationList.filter(item => {
      return (
        (item.collocation && item.collocation.toLowerCase().includes(keyword)) ||
        (item.meaning && item.meaning.toLowerCase().includes(keyword))
      );
    });

    renderCollocationTable(filteredCollocations);
  }
});

// Clear Button Selector
const clearBtn = document.getElementById("clearBtn");

// Local Storage Function
function saveToLocalStorage() {
  localStorage.setItem("myVocabData", JSON.stringify(vocabList));
}

// Clear Button Logic
if (clearBtn) {
  clearBtn.addEventListener("click", function () {
    searchInput.value = "";
    renderTable(vocabList);

    if (typeof collocationList !== "undefined") {
      renderCollocationTable(collocationList);
    }
    saveToLocalStorage();
  });

}

let vocabPage = 1;
let collPage = 1;
const perPage = 10;

function displayTableData() {
  const start = (vocabPage - 1) * perPage;
  const end = start + perPage;
  const items = vocabList.slice(start, end);
  renderTable(items);
  document.getElementById("pageIndicator").innerText = `Page ${vocabPage}`;
}

function nextPage() {
  if (vocabPage * perPage < vocabList.length) {
    vocabPage++;
    displayTableData();
  }
}

function prevPage() {
  if (vocabPage > 1) {
    vocabPage--;
    displayTableData();
  }
}

function displayCollocationData() {
  const start = (collPage - 1) * perPage;
  const end = start + perPage;
  const items = collocationList.slice(start, end);
  renderCollocationTable(items);
  document.getElementById("collPageIndicator").innerText = `Page ${collPage}`;
}

function nextCollPage() {
  if (collPage * perPage < collocationList.length) {
    collPage++;
    displayCollocationData();
  }
}

function prevCollPage() {
  if (collPage > 1) {
    collPage--;
    displayCollocationData();
  }
}

displayTableData();
displayCollocationData();


function speakText(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    
    window.currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  }
}

let currentQuizIndex = 0;
let quizList = [];

function startQuizMode() {
  quizList = [...vocabList]; 
  
  if (quizList.length === 0) {
    alert;
    return;
  }

  currentQuizIndex = 0;
  document.getElementById("quizContainer").style.display = "block";
  displayCurrentQuiz();
}

function displayCurrentQuiz() {
  const currentItem = quizList[currentQuizIndex];
  document.getElementById("quizWord").innerText = `Word: ${currentItem.word || currentItem.collocation}`;
  document.getElementById("quizMeaning").innerText = ""; }

function showAnswer() {
  const currentItem = quizList[currentQuizIndex];
  document.getElementById("quizMeaning").innerText = `Meaning: ${currentItem.meaning}`;




}


function nextQuizQuestion() {
  currentQuizIndex++;
  if (currentQuizIndex >= quizList.length) {
    currentQuizIndex = 0;
  }
  displayCurrentQuiz();
}

function closeQuizMode() {
  document.getElementById("quizContainer").style.display = "none";
}




function switchCategory(category) {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  const vocabSection = document.getElementById('vocabSection'); // မမရဲ့ Vocab Table Container ID ထည့်ပါ
  const collSection = document.getElementById('collSection');   // မမရဲ့ Collocation Table Container ID ထည့်ပါ

  if (category === 'all') {
    if (vocabSection) vocabSection.style.display = 'block';
    if (collSection) collSection.style.display = 'block';
  } else if (category === 'vocab') {
    if (vocabSection) vocabSection.style.display = 'block';
    if (collSection) collSection.style.display = 'none';
  } else if (category === 'coll') {
    if (vocabSection) vocabSection.style.display = 'none';
    if (collSection) collSection.style.display = 'block';
  }
}


function updateLearningStats() {
  const totalVocab = typeof vocabList !== 'undefined' ? vocabList.length : 0;
  document.getElementById("totalVocabCount").innerText = totalVocab;

  const totalColl = typeof collocationList !== 'undefined' ? collocationList.length : 0;
  document.getElementById("totalCollCount").innerText = totalColl;

  let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
  document.getElementById("totalBookmarkCount").innerText = bookmarks.length;
}

window.addEventListener('DOMContentLoaded', () => {
  updateLearningStats();
});
function updateLearningStats() {
  const totalVocab = typeof vocabList !== 'undefined' ? vocabList.length : 0;
  document.getElementById("totalVocabCount").innerText = totalVocab;

  const totalColl = typeof collocationList !== 'undefined' ? collocationList.length : 0;
  document.getElementById("totalCollCount").innerText = totalColl;

  let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
  document.getElementById("totalBookmarkCount").innerText = bookmarks.length;
}

window.addEventListener('DOMContentLoaded', () => {
  updateLearningStats();
});

function exportData() {
  const data = {
    vocabList: typeof vocabList !== 'undefined' ? vocabList : [],
    collocationList: typeof collocationList !== 'undefined' ? collocationList : [],
    bookmarks: JSON.parse(localStorage.getItem('bookmarks')) || []
  };
  
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "vocabulary_backup.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}
function importData(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const importedData = JSON.parse(e.target.result);
      
      if (importedData.bookmarks) {
        localStorage.setItem('bookmarks', JSON.stringify(importedData.bookmarks));
      }
      
      alert;
      location.reload();
    } catch (error) {
      alert;
    }
  };
  reader.readAsText(file);
}

// Dark Mode Toggle Function
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  
  const isDarkMode = document.body.classList.contains('dark-mode');
  localStorage.setItem('darkMode', isDarkMode ? 'enabled' : 'disabled');
  
  const btn = document.getElementById('darkModeBtn');
  btn.innerText = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
}

window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    const btn = document.getElementById('darkModeBtn');
    if (btn) btn.innerText = '☀️ Light Mode';
  }
});

function setLoading(isLoading) {
  const loader = document.getElementById("loadingState");
  if (loader) {
    loader.style.display = isLoading ? "block" : "none";
  }
}

function checkEmptyState(listLength) {
  const emptyEl = document.getElementById("emptyState");
  if (emptyEl) {
    emptyEl.style.display = listLength === 0 ? "block" : "none";
  }
}
document.addEventListener('keydown', function(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault(); 
    
    const searchInput = document.querySelector('.search-input') || document.querySelector('input[type="text"]');
    
    if (searchInput) {
      searchInput.focus();
      searchInput.select(); 
    }
  }
});

function checkDailyStreak() {
  const lastLoginDate = localStorage.getItem("lastLoginDate");
  let currentStreak = parseInt(localStorage.getItem("dailyStreak")) || 0;
  
  // ယနေ့ရက်စွဲကို ယူမည် (အချိန်မပါဘဲ ရက်စွဲသက်သက်)
  const today = new Date().toDateString();

  if (lastLoginDate === today) {
    // ဒီနေ့ ဝင်ပြီးသားဖြစ်လျှင် အရေအတွက် မပြောင်းပါ
  } else {
    // မနေ့က ရက်စွဲကို တွက်မည်
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (lastLoginDate === yesterday.toDateString()) {
      currentStreak += 1;
    } else {
      currentStreak = 1;
    }

    localStorage.setItem("dailyStreak", currentStreak);
    localStorage.setItem("lastLoginDate", today);
  }

  const streakElement = document.getElementById("streakCount");
  if (streakElement) {
    streakElement.textContent = currentStreak;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  checkDailyStreak();
});

function openSecondWindow() {
  // vocabList variable ထဲက ဒေတာတွေကို တိုက်ရိုက် ယူသုံးပါမည်
  const data = (typeof vocabList !== 'undefined') ? vocabList : [];

  const dualWindow = window.open(
    '', 
    'VocabularyQuizWindow', 
    'width=700,height=800,left=100,top=100'
  );

  let tableRows = '';
  if (data.length === 0) {
    tableRows = `<tr><td colspan="3" style="text-align:center; padding: 15px;">No vocabulary found!</td></tr>`;
  } else {
    data.forEach((item) => {
      tableRows += `
        <tr style="border-bottom: 1px solid #e5e7eb;">
          <td style="padding: 10px; font-weight: bold; color: #4f46e5;">${item.word || item.Word || ''}</td>
          <td style="padding: 10px;">${item.meaning || item.Meaning || ''}</td>
          <td style="padding: 10px; color: #059669;">${item.collocation || item.Collocation || ''}</td>
        </tr>
      `;
    });
  }

  dualWindow.document.write(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Multi-Screen Vocabulary Study View</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 20px; background: #f8fafc; color: #334155; }
        .container { background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
        h2 { color: #1e293b; margin-top: 0; display: flex; justify-content: space-between; align-items: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        th { background: #f1f5f9; text-align: left; padding: 10px; border-bottom: 2px solid #cbd5e1; }
        .close-btn { padding: 6px 12px; background: #ef4444; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; }
        .close-btn:hover { background: #dc2626; }
      </style>
    </head>
    <body>
      <div class="container">
        <h2>
          <span>📚 Multi-Screen Study View</span>
          <button class="close-btn" onclick="window.close()">Close</button>
        </h2>
        <p style="color: #64748b;">ဒုတိယ Screen ပေါ်တွင် Vocabulary စာရင်းကို သီးသန့် ကြည့်ရှုလေ့လာနိုင်ပါသည်။</p>
        <table>
          <thead>
            <tr>
              <th>Word</th>
              <th>Meaning</th>
              <th>Collocation</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>
      </div>
    </body>
    </html>
  `);
  
  dualWindow.document.close();
}

const vocabData=JSON.parse(localStorage.getItem('vocabList'))||[];


