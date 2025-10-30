import { Todo } from "src/todo/todo.entity";
import { Column, CreateDateColumn, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Entity } from "typeorm";

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    email: string;

    @Column()
    password: string;

    @CreateDateColumn({
        type: 'timestamp without time zone',
        name: 'created_at',
      })
      createdAt: Date;
    
      @UpdateDateColumn({
        type: 'timestamp without time zone',
        name: 'updated_at',
      })
      updatedAt: Date;

    @OneToMany(() => Todo, (todo) => todo.user)
    todos: Todo[];

}   