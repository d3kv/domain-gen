let pronoun = ['the', 'our'];
let adj = ['great', 'big'];
let noun = ['jogger', 'racoon'];

const container = document.getElementById('domain-list');


for (let i = 0; i < pronoun.length; i++) {
    for (let j = 0; j < adj.length; j++) {
        for (let k = 0; k < noun.length; k++) {
            const domain = pronoun[i] + adj[j] + noun[k] + '.com';

            const pTag = document.createElement('p');
            pTag.textContent = domain;
            container.appendChild(pTag);
        }
    }
}