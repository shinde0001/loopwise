const WORDS: [&str; 4] = ["river", "lake", "savings", "bank"];
const LISTS: [[f32; 2]; 4] = [[2.0, 0.0], [1.8, 0.1], [0.0, 2.0], [1.0, 1.0]];

fn main() {
    for (i, word) in WORDS.iter().enumerate() {
        let sum: f32 = LISTS[0].iter().zip(&LISTS[i]).map(|(a, b)| a * b).sum();
        println!("river and {:<7}: {:.1}", word, sum);
    }
}
