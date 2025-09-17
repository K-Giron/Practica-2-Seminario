CREATE DATABASE IF NOT EXISTS RecipeBoxCloud;
USE RecipeBoxCloud;

CREATE TABLE Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(25) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    profile_img VARCHAR(100) NOT NULL,
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Recipes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description VARCHAR(5000) NOT NULL,
    picture VARCHAR(100),
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    id_user INT NOT NULL,
    FOREIGN KEY (id_user) REFERENCES Users(id)
);

CREATE TABLE FavoriteRecipes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_user INT NOT NULL,
    id_recipe INT NOT NULL,
    FOREIGN KEY (id_user) REFERENCES Users(id),
    FOREIGN KEY (id_recipe) REFERENCES Recipes(id),
    UNIQUE (id_user, id_recipe)
);

INSERT INTO Users (username, email, password, profile_img) VALUES
('juan12', 'juan12@example.com', 'hashpass1', 'profiles/juanito.jpg'),
('maria23', 'maria23@example.com', 'hashpass2', 'profiles/maria.jpg'),
('mario5', 'mario5@example.com', 'hashpass3', 'profiles/chef.jpg'),
('lupita', 'lupita@example.com', 'hashpass4', 'profiles/lupita.jpg'),
('pedro99', 'pedro99@example.com', 'hashpass5', 'profiles/pedro.jpg');

INSERT INTO Recipes (title, description, picture, id_user) VALUES
('Spaghetti Bolognese', 'Receta clásica de pasta con salsa boloñesa.', 'recipes/spaghetti.jpg', 1),
('Tacos al Pastor', 'Tacos mexicanos con carne de cerdo marinada.', 'recipes/tacos.jpg', 2),
('Ensalada César', 'Ensalada fresca con pollo, lechuga y aderezo César.', 'recipes/cesar.jpg', 3),
('Pizza Margarita', 'Pizza italiana con tomate, mozzarella y albahaca.', 'recipes/pizza.jpg', 1),
('Sopa de Tortilla', 'Sopa mexicana con tiras de tortilla frita.', 'recipes/sopa.jpg', 2),
('Brownies de Chocolate', 'Brownies húmedos y esponjosos con nueces.', 'recipes/brownies.jpg', 4),
('Paella Valenciana', 'Arroz español con mariscos y verduras.', 'recipes/paella.jpg', 5),
('Pollo al Curry', 'Pollo cocinado con especias y salsa de curry.', 'recipes/curry.jpg', 3),
('Guacamole Casero', 'Dip mexicano de aguacate con cebolla y tomate.', 'recipes/guacamole.jpg', 4),
('Sushi Roll California', 'Rollo de sushi con aguacate, cangrejo y pepino.', 'recipes/sushi.jpg', 5);

INSERT INTO FavoriteRecipes (id_user, id_recipe) VALUES
(1, 2),
(2, 1),
(3, 6);

SELECT u.username AS usuario, r.title AS receta
FROM FavoriteRecipes f
JOIN Users u ON f.id_user = u.id
JOIN Recipes r ON f.id_recipe = r.id;

SELECT * FROM Users;
SELECT * FROM Recipes;
SELECT * FROM FavoriteRecipes;

