import { MigrationInterface, QueryRunner } from "typeorm";

export class AddOnDeletePropertyInManyToOne1781007716024 implements MigrationInterface {
    name = 'AddOnDeletePropertyInManyToOne1781007716024'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "task" DROP CONSTRAINT "FK_d2275fe92da6a114d70796b7344"`);
        await queryRunner.query(`ALTER TABLE "list" DROP CONSTRAINT "FK_13c031132a29503f4b7f260973f"`);
        await queryRunner.query(`ALTER TABLE "task" ADD CONSTRAINT "FK_d2275fe92da6a114d70796b7344" FOREIGN KEY ("listId") REFERENCES "list"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "list" ADD CONSTRAINT "FK_13c031132a29503f4b7f260973f" FOREIGN KEY ("boardBoardId") REFERENCES "boards"("boardId") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "list" DROP CONSTRAINT "FK_13c031132a29503f4b7f260973f"`);
        await queryRunner.query(`ALTER TABLE "task" DROP CONSTRAINT "FK_d2275fe92da6a114d70796b7344"`);
        await queryRunner.query(`ALTER TABLE "list" ADD CONSTRAINT "FK_13c031132a29503f4b7f260973f" FOREIGN KEY ("boardBoardId") REFERENCES "boards"("boardId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "task" ADD CONSTRAINT "FK_d2275fe92da6a114d70796b7344" FOREIGN KEY ("listId") REFERENCES "list"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
