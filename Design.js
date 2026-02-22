// Design database for Zen class programme
// users
// codekata
// attendance
// topics
// tasks
// company_drives
// mentors

// Create Database
use zen_class

// Create Collections
db.createCollection("users")
db.createCollection("codekata")
db.createCollection("attendance")
db.createCollection("topics")
db.createCollection("tasks")
db.createCollection("company_drives")
db.createCollection("mentors")

// Insert Sample Users Data
db.users.insertMany([
  { user_id: 1, name: "Ravi", email: "ravi@gmail.com" },
  { user_id: 2, name: "Ramya", email: "ramya@gmail.com" },
  { user_id: 3, name: "Pooja", email: "pooja@gmail.com" },
  { user_id: 4, name: "Rahul", email: "rahul@gmail.com" },
  { user_id: 5, name: "Ganesh", email: "ganesh@gmail.com" },
  { user_id: 6, name: "Harish", email: "harish@gmail.com" }
])

// Insert Sample codekata Data
db.codekata.insertMany([
  { user_id: 1, problems_solved: 120 },
  { user_id: 2, problems_solved: 80 },
  { user_id: 3, problems_solved: 150 },
  { user_id: 4, problems_solved: 60 },
  { user_id: 5, problems_solved: 95 },
  { user_id: 6, problems_solved: 40 }
])  

// Insert Sample attendance Data
db.attendance.insertMany([
  { user_id: 1, date: ISODate("2020-10-16"), status: "present" },
  { user_id: 2, date: ISODate("2020-10-18"), status: "absent" },
  { user_id: 3, date: ISODate("2020-10-20"), status: "absent" },
  { user_id: 4, date: ISODate("2020-10-22"), status: "present" },
  { user_id: 5, date: ISODate("2024-10-25"), status: "absent" },
  { user_id: 6, date: ISODate("2021-10-28"), status: "absent" }
])

// Insert Sample topics Data
db.topics.insertMany([
  { topic_id: 1, topic: "MongoDB", date: ISODate("2020-10-05") },
  { topic_id: 2, topic: "NodeJS", date: ISODate("2020-10-15") },
  { topic_id: 3, topic: "React", date: ISODate("2020-09-28") }
])

// Insert Sample tasks Data
db.tasks.insertMany([
  { task_id: 1, topic_id: 1, user_id: 1, submitted: true,  date: ISODate("2020-10-10") },
  { task_id: 2, topic_id: 2, user_id: 2, submitted: false, date: ISODate("2020-10-18") },
  { task_id: 3, topic_id: 2, user_id: 3, submitted: false, date: ISODate("2020-10-20") },
  { task_id: 4, topic_id: 1, user_id: 4, submitted: true,  date: ISODate("2020-10-22") },
  { task_id: 5, topic_id: 2, user_id: 5, submitted: false, date: ISODate("2020-10-25") },
  { task_id: 6, topic_id: 1, user_id: 6, submitted: false, date: ISODate("2020-10-28") }
])

// Insert Sample company_drives Data
db.company_drives.insertMany([
  { drive_id: 1, company: "Google", date: ISODate("2020-10-16"), students: [1,2,3] },
  { drive_id: 2, company: "Amazon", date: ISODate("2020-10-25"), students: [3,4,5] },
  { drive_id: 3, company: "TCS",    date: ISODate("2020-11-02"), students: [6] }
])

// Insert Sample mentors Data
db.mentors.insertMany([
  { mentor_id: 1, name: "Sanjay", mentee_count: 12 },
  { mentor_id: 2, name: "Priya",  mentee_count: 18 },
  { mentor_id: 3, name: "Arun",   mentee_count: 25 }
])

// Find all the topics and tasks which are thought in the month of October
// Topics in October
db.topics.find({
  date: {
    $gte: ISODate("2020-10-01"),
    $lte: ISODate("2020-10-31")
  }
})

// output
// [
//   {
//     _id: ObjectId('699aec193dfef79f9d7c2910'),
//     topic_id: 1,
//     topic: 'MongoDB',
//     date: ISODate('2020-10-05T00:00:00.000Z')
//   },
//   {
//     _id: ObjectId('699aec193dfef79f9d7c2911'),
//     topic_id: 2,
//     topic: 'NodeJS',
//     date: ISODate('2020-10-20T00:00:00.000Z')
//   }
// ]

// Tasks in October
db.tasks.find({
  date: {
    $gte: ISODate("2020-10-01"),
    $lte: ISODate("2020-10-31")
  }
})
// output
// [
//   {
//     _id: ObjectId('699aecf63dfef79f9d7c2913'),
//     task_id: 1,
//     topic_id: 1,
//     user_id: 1,
//     submitted: true,
//     date: ISODate('2020-10-10T00:00:00.000Z')
//   },
//   {
//     _id: ObjectId('699aecf63dfef79f9d7c2914'),
//     task_id: 2,
//     topic_id: 2,
//     user_id: 2,
//     submitted: false,
//     date: ISODate('2020-10-18T00:00:00.000Z')
//   },
//   {
//     _id: ObjectId('699aecf63dfef79f9d7c2915'),
//     task_id: 3,
//     topic_id: 2,
//     user_id: 3,
//     submitted: false,
//     date: ISODate('2020-10-20T00:00:00.000Z')
//   },
//   {
//     _id: ObjectId('699b0153a31948d5f77c2911'),
//     task_id: 4,
//     topic_id: 1,
//     user_id: 4,
//     submitted: true,
//     date: ISODate('2020-10-22T00:00:00.000Z')
//   },
//   {
//     _id: ObjectId('699b0153a31948d5f77c2912'),
//     task_id: 5,
//     topic_id: 2,
//     user_id: 5,
//     submitted: false,
//     date: ISODate('2020-10-25T00:00:00.000Z')
//   },
//   {
//     _id: ObjectId('699b0153a31948d5f77c2913'),
//     task_id: 6,
//     topic_id: 1,
//     user_id: 6,
//     submitted: false,
//     date: ISODate('2020-10-28T00:00:00.000Z')
//   }
// ]

// Find all the company drives which appeared between 15 oct-2020 and 31-oct-2020
db.company_drives.find({
  date: {
    $gte: ISODate("2020-10-15"),
    $lte: ISODate("2020-10-31")
  }
})

// output
// [
//   {
//     _id: ObjectId('699af4a73dfef79f9d7c291f'),
//     drive_id: 1,
//     company: 'Google',
//     date: ISODate('2020-10-15T00:00:00.000Z'),
//     students: [ 1, 2 ]
//   },
//   {
//     _id: ObjectId('699af4a73dfef79f9d7c2920'),
//     drive_id: 2,
//     company: 'Amazon',
//     date: ISODate('2020-10-25T00:00:00.000Z'),
//     students: [ 2, 3 ]
//   }
// ]

// Find all the company drives and students who are appeared for the placement.
db.company_drives.find(
  {},
  { company: 1, students: 1, _id: 0 }
)

// output
// [
//   { company: 'Google', students: [ 1, 2 ] },
//   { company: 'Amazon', students: [ 2, 3 ] },
//   { company: 'TCS', students: [ 1 ] }
// ]

// Find the number of problems solved by the user in codekata
db.codekata.find(
  {},
  { user_id: 1, problems_solved: 1, _id: 0 }
)

// output
// [
//   { user_id: 1, problems_solved: 120 },
//   { user_id: 2, problems_solved: 80 },
//   { user_id: 3, problems_solved: 150 },
//   { user_id: 4, problems_solved: 60 },
//   { user_id: 5, problems_solved: 95 },
//   { user_id: 6, problems_solved: 40 }
// ]

// Find all the mentors with who has the mentee's count more than 15
db.mentors.find({
  mentee_count: { $gt: 15 }
})

// output
// [
//   {
//     _id: ObjectId('699aef2e3dfef79f9d7c291a'),
//     mentor_id: 2,
//     name: 'Priya',
//     mentee_count: 18
//   },
//   {
//     _id: ObjectId('699aef2e3dfef79f9d7c291b'),
//     mentor_id: 3,
//     name: 'Arun',
//     mentee_count: 25
//   }
// ]

// Find the number of users who are absent and task is not submitted  between 15 oct-2020 and 31-oct-2020
db.attendance.aggregate([
  {
    $match: {
      status: "absent",
      date: {
        $gte: ISODate("2020-10-15"),
        $lte: ISODate("2020-10-31")
      }
    }
  },
  {
    $lookup: {
      from: "tasks",
      localField: "user_id",
      foreignField: "user_id",
      as: "task_info"
    }
  },
  {
    $match: {
      "task_info.submitted": false
    }
  },
  {
    $count: "absent_and_not_submitted_users"
  }
])

// output
// [ { absent_and_not_submitted_users: 4 } ]