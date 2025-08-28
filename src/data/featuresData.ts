export interface Feature {
  id: number;
  title: string;
  heading: string;
  gradient: string;
  bullets: string[];
}

export const featuresData: Feature[] = [
  {
    id: 1,
    title: "Feature No.1",
    heading: "TEXT HEADING DISPLAY",
    gradient: "bg-gradient-pink-purple",
    bullets: [
      "Lorem ipsum dolor: sit amet consectetur adipiscing elit, sed do eiusmod.",
      "Ut enim minim: veniam quis nostrud exercitation ullamco laboris nisi ut aliquip.",
      "Sed ut perspiciatis: unde omnis iste natus error sit voluptatem accusantium doloremque.", 
      "Excepteur sint occaecat: cupidatat non proident sunt in culpa qui officia deserunt mollit."
    ]
  },
  {
    id: 2,
    title: "Feature No.2",
    heading: "ADVANCED FUNCTIONALITY",
    gradient: "bg-gradient-blue-cyan",
    bullets: [
      "Duis aute irure dolor: in reprehenderit in voluptate velit esse cillum dolore.",
      "Fugiat nulla pariatur: excepteur sint occaecat cupidatat non proident.",
      "Sunt in culpa qui: officia deserunt mollit anim id est laborum.",
      "Nemo enim ipsam: voluptatem quia voluptas sit aspernatur aut odit aut fugit."
    ]
  },
  {
    id: 3,
    title: "Feature No.3", 
    heading: "SEAMLESS INTEGRATION",
    gradient: "bg-gradient-purple-blue",
    bullets: [
      "Neque porro quisquam: est qui dolorem ipsum quia dolor sit amet.",
      "Consectetur adipisci velit: sed quia non numquam eius modi tempora.",
      "Incidunt ut labore: et dolore magnam aliquam quaerat voluptatem.",
      "Ut enim ad minima: veniam quis nostrum exercitationem ullam corporis."
    ]
  },
  {
    id: 4,
    title: "Feature No.4",
    heading: "PERFORMANCE OPTIMIZATION",
    gradient: "bg-gradient-orange-red", 
    bullets: [
      "Suscipit laboriosam: nisi ut aliquid ex ea commodi consequatur.",
      "Quis autem vel eum: iure reprehenderit qui in ea voluptate velit esse.",
      "Quam nihil molestiae: consequuntur vel illum qui dolorem eum fugiat.",
      "Quo voluptas nulla: pariatur at vero eos et accusamus et iusto odio."
    ]
  },
  {
    id: 5,
    title: "Feature No.5",
    heading: "SCALABLE ARCHITECTURE", 
    gradient: "bg-gradient-green-teal",
    bullets: [
      "Dignissimos ducimus qui: blanditiis praesentium voluptatum deleniti atque.",
      "Corrupti quos dolores: et quas molestias excepturi sint occaecati cupiditate.",
      "Non provident similique: sunt in culpa qui officia deserunt mollitia animi.",
      "Id est laborum et: dolorum fuga et harum quidem rerum facilis est."
    ]
  }
];