CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    university_id VARCHAR(50) NOT NULL UNIQUE,
    batch VARCHAR(20) NOT NULL,
    bio TEXT NULL,
    github_url VARCHAR(255) NULL,
    linkedin_url VARCHAR(255) NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE projects (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    github_url VARCHAR(255) NOT NULL,
    demo_url VARCHAR(255) NULL,
    visibility_status VARCHAR(20) NOT NULL DEFAULT 'pending',
    owner_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_projects_owner FOREIGN KEY (owner_id) REFERENCES students(id)
);

CREATE TABLE tech_stacks (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE project_tech_stacks (
    project_id INT NOT NULL,
    tech_stack_id INT NOT NULL,
    PRIMARY KEY (project_id, tech_stack_id),
    CONSTRAINT fk_pts_project FOREIGN KEY (project_id) REFERENCES projects(id),
    CONSTRAINT fk_pts_tech FOREIGN KEY (tech_stack_id) REFERENCES tech_stacks(id)
);

CREATE TABLE project_categories (
    project_id INT NOT NULL,
    category_id INT NOT NULL,
    PRIMARY KEY (project_id, category_id),
    CONSTRAINT fk_pc_project FOREIGN KEY (project_id) REFERENCES projects(id),
    CONSTRAINT fk_pc_category FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE project_likes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    project_id INT NOT NULL,
    student_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_project_likes_project FOREIGN KEY (project_id) REFERENCES projects(id),
    CONSTRAINT fk_project_likes_student FOREIGN KEY (student_id) REFERENCES students(id),
    CONSTRAINT uq_project_student_like UNIQUE (project_id, student_id)
);

