// Wir warten, bis die gesamte HTML-Seite geladen ist
document.addEventListener('DOMContentLoaded', function() {

    // --- Logik für das Akkordeon (Frage-Antwort) ---
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            // Die Antwort, die direkt nach der Frage kommt
            const answer = question.nextElementSibling;

            // Fügt die 'active' Klasse hinzu oder entfernt sie
            question.classList.toggle('active');
            answer.classList.toggle('active');

            // Ändert das Icon von + zu - und umgekehrt
            const icon = question.querySelector('.icon');
            if (question.classList.contains('active')) {
                icon.textContent = '-';
            } else {
                icon.textContent = '+';
            }
        });
    });

    const themeToggleButton = document.getElementById('theme-toggle-button');
    const body = document.body;

    // Funktion zum Anwenden des Themes und Aktualisieren des Buttons
    function applyTheme(theme) {
        if (theme === 'dark') {
            body.classList.add('dark-theme');
            themeToggleButton.textContent = 'Wechsle zum Light Mode';
        } else {
            body.classList.remove('dark-theme');
            themeToggleButton.textContent = 'Wechsle zum Dark Mode';
        }
    }

    // Beim Laden der Seite: Prüfen, ob ein Theme im localStorage gespeichert ist
    const savedTheme = localStorage.getItem('theme') || 'light'; // Standard ist 'light'
    applyTheme(savedTheme);

    // Event Listener für den Klick auf den Button
    themeToggleButton.addEventListener('click', () => {
        // Prüfen, welches Theme gerade aktiv ist und zum anderen wechseln
        let newTheme = body.classList.contains('dark-theme') ? 'light' : 'dark';
        applyTheme(newTheme);

        // Das neue Theme im localStorage für zukünftige Besuche speichern
        localStorage.setItem('theme', newTheme);
    });

    // --- Logik für die interaktive Skill-Liste ---

    // Hier definieren wir den Text, der für jede Fähigkeit angezeigt wird.
    // Das macht es einfach, den Text später zu ändern.
    const skillData = {
        frontend: `
            <h4>Frontend-Entwicklung</h4>
            <p>
                Ich habe solide Kenntnisse in <strong>HTML5, CSS3 und JavaScript (ES6+)</strong>. 
                Ich kann responsive Webseiten erstellen, die auf allen Geräten gut aussehen. 
                Zusätzlich habe ich Erfahrung mit modernen Frameworks wie <strong>React</strong>, um dynamische und interaktive Benutzeroberflächen zu bauen.
            </p>
        `,
        backend: `
            <h4>Backend-Entwicklung</h4>
            <p>
                Ich hab mehrere komplexe <strong>Springboot Projekte</strong> in einem zehnköpfigen Team in der Hochschule absolviert. 
                Durch meine mehrjährige Erfahrung mit <strong>Java und C# .NET</strong>  habe ich einen sicheren Umgang mit komplexen Softwaresystemen.
                Mir ist wichtig, <strong>Clean Code</strong>  zu schreiben. Damit es immer eine sichere und übersichtliche Codebase gibt. 
                Für die serverseitige Logik nutze ich <strong>Node.js mit dem Express.js Framework</strong>.
                Damit kann ich robuste APIs (Schnittstellen) erstellen, die Daten verarbeiten und mit dem Frontend kommunizieren.
            <br>
                Darüber hinaus sind Test immer ein wichtiger teil eines Projektes. Deshalb sollte früh auf eine <strong>Testautomatisierung über z.B. SonarQube</strong>  gesetzt werden.
                Dies habe ich in all meinen bisherigen Projekten mit JUnit-Test praktisch umgesetzt. Integrationstest habe ich außerdem mit <strong>Mockito Web Test</strong> in einigen Java Projekten erstellt.
            </p>
        `,
        database: `
            <h4>Datenbanken</h4>
            <p>
                Ich habe Erfahrung im Umgang mit SQL-Datenbanken wie <strong>PostgreSQL</strong> sowie mit NoSQL-Datenbanken wie <strong>MongoDB</strong>. 
                Ich kann Datenmodelle entwerfen und Abfragen zur Speicherung und zum Abruf von Daten schreiben. 
                Ich habe viele Migrationsskripts mit PL/SQL geschrieben, so konnte ich lernen wie man einen guten Überblick über Komplexe Systeme erhält. 
            </p>
        `,
        tools: `
            <h4>Entwicklungstools & Versionskontrolle</h4>
            <p>
                Der tägliche Umgang mit <strong>Git</strong> zur Versionskontrolle ist für mich selbstverständlich. 
                Ich nutze Plattformen wie <strong>GitHub</strong> für die Zusammenarbeit. 
                Außerdem bin ich vertraut mit Tools wie npm und kenne die Grundlagen der Kommandozeile.
            </p>
        `,
        devOps: `
            <h4>CI/CD, Kubernetes/Docker und Prometheus</h4>
            <p>
            Bereits in den ersten Softwareentwicklungskursen an der Hochschule wurde früh auf eine gute<strong> CI/CD</strong> mit automatischen Test und Deployment (Jenkins).
            Während meiner Zeit als Werkstunden habe ich unter anderem viel mit <strong>Kubernetes</strong> gearbeitet. So habe ich auch für einige ausgewählte Services Prometheus eingerichtet.
            In verschiedenen Firmen habe ich bereits von der <strong>Planung zur Entwicklung</strong> bis hin zur <strong>Veröffentlichung und Wartung</strong> von Anwendungen mitgearbeitet. 
            </p>
        `,
    };

    const skillListItems = document.querySelectorAll('.skill-list li');
    const skillDetailsContainer = document.getElementById('skill-details');

    skillListItems.forEach(item => {
        item.addEventListener('click', () => {
            // 1. Hole den "data-skill" Wert vom geklickten Element (z.B. "frontend")
            const skillKey = item.dataset.skill;

            // 2. Zeige den passenden Text im Detail-Container an
            skillDetailsContainer.innerHTML = skillData[skillKey];

            // 3. Markiere das geklickte Element visuell
            // Entferne zuerst die 'selected' Klasse von allen Elementen
            skillListItems.forEach(li => li.classList.remove('selected'));
            // Füge die 'selected' Klasse nur zum geklickten Element hinzu
            item.classList.add('selected');
        });
    });

});