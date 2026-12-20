// correct = position de la bonne réponse (0 = a, 1 = b, 2 = c, 3 = d)
export const quizQuestions = [
  {
    id: 1,
    question: "Qu'est-ce que le state d'un composant React ?",
    options: [
      'Une donnée en lecture seule transmise par le composant parent',
      "La mémoire interne modifiable du composant",
      'Une fonction qui retourne du JSX',
      'Un attribut HTML ajouté à une balise',
    ],
    correct: 1,
    explication: "Le state est la mémoire interne et modifiable du composant.",
  },
  {
    id: 2,
    question: 'Comment écrit-on un gestionnaire de clic en React ?',
    options: [
      'onclick="handleClick()"',
      'onClick={handleClick}',
      'on-click={handleClick}',
      'onClick={handleClick()}',
    ],
    correct: 1,
    explication:
      "React utilise le camelCase (onClick) et reçoit une fonction, pas son résultat.",
  },
  {
    id: 3,
    question: "Quel hook gère l'état local d'un composant fonction ?",
    options: ['useEffect', 'useContext', 'useState', 'useRef'],
    correct: 2,
    explication: "useState est le hook d'état local.",
  },
  {
    id: 4,
    question:
      "Avec React 16 et avant, quelle méthode permettait d'utiliser un événement synthétique de façon asynchrone ?",
    options: [
      'event.stop()',
      'event.persist()',
      'event.keep()',
      'event.async()',
    ],
    correct: 1,
    explication:
      "persist() retirait l'événement du pool. Depuis React 17 le pool n'existe plus, donc persist() ne sert plus à rien.",
  },
  {
    id: 5,
    question: 'Quand componentDidMount est-il appelé ?',
    options: [
      'Avant le constructeur',
      'À chaque mise à jour du composant',
      'Juste après le premier rendu (montage)',
      'Au moment du démontage du composant',
    ],
    correct: 2,
    explication: "componentDidMount s'exécute après le premier rendu.",
  },
  {
    id: 6,
    question:
      'Comment garder la même référence de fonction entre deux rendus dans un composant fonction ?',
    options: [
      'En appelant la fonction directement dans le JSX',
      'En la déclarant avec var',
      'En la mettant dans un setTimeout',
      'Avec le hook useCallback',
    ],
    correct: 3,
    explication:
      "useCallback mémorise la fonction (dans une classe, on utilisait bind dans le constructeur).",
  },
  {
    id: 7,
    question:
      'Quel hook reproduit componentDidMount, componentDidUpdate et componentWillUnmount ?',
    options: ['useState', 'useMemo', 'useEffect', 'useReducer'],
    correct: 2,
    explication: "useEffect couvre les trois cycles de vie.",
  },
  {
    id: 8,
    question: "Quel est l'intérêt des Synthetic Events de React ?",
    options: [
      'Ils remplacent complètement le DOM',
      'Ils offrent une interface cohérente entre les navigateurs',
      'Ils ne fonctionnent que sur mobile',
      'Ils sont toujours asynchrones',
    ],
    correct: 1,
    explication: "Ils uniformisent le comportement des événements entre navigateurs.",
  },
  {
    id: 9,
    question: 'À quoi servent Context et Redux ?',
    options: [
      'À styliser les composants',
      'À partager un état global entre plusieurs composants',
      'À faire des requêtes HTTP',
      'À tester les composants',
    ],
    correct: 1,
    explication: "Ils partagent un état global sans passer par toutes les props.",
  },
  {
    id: 10,
    question:
      "Quelle est la forme recommandée pour modifier un état à partir de sa valeur précédente ?",
    options: [
      'setCount(count + 1) écrit deux fois de suite',
      'setCount((prev) => prev + 1)',
      'count = count + 1',
      'this.state.count++',
    ],
    correct: 1,
    explication:
      "La forme fonctionnelle reçoit toujours la valeur la plus récente de l'état.",
  },
];