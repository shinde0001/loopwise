fn main() {
    let calls = vec!["Old Mill", "Ash Bay", "Old Mill", "Reed Point", "Ash Bay"];
    let mut visited: Vec<&str> = Vec::new();
    for port in &calls {
        if !visited.contains(port) {
            visited.push(port);
        }
    }
    println!("{:?}", visited);
}
