fn main() {
    let trips = vec![120, 45, 210, 98];
    let ports = vec!["Ash Bay", "Old Mill", "Reed Point", "Stonehaven"];

    let first: Vec<u32> = trips.iter().copied().take(2).collect();
    let later: Vec<u32> = trips.iter().copied().skip(2).collect();
    let back: Vec<u32> = trips.iter().copied().rev().collect();
    println!("{:?} {:?} {:?}", first, later, back);

    for (i, p) in trips.iter().enumerate() {
        println!("{}: {}", i, p);
    }
    for (port, p) in ports.iter().zip(trips.iter()) {
        println!("{} {}", port, p);
    }
}
