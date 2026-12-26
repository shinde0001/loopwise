use std::io;

struct Passenger {
    name: String,
    port: String,
}

fn port_then_name(p: &Passenger) -> (String, String) {
    (p.port.clone(), p.name.to_lowercase())
}

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut list: Vec<Passenger> = Vec::new();
    for _ in 0..count {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts.len() == 2 {
            list.push(Passenger { port: String::from(parts[0]), name: String::from(parts[1]) });
        }
    }
    list.sort_by_key(port_then_name);
    for p in &list {
        println!("{}: {}", p.port, p.name);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
