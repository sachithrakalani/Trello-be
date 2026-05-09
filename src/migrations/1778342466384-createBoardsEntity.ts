import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateBoardsEntity1778342466384 implements MigrationInterface {
    name = 'CreateBoardsEntity1778342466384'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "boards" ("boardID" SERIAL NOT NULL, "boardName" character varying NOT NULL, "joinedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_6fba1fd3ab436fc77792a3258b4" PRIMARY KEY ("boardID"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "boards"`);
    }

}
