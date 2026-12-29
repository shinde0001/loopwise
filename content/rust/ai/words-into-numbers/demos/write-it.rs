const PORTS: [&str; 5] = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

fn main() {
    let name = "Old Mill";
    let mut x = [0; 5];
    for i in 0..PORTS.len() {
        if PORTS[i] == name {
            x[i] = 1;
        }
    }
    println!("{} -> {:?}", name, x);
}
