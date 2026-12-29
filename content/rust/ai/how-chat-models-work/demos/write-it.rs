fn main() {
    let words = ["flooded", "opened", "is"];
    let scores = [3.0_f32, 1.0, 2.0];
    let temperature = 1.0_f32;

    let chance: Vec<f32> = scores.iter().map(|s| (s / temperature).exp()).collect();
    let total: f32 = chance.iter().sum();
    for (word, c) in words.iter().zip(&chance) {
        println!("{:<8} {:.2}", word, c / total);
    }
}
