use std::io;

struct Ferry {
    name: String,
    seats: u32,
    on_board: u32,
}

fn position(fleet: &Vec<Ferry>, name: &str) -> Option<usize> {
    for i in 0..fleet.len() {
        if fleet[i].name == name {
            return Some(i);
        }
    }
    None
}

fn free_after(fleet: &Vec<Ferry>, name: &str, people: u32) -> Option<u32> {
    let i = match position(fleet, name) {
        Some(i) => i,
        None => return None,
    };
    let free = fleet[i].seats - fleet[i].on_board;
    Some(free - people)
}

fn main() {
    let fleet = vec![
        Ferry { name: String::from("Swan"), seats: 120, on_board: 30 },
        Ferry { name: String::from("Gull"), seats: 40, on_board: 38 },
    ];
    loop {
        let line = read_line();
        if line == "end" {
            break;
        }
        let parts: Vec<&str> = line.split(' ').collect();
        let people: u32 = parts[1].parse().unwrap();
        match free_after(&fleet, parts[0], people) {
            Some(left) => println!("{}: {} free after boarding", parts[0], left),
            None => println!("{}: cannot board {}", parts[0], people),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
