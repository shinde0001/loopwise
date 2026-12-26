use std::io;
use std::rc::Rc;

fn boat_for(boats: &mut Vec<Rc<String>>, name: &str) -> Rc<String> {
    for boat in boats.iter() {
        if boat.as_str() == name {
            return Rc::clone(boat);
        }
    }
    let boat = Rc::new(String::from(name));
    boats.push(Rc::clone(&boat));
    boat
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut boats: Vec<Rc<String>> = Vec::new();
    let mut ports: Vec<(String, Rc<String>)> = Vec::new();
    for _ in 0..n {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "close" {
            ports.retain(|(name, _)| name != parts[1]);
            continue;
        }
        let boat = boat_for(&mut boats, parts[1]);
        ports.push((String::from(parts[0]), boat));
    }
    for boat in &boats {
        let owners = Rc::strong_count(boat) - 1;
        if owners == 0 {
            println!("{}: unused", boat);
        } else {
            println!("{}: {} ports", boat, owners);
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
