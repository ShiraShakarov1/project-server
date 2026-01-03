// MongoDB Sample Data - Assignment System
// Database: assignment_system_shira_leahle
// Created by: Shira Shakarov & Leahle Abrahams

// ========== USERS COLLECTION ==========
db.users.insertMany([
  {
    "_id": ObjectId("65a1b2c3d4e5f6789012345a"),
    "userId": "123456789",
    "name": "שירה שקרוב",
    "email": "shira@example.com",
    "password": "$2b$10$xyz123abcDEF456GHI789jkl", // teacher1234A (encrypted)
    "role": "Teacher",
    "createdAt": new Date("2024-01-15T10:00:00Z"),
    "updatedAt": new Date("2024-01-15T10:00:00Z")
  },
  {
    "_id": ObjectId("65a1b2c3d4e5f6789012345b"),
    "userId": "111111111",
    "name": "דני כהן",
    "email": "danny@example.com",
    "password": "$2b$10$abc123defGHI456JKL789mno", // student123A (encrypted)
    "role": "Student",
    "createdAt": new Date("2024-01-15T11:00:00Z"),
    "updatedAt": new Date("2024-01-15T11:00:00Z")
  },
  {
    "_id": ObjectId("65a1b2c3d4e5f6789012345c"),
    "userId": "222222222",
    "name": "לאה אברהמס",
    "email": "leah@example.com",
    "password": "$2b$10$def456ghiJKL789MNO012pqr", // student456B (encrypted)
    "role": "Student",
    "createdAt": new Date("2024-01-15T12:00:00Z"),
    "updatedAt": new Date("2024-01-15T12:00:00Z")
  }
]);

// ========== ASSIGNMENTS COLLECTION ==========
db.assignments.insertMany([
  {
    "_id": ObjectId("65a1b2c3d4e5f678901234aa"),
    "title": "תרגיל 1 - מבוא ל-Node.js",
    "description": "יצירת שרת בסיסי עם Express ו-MongoDB",
    "dueDate": new Date("2024-02-15T23:59:59Z"),
    "createdDate": new Date("2024-01-15T10:30:00Z"),
    "teacherId": "123456789"
  },
  {
    "_id": ObjectId("65a1b2c3d4e5f678901234bb"),
    "title": "תרגיל 2 - Authentication & JWT",
    "description": "מימוש מערכת אימות עם JWT ו-Middleware",
    "dueDate": new Date("2024-03-01T23:59:59Z"),
    "createdDate": new Date("2024-01-20T14:00:00Z"),
    "teacherId": "123456789"
  },
  {
    "_id": ObjectId("65a1b2c3d4e5f678901234cc"),
    "title": "תרגיל 3 - REST API Design",
    "description": "עיצוב ומימוש REST API מלא עם CRUD operations",
    "dueDate": new Date("2024-03-15T23:59:59Z"),
    "createdDate": new Date("2024-02-01T09:00:00Z"),
    "teacherId": "123456789"
  }
]);

// ========== SUBMISSIONS COLLECTION ==========
db.submissions.insertMany([
  {
    "_id": ObjectId("65a1b2c3d4e5f67890123aaa"),
    "studentId": "111111111",
    "assignmentId": ObjectId("65a1b2c3d4e5f678901234aa"),
    "githubLink": "https://github.com/danny-cohen/nodejs-assignment1",
    "partner": {
      "studentId": "222222222"
    },
    "grade": 95,
    "feedback": "עבודה מצוינת! הקוד נקי ומובן. המימוש של השרת מקצועי.",
    "submittedAt": new Date("2024-02-10T16:30:00Z"),
    "gradedAt": new Date("2024-02-12T10:00:00Z")
  },
  {
    "_id": ObjectId("65a1b2c3d4e5f67890123bbb"),
    "studentId": "222222222",
    "assignmentId": ObjectId("65a1b2c3d4e5f678901234bb"),
    "githubLink": "https://github.com/leah-abrahams/jwt-authentication",
    "grade": 88,
    "feedback": "עבודה טובה. יש לשפר את הטיפול בשגיאות ולהוסיף validation נוסף.",
    "submittedAt": new Date("2024-02-25T20:15:00Z"),
    "gradedAt": new Date("2024-02-27T14:30:00Z")
  },
  {
    "_id": ObjectId("65a1b2c3d4e5f67890123ccc"),
    "studentId": "111111111",
    "assignmentId": ObjectId("65a1b2c3d4e5f678901234cc"),
    "githubLink": "https://github.com/danny-cohen/rest-api-project",
    "submittedAt": new Date("2024-03-10T18:45:00Z")
    // לא נבדק עדיין - אין grade ו-feedback
  }
]);

// ========== INDEXES FOR PERFORMANCE ==========
// Users indexes
db.users.createIndex({ "userId": 1 }, { unique: true });
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "role": 1 });

// Assignments indexes
db.assignments.createIndex({ "teacherId": 1 });
db.assignments.createIndex({ "dueDate": 1 });

// Submissions indexes
db.submissions.createIndex({ "studentId": 1 });
db.submissions.createIndex({ "assignmentId": 1 });
db.submissions.createIndex({ "studentId": 1, "assignmentId": 1 }, { unique: true });

// ========== VERIFICATION QUERIES ==========
// בדיקה שהנתונים נוספו בהצלחה:

// ספירת משתמשים
print("Total Users: " + db.users.countDocuments());

// ספירת מטלות
print("Total Assignments: " + db.assignments.countDocuments());

// ספירת הגשות
print("Total Submissions: " + db.submissions.countDocuments());

// הצגת כל המשתמשים
print("\n=== USERS ===");
db.users.find({}, { password: 0 }).forEach(printjson);

// הצגת כל המטלות
print("\n=== ASSIGNMENTS ===");
db.assignments.find().forEach(printjson);

// הצגת כל ההגשות
print("\n=== SUBMISSIONS ===");
db.submissions.find().forEach(printjson);

print("\n✅ Sample data loaded successfully!");
print("Database: assignment_system_shira_leahle");
print("Ready for testing!");