// נתוני דוגמה לייבוא למונגו DB - עודכן עם הצפנת סיסמאות
// הרץ את הפקודות הבאות ב-MongoDB Compass או ב-CLI:

// 1. משתמשים לדוגמה (סיסמאות מוצפנות אוטומטית על ידי המערכת)
// השתמש ב-API של הרישום במקום הכנסה ידנית:

/*
POST /auth/register
{
  "userId": "123456789",
  "name": "שירה שקרוב",
  "email": "shira@example.com",
  "password": "teacher123",
  "role": "Teacher"
}

POST /auth/register
{
  "userId": "987654321",
  "name": "לאה אברהמס",
  "email": "leah@example.com",
  "password": "teacher123",
  "role": "Teacher"
}

POST /auth/register
{
  "userId": "111111111",
  "name": "דני כהן",
  "email": "danny@example.com",
  "password": "student123",
  "role": "Student"
}

POST /auth/register
{
  "userId": "222222222",
  "name": "מיכל לוי",
  "email": "michal@example.com",
  "password": "student123",
  "role": "Student"
}

POST /auth/register
{
  "userId": "333333333",
  "name": "יוסי ישראלי",
  "email": "yossi@example.com",
  "password": "student123",
  "role": "Student"
}
*/

// 2. תרגילים לדוגמה - השתמש ב-API:
/*
POST /teacher/assignments (עם טוקן מורה)
{
  "title": "תרגיל 1 - מבוא ל-Node.js",
  "description": "יצירת שרת בסיסי עם Express",
  "dueDate": "2025-02-15T23:59:59.000Z"
}

POST /teacher/assignments (עם טוקן מורה)
{
  "title": "תרגיל 2 - MongoDB ו-Mongoose",
  "description": "יצירת מודלים וחיבור למסד נתונים",
  "dueDate": "2025-03-01T23:59:59.000Z"
}

POST /teacher/assignments (עם טוקן מורה)
{
  "title": "תרגיל 3 - Authentication ו-JWT",
  "description": "מימוש מערכת הרשאות",
  "dueDate": "2025-03-15T23:59:59.000Z"
}
*/

// 3. הגשות לדוגמה - השתמש ב-API:
/*
POST /student/submissions (עם טוקן תלמיד)
{
  "assignmentId": "ASSIGNMENT_ID_FROM_RESPONSE",
  "githubLink": "https://github.com/student1/assignment1"
}

POST /student/submissions (עם טוקן תלמיד)
{
  "assignmentId": "ASSIGNMENT_ID_FROM_RESPONSE",
  "githubLink": "https://github.com/student2/assignment1",
  "partnerId": "PARTNER_USER_ID"
}

PUT /teacher/submissions/STUDENT_ID/ASSIGNMENT_ID (עם טוקן מורה)
{
  "grade": 85,
  "feedback": "עבודה טובה, יש מקום לשיפור בתיעוד"
}
*/

// הוראות הפעלה:
// 1. התחל את MongoDB
// 2. הפעל את השרת עם: npm run dev
// 3. השתמש בקובץ Postman המצורף לביצוע כל הפעולות
// 4. הסיסמאות יוצפנו אוטומטית על ידי המערכת
// 5. כל הפעולות מתועדות בלוגים

// אתגרים מוגשים:
// ✅ הצפנת סיסמאות עם bcrypt
// ✅ ממוצע כיתתי בהגשות התלמידים
// ✅ לוגים מפורטים לכל הפעולות
// ✅ בדיקות שגיאה מקיפות
// ✅ קובץ Postman מושלם