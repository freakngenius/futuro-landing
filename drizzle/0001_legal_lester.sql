CREATE TABLE `betaSignups` (
	`id` int AUTO_INCREMENT NOT NULL,
	`firstName` varchar(100) NOT NULL,
	`lastName` varchar(100) NOT NULL,
	`email` varchar(320) NOT NULL,
	`webBrowser` varchar(50) NOT NULL,
	`roles` text NOT NULL,
	`industries` text NOT NULL,
	`howHeard` text,
	`agreedToTest` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `betaSignups_id` PRIMARY KEY(`id`)
);
