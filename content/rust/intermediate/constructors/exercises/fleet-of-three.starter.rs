use std::io;

struct Ferry {
    name: String,
    seats: u32,
}

fn main() {
    let mut fleet: Vec<Ferry> = Vec::new();
    loop {
        let line = read_line();
        let parts: Vec<&str> = line.split(' ').collect();
        if parts[0] == "end" {
            break;
        }
        let ferry = Ferry { name: String::from(parts[1]), seats: 40 };
        println!("{}: {} seats", ferry.name, ferry.seats);
        fleet.push(ferry);
    }
    println!("Fleet: {} ferries", fleet.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
