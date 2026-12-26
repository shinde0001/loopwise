use std::collections::HashMap;

fn main() {
    let ports = vec!["Ash Bay", "Old Mill", "Reed Point"];
    let fares = vec![450, 600, 700];

    let short: Vec<&str> = ports.iter().copied().filter(|p| p.len() < 9).collect();
    println!("{:?}", short);

    let initials: String = ports.iter().map(|p| p.chars().next().unwrap()).collect();
    println!("{}", initials);

    let table: HashMap<&str, u32> = ports.iter().copied().zip(fares.iter().copied()).collect();
    println!("{:?}", table.get("Old Mill"));

    let lengths = ports.iter().map(|p| p.len()).collect::<Vec<usize>>();
    println!("{:?}", lengths);
}
