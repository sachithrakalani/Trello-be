import { MigrationInterface, QueryRunner } from "typeorm";

export class AddListEntity1779192483406 implements MigrationInterface {
    name = 'AddListEntity1779192483406'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "list" ("id" SERIAL NOT NULL, "listName" character varying NOT NULL, "boardBoardId" integer, CONSTRAINT "PK_d8feafd203525d5f9c37b3ed3b9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "list" ADD CONSTRAINT "FK_13c031132a29503f4b7f260973f" FOREIGN KEY ("boardBoardId") REFERENCES "boards"("boardId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "list" DROP CONSTRAINT "FK_13c031132a29503f4b7f260973f"`);
        await queryRunner.query(`DROP TABLE "list"`);
    }

}
