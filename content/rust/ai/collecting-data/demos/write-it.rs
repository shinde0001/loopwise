const PERIODS: [&str; 3] = ["morning", "afternoon", "evening"];

fn main() {
    let sailings = [
        ("Ash Bay", 0), ("Ash Bay", 0), ("Ash Bay", 1), ("Old Mill", 0),
        ("Old Mill", 2), ("Reed Point", 0), ("Reed Point", 0), ("Reed Point", 1),
    ];
    let mut seen = [0; 3];
    for (_port, period) in sailings {
        seen[period] += 1;
    }
    for period in 0..PERIODS.len() {
        println!("{}: {}", PERIODS[period], seen[period]);
    }
}
