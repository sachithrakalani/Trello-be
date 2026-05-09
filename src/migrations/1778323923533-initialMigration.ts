import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1778323923533 implements MigrationInterface {
    name = 'InitialMigration1778323923533'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "workspace" ("workspaceId" SERIAL NOT NULL, "workspaceName" character varying NOT NULL, "ownerUserId" integer, CONSTRAINT "PK_31ccf7ebfeac0247ed339801a0d" PRIMARY KEY ("workspaceId"))`);
        await queryRunner.query(`CREATE TABLE "user" ("userId" SERIAL NOT NULL, "firstName" character varying NOT NULL, "lastName" character varying NOT NULL, "uasename" character varying NOT NULL, "email" character varying NOT NULL, "password" character varying NOT NULL, "workspaceNmae" character varying NOT NULL, CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email"), CONSTRAINT "PK_d72ea127f30e21753c9e229891e" PRIMARY KEY ("userId"))`);
        await queryRunner.query(`ALTER TABLE "workspace" ADD CONSTRAINT "FK_a217a61a8a2eaba507b99b492bf" FOREIGN KEY ("ownerUserId") REFERENCES "user"("userId") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "workspace" DROP CONSTRAINT "FK_a217a61a8a2eaba507b99b492bf"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`DROP TABLE "workspace"`);
    }

}
