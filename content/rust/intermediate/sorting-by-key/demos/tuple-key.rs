struct Passenger {
    name: String,
    port: String,
}

fn port_then_name(p: &Passenger) -> (String, String) {
    (p.port.clone(), p.name.to_lowercase())
}

fn main() {
    let mut list = vec![
        Passenger { name: String::from("omar"), port: String::from("Old Mill") },
        Passenger { name: String::from("Yuki"), port: String::from("Ash Bay") },
        Passenger { name: String::from("Lena"), port: String::from("Old Mill") },
        Passenger { name: String::from("ade"), port: String::from("Ash Bay") },
    ];
    list.sort_by_key(port_then_name);
    for p in &list {
        println!("{}: {}", p.port, p.name);
    }
}
