fn main() {
    let mut trips = vec![120, 45, 210];
    let first = trips[0];
    trips.push(98);
    println!("First: {}, now {} trips", first, trips.len());

    let mut ports = vec![String::from("Ash Bay"), String::from("Old Mill")];
    let home = ports[0].clone();
    ports.push(String::from("Reed Point"));
    println!("Home: {}, now {} ports", home, ports.len());
}
