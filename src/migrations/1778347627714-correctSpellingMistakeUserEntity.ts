import { MigrationInterface, QueryRunner } from "typeorm";

export class CorrectSpellingMistakeUserEntity1778347627714 implements MigrationInterface {
    name = 'CorrectSpellingMistakeUserEntity1778347627714'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "uasename" TO "username"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME COLUMN "username" TO "uasename"`);
    }

}
