fn main() {
    let vocabulary = ["rain", "school", "trip", "festival"];
    let notes = ["Rain school trip", "festival", "rain rain"];
    for note in notes {
        let lower = note.to_lowercase();
        let words: Vec<&str> = lower.split_whitespace().collect();
        let counts: Vec<usize> = vocabulary
            .iter()
            .map(|v| words.iter().filter(|w| *w == v).count())
            .collect();
        println!("{:?} -> {:?}", note, counts);
    }
}
