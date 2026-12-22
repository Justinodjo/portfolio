# Portfolio odjo.tech

Frontend React 18 + Vite (racine) et API Java 21 + Spring Boot 4 + MySQL 8 (`backend/`).

## Avancement
- Lot 0 : build réparé, dépendances à jour.
- Lot 1 : socle API (tout refusé sauf `/actuator/health`) et migrations Flyway V1 à V5.
- Pas encore réalisé : authentification, CRUD, médias, pages projets, analytics, messages.

## Frontend
    npm ci
    npm run dev
    npm run build      # sortie dans dist/

Node 20.19 ou plus.

## API
Prérequis : JDK 21, Maven 3.9, MySQL 8.

    CREATE DATABASE portfolio CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
    CREATE USER 'portfolio'@'localhost' IDENTIFIED BY '<mot de passe>';
    GRANT ALL ON portfolio.* TO 'portfolio'@'localhost';

    export DB_USERNAME=portfolio DB_PASSWORD='<mot de passe>'
    mvn -f backend/pom.xml spring-boot:run

Flyway applique les migrations au démarrage. `DB_URL` et `SERVER_PORT` sont optionnels.