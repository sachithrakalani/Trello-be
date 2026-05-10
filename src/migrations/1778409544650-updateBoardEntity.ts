import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateBoardEntity1778409544650 implements MigrationInterface {
    name = 'UpdateBoardEntity1778409544650'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "boards" DROP CONSTRAINT "FK_f57fb055af8ef29db62439a9210"`);
        await queryRunner.query(`ALTER TABLE "boards" RENAME COLUMN "workspaceIdWorkspaceId" TO "workspaceId"`);
        await queryRunner.query(`ALTER TABLE "boards" ADD CONSTRAINT "FK_f13eef6b2a45019e1df9cfe9963" FOREIGN KEY ("workspaceId") REFERENCES "workspace"("workspaceId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "boards" DROP CONSTRAINT "FK_f13eef6b2a45019e1df9cfe9963"`);
        await queryRunner.query(`ALTER TABLE "boards" RENAME COLUMN "workspaceId" TO "workspaceIdWorkspaceId"`);
        await queryRunner.query(`ALTER TABLE "boards" ADD CONSTRAINT "FK_f57fb055af8ef29db62439a9210" FOREIGN KEY ("workspaceIdWorkspaceId") REFERENCES "workspace"("workspaceId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
