/*
 * Viral Tagline Generator
 *
 * This script powers a tiny SaaS-like experience where users can type
 * their name and instantly receive a personalised tagline. The taglines
 * are assembled from curated lists of adjectives, nouns and phrases to
 * produce fun and uplifting messages that users will want to share.
 */

// מילים המשמשות לבניית הסלוגנים. מערכים אלו נכתבו בעברית כדי ליצור
// סלוגנים אישיים ומחמיאים. ניתן להרחיב או לשנות אותם כרצונכם.
const ADJECTIVES = [
  'בלתי ניתן לעצירה',
  'חזוני',
  'אמיץ',
  'דינמי',
  'פורץ דרך',
  'יצירתי',
  'מגנטי',
  'נלהב',
  'מבריק',
  'כריזמטי',
  'נועז',
  'קורן',
  'נחוש',
  'חכם',
  'סקרן',
  'שאפתן',
  'שנון',
  'ממציא',
];

const ROLES = [
  'ממציא',
  'מספר סיפורים',
  'מנהיג חזון',
  'חלוץ',
  'מביא שינוי',
  'טווה חלומות',
  'משנה משחק',
  'יוצר',
  'אסטרטג',
  'ארכיטקט אפשרויות',
  'חוקר',
  'מגלה דרכים',
  'מכתיב טרנדים',
  'גורו',
  'משפיען',
  'נווט',
];

const PHRASES = [
  'שממציא מחדש את המחר',
  'שלא מפחד לחלום בגדול',
  'שמשאיר חותם בכל מקום',
  'שמאיר את הדרך לאחרים',
  'שמוביל מהפכה שקטה',
  'שמעורר השראה בכל רגע',
  'שמתווה נתיב חדש',
  'ששובר את המוסכמות',
  'שמגדיר מחדש את האפשרי',
  'שמייצר גלים של שינוי',
  'שמעצב עתיד מזהיר',
  'שכותב סיפורים שמדברים ללב',
];

/**
 * Returns a random item from an array.
 * @param {Array} arr
 */
function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Generates a tagline given a user name by assembling random parts.
 * @param {string} name
 */
function generateTagline(name) {
  const adjective = randomItem(ADJECTIVES);
  const role = randomItem(ROLES);
  const phrase = randomItem(PHRASES);
  // עיצוב הסלוגן. בעברית אין צורך בהמרת אות ראשונה; נשתמש בשם כפי שהוא
  const formattedName = name.trim();
  // הסלוגן יורכב בצורת "שם, ה{תואר} ה{תפקיד} {ביטוי}."
  return `${formattedName}, ה${adjective} ה${role} ${phrase}.`;
}

// DOM elements
const nameInput = document.getElementById('name-input');
const generateBtn = document.getElementById('generate-btn');
const resultSection = document.getElementById('result-section');
const taglineCard = document.getElementById('tagline-card');
const copyBtn = document.getElementById('copy-btn');

// Handle generation button click
generateBtn.addEventListener('click', () => {
  const name = nameInput.value.trim();
  if (!name) {
    alert('אנא הזן/י שם כדי ליצור סלוגן.');
    return;
  }
  const tagline = generateTagline(name);
  taglineCard.textContent = tagline;
  // הצגת אזור התוצאה וכפתור ההעתקה
  resultSection.classList.remove('hidden');
  copyBtn.classList.remove('hidden');
});

// Handle copy to clipboard functionality
copyBtn.addEventListener('click', async () => {
  const text = taglineCard.textContent;
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = 'הועתק!';
    setTimeout(() => {
      copyBtn.textContent = 'העתק/י ללוח';
    }, 2000);
  } catch (err) {
    console.error('לא ניתן להעתיק: ', err);
    alert('מצטערים, הדפדפן שלך אינו תומך בהעתקה ללוח.');
  }
});