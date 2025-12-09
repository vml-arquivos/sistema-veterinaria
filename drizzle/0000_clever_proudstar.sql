CREATE TABLE `agendamentos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int,
	`tutorId` int NOT NULL,
	`petId` int NOT NULL,
	`veterinarioId` int,
	`tipoServico` enum('consulta','vacina','retorno','banho_tosa','cirurgia','emergencia','exame','internacao') NOT NULL,
	`dataHora` timestamp NOT NULL,
	`duracaoMinutos` int DEFAULT 30,
	`valor` decimal(10,2) DEFAULT '0',
	`status` enum('agendado','confirmado','em_atendimento','realizado','cancelado','faltou') NOT NULL DEFAULT 'agendado',
	`confirmadoCliente` boolean DEFAULT false,
	`observacoes` text,
	`prontuario` text,
	`prescricao` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `agendamentos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `categoriasBlog` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int,
	`nome` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`descricao` text,
	`ordem` int DEFAULT 0,
	`ativo` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `categoriasBlog_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `categoriasProdutos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int,
	`nome` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`descricao` text,
	`imagemUrl` text,
	`ordem` int DEFAULT 0,
	`ativo` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `categoriasProdutos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `clinicas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nome` varchar(255) NOT NULL,
	`cnpj` varchar(18),
	`email` varchar(320),
	`telefone` varchar(20),
	`whatsapp` varchar(20),
	`endereco` text,
	`cidade` varchar(100),
	`estado` varchar(2),
	`cep` varchar(10),
	`logoUrl` text,
	`corPrimaria` varchar(7) DEFAULT '#10b981',
	`corSecundaria` varchar(7) DEFAULT '#059669',
	`plano` enum('basico','profissional','enterprise') NOT NULL DEFAULT 'basico',
	`status` enum('ativo','inativo','trial','cancelado') NOT NULL DEFAULT 'ativo',
	`dataAssinatura` timestamp,
	`dataVencimento` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `clinicas_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `forumCategorias` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int,
	`nome` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`descricao` text,
	`icone` varchar(50),
	`cor` varchar(7),
	`ordem` int DEFAULT 0,
	`ativo` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `forumCategorias_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `forumTopicos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int,
	`categoriaId` int,
	`autorId` int,
	`titulo` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`conteudo` text NOT NULL,
	`status` enum('aberto','fechado','resolvido') NOT NULL DEFAULT 'aberto',
	`fixado` boolean DEFAULT false,
	`visualizacoes` int DEFAULT 0,
	`likes` int DEFAULT 0,
	`totalRespostas` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `forumTopicos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `pets` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int,
	`tutorId` int NOT NULL,
	`nome` varchar(255) NOT NULL,
	`especie` enum('cao','gato','ave','roedor','reptil','exotico','outro') NOT NULL,
	`raca` varchar(100),
	`sexo` enum('macho','femea','indefinido'),
	`dataNascimento` date,
	`peso` decimal(6,2),
	`cor` varchar(50),
	`porte` enum('mini','pequeno','medio','grande','gigante'),
	`castrado` boolean DEFAULT false,
	`fotoUrl` text,
	`status` enum('ativo','inativo','falecido') NOT NULL DEFAULT 'ativo',
	`alergias` text,
	`observacoes` text,
	`proximaVacina` date,
	`proximaConsulta` date,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `pets_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `postsBlog` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int,
	`categoriaId` int,
	`autorId` int,
	`titulo` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`resumo` text,
	`conteudo` text NOT NULL,
	`imagemDestaque` text,
	`status` enum('rascunho','publicado','agendado','arquivado') NOT NULL DEFAULT 'rascunho',
	`dataPublicacao` timestamp,
	`visualizacoes` int DEFAULT 0,
	`likes` int DEFAULT 0,
	`seoTitle` varchar(255),
	`seoDescription` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `postsBlog_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `produtos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int,
	`categoriaId` int,
	`nome` varchar(255) NOT NULL,
	`slug` varchar(255) NOT NULL,
	`descricao` text,
	`preco` decimal(10,2) NOT NULL,
	`precoPromocional` decimal(10,2),
	`estoque` int DEFAULT 0,
	`sku` varchar(100),
	`imagemPrincipal` text,
	`peso` decimal(8,3),
	`status` enum('ativo','inativo','esgotado') NOT NULL DEFAULT 'ativo',
	`destaque` boolean DEFAULT false,
	`totalVendas` int DEFAULT 0,
	`avaliacaoMedia` decimal(3,2) DEFAULT '0',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `produtos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tutores` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int,
	`userId` int,
	`nome` varchar(255) NOT NULL,
	`email` varchar(320),
	`telefone` varchar(20),
	`whatsapp` varchar(20),
	`cpf` varchar(14),
	`endereco` text,
	`cidade` varchar(100),
	`estado` varchar(2),
	`cep` varchar(10),
	`fotoUrl` text,
	`status` enum('ativo','inativo','bloqueado') NOT NULL DEFAULT 'ativo',
	`tipoCliente` enum('novo','carteira','vip') NOT NULL DEFAULT 'novo',
	`scoreEngajamento` int DEFAULT 0,
	`ultimaConsulta` timestamp,
	`totalConsultas` int DEFAULT 0,
	`totalGasto` decimal(10,2) DEFAULT '0',
	`observacoes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `tutores_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`openId` varchar(64) NOT NULL,
	`name` text,
	`email` varchar(320),
	`telefone` varchar(20),
	`loginMethod` varchar(64),
	`role` enum('user','admin','veterinario','atendente') NOT NULL DEFAULT 'user',
	`avatarUrl` text,
	`status` enum('ativo','inativo','suspenso') NOT NULL DEFAULT 'ativo',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`lastSignedIn` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_openId_unique` UNIQUE(`openId`)
);
--> statement-breakpoint
CREATE TABLE `veterinarios` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clinicaId` int,
	`userId` int,
	`nome` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`telefone` varchar(20),
	`crmv` varchar(50),
	`crmvUf` varchar(2),
	`especialidades` text,
	`fotoUrl` text,
	`bio` text,
	`status` enum('ativo','inativo','ferias') NOT NULL DEFAULT 'ativo',
	`aceitaEmergencia` boolean DEFAULT true,
	`avaliacaoMedia` decimal(3,2) DEFAULT '0',
	`totalConsultas` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `veterinarios_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `agendamentos` ADD CONSTRAINT `agendamentos_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `agendamentos` ADD CONSTRAINT `agendamentos_tutorId_tutores_id_fk` FOREIGN KEY (`tutorId`) REFERENCES `tutores`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `agendamentos` ADD CONSTRAINT `agendamentos_petId_pets_id_fk` FOREIGN KEY (`petId`) REFERENCES `pets`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `agendamentos` ADD CONSTRAINT `agendamentos_veterinarioId_veterinarios_id_fk` FOREIGN KEY (`veterinarioId`) REFERENCES `veterinarios`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `categoriasBlog` ADD CONSTRAINT `categoriasBlog_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `categoriasProdutos` ADD CONSTRAINT `categoriasProdutos_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `forumCategorias` ADD CONSTRAINT `forumCategorias_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `forumTopicos` ADD CONSTRAINT `forumTopicos_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `forumTopicos` ADD CONSTRAINT `forumTopicos_categoriaId_forumCategorias_id_fk` FOREIGN KEY (`categoriaId`) REFERENCES `forumCategorias`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `forumTopicos` ADD CONSTRAINT `forumTopicos_autorId_users_id_fk` FOREIGN KEY (`autorId`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `pets` ADD CONSTRAINT `pets_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `pets` ADD CONSTRAINT `pets_tutorId_tutores_id_fk` FOREIGN KEY (`tutorId`) REFERENCES `tutores`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `postsBlog` ADD CONSTRAINT `postsBlog_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `postsBlog` ADD CONSTRAINT `postsBlog_categoriaId_categoriasBlog_id_fk` FOREIGN KEY (`categoriaId`) REFERENCES `categoriasBlog`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `postsBlog` ADD CONSTRAINT `postsBlog_autorId_users_id_fk` FOREIGN KEY (`autorId`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `produtos` ADD CONSTRAINT `produtos_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `produtos` ADD CONSTRAINT `produtos_categoriaId_categoriasProdutos_id_fk` FOREIGN KEY (`categoriaId`) REFERENCES `categoriasProdutos`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `tutores` ADD CONSTRAINT `tutores_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `tutores` ADD CONSTRAINT `tutores_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `veterinarios` ADD CONSTRAINT `veterinarios_clinicaId_clinicas_id_fk` FOREIGN KEY (`clinicaId`) REFERENCES `clinicas`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `veterinarios` ADD CONSTRAINT `veterinarios_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;