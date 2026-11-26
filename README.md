# WebApplication – Entwicklungsprojekt mit Login-Funktionalität

## Projektbeschreibung

Dieses Projekt wurde im Rahmen der Teilprüfung 1
zur praktischen Anwendung von Git und GitHub erstellt.

Als Beispiel wird eine einfache Webanwendung mit
einer Login-Funktionalität entwickelt.

## Verwendete Technologien

- HTML
- CSS
- JavaScript
- Git
- GitHub

## Ziel des Projekts

Das Ziel des Projekts ist die praktische Umsetzung
folgender Aufgaben:

- Initialisierung eines lokalen Git-Repositorys
- Konfiguration einer `.gitignore`-Datei
- Erstellung und Verwaltung von Branches
- Durchführung von Commits und Merging
- Einrichtung eines Remote-Repositorys auf GitHub
- Verwaltung von Issues und Milestones

## Branch-Strategie

| Branch | Beschreibung |
| --- | --- |
| `main` | Stabiler Projektstand |
| `develop` | Entwicklungsbranch |
| `feature-login` | Entwicklung der Login-Funktionalität |

## Login-Funktionalität

Die Login-Funktionalität dient als Beispiel für die
Entwicklung eines neuen Features.

Die Authentifizierung wird lokal mit JavaScript
simuliert und benötigt keine Datenbank oder
Backend-Anwendung.

**Hinweis:** Die simulierte Authentifizierung ist
ausschließlich für Demonstrationszwecke vorgesehen
und nicht für den produktiven Einsatz geeignet.

## Anwendung starten

Die Anwendung benötigt keine zusätzlichen Abhängigkeiten
und keinen Webserver.

Zum Starten muss die Datei `index.html` in einem
Webbrowser geöffnet werden.

Unter Windows kann die Anwendung auch über Git Bash
gestartet werden:

```bash
start index.html
```

## Testzugangsdaten

| Feld | Wert |
| --- | --- |
| Benutzername | demo |
| Passwort | Demo123 |

## Funktionalitäten

- Eingabe von Benutzername und Passwort
- Überprüfung der Pflichtfelder
- Simulierte Authentifizierung
- Anzeige einer Erfolgsmeldung
- Anzeige einer Fehlermeldung bei falschen Zugangsdaten

## Sicherheitshinweis

Die Zugangsdaten dienen ausschließlich zu Testzwecken.

Die Authentifizierung erfolgt lokal im Browser und
ist nicht für den produktiven Einsatz geeignet.
Eine produktive Anwendung benötigt eine serverseitige
Authentifizierung und eine sichere Passwortverwaltung.
