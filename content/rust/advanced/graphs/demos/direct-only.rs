fn main() {
    let routes = [
        ("North Pier", "Ash Bay"),
        ("North Pier", "Birch Cove"),
        ("Ash Bay", "Old Mill"),
        ("Birch Cove", "Pike Landing"),
        ("Pike Landing", "Fern Quay"),
    ];
    let from = "North Pier";
    let to = "Fern Quay";
    let mut direct = false;
    for (a, b) in routes {
        if (a == from && b == to) || (a == to && b == from) {
            direct = true;
        }
    }
    println!("direct ferry from {} to {}: {}", from, to, direct);
}
