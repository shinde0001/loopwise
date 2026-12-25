#[derive(Debug)]
struct Port {
    name: String,
    piers: u32,
}

fn main() {
    let port = Port { name: String::from("Ash Bay"), piers: 2 };
    println!("{} has {} piers", port.name, port.piers);
    println!("{:?}", port);
}
