import { Module } from '@nestjs/common';
import { UsersModule } from './modules/users/users.module';
import { MentorProfileModule } from './modules/mentor-profile/mentor-profile.module';
import { CourseCategoryModule } from './modules/course-category/course-category.module';
import { CourseModule } from './modules/course/course.module';
import { AssignedCourseModule } from './modules/assigned-course/assigned-course.module';
import { PurchasedCourseModule } from './modules/purchased-course/purchased-course.module';
import { RatingModule } from './modules/rating/rating.module';
import { LastActivityModule } from './modules/last-activity/last-activity.module';
import { SectionLessonModule } from './modules/lesson/section-lesson/section-lesson.module';
import { LessonModule } from './modules/lesson/lesson/lesson.module';
import { LessonViewModule } from './modules/lesson/lesson-view/lesson-view.module';
import { LessonFileModule } from './modules/lesson/lesson-file/lesson-file.module';
import { HomeworkModule } from './modules/lesson/homework/homework.module';
import { HomeworkSubmissionModule } from './modules/lesson/homework-submission/homework-submission.module';
import { ExamModule } from './modules/lesson/exam/exam.module';
import { StudentExamQuestionModule } from './modules/lesson/student-exam-question/student-exam-question.module';
import { ExamResultModule } from './modules/lesson/exam-result/exam-result.module';
import { QuestionModule } from './modules/lesson/question/question.module';
import { QuestionAnswerModule } from './modules/lesson/question-answer/question-answer.module';
import { DatabaseModule } from './core/database/database.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { PrismaService } from './core/database/database.service';


@Module({
  imports: [DatabaseModule,
    ConfigModule.forRoot({
      isGlobal: true
    }),
    AuthModule,
    UsersModule,
    MentorProfileModule,
    CourseCategoryModule,
    CourseModule,
    AssignedCourseModule,
    PurchasedCourseModule,
    RatingModule,
    LastActivityModule,
    SectionLessonModule,
    LessonModule,
    LessonViewModule,
    LessonFileModule,
    HomeworkModule,
    HomeworkSubmissionModule,
    ExamModule,
    StudentExamQuestionModule,
    ExamResultModule,
    QuestionModule,
    QuestionAnswerModule,
  ]
})
export class AppModule { }
