fn main() {
    let ports = vec!["Ash Bay", "Old Mill", "Reed Point"];
    let mut counts = vec![0, 0, 0];
    let sold = vec!["Old Mill", "Ash Bay", "Old Mill"];
    for ticket in &sold {
        for i in 0..ports.len() {
            if ports[i] == *ticket {
                counts[i] += 1;
            }
        }
    }
    println!("{:?} {:?}", ports, counts);
}
