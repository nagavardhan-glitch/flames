function calculateFLAMES() {
    const name1 = document.getElementById('name1').value.toLowerCase().replace(/\s+/g, '');
    const name2 = document.getElementById('name2').value.toLowerCase().replace(/\s+/g, '');

    if (!name1 || !name2) {
        document.getElementById('result').textContent = 'Please enter both names!';
        return;
    }

    let combined = name1 + name2;
    let uniqueLetters = combined.split('').filter((char, index, self) => self.indexOf(char) === index);

    let unmatchedCount = uniqueLetters.reduce((acc, letter) => {
        const count1 = (name1.match(new RegExp(letter, 'g')) || []).length;
        const count2 = (name2.match(new RegExp(letter, 'g')) || []).length;
        return acc + Math.abs(count1 - count2);
    }, 0);

    const flames = ['Friends', 'Love', 'Affection', 'Marriage', 'Enemies', 'Siblings'];

    let index = 0;
    while (flames.length > 1) {
        index = (index + unmatchedCount - 1) % flames.length;
        flames.splice(index, 1);
    }

    document.getElementById('result').textContent = `Result: ${flames[0]}`;
}
