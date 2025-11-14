import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1763133202259 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`       
        CREATE TABLE movies  (
            id TEXT NOT NULL,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            director TEXT NOT NULL,
            year integer NOT NULL,
            rating TEXT NOT NULL,
            image TEXT NOT NULL,
            cast TEXT NOT NULL,
            createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY ("id")
        );        
          `),
      undefined;
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE movies`, undefined);
  }

}
