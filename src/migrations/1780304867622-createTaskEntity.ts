import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTaskEntity1780304867622 implements MigrationInterface {
    name = 'CreateTaskEntity1780304867622'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "task" ("taskId" SERIAL NOT NULL, "taskName" character varying NOT NULL, "taskDescription" character varying, "joinedAt" TIMESTAMP NOT NULL DEFAULT now(), "startDate" TIMESTAMP, "endDate" TIMESTAMP, "listId" integer, CONSTRAINT "PK_c5a68aa4b5c8d38a06f8e8d4c57" PRIMARY KEY ("taskId"))`);
        await queryRunner.query(`ALTER TABLE "task" ADD CONSTRAINT "FK_d2275fe92da6a114d70796b7344" FOREIGN KEY ("listId") REFERENCES "list"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "task" DROP CONSTRAINT "FK_d2275fe92da6a114d70796b7344"`);
        await queryRunner.query(`DROP TABLE "task"`);
    }

}
