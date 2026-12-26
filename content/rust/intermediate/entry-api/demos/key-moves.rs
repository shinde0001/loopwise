use std::collections::HashMap;

fn main() {
    let mut counts: HashMap<String, u32> = HashMap::new();
    let port = String::from("Reed Point");
    *counts.entry(port).or_insert(0) += 1;
    println!("{} {}", port, counts.len());
}
