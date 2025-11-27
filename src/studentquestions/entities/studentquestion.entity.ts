import { Course } from "src/courses/entities/course.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Studentquestion {

    @PrimaryGeneratedColumn()
    id:number;
    @Column({nullable:true,default:"1"})
    status:number
    @Column({nullable: true,default:"شحن محفظتك"})
    name:string
    @Column()
    text:string
    @CreateDateColumn()
      createdAt: Date;
    
      @UpdateDateColumn()
      updatedAt: Date;
      @ManyToOne(()=>Course,(course)=>course.student_id,{nullable:true})
      course:Course;
}
