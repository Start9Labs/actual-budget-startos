import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '26.12.0:0',
  releaseNotes: {
    en_US: `Updated Actual Budget to 26.12.0.

- Per-budget API keys, created and revoked in Security settings, let scripts download, update and bank-sync selected budgets.
- Enable Banking and Akahu bank sync no longer require an experimental feature; budget planning extends up to 5 years ahead; "is between" date and amount filters; quarterly custom reports; a Tags page on mobile; theme accent colors.
- Fixes for sync after importing a budget with a long history, a device with a wrong clock breaking sync for everyone, reports missing on other devices, and several Enable Banking, Akahu, Pluggy and SimpleFIN sync problems.
- If you budget in a currency without decimals (such as yen, won or rial), re-enter budget, rule and schedule amounts you typed in that currency before this update. Goal templates are unaffected; running them again corrects the amounts they set.

Full release notes: https://actualbudget.org/blog/release-26.12.0`,
    es_ES: `Actualiza Actual Budget a 26.12.0.

- Claves de API por presupuesto, creadas y revocadas en los ajustes de Seguridad, que permiten a los scripts descargar, actualizar y sincronizar con el banco presupuestos seleccionados.
- La sincronización bancaria con Enable Banking y Akahu ya no requiere una función experimental; la planificación del presupuesto llega hasta 5 años vista; filtros de fecha e importe «está entre»; informes personalizados trimestrales; una página de Etiquetas en móvil; colores de acento en los temas.
- Correcciones de la sincronización tras importar un presupuesto con un historial largo, de un dispositivo con la hora incorrecta que rompía la sincronización para todos, de informes que faltaban en otros dispositivos y de varios problemas de sincronización con Enable Banking, Akahu, Pluggy y SimpleFIN.
- Si presupuestas en una moneda sin decimales (como el yen, el won o el rial), vuelve a introducir los importes de presupuesto, reglas y programaciones que escribiste en esa moneda antes de esta actualización. Las plantillas de objetivos no se ven afectadas; ejecutarlas de nuevo corrige los importes que establecen.

Notas completas de la versión: https://actualbudget.org/blog/release-26.12.0`,
    de_DE: `Aktualisiert Actual Budget auf 26.12.0.

- API-Schlüssel pro Budget, erstellt und widerrufen in den Sicherheitseinstellungen, erlauben Skripten, ausgewählte Budgets herunterzuladen, zu aktualisieren und mit der Bank zu synchronisieren.
- Die Banksynchronisierung über Enable Banking und Akahu erfordert keine experimentelle Funktion mehr; die Budgetplanung reicht bis zu 5 Jahre voraus; „liegt zwischen“-Filter für Datum und Betrag; vierteljährliche benutzerdefinierte Berichte; eine Tags-Seite auf Mobilgeräten; Akzentfarben für Designs.
- Korrekturen für die Synchronisierung nach dem Import eines Budgets mit langer Historie, für ein Gerät mit falscher Uhrzeit, das die Synchronisierung für alle störte, für auf anderen Geräten fehlende Berichte sowie für mehrere Synchronisierungsprobleme mit Enable Banking, Akahu, Pluggy und SimpleFIN.
- Wenn du in einer Währung ohne Nachkommastellen budgetierst (etwa Yen, Won oder Rial), gib Budget-, Regel- und Zeitplanbeträge, die du vor diesem Update in dieser Währung eingegeben hast, erneut ein. Zielvorlagen sind nicht betroffen; erneutes Ausführen korrigiert die von ihnen gesetzten Beträge.

Vollständige Versionshinweise: https://actualbudget.org/blog/release-26.12.0`,
    pl_PL: `Aktualizuje Actual Budget do 26.12.0.

- Klucze API dla poszczególnych budżetów, tworzone i unieważniane w ustawieniach Bezpieczeństwa, pozwalają skryptom pobierać, aktualizować i synchronizować z bankiem wybrane budżety.
- Synchronizacja bankowa przez Enable Banking i Akahu nie wymaga już funkcji eksperymentalnej; planowanie budżetu do 5 lat naprzód; filtry daty i kwoty „pomiędzy”; kwartalne raporty niestandardowe; strona Tagów na urządzeniach mobilnych; kolory akcentu w motywach.
- Poprawki synchronizacji po zaimportowaniu budżetu z długą historią, urządzenia z błędnym zegarem psującego synchronizację wszystkim, raportów brakujących na innych urządzeniach oraz kilku problemów z synchronizacją Enable Banking, Akahu, Pluggy i SimpleFIN.
- Jeśli prowadzisz budżet w walucie bez części dziesiętnych (np. jen, won lub rial), wprowadź ponownie kwoty budżetu, reguł i harmonogramów wpisane w tej walucie przed tą aktualizacją. Szablony celów nie są objęte problemem; ich ponowne uruchomienie poprawia ustawione przez nie kwoty.

Pełne informacje o wersji: https://actualbudget.org/blog/release-26.12.0`,
    fr_FR: `Met à jour Actual Budget vers 26.12.0.

- Des clés d'API par budget, créées et révoquées dans les paramètres de Sécurité, permettent aux scripts de télécharger, mettre à jour et synchroniser avec la banque les budgets choisis.
- La synchronisation bancaire Enable Banking et Akahu ne nécessite plus de fonctionnalité expérimentale ; planification budgétaire jusqu'à 5 ans à l'avance ; filtres de date et de montant « est entre » ; rapports personnalisés trimestriels ; une page Étiquettes sur mobile ; couleurs d'accentuation des thèmes.
- Corrections de la synchronisation après l'import d'un budget à long historique, d'un appareil à l'horloge erronée qui cassait la synchronisation pour tous, de rapports absents sur d'autres appareils et de plusieurs problèmes de synchronisation Enable Banking, Akahu, Pluggy et SimpleFIN.
- Si vous budgétez dans une devise sans décimales (comme le yen, le won ou le rial), saisissez à nouveau les montants de budget, de règles et d'échéanciers entrés dans cette devise avant cette mise à jour. Les modèles d'objectifs ne sont pas concernés ; les exécuter à nouveau corrige les montants qu'ils fixent.

Notes de version complètes : https://actualbudget.org/blog/release-26.12.0`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
