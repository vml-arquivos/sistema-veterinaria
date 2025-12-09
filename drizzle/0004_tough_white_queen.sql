CREATE TABLE `chatMayaHistorico` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int NOT NULL,
	`tutorId` int,
	`agendamentoId` int,
	`mensagem` text NOT NULL,
	`remetente` enum('cliente','maya') NOT NULL,
	`tom` enum('preocupado','direto','conversador','irritado','neutro'),
	`contexto` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `chatMayaHistorico_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `clinicasIntegracoes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int NOT NULL,
	`googleCalendarId` varchar(255) NOT NULL,
	`n8nWebhookUrl` varchar(500),
	`n8nWebhookSecret` varchar(255),
	`googleAccessToken` text,
	`googleRefreshToken` text,
	`googleTokenExpiresAt` timestamp,
	`whatsappApiUrl` varchar(500),
	`whatsappApiKey` varchar(255),
	`ativo` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `clinicasIntegracoes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `usuarioClinicaAcesso` (
	`id` int AUTO_INCREMENT NOT NULL,
	`usuarioId` int NOT NULL,
	`clinicaId` int NOT NULL,
	`role` enum('admin','gerente','veterinario','atendente','cliente') NOT NULL,
	`ativo` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `usuarioClinicaAcesso_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `chatMayaHistorico` ADD CONSTRAINT `chatMayaHistorico_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `chatMayaHistorico` ADD CONSTRAINT `chatMayaHistorico_tutorId_tutores_id_fk` FOREIGN KEY (`tutorId`) REFERENCES `tutores`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `chatMayaHistorico` ADD CONSTRAINT `chatMayaHistorico_agendamentoId_agendamentos_id_fk` FOREIGN KEY (`agendamentoId`) REFERENCES `agendamentos`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `clinicasIntegracoes` ADD CONSTRAINT `clinicasIntegracoes_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `usuarioClinicaAcesso` ADD CONSTRAINT `usuarioClinicaAcesso_usuarioId_users_id_fk` FOREIGN KEY (`usuarioId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `usuarioClinicaAcesso` ADD CONSTRAINT `usuarioClinicaAcesso_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;