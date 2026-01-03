# הוראות הפעלה למערכת

## הפעלת הסרבר
1. פתח terminal בתיקיית הפרויקט הראשית
2. הרץ: `npm run build` (אם עדיין לא עשית)
3. הרץ: `npm start` או השתמש ב-`start-server.bat`

הסרבר יעלה על: http://localhost:3000

## הפעלת הקליינט React
1. פתח terminal נוסף
2. נווט לתיקיית client: `cd client`
3. התקן תלויות: `npm install`
4. הפעל: `npm start`

הקליינט יעלה על: http://localhost:3001

## הפעלה מהירה
- הפעל את `start-server.bat` לסרבר
- הפעל את `start-client.bat` לקליינט

## בדיקת החיבור
- הסרבר צריך לרוץ על פורט 3000
- הקליינט צריך לרוץ על פורט 3001
- הקליינט מתחבר לסרבר דרך http://localhost:3000

## קבצי HTML חלופיים
- `client/index.html` - גרסה פשוטה שעובדת ישירות
- `client/src/` - אפליקציית React מלאה