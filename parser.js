// CMSC330 CONCEPTS: Parsing, CFG

// start with a tiny grammar scope
const grammar = {
    Article: ["the", "a", "an"],
    Noun: ["cat", "dog", "fish"],
    Verb: ["eats", "sees", "is", "likes"],
    Adjective: ["smart", "hungry", "blue"],
}

// tokenizes inputted sentence
function tokenize(sentence){
    return sentence.toLowerCase().replace(/[^a-zA-Z0-9\s]/g, '').split(" ");
}

// helper for finding the type
function findType(word){
    for (let type in grammar){
        if (grammar[type].includes(word)){
            return type
        }
    }        
    return "?";
}

// indentify the type of each symbol in a grammar
function tag(tokens){
    return tokens.map(t => `${t}(${findType(t)})`);
}

// build a Parse-Tree Output
function buildTree(tokens){
    const[a, adj, n1, v, n2] = tokens;
    return `
    Sentence
├── NounPhrase
│   ├── Article: ${a || "_"}
│   ├── Adjective: ${adj || "_"}
│   └── Noun: ${n1 || "_"}
└── VerbPhrase
    ├── Verb: ${v || "_"}
    └── Noun: ${n2 || "_"}
`;
}