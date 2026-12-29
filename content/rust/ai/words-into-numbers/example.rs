const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

fn one_hot(name: &str) -> ([f64; 5], bool) {
    let mut x = [0.0; 5];
    let mut known = false;
    for (place, port) in PORTS.iter().enumerate() {
        if *port == name {
            x[place] = 1.0;
            known = true;
        }
    }
    (x, known)
}

fn main() {
    let weights = [6.0, 2.0, 3.0, 5.0, 1.0];
    let names = ["Stonehaven", "Ash Bay", "Reed Point", "Harbour Point", "Ash Bay"];
    for name in names {
        let (x, known) = one_hot(name);
        let row: Vec<String> = x.iter().map(|v| v.to_string()).collect();
        print!("{} -> {}", name, row.join(" "));
        if known {
            let extra: f64 = x.iter().zip(weights.iter()).map(|(a, w)| a * w).sum();
            println!("  extra people in the queue: {}", extra);
        } else {
            println!("  unknown port, ask a person");
        }
    }
}
