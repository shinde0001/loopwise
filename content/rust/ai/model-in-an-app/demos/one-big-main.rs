fn main() {
    let requests = ["300", "3OO", "4000", ""];
    for text in requests {
        // No check, no names, no log: a number comes out for every text.
        let passengers: f32 = text.parse().unwrap_or(0.0);
        println!("\"{}\" -> queue {:.0}", text, 2.0 * (passengers - 250.0) / 100.0 + 6.0);
    }
}
