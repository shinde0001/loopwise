use std::cell::RefCell;
use std::io;
use std::rc::Rc;

struct Boat {
    name: String,
    delay: u32,
}

struct Port {
    name: String,
    boats: Vec<Rc<RefCell<Boat>>>,
}

fn find(boats: &[Rc<RefCell<Boat>>], name: &str) -> Option<Rc<RefCell<Boat>>> {
    for boat in boats {
        if boat.borrow().name == name {
            return Some(Rc::clone(boat));
        }
    }
    None
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut boats: Vec<Rc<RefCell<Boat>>> = Vec::new();
    let mut ports: Vec<Port> = Vec::new();
    for _ in 0..n {
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "serve" {
            let boat = match find(&boats, parts[2]) {
                Some(boat) => boat,
                None => {
                    let boat = Rc::new(RefCell::new(Boat { name: String::from(parts[2]), delay: 0 }));
                    boats.push(Rc::clone(&boat));
                    boat
                }
            };
            match ports.iter_mut().find(|p| p.name == parts[1]) {
                Some(port) => port.boats.push(boat),
                None => ports.push(Port { name: String::from(parts[1]), boats: vec![boat] }),
            }
        } else if parts[0] == "delay" {
            let minutes: u32 = parts[2].parse().unwrap();
            match find(&boats, parts[1]) {
                Some(boat) => boat.borrow_mut().delay += minutes,
                None => println!("No boat {}", parts[1]),
            }
        }
    }
    for port in &ports {
        let list: Vec<String> = port.boats.iter().map(|b| format!("{} {}", b.borrow().name, b.borrow().delay)).collect();
        println!("{}: {}", port.name, list.join(", "));
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
