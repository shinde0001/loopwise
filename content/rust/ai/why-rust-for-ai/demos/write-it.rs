fn main() {
    let ports = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];
    let answers_per_second = [40, 12, 8, 25, 5];
    for i in 0..ports.len() {
        let budget_ms = 1000.0 / answers_per_second[i] as f64;
        println!("{}: {:.1} ms", ports[i], budget_ms);
    }
}
