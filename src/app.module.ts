import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoursesModule } from './courses/courses.module';
import { AcademicYearModule } from './academic_year/academic_year.module';
import { StudentsModule } from './students/students.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from './courses/entities/course.entity';
import { Student } from './students/entities/student.entity';
import { StudentCourseModule } from './student_course/student_course.module';
import { EventsModule } from './teacher/events/events.module';
import { Event } from './teacher/events/entities/event.entity';
import { CourseAttendModule } from './course_attend/course_attend.module';
import { CourseAttend } from './course_attend/entities/course_attend.entity';
import { ExamsModule } from './teacher/exams/exams.module';
import { Exam } from './teacher/exams/entities/exam.entity';
import { CourseInfoModule } from './course_info/course_info.module';
import { CourseInfo } from './course_info/entities/course_info.entity';
import { CourseReservationModule } from './course_reservation/course_reservation.module';
import { CourseReservation } from './course_reservation/entities/course_reservation.entity';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './teacher/users/users.module';
import { User } from './teacher/users/entities/user.entity';
// import { APP_GUARD } from '@nestjs/core';
// import { AuthGuard } from './auth/auth.guard';
import { ImagesModule } from './teacher/images/images.module';
import { Image } from './teacher/images/entities/image.entity';
import { VideosModule } from './videos/videos.module';
import { Video } from './videos/entities/video.entity';
import { SectionsModule } from './sections/sections.module';
import { Section } from './sections/entities/section.entity';
import { CardimgModule } from './cardimg/cardimg.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserquestionModule } from './teacher/userquestion/userquestion.module';
import { LessonModule } from './teacher/lesson/lesson.module';
import { Lesson } from './teacher/lesson/entities/lesson.entity';
import { Userquestion } from './teacher/userquestion/entities/userquestion.entity';
import { QuestionstudentsModule } from './teacher/questionstudents/questionstudents.module';
import { FirebaseAdminModule } from './auth/entities/firebase-admin';
import { AssignmentsModule } from './assignments/assignments.module';
import { Assignment } from './assignments/entities/assignment.entity';
import { DailytableModule } from './teacher/dailytable/dailytable.module';
import { Dailytable } from './teacher/dailytable/entities/dailytable.entity';
import { StudentCourse } from './student_course/entities/student_course.entity';
import { ContentModule } from './content/content.module';
import { Content } from './content/entities/content.entity';
// import { PdfImageModule } from './pdf-image/pdf-image.module';
import { PdfModule } from './pdf/pdf.module';
import { Pdf } from './pdf/entities/pdf.entity';
import { AttachmentsModule } from './attachments/attachments.module';
import { Attachment } from './attachments/entities/attachment.entity';
import { CodeModule } from './code/code.module';
import { Code } from './code/entities/code.entity';
import { EnrollmentModule } from './enrollment/enrollment.module';
import { Enrollment } from './enrollment/entities/enrollment.entity';
import { MaterialsModule } from './materials/materials.module';
import { Material } from './materials/entities/material.entity';
import { StudentquestionsModule } from './studentquestions/studentquestions.module';
import { Studentquestion } from './studentquestions/entities/studentquestion.entity';
import { CartModule } from './cart/cart.module';
import { Cart } from './cart/entities/cart.entity';


@Module({
  
  imports: [
    


    FirebaseAdminModule ,
  ConfigModule.forRoot({
  isGlobal: true,
  ignoreEnvFile: false, 
}),
TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (config: ConfigService) => ({
    type: 'mysql',
    host: config.get('DB_HOST'),
    port: Number(config.get('DB_PORT')),
    username: config.get('DB_USERNAME'),
    password: config.get('DB_PASSWORD'),
    database: config.get('DB_DATABASE'),

    entities: [
      Course, Material, Assignment, Student, Event,
      CourseAttend, Exam, CourseInfo, CourseReservation,
      User, Image, Video, Section, Lesson, Content,
      Userquestion, Dailytable, StudentCourse, Pdf,
      Attachment, Code, Enrollment, Studentquestion, Cart
    ],

    synchronize: true,
    retryAttempts: 10,
    retryDelay: 5000,
  }),
}),

    TypeOrmModule.forFeature([User]),





   
    CoursesModule, AcademicYearModule, StudentsModule, StudentCourseModule, EventsModule, CourseAttendModule, ExamsModule, CourseInfoModule, CourseReservationModule, AuthModule, UsersModule, ImagesModule, VideosModule, SectionsModule, CardimgModule, UserquestionModule, LessonModule, QuestionstudentsModule, AssignmentsModule, DailytableModule, ContentModule, PdfModule, AttachmentsModule, CodeModule, EnrollmentModule, MaterialsModule, StudentquestionsModule, CartModule,// PdfImageModule



  ],
  controllers: [AppController],
  providers: [AppService,],
})
export class AppModule {}
