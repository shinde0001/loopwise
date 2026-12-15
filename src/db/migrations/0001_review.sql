CREATE TABLE `review` (
	`user_id` text NOT NULL,
	`lesson_id` text NOT NULL,
	`step` integer DEFAULT 0 NOT NULL,
	`due_at` integer,
	`last_at` integer,
	PRIMARY KEY(`user_id`, `lesson_id`),
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
