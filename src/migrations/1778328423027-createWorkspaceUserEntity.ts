import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateWorkspaceUserEntity1778328423027 implements MigrationInterface {
    name = 'CreateWorkspaceUserEntity1778328423027'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "workspace_users" ("id" SERIAL NOT NULL, "role" character varying NOT NULL, "joinedAt" TIMESTAMP NOT NULL DEFAULT now(), "trelloUserUserId" integer, "workspaceWorkspaceId" integer, CONSTRAINT "PK_6d52a8e2739982d783279cffe84" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "workspace" ADD "joinedAt" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "user" ADD "joinedAt" TIMESTAMP NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "workspace_users" ADD CONSTRAINT "FK_51d1d302f3cfc99737ce9818a4b" FOREIGN KEY ("trelloUserUserId") REFERENCES "user"("userId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "workspace_users" ADD CONSTRAINT "FK_8cf610e22d69bf1af50d9c070f0" FOREIGN KEY ("workspaceWorkspaceId") REFERENCES "workspace"("workspaceId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "workspace_users" DROP CONSTRAINT "FK_8cf610e22d69bf1af50d9c070f0"`);
        await queryRunner.query(`ALTER TABLE "workspace_users" DROP CONSTRAINT "FK_51d1d302f3cfc99737ce9818a4b"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "joinedAt"`);
        await queryRunner.query(`ALTER TABLE "workspace" DROP COLUMN "joinedAt"`);
        await queryRunner.query(`DROP TABLE "workspace_users"`);
    }

}
