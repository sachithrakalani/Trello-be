import { MigrationInterface, QueryRunner } from "typeorm";

export class AddRelationshipBoardsEntity1778343769216 implements MigrationInterface {
    name = 'AddRelationshipBoardsEntity1778343769216'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "boards" DROP CONSTRAINT "PK_6fba1fd3ab436fc77792a3258b4"`);
        await queryRunner.query(`ALTER TABLE "boards" DROP COLUMN "boardID"`);
        await queryRunner.query(`ALTER TABLE "boards" ADD "boardId" SERIAL NOT NULL`);
        await queryRunner.query(`ALTER TABLE "boards" ADD CONSTRAINT "PK_0d8a61707c1e37dcc800ae0eaf5" PRIMARY KEY ("boardId")`);
        await queryRunner.query(`ALTER TABLE "boards" ADD "workspaceIdWorkspaceId" integer`);
        await queryRunner.query(`ALTER TABLE "boards" ADD CONSTRAINT "FK_f57fb055af8ef29db62439a9210" FOREIGN KEY ("workspaceIdWorkspaceId") REFERENCES "workspace"("workspaceId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "boards" DROP CONSTRAINT "FK_f57fb055af8ef29db62439a9210"`);
        await queryRunner.query(`ALTER TABLE "boards" DROP COLUMN "workspaceIdWorkspaceId"`);
        await queryRunner.query(`ALTER TABLE "boards" DROP CONSTRAINT "PK_0d8a61707c1e37dcc800ae0eaf5"`);
        await queryRunner.query(`ALTER TABLE "boards" DROP COLUMN "boardId"`);
        await queryRunner.query(`ALTER TABLE "boards" ADD "boardID" SERIAL NOT NULL`);
        await queryRunner.query(`ALTER TABLE "boards" ADD CONSTRAINT "PK_6fba1fd3ab436fc77792a3258b4" PRIMARY KEY ("boardID")`);
    }

}
