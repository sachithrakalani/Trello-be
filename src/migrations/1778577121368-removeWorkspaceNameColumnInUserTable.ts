import { MigrationInterface, QueryRunner } from "typeorm";

export class RemoveWorkspaceNameColumnInUserTable1778577121368 implements MigrationInterface {
    name = 'RemoveWorkspaceNameColumnInUserTable1778577121368'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "workspaceName"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "workspaceName" character varying NOT NULL`);
    }

}
