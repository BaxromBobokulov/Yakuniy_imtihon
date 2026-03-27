-- AlterTable
ALTER TABLE "AssignedCourse" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "CourseCategory" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Exam" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "ExamResult" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Homework" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "HomeworkSubmission" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "LastActivity" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Lesson" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "LessonFile" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "LessonView" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "PurchasedCourse" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Question" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "QuestionAnswer" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Rating" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "SectionLesson" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "StudentExamQuestion" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "Users" ADD COLUMN     "isactive" BOOLEAN NOT NULL DEFAULT true;
