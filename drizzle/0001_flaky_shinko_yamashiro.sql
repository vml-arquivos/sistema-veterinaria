CREATE TABLE `avisos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int,
	`tipo` enum('campanha','adocao','promocao','aviso') NOT NULL,
	`titulo` varchar(255) NOT NULL,
	`descricao` text NOT NULL,
	`ativo` boolean DEFAULT true,
	`dataInicio` timestamp,
	`dataFim` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `avisos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `depoimentos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int,
	`nome` varchar(255) NOT NULL,
	`pet` varchar(255),
	`texto` text NOT NULL,
	`avaliacao` int NOT NULL,
	`foto` text,
	`aprovado` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `depoimentos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `avisos` ADD CONSTRAINT `avisos_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `depoimentos` ADD CONSTRAINT `depoimentos_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;