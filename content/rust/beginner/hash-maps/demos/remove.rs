use std::collections::HashMap;

fn main() {
    let mut delays = HashMap::new();
    delays.insert("Swan", 15);
    delays.insert("Heron", 5);
    delays.remove("Swan");
    println!("{} {:?} {:?}", delays.len(), delays.get("Swan"), delays.get("Heron"));
}
