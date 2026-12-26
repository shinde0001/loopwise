fn discount(port: &str) -> Option<u32> {
    if port == "Old Mill" {
        Some(50)
    } else {
        None
    }
}

fn double(cents: u32) -> u32 {
    cents * 2
}

fn main() {
    println!("{}", discount("Ash Bay").unwrap_or(0));
    println!("{:?}", discount("Old Mill").map(double));
    let fares = vec![450, 600];
    let third: Result<&u32, &str> = fares.get(2).ok_or("no third fare");
    println!("{:?}", third);
    let typed: Option<u32> = "12".parse().ok();
    println!("{:?}", typed);
}
