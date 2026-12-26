fn main() {
    let ports = vec!["Ash Bay", "Old Mill"];
    for port in &ports {
        println!("for: {}", port);
    }
    let mut iter = (&ports).into_iter();
    loop {
        match iter.next() {
            Some(port) => println!("loop: {}", port),
            None => break,
        }
    }
}
