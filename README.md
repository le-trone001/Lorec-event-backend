 Lorec Event Backend — RESTful Event Management API

Bilingual Project Documentation: English & Français  
Tech Stack: TypeScript, Node.js, Express, Prisma ORM, Relational Database, JWT Authentication
 Overview
Lorec Event Backend is a structured, type-safe RESTful API built with TypeScript, Node.js, and Prisma ORM to power modern event discovery, ticketing, and organizer management platforms. Designed with clean modular architecture and strict input validation, it serves as the core backend engine for the Lorek Event Frontend application.
Key Features
- Secure Authentication & Authorization: Token-based user authentication and role-based access control for attendees and event organizers.
- Event Lifecycle Management: Full CRUD endpoints for creating, updating, publishing, and querying events by category, date, or location.
- Booking & Registration System: Transactional ticket reservation and attendee capacity tracking powered by Prisma ORM.
- Type-Safe Database Layer: Strongly typed schema modeling, migrations, and relational queries using Prisma and TypeScript.
Technical Architecture
- Runtime & Language: Node.js with TypeScript for end-to-end static type safety.
- ORM & Data Layer: Prisma ORM managing relational data models (Users, Events, Bookings, Categories).
- API Design: RESTful JSON endpoints with structured error handling and middleware validation.
- Companion Client: Connects directly to [Lorek Event Frontend](https://github.com/le-trone001/Lorek-event-frontend).
 Aperçu du Projet
Lorec Event Backend est une API RESTful typée et évolutive développée avec TypeScript, Node.js et Prisma ORM pour propulser une plateforme complète de gestion d'événements et de réservations. Conçue selon une architecture modulaire rigoureuse, elle constitue le moteur serveur principal de l'application Lorek Event Frontend.
Fonctionnalités Principales
- Authentification & Autorisation Sécurisées : Gestion des accès par jetons (JWT) et contrôle des rôles entre participants et organisateurs.
- Gestion Complète des Événements : Points d'accès REST (CRUD) pour créer, modifier, publier et filtrer les événements.
- Système de Réservation & Billetterie : Gestion transactionnelle des inscriptions et suivi des places disponibles via Prisma ORM.
- Couche Base de Données Typée : Modélisation relationnelle stricte et migrations sécurisées avec Prisma et TypeScript.
 Architecture Technique
- Environnement & Langage : Node.js et TypeScript garantissant la fiabilité du code.
- ORM & Données : Prisma ORM gérant les relations entre utilisateurs, événements et réservations.
- Application Associée : Conçue pour fonctionner avec [Lorek Event Frontend](https://github.com/le-trone001/Lorek-event-frontend).

 Author / Auteur: Mohamed Caro Camara — [GitHub Profile](https://github.com/le-trone001)
