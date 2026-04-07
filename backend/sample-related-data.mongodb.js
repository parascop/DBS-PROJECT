// Run these commands in MongoDB shell / mongosh after replacing the sample
// project and user ObjectIds with ones from your own database.
//
// Important:
// 1. Projects must exist already in the `projects` collection.
// 2. Users must exist already in the `users` collection.
// 3. Projects you want visible on the public site should have:
//    { approvalStatus: "approved" }

use("test");

// Optional cleanup for old broken rows created with null business IDs.
db.projecttechstacks.deleteMany({ techStackId: null });
db.projectcategories.deleteMany({ categoryId: null });
db.projectlikes.deleteMany({ likeId: null });

// Sample projects and users.
// Replace these with actual IDs from your own database before inserting.
const project1 = ObjectId("6613c9a2b7e4f23d1a001001");
const project2 = ObjectId("6613c9a2b7e4f23d1a001002");
const project3 = ObjectId("6613c9a2b7e4f23d1a001003");
const project4 = ObjectId("6613c9a2b7e4f23d1a001004");
const project5 = ObjectId("6613c9a2b7e4f23d1a001005");

const user1 = ObjectId("6613d4f8b7e4f23d1a009001");
const user2 = ObjectId("6613d4f8b7e4f23d1a009002");
const user3 = ObjectId("6613d4f8b7e4f23d1a009003");
const user4 = ObjectId("6613d4f8b7e4f23d1a009004");
const user5 = ObjectId("6613d4f8b7e4f23d1a009005");

// Optional: make inserted projects visible publicly on the site.
db.projects.updateMany(
  { _id: { $in: [project1, project2, project3, project4, project5] } },
  { $set: { approvalStatus: "approved" } }
);

db.projecttechstacks.insertMany([
  {
    techStackId: ObjectId("665500000000000000000001"),
    project: project1,
    name: "React"
  },
  {
    techStackId: ObjectId("665500000000000000000002"),
    project: project1,
    name: "Node.js"
  },
  {
    techStackId: ObjectId("665500000000000000000003"),
    project: project2,
    name: "MongoDB"
  },
  {
    techStackId: ObjectId("665500000000000000000004"),
    project: project3,
    name: "Express.js"
  },
  {
    techStackId: ObjectId("665500000000000000000005"),
    project: project4,
    name: "Tailwind CSS"
  }
]);

db.projectcategories.insertMany([
  {
    categoryId: ObjectId("666600000000000000000001"),
    project: project1,
    name: "Web Development"
  },
  {
    categoryId: ObjectId("666600000000000000000002"),
    project: project2,
    name: "Machine Learning"
  },
  {
    categoryId: ObjectId("666600000000000000000003"),
    project: project3,
    name: "Data Science"
  },
  {
    categoryId: ObjectId("666600000000000000000004"),
    project: project4,
    name: "Mobile App"
  },
  {
    categoryId: ObjectId("666600000000000000000005"),
    project: project5,
    name: "Cloud Computing"
  }
]);

db.projectlikes.insertMany([
  {
    likeId: ObjectId("667700000000000000000001"),
    project: project1,
    user: user1
  },
  {
    likeId: ObjectId("667700000000000000000002"),
    project: project1,
    user: user2
  },
  {
    likeId: ObjectId("667700000000000000000003"),
    project: project2,
    user: user3
  },
  {
    likeId: ObjectId("667700000000000000000004"),
    project: project3,
    user: user4
  },
  {
    likeId: ObjectId("667700000000000000000005"),
    project: project4,
    user: user5
  }
]);

// Verification queries.
db.projecttechstacks.find({ project: project1 });
db.projectcategories.find({ project: project1 });
db.projectlikes.find({ project: project1 });
