fn discount(port: &str) -> Option<u32> {
    if port == "Old Mill" {
        Some(50)
    } else {
        None
    }
}

fn main() {
    for port in vec!["Old Mill", "Ash Bay"] {
        let off = match discount(port) {
            Some(d) => d,
            None => 0,
        };
        println!("{}: {} cents", port, 450 - off);
    }
}
