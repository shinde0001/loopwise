fn discount(port: &str) -> Option<u32> {
    if port == "Old Mill" {
        Some(50)
    } else {
        None
    }
}

fn main() {
    for port in vec!["Old Mill", "Ash Bay"] {
        let off = discount(port).unwrap_or(0);
        println!("{}: {} cents", port, 450 - off);
    }
    let typed: Result<u32, _> = "x".parse();
    println!("{}", typed.unwrap_or(1));
}
