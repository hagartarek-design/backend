import { Assignment } from "src/assignments/entities/assignment.entity";
import { Lesson } from "src/teacher/lesson/entities/lesson.entity";
import { Student } from "src/students/entities/student.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import {Exam}from 'src/teacher/exams/entities/exam.entity';
@Entity()
export class Userquestion {

@PrimaryGeneratedColumn()
id:number
@Column()
name:string
@Column({default:false})
solved:boolean
 @ManyToOne(() => Lesson, (lesson) => lesson.questions, {})
lesson: Lesson;
@ManyToOne(()=>Exam,(exam)=>exam.questions,{nullable:true})
exam:Exam;
 @ManyToOne(() => Assignment, (assignments) => assignments.questions, {})
assignments: Assignment;
@OneToMany(()=>Student,(students)=>students.questions,{})
students:Student[]
@Column()
month_by_year:string
@OneToMany(()=>Lesson,(lessons)=>lessons.userquestions,{})
lessons:Lesson
@Column()
teacher_answer:string
@Column()
student_answer:string
@Column({default:false})
trueAnswer:boolean
@Column({default:false})
trueAnswerExam:boolean
@Column({nullable:true})
studentAnswerExam:string
}
